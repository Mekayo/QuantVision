"use client";

import React, { useEffect, useState } from 'react';
import { Activity, Star, TrendingUp, TrendingDown, Trash2, ExternalLink } from 'lucide-react';
import { fetchCurrentUser, removeFromWatchlist } from '@/services/api';

export function PortfolioView() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadUser() {
      try {
        const u = await fetchCurrentUser();
        setUser(u);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    loadUser();
  }, []);

  const handleRemove = async (ticker: string) => {
    try {
      await removeFromWatchlist(ticker);
      const u = await fetchCurrentUser();
      setUser(u);
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <div className="p-8 text-center text-slate-500">Loading portfolio...</div>;

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">Asset Surveillance</h2>
          <p className="text-slate-500 text-sm">Real-time performance monitoring of your digital assets</p>
        </div>
        <div className="bg-primary/10 border border-primary/20 px-4 py-2 rounded-xl text-primary text-xs font-bold uppercase tracking-widest flex items-center gap-2">
           <Activity className="w-4 h-4" /> System Online
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
         <div className="p-5 glass-card border-white/5 bg-white/[0.02]">
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Portfolio Count</p>
            <p className="text-2xl font-bold">{user?.watchlist?.length || 0}</p>
         </div>
         <div className="p-5 glass-card border-white/5 bg-white/[0.02]">
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Aggregated Flux</p>
            <p className="text-2xl font-bold text-success">+3.84%</p>
         </div>
         <div className="p-5 glass-card border-white/5 bg-white/[0.02]">
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Market Sentiment</p>
            <p className="text-2xl font-bold text-accent">BULLISH</p>
         </div>
         <div className="p-5 glass-card border-white/5 bg-white/[0.02]">
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Risk Exposure</p>
            <p className="text-2xl font-bold text-slate-200">MEDIUM</p>
         </div>
      </div>

      <div className="glass-card border-white/5 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-white/[0.02] border-b border-white/5">
              <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em]">Instrument</th>
              <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em]">Execution Price</th>
              <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em]">24H Volatility</th>
              <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em]">Strategic Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {user?.watchlist?.length > 0 ? (
              user.watchlist.map((ticker: string, idx: number) => (
                <tr key={ticker} className="hover:bg-white/[0.01] transition-colors group">
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center border border-primary/20">
                        <Star className="w-4 h-4 text-primary fill-primary" />
                      </div>
                      <span className="font-bold text-white tracking-wider">{ticker}</span>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <span className="font-mono text-slate-300">$ {(150 + idx * 10).toFixed(2)}</span>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-1.5 text-success font-bold text-sm">
                      <TrendingUp className="w-4 h-4" />
                      +{(1.2 + idx * 0.5).toFixed(2)}%
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-3">
                      <button 
                        onClick={() => handleRemove(ticker)}
                        className="p-2 rounded-lg bg-error/10 text-error/60 hover:text-error hover:bg-error/20 transition-all border border-error/10"
                        title="Remove from Intelligence"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                      <button className="p-2 rounded-lg bg-white/5 text-slate-400 hover:text-white hover:bg-white/10 transition-all border border-white/10">
                        <ExternalLink className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={4} className="px-6 py-12 text-center">
                  <div className="flex flex-col items-center gap-4">
                    <Star className="w-12 h-12 text-slate-700" />
                    <p className="text-slate-500 font-medium">No assets currently under surveillance</p>
                    <p className="text-xs text-slate-600">Add instruments from the terminal to begin tracking</p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
