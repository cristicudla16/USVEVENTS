from database import get_supabase
from schemas import EventCreate, EventUpdate, EventResponse
from datetime import datetime


class EventService:
    """Service for event management operations."""
    
    def __init__(self):
        self.supabase = get_supabase()
    
    def create_event(self, event_data: EventCreate, organizer_id: str) -> dict:
        """Create a new event."""
        try:
            result = self.supabase.table("events").insert({
                "title": event_data.title,
                "description": event_data.description,
                "category": event_data.category,
                "location": event_data.location,
                "event_date": event_data.event_date.isoformat(),
                "event_time": event_data.event_time,
                "capacity": event_data.capacity,
                "image_url": event_data.image_url,
                "organizer_id": organizer_id,
                "status": "pending"
            }).execute()
            
            if result.data:
                event = result.data[0]
                return {"success": True, "event_id": event["id"]}
            return {"success": False, "error": "Event creation failed"}
        except Exception as e:
            return {"success": False, "error": str(e)}
    
    def get_events(self, category: str = None, location: str = None, limit: int = 50) -> dict:
        """Get all events with optional filters."""
        try:
            query = self.supabase.table("events").select(
                "*, organizers(full_name)"
            ).eq("status", "approved")
            
            if category:
                query = query.eq("category", category)
            if location:
                query = query.eq("location", location)
            
            result = query.limit(limit).execute()
            
            return {
                "success": True,
                "events": result.data,
                "count": len(result.data)
            }
        except Exception as e:
            return {"success": False, "error": str(e)}
    
    def get_event_by_id(self, event_id: str) -> dict:
        """Get event details by ID."""
        try:
            result = self.supabase.table("events").select(
                "*, organizers(full_name, avatar_url)"
            ).eq("id", event_id).execute()
            
            if result.data:
                return {"success": True, "event": result.data[0]}
            return {"success": False, "error": "Event not found"}
        except Exception as e:
            return {"success": False, "error": str(e)}
    
    def update_event(self, event_id: str, event_data: EventUpdate, organizer_id: str) -> dict:
        """Update an event (organizer only)."""
        try:
            # Verify ownership
            event = self.supabase.table("events").select("organizer_id").eq(
                "id", event_id
            ).execute()
            
            if not event.data or event.data[0]["organizer_id"] != organizer_id:
                return {"success": False, "error": "Unauthorized"}
            
            update_dict = event_data.model_dump(exclude_unset=True)
            
            result = self.supabase.table("events").update(
                update_dict
            ).eq("id", event_id).execute()
            
            return {"success": True, "message": "Event updated"}
        except Exception as e:
            return {"success": False, "error": str(e)}
    
    def delete_event(self, event_id: str, organizer_id: str) -> dict:
        """Delete an event (organizer only)."""
        try:
            # Verify ownership
            event = self.supabase.table("events").select("organizer_id").eq(
                "id", event_id
            ).execute()
            
            if not event.data or event.data[0]["organizer_id"] != organizer_id:
                return {"success": False, "error": "Unauthorized"}
            
            self.supabase.table("events").delete().eq("id", event_id).execute()
            return {"success": True, "message": "Event deleted"}
        except Exception as e:
            return {"success": False, "error": str(e)}
    
    def approve_event(self, event_id: str) -> dict:
        """Approve an event (admin only)."""
        try:
            result = self.supabase.table("events").update({
                "status": "approved"
            }).eq("id", event_id).execute()
            
            return {"success": True, "message": "Event approved"}
        except Exception as e:
            return {"success": False, "error": str(e)}
