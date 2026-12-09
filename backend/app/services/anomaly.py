import pandas as pd
import numpy as np
from sklearn.ensemble import IsolationForest
from typing import Dict, Any, List
from app.services.cache import cache_service

class AnomalyDetectionService:
    @staticmethod
    def detect_anomalies(data: pd.DataFrame, ticker: str, column: str = 'Close', contamination: float = 0.05) -> Dict[str, Any]:
        """
        Detect anomalies in stock prices using Isolation Forest with caching.
        """
        data_hash = f"{len(data)}_{data[column].iloc[-1]}"
        cache_key = f"anoms_{ticker}_{data_hash}_{contamination}"
        
        cached_anoms = cache_service.get(cache_key)
        if cached_anoms is not None:
            return cached_anoms

        if len(data) < 10:
            return {
                "anomalies": [], 
                "anomaly_dates": [],
                "scores": []
            }

        # Prepare data for Isolation Forest
        df = data[[column]].copy()
        df['returns'] = df[column].pct_change().fillna(0)
        
        # Fit Isolation Forest
        model = IsolationForest(contamination=contamination, random_state=42)
        df['anomaly_score'] = model.fit_predict(df[[column, 'returns']])
        
        # Isolation Forest returns -1 for anomalies
        anomalies = df[df['anomaly_score'] == -1]
        
        # Robust date extraction
        def format_date(idx_val):
            if isinstance(idx_val, str):
                return idx_val
            try:
                return idx_val.strftime("%Y-%m-%d")
            except:
                return str(idx_val)

        result = {
            "anomalies": anomalies[column].tolist(),
            "anomaly_dates": [format_date(d) for d in anomalies.index],
            "scores": df['anomaly_score'].tolist()
        }
        
        cache_service.set(cache_key, result, ttl_seconds=3600) # Cache for 1 hour
        return result

anomaly_detection_service = AnomalyDetectionService()
