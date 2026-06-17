import { supabase } from "@/lib/supabase"
import {
  isDemoMode,
  demoEvents,
  demoRegistrations,
  demoEventRegistrations,
  demoAnnouncements,
  demoChatMessages,
  demoUsers,
  demoSystemReport,
} from "@/lib/demo-data"

// ─── Events ───────────────────────────────────────────────────────────────────
export const eventAPI = {
  getEvents: async (category?: string) => {
    if (isDemoMode()) {
      const events = demoEvents.filter((e) => e.status === "approved" && (!category || e.category === category))
      return { events }
    }
    let query = supabase
      .from("events")
      .select("*, organizers(organization_name)")
      .eq("status", "approved")
      .order("event_date", { ascending: true })

    if (category) query = query.eq("category", category)

    const { data, error } = await query
    if (error) throw new Error(error.message)
    return { events: data || [] }
  },

  getOrganizerEvents: async (organizerId: string) => {
    if (isDemoMode()) {
      return { events: demoEvents }
    }
    const { data, error } = await supabase
      .from("events")
      .select("*")
      .eq("organizer_id", organizerId)
      .order("created_at", { ascending: false })

    if (error) throw new Error(error.message)
    return { events: data || [] }
  },

  getAllEvents: async () => {
    if (isDemoMode()) {
      return { events: demoEvents }
    }
    const { data, error } = await supabase
      .from("events")
      .select("*, organizers(organization_name)")
      .order("created_at", { ascending: false })

    if (error) throw new Error(error.message)
    return { events: data || [] }
  },

  createEvent: async (eventData: any, organizerId: string) => {
    const { data, error } = await supabase
      .from("events")
      .insert({
        ...eventData,
        organizer_id: organizerId,
        capacity: parseInt(eventData.capacity),
        status: "approved",
      })
      .select()
      .single()

    if (error) throw new Error(error.message)
    return data
  },

  approveEvent: async (eventId: string) => {
    const { data, error } = await supabase
      .from("events")
      .update({ status: "approved", approval_date: new Date().toISOString() })
      .eq("id", eventId)
      .select()
      .single()

    if (error) throw new Error(error.message)
    return data
  },

  rejectEvent: async (eventId: string, reason?: string) => {
    const { data, error } = await supabase
      .from("events")
      .update({ status: "rejected", rejection_reason: reason || "" })
      .eq("id", eventId)
      .select()
      .single()

    if (error) throw new Error(error.message)
    return data
  },

  deleteEvent: async (eventId: string) => {
    const { error } = await supabase.from("events").delete().eq("id", eventId)
    if (error) throw new Error(error.message)
  },
}

// ─── Registrations ────────────────────────────────────────────────────────────
export const registrationAPI = {
  registerEvent: async (eventId: string, studentId: string) => {
    const { data, error } = await supabase
      .from("registrations")
      .upsert(
        { event_id: eventId, student_id: studentId, status: "registered" },
        { onConflict: "student_id,event_id", ignoreDuplicates: true }
      )
      .select()
      .single()

    if (error && !error.message.includes("duplicate") && !error.message.includes("PGRST116")) {
      throw new Error(error.message)
    }

    return data
  },

  unregisterEvent: async (eventId: string, studentId: string) => {
    const { error } = await supabase
      .from("registrations")
      .delete()
      .eq("event_id", eventId)
      .eq("student_id", studentId)

    if (error) throw new Error(error.message)
  },

  getMyRegistrations: async (studentId: string) => {
    if (isDemoMode()) {
      return { registrations: demoRegistrations }
    }
    const { data, error } = await supabase
      .from("registrations")
      .select("*, events(*, organizers(organization_name))")
      .eq("student_id", studentId)
      .order("registration_date", { ascending: false })

    if (error) throw new Error(error.message)
    return { registrations: data || [] }
  },

  getEventRegistrations: async (eventId: string) => {
    if (isDemoMode()) {
      return demoEventRegistrations
    }
    const { data, error } = await supabase
      .from("registrations")
      .select("*, student:profiles(full_name, email, university)")
      .eq("event_id", eventId)
      .order("registration_date", { ascending: false })

    if (error) throw new Error(error.message)
    return data || []
  },

  approveRegistration: async (registrationId: string) => {
    const { error } = await supabase
      .from("registrations")
      .update({ status: "approved" })
      .eq("id", registrationId)

    if (error) throw new Error(error.message)
  },

  rejectRegistration: async (registrationId: string) => {
    const { error } = await supabase
      .from("registrations")
      .update({ status: "rejected" })
      .eq("id", registrationId)

    if (error) throw new Error(error.message)
  },
}

// ─── Ratings ──────────────────────────────────────────────────────────────────
export const ratingAPI = {
  createRating: async (eventId: string, score: number, comment: string, studentId: string) => {
    const { data, error } = await supabase
      .from("ratings")
      .insert({ event_id: eventId, student_id: studentId, score, comment })
      .select()
      .single()

    if (error) throw new Error(error.message)
    return data
  },
}

