from motor.motor_asyncio import AsyncIOMotorClient
from app.core.config import settings
import asyncio

class MongoDB:
    client: AsyncIOMotorClient = None
    db = None

db = MongoDB()

async def connect_to_mongo():
    # Set a 5 second selection timeout so it doesn't hang forever
    db.client = AsyncIOMotorClient(
        settings.MONGODB_URL,
        serverSelectionTimeoutMS=5000
    )
    db.db = db.client[settings.DATABASE_NAME]
    
    # Explicitly ping the database to verify connection
    try:
        await db.db.command('ping')
        print(f"✅ Successfully connected to MongoDB: {settings.DATABASE_NAME}")
    except Exception as e:
        print(f"❌ Failed to connect to MongoDB: {str(e)}")
        # We don't raise here to allow the server to start, 
        # but subsequent DB calls will fail with clear errors.

async def close_mongo_connection():
    if db.client:
        db.client.close()
        print("MongoDB connection closed")

async def get_database():
    return db.db
