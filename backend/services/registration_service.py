from database import get_supabase


class RegistrationService:
    """Service for event registration operations."""
    
    def __init__(self):
        self.supabase = get_supabase()
    
    def register_student(self, event_id: str, student_id: str) -> dict:
        """Register a student for an event."""
        try:
            # Check if already registered
            existing = self.supabase.table("registrations").select("id").eq(
                "event_id", event_id
            ).eq("student_id", student_id).execute()
            
            if existing.data:
                return {"success": False, "error": "Already registered"}
            
            # Check capacity
            event = self.supabase.table("events").select(
                "capacity"
            ).eq("id", event_id).execute()
            
            if not event.data:
                return {"success": False, "error": "Event not found"}
            
            registered = self.supabase.table("registrations").select(
                "id", count="exact"
            ).eq("event_id", event_id).execute()
            
            if len(registered.data) >= event.data[0]["capacity"]:
                return {"success": False, "error": "Event is full"}
            
            # Register student
            result = self.supabase.table("registrations").insert({
                "event_id": event_id,
                "student_id": student_id,
                "status": "confirmed"
            }).execute()
            
            if result.data:
                return {"success": True, "registration_id": result.data[0]["id"]}
            return {"success": False, "error": "Registration failed"}
        except Exception as e:
            return {"success": False, "error": str(e)}
    
    def unregister_student(self, event_id: str, student_id: str) -> dict:
        """Unregister a student from an event."""
        try:
            self.supabase.table("registrations").delete().eq(
                "event_id", event_id
            ).eq("student_id", student_id).execute()
            
            return {"success": True, "message": "Unregistered successfully"}
        except Exception as e:
            return {"success": False, "error": str(e)}
    
    def get_student_registrations(self, student_id: str) -> dict:
        """Get all registrations for a student."""
        try:
            result = self.supabase.table("registrations").select(
                "*, events(title, event_date, location, organizers(full_name))"
            ).eq("student_id", student_id).execute()
            
            return {"success": True, "registrations": result.data}
        except Exception as e:
            return {"success": False, "error": str(e)}
    
    def get_event_registrations(self, event_id: str) -> dict:
        """Get all registrations for an event."""
        try:
            result = self.supabase.table("registrations").select(
                "*, profiles(full_name, email)"
            ).eq("event_id", event_id).execute()
            
            return {"success": True, "registrations": result.data}
        except Exception as e:
            return {"success": False, "error": str(e)}
    
    def mark_attendance(self, registration_id: str) -> dict:
        """Mark student attendance at event."""
        try:
            result = self.supabase.table("registrations").update({
                "attended": True
            }).eq("id", registration_id).execute()
            
            return {"success": True, "message": "Attendance marked"}
        except Exception as e:
            return {"success": False, "error": str(e)}
