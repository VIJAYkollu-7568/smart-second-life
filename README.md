# 🌱 Smart Second Life

AI-powered sustainable commerce platform that transforms product returns into a circular economy.

## Features

- **AI Quality Grading** — Upload product images, describe condition, get instant AI grade (A/B/C/D)
- **Smart Marketplace** — Buy & sell certified refurbished products
- **Green Credits** — Earn sustainability credits for responsible returns
- **Admin Dashboard** — Full analytics, user management, listing control
- **JWT Authentication** — Secure login/signup with role-based access

## Tech Stack

**Frontend:** React 18 + Vite + TailwindCSS + Framer Motion + Recharts + Zustand  
**Backend:** FastAPI + SQLAlchemy + JWT (python-jose + bcrypt)

## Getting Started

### Backend
```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
```
Runs on http://localhost:8000

### Frontend
```bash
cd frontend
npm install
npm run dev
```
Runs on http://localhost:5173

## Demo Accounts

| Email | Password | Role |
|-------|----------|------|
| admin@secondlife.com | Admin@123 | Admin |
| user1@test.com | User@123 | User |
| user2@test.com | User@123 | User |
| user3@test.com | User@123 | User |
