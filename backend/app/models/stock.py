from sqlalchemy import Column, Integer, String, Float, DateTime, JSON
from app.db.session import Base
import datetime

class StockHistorical(Base):
    __tablename__ = "stock_historical"
    
    id = Column(Integer, primary_key=True, index=True)
    ticker = Column(String, index=True)
    date = Column(DateTime)
    open = Column(Float)
    high = Column(Float)
    low = Column(Float)
    close = Column(Float)
    volume = Column(Integer)

class ForecastResult(Base):
    __tablename__ = "forecast_results"
    
    id = Column(Integer, primary_key=True, index=True)
    ticker = Column(String, index=True)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)
    forecast_data = Column(JSON) # Store the forecast, confidence intervals, and dates
    order = Column(String) # Result of Auto-ARIMA (p, d, q)
