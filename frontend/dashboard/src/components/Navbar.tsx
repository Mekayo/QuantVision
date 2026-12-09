"use client";

import React, { useEffect, useState } from 'react';
import { 
  LayoutDashboard, 
  LineChart, 
  Target, 
  ShieldAlert, 
  FileText, 
  Activity,
  User,
  LogOut,
  ChevronDown
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { fetchCurrentUser } from '@/services/api';
import { useRouter } from 'next/navigation';
import { ViewType } from './Sidebar';

interface NavbarProps {
  currentView: ViewType;
  onNavigate: (view: ViewType) => void;
}

export function Navbar({ currentView, onNavigate }: NavbarProps) {
  const [user, setUser] = useState<any>(null);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    async function loadUser() {
      try {
        const u = await fetchCurrentUser();
        setUser(u);
      } catch (err) {}
    }
    loadUser();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    window.location.href = '/';
  };

  const navItems = [
    { id: 'dashboard' as ViewType, label: 'Terminal', icon: LayoutDashboard },
    { id: 'portfolio' as ViewType, label: 'Portfolio', icon: Activity },
    { id: 'market' as ViewType, label: 'Analytics', icon: LineChart },
    { id: 'forecast' as ViewType, label: 'Predictor', icon: Target },
    { id: 'anomalies' as ViewType, label: 'Triggers', icon: ShieldAlert },
    { id: 'audit' as ViewType, label: 'Registry', icon: FileText },
  ];

  return (
    <nav className="h-20 bg-card border-b border-white/5 px-8 flex items-center justify-between sticky top-0 z-50 backdrop-blur-xl bg-background/80">
      {/* Brand */}
      <div className="flex items-center gap-12">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => onNavigate('dashboard')}>
          <div className="w-9 h-9 bg-primary/20 rounded-lg flex items-center justify-center border border-primary/20">
            <Activity className="w-5 h-5 text-primary" />
          </div>
          <h1 className="text-xl font-bold tracking-tight text-white uppercase">Quant<span className="text-primary">Vision</span></h1>
        </div>

        {/* Navigation Items */}
        <div className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={cn(
                "px-4 py-2 rounded-lg text-sm font-bold transition-all flex items-center gap-2",
                currentView === item.id 
                  ? "bg-primary/10 text-primary" 
                  : "text-slate-500 hover:text-white hover:bg-white/5"
              )}
            >
              <item.icon className="w-4 h-4" />
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* User Actions */}
      <div className="flex items-center gap-4">
        {user ? (
          <div className="relative">
            <button 
              onClick={() => setIsProfileOpen(!isProfileOpen)}
              className="flex items-center gap-3 bg-white/5 px-3 py-1.5 rounded-full border border-white/10 hover:border-primary/50 transition-all"
            >
              <div className="w-7 h-7 rounded-full bg-slate-800 flex items-center justify-center border border-white/20">
                <User className="w-4 h-4 text-slate-400" />
              </div>
              <span className="text-sm font-bold text-slate-200 hidden sm:inline">{user.full_name?.split(' ')[0]}</span>
              <ChevronDown className={cn("w-4 h-4 text-slate-500 transition-transform", isProfileOpen && "rotate-180")} />
            </button>

            {isProfileOpen && (
              <div className="absolute right-0 mt-2 w-56 bg-card border border-white/10 rounded-2xl p-2 shadow-2xl glass-card animate-in fade-in zoom-in slide-in-from-top-2">
                <div className="px-4 py-3 border-b border-white/5">
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Authenticated Entity</p>
                  <p className="text-sm font-bold truncate">{user.email}</p>
                </div>
                <div className="p-1 space-y-1">
                  <button 
                    onClick={() => { onNavigate('profile'); setIsProfileOpen(false); }}
                    className="w-full text-left px-3 py-2 rounded-lg text-sm font-medium text-slate-400 hover:text-white hover:bg-white/5 flex items-center gap-2"
                  >
                    <User className="w-4 h-4" /> Profile Details
                  </button>
                  <button 
                    onClick={handleLogout}
                    className="w-full text-left px-3 py-2 rounded-lg text-sm font-bold text-error/80 hover:text-error hover:bg-error/10 flex items-center gap-2"
                  >
                    <LogOut className="w-4 h-4" /> Terminate Session
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <button 
            onClick={() => router.push('/login')}
            className="bg-primary hover:bg-primary/90 text-white px-6 py-2 rounded-full text-sm font-bold transition-all"
          >
            Access Terminal
          </button>
        )}
      </div>
    </nav>
  );
}
