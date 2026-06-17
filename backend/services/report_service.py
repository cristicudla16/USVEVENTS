from database import get_supabase
from typing import Optional


class ReportService:
    """Service for generating reports and analytics."""
    
    def __init__(self):
        self.supabase = get_supabase()
    
    def get_organizer_report(self, organizer_id: str) -> dict:
        """Get comprehensive report for an organizer."""
        try:
            # Get all events for organizer
            events = self.supabase.table("events").select("id, title, capacity, status").eq(
                "organizer_id", organizer_id
            ).execute()
            
            total_events = len(events.data) if events.data else 0
            approved_events = len([e for e in (events.data or []) if e["status"] == "approved"])
            
            # Calculate total attendees
            total_attendees = 0
            for event in (events.data or []):
                registrations = self.supabase.table("registrations").select(
                    "id", count="exact"
                ).eq("event_id", event["id"]).execute()
                total_attendees += len(registrations.data) if registrations.data else 0
            
            # Calculate average capacity utilization
            capacity_utilization = 0
            if total_events > 0:
                total_capacity = sum(e["capacity"] for e in (events.data or []))
                if total_capacity > 0:
                    capacity_utilization = (total_attendees / total_capacity) * 100
            
            return {
                "success": True,
                "total_events": total_events,
                "approved_events": approved_events,
                "total_attendees": total_attendees,
                "capacity_utilization": round(capacity_utilization, 1),
            }
        except Exception as e:
            return {"success": False, "error": str(e)}
    
    def get_event_report(self, event_id: str) -> dict:
        """Get detailed report for a specific event."""
        try:
            # Get event details
            event = self.supabase.table("events").select(
                "title, capacity, event_date"
            ).eq("id", event_id).execute()
            
            if not event.data:
                return {"success": False, "error": "Event not found"}
            
            event_data = event.data[0]
            
            # Get registrations
            registrations = self.supabase.table("registrations").select(
                "id, attended"
            ).eq("event_id", event_id).execute()
            
            total_registered = len(registrations.data) if registrations.data else 0
            attended_count = len([r for r in (registrations.data or []) if r["attended"]])
            
            # Get ratings
            ratings = self.supabase.table("ratings").select(
                "score"
            ).eq("event_id", event_id).execute()
            
            average_rating = 0
            if ratings.data:
                total_score = sum(r["score"] for r in ratings.data)
                average_rating = total_score / len(ratings.data)
            
            attendance_rate = 0
            if total_registered > 0:
                attendance_rate = (attended_count / total_registered) * 100
            
            capacity_utilization = 0
            if event_data["capacity"] > 0:
                capacity_utilization = (total_registered / event_data["capacity"]) * 100
            
            return {
                "success": True,
                "event_title": event_data["title"],
                "total_capacity": event_data["capacity"],
                "total_registered": total_registered,
                "attended_count": attended_count,
                "attendance_rate": round(attendance_rate, 1),
                "capacity_utilization": round(capacity_utilization, 1),
                "average_rating": round(average_rating, 1),
                "total_ratings": len(ratings.data) if ratings.data else 0,
            }
        except Exception as e:
            return {"success": False, "error": str(e)}
    
    def get_admin_system_report(self) -> dict:
        """Get system-wide report for admins."""
        try:
            # Count users by role
            students = self.supabase.table("profiles").select(
                "id", count="exact"
            ).eq("role", "student").execute()
            
            organizers = self.supabase.table("profiles").select(
                "id", count="exact"
            ).eq("role", "organizer").execute()
            
            # Count events
            total_events = self.supabase.table("events").select(
                "id", count="exact"
            ).execute()
            
            approved_events = self.supabase.table("events").select(
                "id", count="exact"
            ).eq("status", "approved").execute()
            
            # Count registrations
            total_registrations = self.supabase.table("registrations").select(
                "id", count="exact"
            ).execute()
            
            # Get average rating
            ratings = self.supabase.table("ratings").select("score").execute()
            average_rating = 0
            if ratings.data:
                total_score = sum(r["score"] for r in ratings.data)
                average_rating = total_score / len(ratings.data)
            
            return {
                "success": True,
                "total_students": len(students.data) if students.data else 0,
                "total_organizers": len(organizers.data) if organizers.data else 0,
                "total_events": len(total_events.data) if total_events.data else 0,
                "approved_events": len(approved_events.data) if approved_events.data else 0,
                "pending_events": (len(total_events.data) if total_events.data else 0) - (len(approved_events.data) if approved_events.data else 0),
                "total_registrations": len(total_registrations.data) if total_registrations.data else 0,
                "average_rating": round(average_rating, 1),
                "total_ratings": len(ratings.data) if ratings.data else 0,
            }
        except Exception as e:
            return {"success": False, "error": str(e)}
