from fastapi import APIRouter, Depends, HTTPException, status, Query
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from schemas import EventCreate, EventUpdate, EventResponse
from services.event_service import EventService
from auth import decode_token

router = APIRouter(prefix="/api/events", tags=["events"])
security = HTTPBearer()
event_service = EventService()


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


@router.post("/", response_model=dict)
def create_event(event_data: EventCreate, current_user: dict = Depends(get_current_user)):
    """Create a new event (organizer only)."""
    if current_user.get("role") != "organizer":
        raise HTTPException(status_code=403, detail="Organizer access required")
    
    result = event_service.create_event(event_data, current_user["sub"])
    if not result["success"]:
        raise HTTPException(status_code=400, detail=result["error"])
    return result


@router.get("/", response_model=dict)
def get_events(
    category: str = Query(None),
    location: str = Query(None),
    limit: int = Query(50)
):
    """Get all approved events with optional filters."""
    result = event_service.get_events(category, location, limit)
    if not result["success"]:
        raise HTTPException(status_code=400, detail=result["error"])
    return result


@router.get("/{event_id}", response_model=dict)
def get_event(event_id: str):
    """Get event details by ID."""
    result = event_service.get_event_by_id(event_id)
    if not result["success"]:
        raise HTTPException(status_code=404, detail=result["error"])
    return result


@router.put("/{event_id}", response_model=dict)
def update_event(
    event_id: str,
    event_data: EventUpdate,
    current_user: dict = Depends(get_current_user)
):
    """Update an event (organizer only)."""
    if current_user.get("role") != "organizer":
        raise HTTPException(status_code=403, detail="Organizer access required")
    
    result = event_service.update_event(event_id, event_data, current_user["sub"])
    if not result["success"]:
        raise HTTPException(status_code=400, detail=result["error"])
    return result


@router.delete("/{event_id}", response_model=dict)
def delete_event(event_id: str, current_user: dict = Depends(get_current_user)):
    """Delete an event (organizer only)."""
    if current_user.get("role") != "organizer":
        raise HTTPException(status_code=403, detail="Organizer access required")
    
    result = event_service.delete_event(event_id, current_user["sub"])
    if not result["success"]:
        raise HTTPException(status_code=400, detail=result["error"])
    return result


@router.patch("/{event_id}/approve", response_model=dict)
def approve_event(event_id: str, current_user: dict = Depends(get_current_user)):
    """Approve an event (admin only)."""
    if current_user.get("role") != "admin":
        raise HTTPException(status_code=403, detail="Admin access required")
    
    result = event_service.approve_event(event_id)
    if not result["success"]:
        raise HTTPException(status_code=400, detail=result["error"])
    return result
