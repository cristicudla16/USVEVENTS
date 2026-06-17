from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from schemas import RatingCreate
from services.rating_service import RatingService
from auth import decode_token

router = APIRouter(prefix="/api/ratings", tags=["ratings"])
security = HTTPBearer()
rating_service = RatingService()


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
def create_rating(
    rating_data: RatingCreate,
    current_user: dict = Depends(get_current_user)
):
    """Create a rating for an attended event."""
    if current_user.get("role") != "student":
        raise HTTPException(status_code=403, detail="Student access required")
    
    result = rating_service.create_rating(rating_data, current_user["sub"])
    if not result["success"]:
        raise HTTPException(status_code=400, detail=result["error"])
    return result


@router.get("/event/{event_id}", response_model=dict)
def get_event_ratings(event_id: str):
    """Get all ratings for an event."""
    result = rating_service.get_event_ratings(event_id)
    if not result["success"]:
        raise HTTPException(status_code=400, detail=result["error"])
    return result


@router.put("/{rating_id}", response_model=dict)
def update_rating(
    rating_id: str,
    score: int,
    comment: str = None,
    current_user: dict = Depends(get_current_user)
):
    """Update a rating."""
    if current_user.get("role") != "student":
        raise HTTPException(status_code=403, detail="Student access required")
    
    result = rating_service.update_rating(rating_id, score, comment, current_user["sub"])
    if not result["success"]:
        raise HTTPException(status_code=400, detail=result["error"])
    return result
