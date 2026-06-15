"""
Seed script to pre-create admin and demo users.
Run automatically on app startup if users table is empty.
"""

from sqlalchemy.orm import Session
from models import User
from auth import hash_password


def seed_users(db: Session):
    """Create default users if they don't already exist."""
    # Check if users already seeded
    if db.query(User).first() is not None:
        return

    users = [
        # Admin user
        User(
            name="Admin",
            email="admin@secondlife.com",
            password_hash=hash_password("Admin@123"),
            role="admin",
            is_active=True,
            green_credits=5000,
            total_purchases=42,
        ),
        # Demo user 1
        User(
            name="Priya Sharma",
            email="user1@test.com",
            password_hash=hash_password("User@123"),
            role="user",
            is_active=True,
            green_credits=350,
            total_purchases=8,
        ),
        # Demo user 2
        User(
            name="Rahul Verma",
            email="user2@test.com",
            password_hash=hash_password("User@123"),
            role="user",
            is_active=True,
            green_credits=720,
            total_purchases=15,
        ),
        # Demo user 3
        User(
            name="Ananya Patel",
            email="user3@test.com",
            password_hash=hash_password("User@123"),
            role="user",
            is_active=True,
            green_credits=180,
            total_purchases=3,
        ),
    ]

    for user in users:
        db.add(user)

    db.commit()
    print("✓ Seeded 4 users (1 admin + 3 demo users)")
