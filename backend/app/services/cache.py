from datetime import datetime, timedelta
from typing import Dict, Any, Optional
import threading

class CacheService:
    def __init__(self):
        self._cache: Dict[str, Dict[str, Any]] = {}
        self._lock = threading.Lock()

    def get(self, key: str) -> Optional[Any]:
        with self._lock:
            if key not in self._cache:
                return None
            
            entry = self._cache[key]
            if datetime.now() > entry["expiry"]:
                del self._cache[key]
                return None
            
            return entry["data"]

    def set(self, key: str, data: Any, ttl_seconds: int = 3600):
        with self._lock:
            self._cache[key] = {
                "data": data,
                "expiry": datetime.now() + timedelta(seconds=ttl_seconds)
            }

    def clear(self):
        with self._lock:
            self._cache.clear()

cache_service = CacheService()
