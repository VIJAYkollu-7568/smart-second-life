from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional

from database import Base, engine, SessionLocal
from auth_router import router as auth_router
from seed_users import seed_users

# App
app = FastAPI(
    title="Smart Second Life API",
    description="API for managing second-hand items - give things a second life!",
    version="1.0.0",
)

# CORS - allow all origins
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ─── Database & Auth Setup ───────────────────────────────────────────────────

# Import models to register them with Base
import models  # noqa: F401

# Create all tables
Base.metadata.create_all(bind=engine)

# Include auth router
app.include_router(auth_router)


# Seed default users
def _seed_on_import():
    db = SessionLocal()
    try:
        seed_users(db)
    finally:
        db.close()


_seed_on_import()


# ─── Pydantic Schemas ────────────────────────────────────────────────────────

class GradeRequest(BaseModel):
    product_id: Optional[int] = 1
    image_description: Optional[str] = ""


# ─── Mock Data ───────────────────────────────────────────────────────────────

MOCK_PRODUCTS = [
    {
        "id": 1,
        "name": "Sony WH-1000XM4 Headphones",
        "category": "Electronics",
        "grade": "A",
        "status": "Graded",
        "original_price": 29990,
        "refurb_price": 18990,
        "return_reason": "Changed mind after purchase",
        "image_url": "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=300&h=300&fit=crop",
    },
    {
        "id": 2,
        "name": "Nike Air Max 270",
        "category": "Footwear",
        "grade": "B",
        "status": "Refurbishing",
        "original_price": 12995,
        "refurb_price": 7499,
        "return_reason": "Size did not fit",
        "image_url": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&h=300&fit=crop",
    },
    {
        "id": 3,
        "name": "Samsung Galaxy S23 Ultra",
        "category": "Electronics",
        "grade": "A",
        "status": "Listed",
        "original_price": 124999,
        "refurb_price": 89999,
        "return_reason": "Upgraded to newer model",
        "image_url": "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=300&h=300&fit=crop",
    },
    {
        "id": 4,
        "name": "Levi's 501 Original Jeans",
        "category": "Clothing",
        "grade": "A",
        "status": "Listed",
        "original_price": 4999,
        "refurb_price": 2999,
        "return_reason": "Color different from listing",
        "image_url": "https://images.unsplash.com/photo-1542272604-787c3835535d?w=300&h=300&fit=crop",
    },
    {
        "id": 5,
        "name": "MacBook Air M2",
        "category": "Electronics",
        "grade": "C",
        "status": "Pending Review",
        "original_price": 114900,
        "refurb_price": 74900,
        "return_reason": "Performance not as expected",
        "image_url": "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=300&h=300&fit=crop",
    },
    {
        "id": 6,
        "name": "Dyson V15 Detect Vacuum",
        "category": "Home Appliances",
        "grade": "B",
        "status": "Graded",
        "original_price": 58900,
        "refurb_price": 38900,
        "return_reason": "Too noisy for apartment use",
        "image_url": "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=300&h=300&fit=crop",
    },
    {
        "id": 7,
        "name": "Canon EOS R6 Mark II",
        "category": "Electronics",
        "grade": "D",
        "status": "Recycling",
        "original_price": 175000,
        "refurb_price": 0,
        "return_reason": "Shutter mechanism broken on arrival",
        "image_url": "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=300&h=300&fit=crop",
    },
    {
        "id": 8,
        "name": "Adidas Ultraboost 22",
        "category": "Footwear",
        "grade": "A",
        "status": "Listed",
        "original_price": 16999,
        "refurb_price": 10999,
        "return_reason": "Ordered wrong color",
        "image_url": "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=300&h=300&fit=crop",
    },
    {
        "id": 9,
        "name": "Kindle Paperwhite 2024",
        "category": "Electronics",
        "grade": "B",
        "status": "Refurbishing",
        "original_price": 14999,
        "refurb_price": 9499,
        "return_reason": "Screen had minor light bleed",
        "image_url": "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=300&h=300&fit=crop",
    },
    {
        "id": 10,
        "name": "IKEA MARKUS Office Chair",
        "category": "Furniture",
        "grade": "C",
        "status": "Pending Review",
        "original_price": 15990,
        "refurb_price": 8990,
        "return_reason": "Assembly instructions missing parts",
        "image_url": "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=300&h=300&fit=crop",
    },
]

