'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from './auth-context'
import Login from '@/components/auth/login'
import StudentDashboard from '@/components/dashboards/student-dashboard'
import OrganizerDashboard from '@/components/dashboards/organizer-dashboard'
import AdminDashboard from '@/components/dashboards/admin-dashboard'
import GuestDashboard from '@/components/dashboards/guest-dashboard'

export default function Page() {
  const { isAuthenticated, role, loading } = useAuth()
  const router = useRouter()

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-background">
        <div className="text-center">
          <div className="mb-4 inline-block animate-spin">
            <svg className="h-8 w-8 text-primary" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
            </svg>
          </div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </main>
    )
  }

  if (!isAuthenticated) {
    return <Login />
  }

  return (
    <main className="min-h-screen bg-background">
      {role === 'student' && <StudentDashboard />}
      {role === 'organizer' && <OrganizerDashboard />}
      {role === 'admin' && <AdminDashboard />}
      {role === 'guest' && <GuestDashboard />}
    </main>
  )
}
