from pydantic import BaseModel, EmailStr
from typing import Optional
from datetime import datetime


# ==================== AUTH MODELS ====================
class UserRegister(BaseModel):
    email: EmailStr
    password: str
    full_name: str
    role: str  # "student", "organizer", "admin"


class UserLogin(BaseModel):
    email: EmailStr
    password: str


class TokenResponse(BaseModel):
    access_token: str
    token_type: str
    user_id: str
    role: str


class UserProfile(BaseModel):
    id: str
    email: str
    full_name: str
    role: str
    avatar_url: Optional[str]
    created_at: datetime


# ==================== EVENT MODELS ====================
class EventCreate(BaseModel):
    title: str
    description: str
    category: str
    location: str
    event_date: datetime
    event_time: str
    capacity: int
    image_url: Optional[str]


class EventUpdate(BaseModel):
    title: Optional[str]
    description: Optional[str]
    category: Optional[str]
    location: Optional[str]
    event_date: Optional[datetime]
    event_time: Optional[str]
    capacity: Optional[int]
    image_url: Optional[str]
    status: Optional[str]


class EventResponse(BaseModel):
    id: str
    title: str
    description: str
    category: str
    location: str
    event_date: datetime
    event_time: str
    capacity: int
    registered_count: int
    image_url: Optional[str]
    organizer_id: str
    status: str
    created_at: datetime


# ==================== REGISTRATION MODELS ====================
class RegistrationCreate(BaseModel):
    event_id: str


class RegistrationResponse(BaseModel):
    id: str
    student_id: str
    event_id: str
    status: str
    registered_at: datetime
    attended: bool


# ==================== RATING MODELS ====================
class RatingCreate(BaseModel):
    event_id: str
    score: int  # 1-5
    comment: Optional[str]


class RatingResponse(BaseModel):
    id: str
    event_id: str
    student_id: str
    score: int
    comment: Optional[str]
    created_at: datetime


# ==================== REPORT MODELS ====================
class ReportResponse(BaseModel):
    total_events: int
    total_attendees: int
    average_rating: float
    events_by_category: dict
    top_events: list
