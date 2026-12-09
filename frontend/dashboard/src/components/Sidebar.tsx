"use client";

import React, { useEffect, useState } from 'react';
import { 
  LayoutDashboard, 
  LineChart, 
  Target, 
  ShieldAlert, 
  FileText, 
  Settings, 
  LogOut, 
  Activity,
  User,
  Star
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { fetchCurrentUser } from '@/services/api';
import { useRouter } from 'next/navigation';

export type ViewType = 'dashboard' | 'market' | 'forecast' | 'anomalies' | 'audit' | 'profile' | 'portfolio';

interface SidebarProps {
  currentView: ViewType;
  onNavigate: (view: ViewType) => void;
}

export function Sidebar({ currentView, onNavigate }: SidebarProps) {
  const [user, setUser] = useState<any>(null);
  const router = useRouter();

  useEffect(() => {
    async function loadUser() {
      try {
        const u = await fetchCurrentUser();
        setUser(u);
      } catch (err) {
        // Not logged in or expired
      }
    }
    loadUser();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    router.push('/login');
  };

  const navItems = [
    { id: 'dashboard' as ViewType, label: 'Dashboard', icon: LayoutDashboard },
    { id: 'market' as ViewType, label: 'Market Analytics', icon: LineChart },
    { id: 'forecast' as ViewType, label: 'Forecasting', icon: Target },
    { id: 'anomalies' as ViewType, label: 'Anomalies', icon: ShieldAlert },
    { id: 'audit' as ViewType, label: 'Audit Log', icon: FileText },
  ];

  return (
    <aside className="w-72 bg-card border-r border-white/5 flex flex-col h-full glass-card rounded-none border-y-0 border-l-0">
      {/* Branding */}
      <div className="p-8 pb-4">
        <div className="flex items-center gap-3 px-2">
          <div className="w-10 h-10 bg-primary/20 rounded-xl flex items-center justify-center border border-primary/20 shadow-lg shadow-primary/20">
            <Activity className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-white uppercase">Quant<span className="text-primary">Vision</span></h1>
            <span className="text-[10px] text-slate-500 font-bold uppercase tracking-[0.2em]">Institutional Term.</span>
          </div>
        </div>
      </div>

      {/* Watchlist Quick Access */}
      <div className="px-6 py-4">
        <div className="bg-white/[0.03] rounded-2xl p-4 border border-white/5">
           <div className="flex items-center justify-between mb-3 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
              <span>Watchlist</span>
              <Star className="w-3 h-3 text-accent" />
           </div>
           <div className="space-y-2">
             {user?.watchlist?.length > 0 ? user.watchlist.map((symbol: string) => (
                <div key={symbol} className="flex items-center justify-between group cursor-pointer">
                   <span className="text-sm font-mono text-slate-300 group-hover:text-white transition-colors">{symbol}</span>
                   <span className="text-xs text-success font-bold">+1.2%</span>
                </div>
             )) : (
                <p className="text-[10px] text-slate-600 italic">No tickers saved</p>
             )}
           </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto custom-scrollbar">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-3.5 rounded-xl text-sm font-medium transition-all group",
              currentView === item.id 
                ? "bg-primary text-white shadow-lg shadow-primary/20" 
                : "text-slate-400 hover:text-white hover:bg-white/5"
            )}
          >
            <item.icon className={cn(
              "w-5 h-5",
              currentView === item.id ? "text-white" : "text-slate-500 group-hover:text-primary"
            )} />
            {item.label}
          </button>
        ))}
      </nav>

      {/* User Area */}
      <div className="p-6 mt-auto border-t border-white/5 space-y-4">
        <div className="flex items-center gap-4 bg-white/[0.02] p-3 rounded-2xl border border-white/5">
           <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center border border-white/10">
              <User className="text-slate-400 w-5 h-5" />
           </div>
           <div className="flex-1 overflow-hidden">
              <p className="text-sm font-bold text-white truncate">{user?.full_name || 'Terminal User'}</p>
              <p className="text-[10px] text-slate-500 truncate uppercase tracking-tighter">{user?.email || 'OFFLINE'}</p>
           </div>
        </div>
        
        <div className="grid grid-cols-2 gap-2">
          <button className="flex items-center justify-center p-3 rounded-xl bg-white/5 text-slate-500 hover:text-white hover:bg-white/10 transition-all border border-transparent hover:border-white/10">
            <Settings className="w-5 h-5" />
          </button>
          <button 
            onClick={handleLogout}
            className="flex items-center justify-center p-3 rounded-xl bg-error/10 text-error/80 hover:text-error hover:bg-error/20 transition-all border border-error/10 group"
          >
            <LogOut className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </aside>
  );
}
