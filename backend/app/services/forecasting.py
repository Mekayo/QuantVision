import pandas as pd
import numpy as np
from statsmodels.tsa.stattools import adfuller
from pmdarima import auto_arima
from typing import Dict, Any, List
from datetime import datetime, timedelta
from app.services.cache import cache_service

class ForecastingService:
    @staticmethod
    def forecast_arima(data: pd.Series, ticker: str, forecast_days: int = 30) -> Dict[str, Any]:
        """
        Train an Auto-ARIMA model with caching based on ticker and data hash.
        """
        # Create a unique key based on ticker and data length/last value
        data_hash = f"{len(data)}_{data.iloc[-1]}"
        cache_key = f"fc_{ticker}_{data_hash}_{forecast_days}"
        
        cached_fc = cache_service.get(cache_key)
        if cached_fc is not None:
            return cached_fc

        if len(data) < 20:
            raise ValueError("Insufficient data for forecasting. Need at least 20 periods.")

        # Train Auto-ARIMA
        model = auto_arima(
            data,
            seasonal=False,
            stepwise=True,
            suppress_warnings=True,
            error_action="ignore",
            max_p=5, max_q=5, d=None,
            trace=False
        )
        
        # Forecast
        forecast, conf_int = model.predict(n_periods=forecast_days, return_conf_int=True)
        
        # Prepare results
        last_date = data.index[-1]
        if isinstance(last_date, str):
            try:
                last_date = pd.to_datetime(last_date)
            except:
                last_date = datetime.now()
            
        forecast_dates = [last_date + timedelta(days=i+1) for i in range(forecast_days)]
        
        result = {
            "forecast": forecast.tolist(),
            "confidence_upper": conf_int[:, 1].tolist(),
            "confidence_lower": conf_int[:, 0].tolist(),
            "dates": [d.strftime("%Y-%m-%d") for d in forecast_dates],
            "order": [int(x) for x in model.order]
        }
        
        cache_service.set(cache_key, result, ttl_seconds=3600) # Cache for 1 hour
        return result

forecasting_service = ForecastingService()