// ─── Chat ─────────────────────────────────────────────────────────────────────
export const chatAPI = {
  getMessages: async (eventId: string) => {
    if (isDemoMode()) {
      return demoChatMessages.filter((m) => m.event_id === eventId)
    }
    const { data, error } = await supabase
      .from("chat_messages")
      .select("*, user:profiles(full_name, role)")
      .eq("event_id", eventId)
      .order("created_at", { ascending: true })

    if (error) throw new Error(error.message)
    return data || []
  },

  sendMessage: async (eventId: string, userId: string, message: string) => {
    const { data, error } = await supabase
      .from("chat_messages")
      .insert({ event_id: eventId, user_id: userId, message })
      .select()
      .single()

    if (error) throw new Error(error.message)
    return data
  },

  subscribeToMessages: (eventId: string, callback: (msg: any) => void) => {
    const subscription = supabase
      .channel(`chat:${eventId}`)
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "chat_messages",
          filter: `event_id=eq.${eventId}`,
        },
        (payload) => {
          callback(payload.new)
        }
      )
      .subscribe()

    return subscription
  },
}

// ─── Announcements ────────────────────────────────────────────────────────────
export const announcementAPI = {
  getAnnouncements: async () => {
    if (isDemoMode()) {
      return demoAnnouncements
    }
    const { data, error } = await supabase
      .from("announcements")
      .select("*, organizer:profiles(full_name)")
      .order("is_pinned", { ascending: false })
      .order("created_at", { ascending: false })

    if (error) throw new Error(error.message)
    return data || []
  },

  createAnnouncement: async (
    organizerId: string,
    title: string,
    content: string,
    eventId?: string
  ) => {
    const { data, error } = await supabase
      .from("announcements")
      .insert({ organizer_id: organizerId, title, content, event_id: eventId || null })
      .select()
      .single()

    if (error) throw new Error(error.message)
    return data
  },

  deleteAnnouncement: async (id: string) => {
    const { error } = await supabase.from("announcements").delete().eq("id", id)
    if (error) throw new Error(error.message)
  },
}

// ─── Reports ──────────────────────────────────────────────────────────────────
export const reportAPI = {
  getSystemReport: async () => {
    if (isDemoMode()) {
      return demoSystemReport
    }
    const [eventsRes, profilesRes, regsRes, ratingsRes] = await Promise.all([
      supabase.from("events").select("id, status"),
      supabase.from("profiles").select("id, role"),
      supabase.from("registrations").select("id"),
      supabase.from("ratings").select("score"),
    ])

    const events = eventsRes.data || []
    const profiles = profilesRes.data || []
    const regs = regsRes.data || []
    const ratings = ratingsRes.data || []

    const avgRating = ratings.length
      ? (ratings.reduce((sum, r) => sum + r.score, 0) / ratings.length).toFixed(1)
      : "0.0"

    return {
      total_events: events.length,
      approved_events: events.filter((e) => e.status === "approved").length,
      pending_events: events.filter((e) => e.status === "pending").length,
      total_students: profiles.filter((p) => p.role === "student").length,
      total_organizers: profiles.filter((p) => p.role === "organizer").length,
      total_registrations: regs.length,
      average_rating: avgRating,
      total_ratings: ratings.length,
    }
  },

  getPendingEvents: async () => {
    if (isDemoMode()) {
      return { events: demoEvents.filter((e) => e.status === "pending") }
    }
    const { data, error } = await supabase
      .from("events")
      .select("*, organizers(organization_name)")
      .eq("status", "pending")
      .order("created_at", { ascending: false })

    if (error) throw new Error(error.message)
    return { events: data || [] }
  },

  getAllUsers: async () => {
    if (isDemoMode()) {
      return { users: demoUsers }
    }
    const { data, error } = await supabase
      .from("profiles")
      .select("*")
      .order("created_at", { ascending: false })

    if (error) throw new Error(error.message)
    return { users: data || [] }
  },

  getOrganizerReport: async (organizerId: string) => {
    const eventsRes = await supabase
      .from("events")
      .select("id, status, capacity, registered_count")
      .eq("organizer_id", organizerId)

    const events = eventsRes.data || []
    const eventIds = events.map((e) => e.id)

    const regsRes = eventIds.length
      ? await supabase.from("registrations").select("id, attended, event_id").in("event_id", eventIds)
      : { data: [] }

    const regs = regsRes.data || []

    return {
      total_events: events.length,
      approved_events: events.filter((e) => e.status === "approved").length,
      pending_events: events.filter((e) => e.status === "pending").length,
      total_registrations: regs.length,
      total_attendees: regs.filter((r) => r.attended).length,
      capacity_utilization: events.length
        ? Math.round(
            (regs.length / events.reduce((sum, e) => sum + (e.capacity || 0), 0)) * 100
          )
        : 0,
    }
  },
}
