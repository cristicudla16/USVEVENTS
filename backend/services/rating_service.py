from database import get_supabase
from schemas import RatingCreate


class RatingService:
    """Service for event ratings."""
    
    def __init__(self):
        self.supabase = get_supabase()
    
    def create_rating(self, rating_data: RatingCreate, student_id: str) -> dict:
        """Create a rating for an event."""
        try:
            # Verify student attended the event
            registration = self.supabase.table("registrations").select("id").eq(
                "event_id", rating_data.event_id
            ).eq("student_id", student_id).eq("attended", True).execute()
            
            if not registration.data:
                return {"success": False, "error": "Must attend event to rate"}
            
            # Check if already rated
            existing = self.supabase.table("ratings").select("id").eq(
                "event_id", rating_data.event_id
            ).eq("student_id", student_id).execute()
            
            if existing.data:
                return {"success": False, "error": "Already rated this event"}
            
            # Create rating
            result = self.supabase.table("ratings").insert({
                "event_id": rating_data.event_id,
                "student_id": student_id,
                "score": rating_data.score,
                "comment": rating_data.comment
            }).execute()
            
            if result.data:
                return {"success": True, "rating_id": result.data[0]["id"]}
            return {"success": False, "error": "Rating creation failed"}
        except Exception as e:
            return {"success": False, "error": str(e)}
    
    def get_event_ratings(self, event_id: str) -> dict:
        """Get all ratings for an event."""
        try:
            result = self.supabase.table("ratings").select(
                "*, profiles(full_name, avatar_url)"
            ).eq("event_id", event_id).execute()
            
            average_score = 0
            if result.data:
                total = sum(r["score"] for r in result.data)
                average_score = total / len(result.data)
            
            return {
                "success": True,
                "ratings": result.data,
                "average_score": round(average_score, 1)
            }
        except Exception as e:
            return {"success": False, "error": str(e)}
    
    def update_rating(self, rating_id: str, score: int, comment: str, student_id: str) -> dict:
        """Update a rating."""
        try:
            # Verify ownership
            rating = self.supabase.table("ratings").select("student_id").eq(
                "id", rating_id
            ).execute()
            
            if not rating.data or rating.data[0]["student_id"] != student_id:
                return {"success": False, "error": "Unauthorized"}
            
            self.supabase.table("ratings").update({
                "score": score,
                "comment": comment
            }).eq("id", rating_id).execute()
            
            return {"success": True, "message": "Rating updated"}
        except Exception as e:
            return {"success": False, "error": str(e)}
