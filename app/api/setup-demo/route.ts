import { createClient } from "@supabase/supabase-js"
import { NextResponse } from "next/server"

export async function GET() {
  const supabaseAdmin = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { auth: { autoRefreshToken: false, persistSession: false } }
  )

  const results: any[] = []
  const errors: any[] = []

  const demoUsers = [
    { email: "student@demo.com", password: "Demo12345", full_name: "Demo Student", role: "student" },
    { email: "organizer@demo.com", password: "Demo12345", full_name: "Demo Organizer", role: "organizer" },
    { email: "admin@demo.com", password: "Demo12345", full_name: "Demo Admin", role: "admin" },
  ]

  for (const u of demoUsers) {
    // Delete existing first
    const { data: existing } = await supabaseAdmin.auth.admin.listUsers()
    const found = existing?.users?.find((x: any) => x.email === u.email)
    if (found) {
      await supabaseAdmin.auth.admin.deleteUser(found.id)
    }

    // Create user via admin API (no email confirmation needed)
    const { data, error } = await supabaseAdmin.auth.admin.createUser({
      email: u.email,
      password: u.password,
      email_confirm: true,
      user_metadata: { full_name: u.full_name, role: u.role },
    })

    if (error) {
      errors.push({ email: u.email, error: error.message })
      continue
    }

    const userId = data.user.id

    // Upsert profile
    const { error: profileError } = await supabaseAdmin.from("profiles").upsert({
      id: userId,
      email: u.email,
      full_name: u.full_name,
      role: u.role,
      is_verified: true,
      is_active: true,
    })

    if (profileError) errors.push({ email: u.email, profileError: profileError.message })

    // Organizer record
    if (u.role === "organizer") {
      const { error: orgError } = await supabaseAdmin.from("organizers").upsert({
        id: userId,
        organization_name: "Demo Events Club",
        organization_description: "Demo organization for testing",
        is_approved: true,
      })
      if (orgError) errors.push({ email: u.email, orgError: orgError.message })
    }

    results.push({ email: u.email, id: userId, role: u.role })
  }

  // Create demo events if none exist
  const { count } = await supabaseAdmin.from("events").select("*", { count: "exact", head: true })

  if (!count || count === 0) {
    const { data: organizer } = await supabaseAdmin
      .from("profiles")
      .select("id")
      .eq("email", "organizer@demo.com")
      .single()

    if (organizer) {
      const events = [
        { title: "Python Workshop", description: "Learn Python basics and best practices", category: "Workshop", location: "Room 101", event_date: "2026-06-15", event_time: "14:00", end_time: "16:00", capacity: 30 },
        { title: "Web Dev Conference", description: "Modern web development techniques and frameworks", category: "Conference", location: "Hall A", event_date: "2026-06-20", event_time: "09:00", end_time: "17:00", capacity: 200 },
        { title: "AI & ML Seminar", description: "Introduction to Artificial Intelligence and Machine Learning", category: "Academic", location: "Room 305", event_date: "2026-06-25", event_time: "16:00", end_time: "18:00", capacity: 50 },
        { title: "Sports Tournament", description: "Football and volleyball tournament for all students", category: "Sports", location: "Sports Field", event_date: "2026-07-01", event_time: "10:00", end_time: "16:00", capacity: 100 },
        { title: "Networking Event", description: "Meet fellow students and professionals", category: "Networking", location: "Cafe Area", event_date: "2026-07-05", event_time: "17:00", end_time: "19:00", capacity: 50 },
      ]
      for (const ev of events) {
        await supabaseAdmin.from("events").insert({ ...ev, organizer_id: organizer.id, status: "approved" })
      }
      results.push({ events: "5 demo events created" })
    }
  }

  return NextResponse.json({ success: true, results, errors })
}
