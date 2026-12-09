"use client";

import React, { useEffect, useState } from 'react';
import { User, Mail, Shield, Calendar, Award } from 'lucide-react';
import { fetchCurrentUser } from '@/services/api';

export function ProfileView() {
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

  if (loading) return <div className="p-8 text-center text-slate-500">Loading profile...</div>;

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row items-start md:items-center gap-6 p-8 glass-card border-white/10 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 blur-[100px] rounded-full -mr-32 -mt-32" />
        
        <div className="w-24 h-24 rounded-2xl bg-gradient-to-tr from-primary to-accent p-[2px]">
          <div className="w-full h-full bg-slate-900 rounded-2xl flex items-center justify-center">
            <User className="w-10 h-10 text-primary" />
          </div>
        </div>
        
        <div className="flex-1">
          <h2 className="text-3xl font-bold text-white mb-1">{user?.full_name || 'Quant Explorer'}</h2>
          <p className="text-slate-400 flex items-center gap-2">
            <Mail className="w-4 h-4" /> {user?.email}
          </p>
          <div className="flex flex-wrap gap-2 mt-4">
            <span className="bg-primary/20 text-primary text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full border border-primary/20 flex items-center gap-1.5">
              <Award className="w-3 h-3" /> Institutional Tier
            </span>
            <span className="bg-success/20 text-success text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full border border-success/20 flex items-center gap-1.5">
              <Shield className="w-3 h-3" /> Verified Identity
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card p-6 border-white/5 space-y-4">
          <h3 className="text-sm font-bold text-slate-300 uppercase tracking-widest flex items-center gap-2">
             <Calendar className="w-4 h-4 text-primary" /> Account Metadata
          </h3>
          <div className="space-y-3">
             <div className="flex justify-between items-center py-2 border-b border-white/5">
                <span className="text-xs text-slate-500">Member Since</span>
                <span className="text-sm font-medium">March 2026</span>
             </div>
             <div className="flex justify-between items-center py-2 border-b border-white/5">
                <span className="text-xs text-slate-500">Last Login</span>
                <span className="text-sm font-medium">Today</span>
             </div>
             <div className="flex justify-between items-center py-2">
                <span className="text-xs text-slate-500">Security Status</span>
                <span className="text-xs text-success font-bold uppercase">Optimal</span>
             </div>
          </div>
        </div>

        <div className="md:col-span-2 glass-card p-6 border-white/5">
           <h3 className="text-sm font-bold text-slate-300 uppercase tracking-widest mb-6">Quantvision Activity Index</h3>
           <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                 <p className="text-xs text-slate-500 mb-1 uppercase tracking-tighter">Reports Generated</p>
                 <p className="text-2xl font-bold text-white">42</p>
              </div>
              <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                 <p className="text-xs text-slate-500 mb-1 uppercase tracking-tighter">Stock Scans</p>
                 <p className="text-2xl font-bold text-white">1,204</p>
              </div>
              <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                 <p className="text-xs text-slate-500 mb-1 uppercase tracking-tighter">Alert Triggers</p>
                 <p className="text-2xl font-bold text-white">8</p>
              </div>
              <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                 <p className="text-xs text-slate-500 mb-1 uppercase tracking-tighter">System Uptime</p>
                 <p className="text-2xl font-bold text-success">99.9%</p>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
