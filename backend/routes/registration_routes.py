from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from schemas import RegistrationCreate
from services.registration_service import RegistrationService
from auth import decode_token

router = APIRouter(prefix="/api/registrations", tags=["registrations"])
security = HTTPBearer()
registration_service = RegistrationService()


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
def register_for_event(
    registration_data: RegistrationCreate,
    current_user: dict = Depends(get_current_user)
):
    """Register a student for an event."""
    if current_user.get("role") != "student":
        raise HTTPException(status_code=403, detail="Student access required")
    
    result = registration_service.register_student(
        registration_data.event_id,
        current_user["sub"]
    )
    if not result["success"]:
        raise HTTPException(status_code=400, detail=result["error"])
    return result


@router.delete("/{event_id}", response_model=dict)
def unregister_from_event(event_id: str, current_user: dict = Depends(get_current_user)):
    """Unregister a student from an event."""
    if current_user.get("role") != "student":
        raise HTTPException(status_code=403, detail="Student access required")
    
    result = registration_service.unregister_student(event_id, current_user["sub"])
    if not result["success"]:
        raise HTTPException(status_code=400, detail=result["error"])
    return result


@router.get("/my", response_model=dict)
def get_my_registrations(current_user: dict = Depends(get_current_user)):
    """Get current student's registrations."""
    if current_user.get("role") != "student":
        raise HTTPException(status_code=403, detail="Student access required")
    
    result = registration_service.get_student_registrations(current_user["sub"])
    if not result["success"]:
        raise HTTPException(status_code=400, detail=result["error"])
    return result


@router.get("/event/{event_id}", response_model=dict)
def get_event_registrations(
    event_id: str,
    current_user: dict = Depends(get_current_user)
):
    """Get all registrations for an event (organizer only)."""
    if current_user.get("role") not in ["organizer", "admin"]:
        raise HTTPException(status_code=403, detail="Organizer access required")
    
    result = registration_service.get_event_registrations(event_id)
    if not result["success"]:
        raise HTTPException(status_code=400, detail=result["error"])
    return result


@router.patch("/{registration_id}/attendance", response_model=dict)
def mark_attendance(
    registration_id: str,
    current_user: dict = Depends(get_current_user)
):
    """Mark student attendance (organizer only)."""
    if current_user.get("role") not in ["organizer", "admin"]:
        raise HTTPException(status_code=403, detail="Organizer access required")
    
    result = registration_service.mark_attendance(registration_id)
    if not result["success"]:
        raise HTTPException(status_code=400, detail=result["error"])
    return result