MOCK_MARKETPLACE = [
    {
        "id": 101,
        "name": "iPhone 14 Pro - Certified Refurbished",
        "category": "Electronics",
        "grade": "A",
        "price": 64999,
        "original_price": 129900,
        "seller": "SmartLife Certified",
        "rating": 4.8,
        "reviews": 342,
        "image_url": "https://images.unsplash.com/photo-1678685888221-cda773a3dcdb?w=300&h=300&fit=crop",
    },
    {
        "id": 102,
        "name": "Samsung Galaxy Watch 5 Pro",
        "category": "Electronics",
        "grade": "A",
        "price": 18999,
        "original_price": 44999,
        "seller": "SmartLife Certified",
        "rating": 4.6,
        "reviews": 128,
        "image_url": "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=300&h=300&fit=crop",
    },
    {
        "id": 103,
        "name": "Nike Pegasus 40 Running Shoes",
        "category": "Footwear",
        "grade": "B",
        "price": 5999,
        "original_price": 11495,
        "seller": "GreenStep Store",
        "rating": 4.4,
        "reviews": 89,
        "image_url": "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=300&h=300&fit=crop",
    },
    {
        "id": 104,
        "name": "iPad Air 5th Gen 256GB",
        "category": "Electronics",
        "grade": "A",
        "price": 44999,
        "original_price": 74900,
        "seller": "SmartLife Certified",
        "rating": 4.9,
        "reviews": 567,
        "image_url": "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=300&h=300&fit=crop",
    },
    {
        "id": 105,
        "name": "The North Face Thermoball Jacket",
        "category": "Clothing",
        "grade": "A",
        "price": 8999,
        "original_price": 18999,
        "seller": "EcoWear Hub",
        "rating": 4.5,
        "reviews": 73,
        "image_url": "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=300&h=300&fit=crop",
    },
    {
        "id": 106,
        "name": "Bose QuietComfort Ultra Earbuds",
        "category": "Electronics",
        "grade": "B",
        "price": 16999,
        "original_price": 32900,
        "seller": "SmartLife Certified",
        "rating": 4.7,
        "reviews": 211,
        "image_url": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=300&fit=crop",
    },
    {
        "id": 107,
        "name": "Instant Pot Duo 7-in-1 Cooker",
        "category": "Home Appliances",
        "grade": "A",
        "price": 4999,
        "original_price": 9999,
        "seller": "HomeAgain",
        "rating": 4.6,
        "reviews": 445,
        "image_url": "https://images.unsplash.com/photo-1585659722983-3a675dabf23d?w=300&h=300&fit=crop",
    },
    {
        "id": 108,
        "name": "Lululemon Align Leggings",
        "category": "Clothing",
        "grade": "A",
        "price": 4499,
        "original_price": 8999,
        "seller": "EcoWear Hub",
        "rating": 4.8,
        "reviews": 156,
        "image_url": "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=300&h=300&fit=crop",
    },
    {
        "id": 109,
        "name": "Nintendo Switch OLED Edition",
        "category": "Electronics",
        "grade": "B",
        "price": 22999,
        "original_price": 34999,
        "seller": "SmartLife Certified",
        "rating": 4.7,
        "reviews": 289,
        "image_url": "https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?w=300&h=300&fit=crop",
    },
    {
        "id": 110,
        "name": "Dyson Airwrap Complete Long",
        "category": "Electronics",
        "grade": "A",
        "price": 32999,
        "original_price": 53900,
        "seller": "SmartLife Certified",
        "rating": 4.9,
        "reviews": 678,
        "image_url": "https://images.unsplash.com/photo-1522338242992-e1a54906a8da?w=300&h=300&fit=crop",
    },
    {
        "id": 111,
        "name": "Herman Miller Aeron Chair",
        "category": "Furniture",
        "grade": "B",
        "price": 62999,
        "original_price": 134900,
        "seller": "OfficeRenew",
        "rating": 4.5,
        "reviews": 92,
        "image_url": "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=300&h=300&fit=crop",
    },
    {
        "id": 112,
        "name": "Vitamix Explorian E310 Blender",
        "category": "Home Appliances",
        "grade": "A",
        "price": 24999,
        "original_price": 45990,
        "seller": "HomeAgain",
        "rating": 4.6,
        "reviews": 334,
        "image_url": "https://images.unsplash.com/photo-1570222094114-d054a817e56b?w=300&h=300&fit=crop",
    },
]

MOCK_CREDITS = {
    "user_id": 1,
    "username": "vijay_kumar",
    "balance": 350,
    "tier": "Silver",
    "lifetime_earned": 1280,
    "lifetime_redeemed": 930,
    "next_tier": "Gold",
    "next_tier_at": 500,
    "history": [
        {
            "id": 1,
            "type": "earned",
            "amount": 120,
            "description": "Sony WH-1000XM4 return — Grade A",
            "date": "2026-06-12T14:30:00",
        },
        {
            "id": 2,
            "type": "earned",
            "amount": 80,
            "description": "Nike Air Max 270 return — Grade B",
            "date": "2026-06-10T09:15:00",
        },
        {
            "id": 3,
            "type": "redeemed",
            "amount": -200,
            "description": "Redeemed: ₹500 Amazon voucher",
            "date": "2026-06-08T16:45:00",
        },
        {
            "id": 4,
            "type": "earned",
            "amount": 150,
            "description": "Samsung Galaxy S23 return — Grade A",
            "date": "2026-06-05T11:20:00",
        },
        {
            "id": 5,
            "type": "bonus",
            "amount": 200,
            "description": "Milestone bonus: 5 sustainable returns",
            "date": "2026-06-01T09:00:00",
        },
    ],
}

