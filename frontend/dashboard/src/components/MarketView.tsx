"use client";

import React, { useState, useEffect } from 'react';
import { 
  Globe, 
  TrendingUp, 
  TrendingDown, 
  Activity, 
  BarChart2, 
  Link2,
  PieChart
} from 'lucide-react';
import { fetchMarketAnalysis } from '@/services/api';
import { cn } from '@/lib/utils';

export function MarketView({ ticker }: { ticker: string }) {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      setLoading(true);
      try {
        const res = await fetchMarketAnalysis(ticker);
        setData(res);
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
          <Globe className="w-6 h-6 text-primary" />
        </div>
        <p className="text-slate-500 font-medium">Computing market correlations...</p>
      </div>
    );
  }

  return (
    <div className="p-10 space-y-8 max-w-[1600px] mx-auto fade-in">
      <div>
        <h2 className="text-3xl font-bold flex items-center gap-3">
          <PieChart className="text-primary" />
          Market Analytics & Benchmarking
        </h2>
        <p className="text-slate-500 mt-1">Comparing {ticker} performance against major indices and sectors.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {(data?.correlations || []).map((item: any, i: number) => (
          <div key={item.benchmark} className="glass-card p-6 space-y-6">
            <div className="flex items-center justify-between">
               <div>
                 <h3 className="font-bold text-lg">{item.benchmark}</h3>
                 <p className="text-xs text-slate-500">{item.bench_name}</p>
               </div>
               <div className={cn(
                 "p-2 rounded-lg",
                 item.correlation > 0.7 ? "bg-success/10 text-success" : "bg-primary/10 text-primary"
               )}>
                 <Link2 className="w-5 h-5" />
               </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Correlation Coefficient</span>
                <span className="font-mono font-bold">{(item.correlation * 100).toFixed(1)}%</span>
              </div>
              <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden text-primary">
                <div 
                  className="h-full bg-primary" 
                  style={{ width: `${Math.abs(item.correlation) * 100}%` }} 
                />
              </div>
            </div>

            <div className="pt-4 border-t border-white/5">
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-500 uppercase font-bold tracking-widest">Relative Perf. (1Y)</span>
                <div className={cn(
                  "flex items-center font-bold",
                  item.relative_performance >= 0 ? "text-success" : "text-error"
                )}>
                  {item.relative_performance >= 0 ? <TrendingUp className="w-3 h-3 mr-1" /> : <TrendingDown className="w-3 h-3 mr-1" />}
                  {Math.abs(item.relative_performance).toFixed(2)}%
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="glass-card p-8">
        <div className="flex items-center gap-4 mb-8">
           <Activity className="text-primary w-6 h-6" />
           <h3 className="text-xl font-bold">Sector Exposure Analysis</h3>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
           <div className="space-y-6">
             <p className="text-sm text-slate-400 leading-relaxed">
               {ticker} demonstrates a high Beta relative to {data?.correlations?.[0]?.benchmark || 'SPY'}. 
               Volatility clustering suggests that price movements are heavily influenced by broader {data?.correlations?.[1]?.bench_name || 'Tech'} sector sentiment.
             </p>
             <div className="grid grid-cols-2 gap-4">
               <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                  <span className="text-xs text-slate-500 block mb-1">Alpha (Adjusted)</span>
                  <span className="text-lg font-bold">0.14</span>
               </div>
               <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                  <span className="text-xs text-slate-500 block mb-1">Sharpe Ratio</span>
                  <span className="text-lg font-bold">1.82</span>
               </div>
             </div>
           </div>
           
           <div className="bg-white/5 rounded-2xl p-6 border border-white/5 flex items-center justify-center min-h-[200px]">
              <div className="text-center">
                <BarChart2 className="w-12 h-12 text-slate-600 mx-auto mb-4 opacity-20" />
                <span className="text-slate-600 font-medium">Advanced Matrix Visualization Loading...</span>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
