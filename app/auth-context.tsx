"use client"

import { createContext, useContext, useEffect, useState, type ReactNode } from "react"
import { supabase } from "@/lib/supabase"
import type { User } from "@supabase/supabase-js"
import { setDemoMode, demoAccounts } from "@/lib/demo-data"

type Role = "student" | "organizer" | "admin" | "guest" | null

interface AuthContextType {
  user: User | null
  role: Role
  token: string | null
  loading: boolean
  isAuthenticated: boolean
  login: (email: string, password: string) => Promise<void>
  register: (email: string, password: string, fullName: string, role: string) => Promise<void>
  logout: () => Promise<void>
  loginAsGuest: () => void
  loginAsDemo: (demoRole: "student" | "organizer" | "admin") => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [role, setRole] = useState<Role>(null)
  const [token, setToken] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  const loadProfile = async (userId: string): Promise<Role> => {
    const { data, error } = await supabase.from("profiles").select("role").eq("id", userId).single()
    if (error) {
      console.log("[v0] Profile load error:", error.message)
      return "student"
    }
    return (data?.role as Role) || "student"
  }

  useEffect(() => {
    supabase.auth.getSession().then(async ({ data: { session } }) => {
      if (session) {
        setUser(session.user)
        setToken(session.access_token)
        setRole(await loadProfile(session.user.id))
      }
      setLoading(false)
    })

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (_event, session) => {
      if (session) {
        setUser(session.user)
        setToken(session.access_token)
        setRole(await loadProfile(session.user.id))
      } else {
        setUser(null)
        setToken(null)
        setRole(null)
      }
      setLoading(false)
    })

    return () => subscription.unsubscribe()
  }, [])

  const login = async (email: string, password: string) => {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) {
      console.log("[v0] Login failed:", error.message)
      throw new Error(error.message)
    }
    if (data.user) {
      setRole(await loadProfile(data.user.id))
    }
  }

  const register = async (email: string, password: string, fullName: string, roleType: string) => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { full_name: fullName, role: roleType } },
    })
    if (error) throw new Error(error.message)

    if (data.user) {
      // Upsert profile
      const { error: profileError } = await supabase.from("profiles").upsert({
        id: data.user.id,
        email,
        full_name: fullName,
        role: roleType,
        is_verified: true,
        is_active: true,
      })
      if (profileError) console.log("[v0] Profile insert error:", profileError.message)

      // If organizer, create organizer record
      if (roleType === "organizer") {
        const { error: orgError } = await supabase.from("organizers").upsert({
          id: data.user.id,
          organization_name: fullName + "'s Organization",
          is_approved: true,
        })
        if (orgError) console.log("[v0] Organizer insert error:", orgError.message)
      }
    }
  }

  const loginAsGuest = () => {
    setRole("guest")
    setUser({ id: "guest", email: "vizitator@usv.ro" } as any)
  }

  const loginAsDemo = (demoRole: "student" | "organizer" | "admin") => {
    const account = demoAccounts[demoRole]
    setDemoMode(true)
    setRole(demoRole)
    setUser({ id: account.id, email: account.email } as any)
    setLoading(false)
  }

  const logout = async () => {
    setDemoMode(false)
    await supabase.auth.signOut()
    setUser(null)
    setRole(null)
    setToken(null)
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        role,
        token,
        loading,
        isAuthenticated: !!user,
        login,
        register,
        logout,
        loginAsGuest,
        loginAsDemo,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error("useAuth must be used within AuthProvider")
  return ctx
}
