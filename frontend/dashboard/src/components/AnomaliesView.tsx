"use client";

import React, { useState, useEffect } from 'react';
import { 
  AlertTriangle, 
  Calendar, 
  ShieldAlert, 
  TrendingDown, 
  Activity,
  BarChart2
} from 'lucide-react';
import { fetchStockAnomalies, fetchStockHistory } from '@/services/api';
import { StockChart } from './StockChart';
import { cn } from '@/lib/utils';

export function AnomaliesView({ ticker }: { ticker: string }) {
  const [data, setData] = useState<any>(null);
  const [history, setHistory] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      setLoading(true);
      try {
        const [anoms, hist] = await Promise.all([
          fetchStockAnomalies(ticker),
          fetchStockHistory(ticker)
        ]);
        setData(anoms);
        setHistory(hist);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, [ticker]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-full space-y-4 animate-pulse">
        <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center">
          <ShieldAlert className="w-6 h-6 text-primary" />
        </div>
        <p className="text-slate-500 font-medium">Scanning for market irregularities...</p>
      </div>
    );
  }

  const anomalyCount = data?.anomalies?.length || 0;

  return (
    <div className="p-10 space-y-8 max-w-[1600px] mx-auto fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold flex items-center gap-3">
            <ShieldAlert className="text-amber-500" />
            Anomaly Detection Engine
          </h2>
          <p className="text-slate-500 mt-1">AI-driven identification of out-of-distribution price movements for {ticker}.</p>
        </div>
        <div className="bg-amber-500/10 border border-amber-500/20 px-4 py-2 rounded-lg flex items-center gap-3">
          <AlertTriangle className="text-amber-500 w-5 h-5" />
          <span className="text-amber-500 font-bold">{anomalyCount} Detetions</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-card p-4">
             <div className="flex items-center justify-between mb-4 px-2">
                <span className="text-sm font-bold text-slate-400 uppercase tracking-widest">Visual Heatmap</span>
                <span className="text-xs bg-white/5 py-1 px-2 rounded text-slate-500">Isolation Forest Model</span>
             </div>
             <StockChart 
               history={history} 
               forecast={null} 
               anomalies={data} 
               loading={false} 
             />
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass-card p-6 border-amber-500/10 h-full">
            <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-amber-500" />
              Event Timeline
            </h3>
            <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2">
              {(data?.anomaly_dates || []).reverse().map((date: string, i: number) => (
                <div key={date + i} className="p-4 rounded-xl bg-white/5 border border-white/5 flex items-center justify-between group hover:border-amber-500/30 transition-all cursor-default">
                  <div>
                    <div className="text-sm font-bold font-mono">{date}</div>
                    <div className="text-[10px] text-slate-500 uppercase tracking-wider mt-1">Statistically Significant Volume</div>
                  </div>
                  <div className="w-2 h-2 rounded-full bg-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.5)]" />
                </div>
              ))}
              {anomalyCount === 0 && (
                <div className="text-center py-20 opacity-50">
                  <Activity className="w-10 h-10 mx-auto mb-4 text-slate-400" />
                  <p className="text-sm">No suspicious movements detected in this period.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
