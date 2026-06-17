from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from services.qrcode_service import QRCodeService
from services.report_service import ReportService
from auth import decode_token

router = APIRouter(prefix="/api/qrcode", tags=["qrcode"])
security = HTTPBearer()
qrcode_service = QRCodeService()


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


@router.get("/{event_id}", response_model=dict)
def get_event_qr(event_id: str):
    """Generate QR code for event attendance."""
    try:
        qr_code = qrcode_service.generate_event_qr(event_id)
        return {"success": True, "qr_code": qr_code}
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))