MOCK_ANALYTICS = {
    "total_returns": 2840,
    "revenue_recovered": 1240000,
    "co2_saved": 18400,
    "credits_issued": 94200,
    "category_data": [
        {"category": "Electronics", "returns": 980, "revenue": 520000},
        {"category": "Clothing", "returns": 640, "revenue": 185000},
        {"category": "Home Appliances", "returns": 450, "revenue": 210000},
        {"category": "Footwear", "returns": 420, "revenue": 145000},
        {"category": "Furniture", "returns": 350, "revenue": 180000},
    ],
    "monthly_data": [
        {"month": "Jan", "returns": 180, "revenue": 78000, "co2_saved": 1200},
        {"month": "Feb", "returns": 210, "revenue": 92000, "co2_saved": 1400},
        {"month": "Mar", "returns": 245, "revenue": 108000, "co2_saved": 1600},
        {"month": "Apr", "returns": 278, "revenue": 118000, "co2_saved": 1800},
        {"month": "May", "returns": 312, "revenue": 134000, "co2_saved": 2100},
        {"month": "Jun", "returns": 356, "revenue": 152000, "co2_saved": 2400},
        {"month": "Jul", "returns": 198, "revenue": 86000, "co2_saved": 1300},
        {"month": "Aug", "returns": 230, "revenue": 98000, "co2_saved": 1500},
        {"month": "Sep", "returns": 195, "revenue": 84000, "co2_saved": 1250},
        {"month": "Oct", "returns": 220, "revenue": 96000, "co2_saved": 1450},
        {"month": "Nov", "returns": 268, "revenue": 114000, "co2_saved": 1750},
        {"month": "Dec", "returns": 348, "revenue": 148000, "co2_saved": 2300},
    ],
}


# ─── Endpoints ───────────────────────────────────────────────────────────────

@app.get("/")
def read_root():
    return {"message": "Welcome to Smart Second Life API", "version": "1.0.0"}


@app.get("/api/health")
def health_check():
    return {"status": "healthy"}


@app.get("/api/products")
def get_products():
    """Returns 10 returned products with grading info."""
    return MOCK_PRODUCTS


@app.post("/api/grade")
def grade_product(request: GradeRequest):
    """
    Accepts product_id and image_description.
    Returns fixed high-quality grading result.
    """
    return {
        "product_id": request.product_id,
        "grade": "A",
        "confidence": 92,
        "disposition": "resell",
        "estimated_price": 4500,
        "condition_notes": "Minor scratches on surface, all functions working perfectly",
        "environmental_impact": "Saves 2.3kg CO2",
    }


@app.get("/api/marketplace")
def get_marketplace():
    """Returns 12 refurbished products available for purchase."""
    return MOCK_MARKETPLACE


@app.get("/api/credits/balance")
def get_credits_balance():
    """Returns user credits balance, tier, and transaction history."""
    return MOCK_CREDITS


@app.get("/api/analytics/dashboard")
def get_analytics_dashboard():
    """Returns KPIs and chart data for the analytics dashboard."""
    return MOCK_ANALYTICS


# ─── Cart Endpoints ──────────────────────────────────────────────────────────

@app.get("/api/cart")
def get_cart():
    return {"items": CART, "total": sum(item["price"] for item in CART)}


@app.post("/api/cart/add")
def add_to_cart(item: CartItem):
    cart_item = {"product_id": item.product_id, "name": item.name, "price": item.price, "image_url": item.image_url}
    CART.append(cart_item)
    return {"message": f"{item.name} added to cart", "cart_count": len(CART)}


@app.delete("/api/cart/{product_id}")
def remove_from_cart(product_id: int):
    global CART
    CART = [i for i in CART if i["product_id"] != product_id]
    return {"message": "Item removed", "cart_count": len(CART)}


# ─── Listing Endpoints ───────────────────────────────────────────────────────

@app.post("/api/listings/add")
def add_listing(item: ListProductRequest):
    listing = {
        "id": 200 + len(USER_LISTINGS) + 1,
        "name": item.name,
        "category": item.category,
        "grade": item.grade,
        "price": item.price,
        "original_price": round(item.price * 1.8),
        "seller": "You",
        "rating": 0,
        "reviews": 0,
        "image_url": item.image_url or "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&h=300&fit=crop",
        "condition_notes": item.condition_notes,
        "status": "Listed",
        "date": "2026-06-15",
    }
    USER_LISTINGS.append(listing)
    MOCK_MARKETPLACE.append(listing)
    return {"message": f"{item.name} listed on marketplace!", "listing": listing}


@app.get("/api/listings/mine")
def get_my_listings():
    return USER_LISTINGS


# ─── Admin Endpoints ─────────────────────────────────────────────────────────

@app.get("/api/admin/all-listings")
def admin_get_all_listings():
    """Admin: get all marketplace listings."""
    return MOCK_MARKETPLACE


@app.delete("/api/admin/listings/{listing_id}")
def admin_remove_listing(listing_id: int):
    """Admin: remove a listing from marketplace."""
    global MOCK_MARKETPLACE, USER_LISTINGS
    MOCK_MARKETPLACE = [p for p in MOCK_MARKETPLACE if p["id"] != listing_id]
    USER_LISTINGS = [p for p in USER_LISTINGS if p["id"] != listing_id]
    return {"message": f"Listing {listing_id} removed successfully"}
