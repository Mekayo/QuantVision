import yfinance as yf
import pandas as pd
import numpy as np
from datetime import datetime, timedelta
from typing import Optional, Dict, List, Any
from app.services.cache import cache_service

class MarketDataService:
    @staticmethod
    def get_historical_data(ticker: str, period: str = "2y", interval: str = "1d") -> pd.DataFrame:
        """
        Fetch historical stock data with caching.
        """
        cache_key = f"hist_{ticker}_{period}_{interval}"
        cached_df = cache_service.get(cache_key)
        if cached_df is not None:
            return cached_df

        stock = yf.Ticker(ticker)
        df = stock.history(period=period, interval=interval)
        if df.empty:
            raise ValueError(f"No data found for ticker {ticker}")
        
        result = df[['Open', 'High', 'Low', 'Close', 'Volume']]
        cache_service.set(cache_key, result, ttl_seconds=1800) # Cache for 30 mins
        return result

    @staticmethod
    def get_realtime_quote(ticker: str):
        """
        Get latest price with aggressive caching.
        """
        cache_key = f"quote_{ticker}"
        cached_quote = cache_service.get(cache_key)
        if cached_quote is not None:
            return cached_quote

        stock = yf.Ticker(ticker)
        info = stock.fast_info
        
        last_price = info.last_price
        prev_close = info.previous_close
        
        result = {
            "ticker": ticker,
            "last_price": last_price,
            "previous_close": prev_close,
            "change": last_price - prev_close if last_price and prev_close else 0,
            "change_percent": (last_price - prev_close) / prev_close * 100 if last_price and prev_close else 0,
            "timestamp": datetime.now().isoformat()
        }
        cache_service.set(cache_key, result, ttl_seconds=60) # Cache for 1 min
        return result

    @staticmethod
    def get_market_correlation(ticker: str, benchmarks: List[str] = ["SPY", "QQQ", "^VIX"]) -> Dict[str, Any]:
        """
        Optimized benchmark correlation using batch download.
        """
        cache_key = f"corr_{ticker}"
        cached_corr = cache_service.get(cache_key)
        if cached_corr is not None:
            return cached_corr

        period = "1y"
        
        # Batch download for speed
        all_tickers = [ticker] + benchmarks
        data = yf.download(all_tickers, period=period, interval="1d", progress=False)['Close']
        
        if ticker not in data.columns:
             # Fallback if ticker fails in batch
             main_df = yf.Ticker(ticker).history(period=period)['Close']
        else:
             main_df = data[ticker].dropna()
        
        results = []
        for b_ticker in benchmarks:
            try:
                if b_ticker not in data.columns:
                    continue
                
                b_df = data[b_ticker].dropna()
                
                # Align data
                combined = pd.concat([main_df, b_df], axis=1).dropna()
                combined.columns = ['Ticker', 'Benchmark']
                
                if combined.empty:
                    continue
                    
                correlation = combined['Ticker'].corr(combined['Benchmark'])
                
                # Performance relative to start of period
                main_perf = (main_df / main_df.iloc[0] - 1) * 100
                bench_perf = (b_df / b_df.iloc[0] - 1) * 100
                
                results.append({
                    "benchmark": b_ticker,
                    "correlation": float(correlation) if not np.isnan(correlation) else 0.0,
                    "relative_performance": float(main_perf.iloc[-1] - bench_perf.iloc[-1]),
                    "bench_name": "S&P 500" if b_ticker == "SPY" else "Nasdaq 100" if b_ticker == "QQQ" else "Volatility Index"
                })
            except Exception as e:
                print(f"Error correlations for {b_ticker}: {e}")
                continue
                
        final_result = {
            "ticker": ticker,
            "correlations": results,
            "timestamp": datetime.now().isoformat()
        }
        cache_service.set(cache_key, final_result, ttl_seconds=3600) # Cache for 1 hour
        return final_result

market_data_service = MarketDataService()
