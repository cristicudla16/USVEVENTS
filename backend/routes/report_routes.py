from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from services.report_service import ReportService
from auth import decode_token

router = APIRouter(prefix="/api/reports", tags=["reports"])
security = HTTPBearer()
report_service = ReportService()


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


@router.get("/organizer", response_model=dict)
def get_organizer_report(current_user: dict = Depends(get_current_user)):
    """Get organizer report."""
    if current_user.get("role") != "organizer":
        raise HTTPException(status_code=403, detail="Organizer access required")
    
    result = report_service.get_organizer_report(current_user["sub"])
    if not result["success"]:
        raise HTTPException(status_code=400, detail=result["error"])
    return result


@router.get("/event/{event_id}", response_model=dict)
def get_event_report(
    event_id: str,
    current_user: dict = Depends(get_current_user)
):
    """Get event report."""
    if current_user.get("role") not in ["organizer", "admin"]:
        raise HTTPException(status_code=403, detail="Organizer access required")
    
    result = report_service.get_event_report(event_id)
    if not result["success"]:
        raise HTTPException(status_code=400, detail=result["error"])
    return result


@router.get("/system", response_model=dict)
def get_system_report(current_user: dict = Depends(get_current_user)):
    """Get system-wide report (admin only)."""
    if current_user.get("role") != "admin":
        raise HTTPException(status_code=403, detail="Admin access required")
    
    result = report_service.get_admin_system_report()
    if not result["success"]:
        raise HTTPException(status_code=400, detail=result["error"])
    return result
