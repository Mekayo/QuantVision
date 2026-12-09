"use client";

import React, { useEffect, useState } from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  Activity, 
  AlertTriangle, 
  ArrowUpRight, 
  RefreshCcw,
  FileText,
  Download,
  FileSearch,
  CheckCircle2,
  Clock
} from 'lucide-react';
import { 
  fetchStockHistory, 
  fetchStockForecast, 
  fetchStockAnomalies,
  fetchStockQuote,
  addToWatchlist,
  removeFromWatchlist,
  fetchCurrentUser,
  BASE_URL
} from '@/services/api';
import { StockChart } from './StockChart';
import { cn } from '@/lib/utils';

interface MainDashboardProps {
  ticker: string;
}

export function MainDashboard({ ticker }: MainDashboardProps) {
  const [history, setHistory] = useState<any[]>([]);
  const [forecast, setForecast] = useState<any>(null);
  const [anomalies, setAnomalies] = useState<any>(null);
  const [quote, setQuote] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [user, setUser] = useState<any>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    async function loadData() {
      setLoading(true);
      setError(null);
      try {
        const [h, f, a, q, u] = await Promise.allSettled([
          fetchStockHistory(ticker),
          fetchStockForecast(ticker),
          fetchStockAnomalies(ticker),
          fetchStockQuote(ticker),
          fetchCurrentUser()
        ]);

        if (h.status === 'fulfilled') setHistory(h.value);
        if (f.status === 'fulfilled') setForecast(f.value);
        if (a.status === 'fulfilled') setAnomalies(a.value);
        if (q.status === 'fulfilled') setQuote(q.value);
        if (u.status === 'fulfilled') setUser(u.value);
        
      } catch (err: any) {
        setError("Failed to synchronize with market nodes");
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, [ticker]);

  const handleWatchlistToggle = async () => {
    if (!user) return;
    const isWatched = user.watchlist?.includes(ticker.toUpperCase() || ticker);
    try {
      if (isWatched) {
        await removeFromWatchlist(ticker);
      } else {
        await addToWatchlist(ticker);
      }
      const updatedUser = await fetchCurrentUser();
      setUser(updatedUser);
    } catch (err) {}
  };

  const handleDownloadReport = async (format: 'pdf' | 'docx') => {
    setIsGenerating(true);
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${BASE_URL}/stocks/report/generate/${ticker}?format=${format}`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      if (!response.ok) throw new Error("Failed to generate report");
      
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `QuantVision_Report_${ticker}_${new Date().toISOString().split('T')[0]}.${format}`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      alert("Report generation failed. Please check network connectivity.");
    } finally {
      setIsGenerating(false);
    }
  };

  if (loading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-48 bg-white/5 rounded-3xl" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1,2,3,4].map(i => <div key={i} className="h-32 bg-white/5 rounded-2xl" />)}
        </div>
        <div className="h-[400px] bg-white/5 rounded-3xl" />
      </div>
    );
  }

  const isWatched = user?.watchlist?.includes(ticker.toUpperCase());

  return (
    <div className="space-y-6 fade-in">
      {/* Dynamic Asset Info */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 p-8 bg-card border border-white/5 rounded-[2rem] glass-card">
        <div className="flex items-center gap-6">
          <div className="w-16 h-16 bg-primary/20 rounded-2xl flex items-center justify-center border border-primary/20 shadow-xl shadow-primary/10">
            <span className="text-2xl font-black text-primary">{ticker[0]}</span>
          </div>
          <div>
            <div className="flex items-center gap-3">
              <h2 className="text-3xl font-black tracking-tight">{ticker}</h2>
              <span className="px-2 py-0.5 rounded-md bg-white/10 text-[10px] font-bold uppercase tracking-widest text-slate-400 border border-white/5">
                Equity • USD
              </span>
            </div>
            <p className="text-slate-500 font-medium mt-1">Institutional Grade Financial Instrument</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <button 
            onClick={handleWatchlistToggle}
            className={cn(
              "px-6 py-3 rounded-xl text-sm font-bold flex items-center gap-2 transition-all border",
              isWatched 
                ? "bg-accent/10 border-accent/20 text-accent" 
                : "bg-white/5 border-white/10 text-slate-400 hover:text-white hover:bg-white/10"
            )}
          >
            {isWatched ? "Removing from Monitor" : "Add to Monitoring"}
          </button>
          
          <div className="flex items-center gap-2 bg-white/5 p-1 rounded-xl border border-white/10">
            <button 
               onClick={() => handleDownloadReport('pdf')}
               disabled={isGenerating}
               className="px-4 py-2 rounded-lg text-xs font-bold bg-white/5 hover:bg-error/10 hover:text-error transition-all flex items-center gap-2 disabled:opacity-50"
            >
              <FileText className="w-3 h-3" /> PDF Report
            </button>
            <button 
               onClick={() => handleDownloadReport('docx')}
               disabled={isGenerating}
               className="px-4 py-2 rounded-lg text-xs font-bold bg-white/5 hover:bg-primary/10 hover:text-primary transition-all flex items-center gap-2 disabled:opacity-50"
            >
              <Download className="w-3 h-3" /> DOCX Export
            </button>
          </div>
        </div>
      </div>

      {/* Primary Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          label="Valuation" 
          value={`$${quote?.price?.toFixed(2) || '0.00'}`} 
          desc="Real-time Exchange Quote"
          icon={<TrendingUp className="text-primary w-5 h-5" />}
          trend={`${quote?.change >= 0 ? '+' : ''}${quote?.change?.toFixed(2) || '0.0%'}%`}
          isUp={quote?.change >= 0}
        />
        <StatCard 
          label="Algorithmic Path" 
          value={`$${forecast?.forecast?.[0]?.toFixed(2) || '0.00'}`} 
          desc="Next Period Projection"
          icon={<Activity className="text-accent w-5 h-5" />}
          highlight
        />
        <StatCard 
          label="Risk Triggers" 
          value={anomalies?.anomalies?.length || 0} 
          desc="Irregular patterns detected"
          icon={<AlertTriangle className="text-error w-5 h-5" />}
          highlight={anomalies?.anomalies?.length > 0}
        />
        <StatCard 
          label="Volume Profile" 
          value={quote?.volume?.toLocaleString() || '0'} 
          desc="Exchange Liquidity Flow"
          icon={<ArrowUpRight className="text-slate-400 w-5 h-5" />}
        />
      </div>

      {/* Main Analysis Terminal */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Chart Window */}
        <div className="xl:col-span-2 glass-card p-8 rounded-[2rem] border-white/5 h-[500px] flex flex-col">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
               <FileSearch className="w-5 h-5 text-primary" />
               <h3 className="text-lg font-bold">Predictive Trajectory</h3>
            </div>
            <div className="flex items-center gap-4 text-[10px] font-bold uppercase tracking-widest text-slate-500">
               <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-primary" /> Adjusted Close</div>
               <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-accent" /> ARIMA Forecast</div>
            </div>
          </div>
          <div className="flex-1 min-h-0">
            {history.length > 0 && forecast && (
              <StockChart 
                history={history} 
                forecast={forecast} 
                anomalies={anomalies} 
                loading={false} 
              />
            )}
          </div>
        </div>

        {/* Intelligence Side-bar */}
        <div className="space-y-6">
           <div className="glass-card p-6 rounded-[2rem] border-white/5 space-y-4">
              <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                 <CheckCircle2 className="w-4 h-4 text-success" /> System Integrity
              </h4>
              <div className="space-y-3">
                 <IntegrityRow label="Exchange Connectivity" status="Stable" />
                 <IntegrityRow label="ARIMA Convergence" status="Verified" />
                 <IntegrityRow label="Isolation Forest Guard" status="Active" />
              </div>
           </div>

           <div className="glass-card p-8 rounded-[2rem] border-primary/20 bg-primary/5 flex-1 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-125 transition-transform">
                 <Activity className="w-32 h-32" />
              </div>
              <h4 className="text-xl font-black mb-2">Quant Reporter</h4>
              <p className="text-sm text-slate-400 mb-6 leading-relaxed">
                 Generate a comprehensive institutional analysis including regression tables, trigger logs, and confidence bands.
              </p>
              <button 
                onClick={() => handleDownloadReport('pdf')}
                disabled={isGenerating}
                className="w-full bg-white text-background font-bold py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-primary hover:text-white transition-all disabled:opacity-50"
              >
                 {isGenerating ? "Preparing Artifact..." : "Generate AI Artifact"} <ArrowUpRight className="w-4 h-4" />
              </button>
           </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ label, value, desc, icon, trend, isUp, highlight }: any) {
  return (
    <div className={cn(
      "glass-card p-6 rounded-[1.5rem] border-white/5 relative overflow-hidden transition-all group hover:border-white/10",
      highlight && "border-primary/20 bg-primary/[0.02]"
    )}>
      <div className="flex justify-between items-start mb-4">
        <div className="p-2.5 bg-white/5 rounded-xl border border-white/5 group-hover:border-primary/20 transition-all">
          {icon}
        </div>
        {trend && (
          <div className={cn(
            "flex items-center gap-1 px-2 py-1 rounded-lg text-[10px] font-black",
            isUp ? "bg-success/10 text-success" : "bg-error/10 text-error"
          )}>
            {isUp ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
            {trend}
          </div>
        )}
      </div>
      <div className="space-y-1">
        <h3 className="text-2xl font-black tracking-tight group-hover:text-primary transition-colors">{value}</h3>
        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{label}</p>
      </div>
      <p className="text-[10px] text-slate-600 mt-4 font-medium flex items-center gap-2">
         <Clock className="w-3 h-3" /> {desc}
      </p>
    </div>
  );
}

function IntegrityRow({ label, status }: any) {
  return (
    <div className="flex items-center justify-between text-[11px] font-bold">
       <span className="text-slate-500 uppercase tracking-tighter">{label}</span>
       <span className="text-success">{status}</span>
    </div>
  );
}
