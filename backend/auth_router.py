from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from pydantic import BaseModel, EmailStr
from typing import Optional

from database import get_db
from models import User
from auth import (
    hash_password,
    verify_password,
    create_access_token,
    get_current_user_token,
)

router = APIRouter(prefix="/api/auth", tags=["Authentication"])


# ─── Schemas ─────────────────────────────────────────────────────────────────

class RegisterRequest(BaseModel):
    name: str
    email: str
    password: str


class LoginRequest(BaseModel):
    email: str
    password: str


class UserResponse(BaseModel):
    id: str
    name: str
    email: str
    role: str
    is_active: bool
    green_credits: int
    total_purchases: int
    created_at: str

    class Config:
        from_attributes = True


class AuthResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserResponse


# ─── Helper ──────────────────────────────────────────────────────────────────

def user_to_response(user: User) -> dict:
    return {
        "id": user.id,
        "name": user.name,
        "email": user.email,
        "role": user.role,
        "is_active": user.is_active,
        "green_credits": user.green_credits,
        "total_purchases": user.total_purchases,
        "created_at": user.created_at.isoformat() if user.created_at else "",
    }


def get_current_user(
    payload: dict = Depends(get_current_user_token),
    db: Session = Depends(get_db),
) -> User:
    """Dependency that returns the current authenticated user."""
    user_id = payload.get("sub")
    if not user_id:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid token payload",
        )
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="User not found",
        )
    if not user.is_active:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="User account is deactivated",
        )
    return user


# ─── Endpoints ───────────────────────────────────────────────────────────────

@router.post("/register", response_model=AuthResponse)
def register(request: RegisterRequest, db: Session = Depends(get_db)):
    """Register a new user. Returns JWT token + user info."""
    # Check if email already exists
    existing = db.query(User).filter(User.email == request.email).first()
    if existing:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Email already registered",
        )

    # Create user
    user = User(
        name=request.name,
        email=request.email,
        password_hash=hash_password(request.password),
        role="user",
    )
    db.add(user)
    db.commit()
    db.refresh(user)

    # Generate token
    token = create_access_token(data={"sub": user.id, "email": user.email, "role": user.role})

    return {
        "access_token": token,
        "token_type": "bearer",
        "user": user_to_response(user),
    }


@router.post("/login", response_model=AuthResponse)
def login(request: LoginRequest, db: Session = Depends(get_db)):
    """Login with email and password. Returns JWT token + user role + user info."""
    user = db.query(User).filter(User.email == request.email).first()
    if not user or not verify_password(request.password, user.password_hash):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password",
        )
    if not user.is_active:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="User account is deactivated",
        )

    # Generate token
    token = create_access_token(data={"sub": user.id, "email": user.email, "role": user.role})

    return {
        "access_token": token,
        "token_type": "bearer",
        "user": user_to_response(user),
    }


@router.get("/me")
def get_me(current_user: User = Depends(get_current_user)):
    """Get current authenticated user profile. Requires Bearer token."""
    return user_to_response(current_user)


@router.post("/logout")
def logout():
    """
    Logout endpoint. JWT is stateless so the frontend handles
    token removal. This endpoint confirms the action.
    """
    return {"message": "Logged out successfully"}
