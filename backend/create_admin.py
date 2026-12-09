import asyncio
from motor.motor_asyncio import AsyncIOMotorClient
import bcrypt
from app.core.config import settings
from datetime import datetime

async def create_admin_user():
    client = AsyncIOMotorClient(settings.MONGODB_URL)
    db = client[settings.DATABASE_NAME]
    
    email = "admin@quantvision.com"
    password = "adminpassword123"
    
    # Check if user exists
    existing = await db["users"].find_one({"email": email})
    if existing:
        print(f"User {email} already exists.")
        return

    # Direct bcrypt hashing to avoid passlib trapping issues
    salt = bcrypt.gensalt()
    hashed = bcrypt.hashpw(password.encode('utf-8'), salt).decode('utf-8')

    admin_user = {
        "email": email,
        "full_name": "System Administrator",
        "hashed_password": hashed,
        "is_active": True,
        "created_at": datetime.now(),
        "watchlist": ["AAPL", "TSLA", "BTC-USD"]
    }
    
    await db["users"].insert_one(admin_user)
    print(f"✅ Admin user created successfully!")
    print(f"📧 Email: {email}")
    print(f"🔑 Password: {password}")
    
    client.close()

if __name__ == "__main__":
    asyncio.run(create_admin_user())
