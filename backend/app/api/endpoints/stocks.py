from fastapi import APIRouter, Depends, HTTPException, Query
from fastapi.responses import StreamingResponse
from app.services.market_data import market_data_service
from app.services.forecasting import forecasting_service
from app.services.anomaly import anomaly_detection_service
from app.services.audit import audit_service
from app.services.report import report_service
from app.core.config import settings
from app.api.endpoints.auth import get_current_user
from app.db.mongodb import get_database
from motor.motor_asyncio import AsyncIOMotorDatabase
from typing import List, Dict, Any, Literal
import traceback
from datetime import datetime
from io import BytesIO

router = APIRouter()

@router.get("/history/{ticker}")
async def get_stock_history(ticker: str, current_user: dict = Depends(get_current_user)):
    try:
        await audit_service.log_event("DATA_FETCH", ticker, "Fetching historical history", user_email=current_user["email"])
        df_raw = market_data_service.get_historical_data(ticker, period=settings.HISTORICAL_PERIOD)
        df = df_raw.copy()
        df.index = df.index.strftime('%Y-%m-%d')
        return df.reset_index().to_dict(orient="records")
    except Exception as e:
        await audit_service.log_event("DATA_FETCH", ticker, f"Error: {str(e)}", "FAILURE", user_email=current_user["email"])
        raise HTTPException(status_code=404, detail=str(e))

@router.get("/forecast/{ticker}")
async def get_stock_forecast(ticker: str, current_user: dict = Depends(get_current_user)):
    try:
        await audit_service.log_event("MODEL_RUN", ticker, "Running ARIMA forecast", user_email=current_user["email"])
        df = market_data_service.get_historical_data(ticker, period=settings.HISTORICAL_PERIOD)
        forecast_results = forecasting_service.forecast_arima(df['Close'], ticker=ticker, forecast_days=settings.FORECAST_DAYS)
        return forecast_results
    except Exception as e:
        await audit_service.log_event("MODEL_RUN", ticker, f"Error: {str(e)}", "FAILURE", user_email=current_user["email"])
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/anomalies/{ticker}")
async def get_stock_anomalies(ticker: str, current_user: dict = Depends(get_current_user)):
    try:
        await audit_service.log_event("ANOMALY_SCAN", ticker, "Scanning for anomalies", user_email=current_user["email"])
        df = market_data_service.get_historical_data(ticker, period=settings.HISTORICAL_PERIOD)
        anomalies = anomaly_detection_service.detect_anomalies(df, ticker=ticker, column='Close', contamination=settings.ANOMALY_CONTAMINATION)
        return anomalies
    except Exception as e:
        await audit_service.log_event("ANOMALY_SCAN", ticker, f"Error: {str(e)}", "FAILURE", user_email=current_user["email"])
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/quote/{ticker}")
async def get_stock_quote(ticker: str):
    try:
        return market_data_service.get_realtime_quote(ticker)
    except Exception as e:
        raise HTTPException(status_code=404, detail=str(e))

@router.get("/analysis/{ticker}")
async def get_market_analysis(ticker: str, current_user: dict = Depends(get_current_user)):
    try:
        await audit_service.log_event("MARKET_CORRELATION", ticker, "Analyzing market correlations", user_email=current_user["email"])
        return market_data_service.get_market_correlation(ticker)
    except Exception as e:
        await audit_service.log_event("MARKET_CORRELATION", ticker, f"Error: {str(e)}", "FAILURE", user_email=current_user["email"])
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/audit/logs")
async def get_audit_logs(current_user: dict = Depends(get_current_user)):
    return await audit_service.get_logs()

@router.post("/watchlist/{ticker}")
async def add_to_watchlist(
    ticker: str, 
    current_user: dict = Depends(get_current_user),
    db: AsyncIOMotorDatabase = Depends(get_database)
):
    await db["users"].update_one(
        {"_id": current_user["_id"]},
        {"$addToSet": {"watchlist": ticker.upper()}}
    )
    await audit_service.log_event("WATCHLIST_ADD", ticker, "Added to personal watchlist", user_email=current_user["email"])
    return {"message": f"Added {ticker.upper()} to watchlist"}

@router.delete("/watchlist/{ticker}")
async def remove_from_watchlist(
    ticker: str, 
    current_user: dict = Depends(get_current_user),
    db: AsyncIOMotorDatabase = Depends(get_database)
):
    await db["users"].update_one(
        {"_id": current_user["_id"]},
        {"$pull": {"watchlist": ticker.upper()}}
    )
    await audit_service.log_event("WATCHLIST_REMOVE", ticker, "Removed from personal watchlist", user_email=current_user["email"])
    return {"message": f"Removed {ticker.upper()} from watchlist"}

@router.get("/report/generate/{ticker}")
async def generate_quant_report(
    ticker: str, 
    format: Literal["pdf", "docx"] = Query("pdf"),
    current_user: dict = Depends(get_current_user)
):
    try:
        await audit_service.log_event("REPORT_GEN", ticker, f"Generating {format.upper()} report", user_email=current_user["email"])
        
        # Gather data for report
        df = market_data_service.get_historical_data(ticker, period=settings.HISTORICAL_PERIOD)
        forecast = forecasting_service.forecast_arima(df['Close'], ticker=ticker, forecast_days=settings.FORECAST_DAYS)
        anomalies = anomaly_detection_service.detect_anomalies(df, ticker=ticker, column='Close', contamination=settings.ANOMALY_CONTAMINATION)
        
        if format == "pdf":
            buffer = report_service.generate_pdf(ticker, df.to_dict(orient="records"), forecast, anomalies)
            filename = f"QuantVision_Report_{ticker}_{datetime.now().strftime('%Y%m%d')}.pdf"
            media_type = "application/pdf"
        else:
            buffer = report_service.generate_docx(ticker, df.to_dict(orient="records"), forecast, anomalies)
            filename = f"QuantVision_Report_{ticker}_{datetime.now().strftime('%Y%m%d')}.docx"
            media_type = "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
            
        return StreamingResponse(
            buffer, 
            media_type=media_type, 
            headers={"Content-Disposition": f"attachment; filename={filename}"}
        )
    except Exception as e:
        await audit_service.log_event("REPORT_GEN", ticker, f"Error: {str(e)}", "FAILURE", user_email=current_user["email"])
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=str(e))
