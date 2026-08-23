from pydantic import BaseModel, EmailStr
from typing import Optional

# Auth Schemas
class UserSignup(BaseModel):
    username: str
    email: EmailStr
    branch: str
    password: str

class UserLogin(BaseModel):
    username_or_email: str
    password: str

class ForgotPasswordRequest(BaseModel):
    email: EmailStr

class ResetPasswordSubmit(BaseModel):
    token: str
    new_password: str

class UserResponse(BaseModel):
    id: int
    username: str
    email: str
    branch: str
    is_verified: bool
    contribution_score: int
    trust_score: float

    class Config:
        from_attributes = True

# Community Schemas
class PostCreate(BaseModel):
    author_id: int
    category: str
    title: str
    content: str
    origin: Optional[str] = None
    destination: Optional[str] = None
    vehicle_type: Optional[str] = None
    max_seats: Optional[int] = None
    item_condition: Optional[str] = None
    daily_price: Optional[float] = None

class ReviewCreate(BaseModel):
    from_user_id: int
    to_user_id: int
    rating: float
    comment: Optional[str] = None

class ReportCreate(BaseModel):
    reporter_id: int
    target_type: str
    target_id: int
    reason: str