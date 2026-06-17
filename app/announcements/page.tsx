'use client'

import { useState, useEffect } from 'react'
import { announcementAPI } from '@/lib/api-client'
import { Card } from '@/components/ui/card'
import Link from 'next/link'

export default function AnnouncementsPage() {
  const [announcements, setAnnouncements] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadAnnouncements = async () => {
      try {
        const data = await announcementAPI.getAnnouncements()
        setAnnouncements(data)
      } catch (error) {
        console.error('[v0] Failed to load announcements:', error)
      } finally {
        setLoading(false)
      }
    }

    loadAnnouncements()
  }, [])

  if (loading) {
    return (
      <div className="container mx-auto py-8">
        <div className="text-center">Loading announcements...</div>
      </div>
    )
  }

  return (
    <div className="container mx-auto py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Announcements</h1>
        <p className="text-muted-foreground">Latest updates from organizers</p>
        <div className="mt-4">
          <Link href="/" className="text-primary hover:underline">
            ← Back to Events
          </Link>
        </div>
      </div>

      {announcements.length === 0 ? (
        <Card className="p-8 text-center text-muted-foreground">
          <p>No announcements yet.</p>
        </Card>
      ) : (
        <div className="space-y-4">
          {announcements.map(announcement => (
            <Card key={announcement.id} className="p-6 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    {announcement.is_pinned && (
                      <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded">
                        PINNED
                      </span>
                    )}
                    <span className="text-xs text-muted-foreground">
                      {announcement.event_id ? 'Event Update' : 'General'}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{announcement.title}</h3>
                  <p className="text-muted-foreground mb-3">{announcement.content}</p>
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>by {announcement.organizers?.organization_name || 'Admin'}</span>
                    <span>
                      {new Date(announcement.created_at).toLocaleDateString([], {
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </span>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
