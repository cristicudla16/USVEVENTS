from fastapi import APIRouter, Depends, HTTPException, status, Query
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from services.event_scraper_service import EventScraperService
from auth import decode_token

router = APIRouter(prefix="/api/discovery", tags=["discovery"])
security = HTTPBearer()
scraper_service = EventScraperService()


def get_current_user(credentials: HTTPAuthorizationCredentials = Depends(security)) -> dict:
    """Get current authenticated user from JWT token."""
    token = credentials.credentials
    payload = decode_token(token)
    
    if not payload:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid token"
        )
    return payload


@router.post("/scrape-university", response_model=dict)
def scrape_university_calendar(
    university_url: str = Query(...),
    current_user: dict = Depends(get_current_user)
):
    """Scrape events from a university calendar website."""
    if current_user.get("role") not in ["organizer", "admin"]:
        raise HTTPException(status_code=403, detail="Organizer access required")
    
    try:
        events = scraper_service.scrape_university_calendar(university_url)
        return {
            "success": True,
            "events_found": len(events),
            "events": events
        }
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))


@router.post("/extract-from-text", response_model=dict)
def extract_events_from_text(
    text: str = Query(...),
    current_user: dict = Depends(get_current_user)
):
    """Extract structured event data from unstructured text."""
    if current_user.get("role") not in ["organizer", "admin"]:
        raise HTTPException(status_code=403, detail="Organizer access required")
    
    try:
        events = scraper_service.extract_events_from_text(text)
        return {
            "success": True,
            "events_found": len(events),
            "events": events
        }
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))
