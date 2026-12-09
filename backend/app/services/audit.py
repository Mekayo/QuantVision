from datetime import datetime
from typing import List, Dict, Any
from app.db.mongodb import db

class AuditService:
    async def log_event(self, event_type: str, ticker: str, detail: str, status: str = "SUCCESS", user_email: str = None):
        """
        Log a system event to MongoDB.
        """
        log_entry = {
            "timestamp": datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
            "event_type": event_type,
            "ticker": ticker,
            "detail": detail,
            "status": status,
            "user_email": user_email
        }
        try:
            if db.db is not None:
                await db.db["audit_logs"].insert_one(log_entry)
        except Exception as e:
            print(f"Failed to log event to MongoDB: {e}")

    async def get_logs(self, limit: int = 50) -> List[Dict[str, Any]]:
        """
        Retrieve the latest audit logs from MongoDB.
        """
        if db.db is None:
            return []
        
        cursor = db.db["audit_logs"].find().sort("_id", -1).limit(limit)
        logs = await cursor.to_list(length=limit)
        
        for log in logs:
            log["id"] = str(log["_id"])
            del log["_id"]
            
        return logs

audit_service = AuditService()
