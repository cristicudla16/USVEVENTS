from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from schemas import UserRegister, UserLogin, TokenResponse
from services.auth_service import AuthService
from auth import decode_token

router = APIRouter(prefix="/api/auth", tags=["auth"])
security = HTTPBearer()
auth_service = AuthService()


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


@router.post("/register", response_model=dict)
def register(user_data: UserRegister):
    """Register a new user."""
    result = auth_service.register_user(user_data)
    if not result["success"]:
        raise HTTPException(status_code=400, detail=result["error"])
    return result


@router.post("/login", response_model=TokenResponse)
def login(login_data: UserLogin):
    """Login user and return access token."""
    result = auth_service.login_user(login_data)
    if not result["success"]:
        raise HTTPException(status_code=401, detail=result["error"])
    return result


@router.get("/me")
def get_current_profile(current_user: dict = Depends(get_current_user)):
    """Get current user profile."""
    result = auth_service.get_user_profile(current_user["sub"])
    if not result["success"]:
        raise HTTPException(status_code=404, detail=result["error"])
    return result["user"]
