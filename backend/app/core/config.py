from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    PROJECT_NAME: str = "QuantVision"
    API_V1_STR: str = "/api/v1"
    
    # MongoDB Configuration
    MONGODB_URL: str = "mongodb://localhost:27017"
    DATABASE_NAME: str = "quantvision"
    
    # Security
    SECRET_KEY: str = "super-secret-key-change-in-production"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60 * 24 * 7  # 7 days
    
    # Stock Analysis Settings
    HISTORICAL_PERIOD: str = "1y"
    FORECAST_DAYS: int = 30
    ANOMALY_CONTAMINATION: float = 0.05

    class Config:
        env_file = ".env"

settings = Settings()
