"use client";

import React, { useState, useEffect } from 'react';
import { 
  History, 
  Terminal, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  Search,
  Hash
} from 'lucide-react';
import { fetchAuditLogs } from '@/services/api';
import { cn } from '@/lib/utils';

export function AuditView() {
  const [logs, setLogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadLogs() {
      setLoading(true);
      try {
        const res = await fetchAuditLogs();
        setLogs(res);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    loadLogs();
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-full space-y-4 animate-pulse">
        <Terminal className="w-8 h-8 text-primary" />
        <p className="text-slate-500">Retrieving system journals...</p>
      </div>
    );
  }

  return (
    <div className="p-10 space-y-8 max-w-[1600px] mx-auto fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold flex items-center gap-3">
            <History className="text-primary" />
            System Audit Log
          </h2>
          <p className="text-slate-500 mt-1">Immutable record of API interactions and model execution sequences.</p>
        </div>
        <div className="flex gap-2 text-xs font-mono text-slate-500">
           <span className="bg-white/5 px-2 py-1 rounded">Session: {Math.random().toString(36).substring(7).toUpperCase()}</span>
           <span className="bg-white/5 px-2 py-1 rounded">Status: Synchronized</span>
        </div>
      </div>

      <div className="glass-card overflow-hidden">
        <div className="p-6 border-b border-card-border bg-white/5 flex items-center justify-between">
           <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Event Journal</span>
           <div className="flex items-center gap-4">
              <div className="flex items-center gap-1.5 text-xs text-success">
                 <div className="w-2 h-2 rounded-full bg-success" /> Node Healthy
              </div>
              <div className="flex items-center gap-1.5 text-xs text-primary">
                 <div className="w-2 h-2 rounded-full bg-primary" /> API Linked
              </div>
           </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-white/[0.02] text-xs font-bold text-slate-500 uppercase tracking-wider">
                <th className="px-6 py-4"><Hash className="w-3 h-3" /></th>
                <th className="px-6 py-4">Timestamp</th>
                <th className="px-6 py-4">Event Type</th>
                <th className="px-6 py-4">Ticker</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">System Detail</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.05]">
              {logs.map((log: any) => (
                <tr key={log.id} className="hover:bg-white/[0.02] transition-colors group text-sm">
                  <td className="px-6 py-4 text-slate-600 font-mono text-[10px]">{log.id}</td>
                  <td className="px-6 py-4 text-slate-400">
                    <div className="flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5 text-slate-600" />
                      {log.timestamp}
                    </div>
                  </td>
                  <td className="px-6 py-4 font-bold text-white tracking-tight">
                    <span className="bg-primary/10 text-primary px-2 py-0.5 rounded text-[10px] border border-primary/20">
                      {log.event_type}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 font-mono">
                      <Search className="w-3 h-3 text-slate-500" />
                      {log.ticker}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className={cn(
                      "flex items-center gap-1.5 font-bold text-[10px] uppercase",
                      log.status === "SUCCESS" ? "text-success" : "text-error"
                    )}>
                      {log.status === "SUCCESS" ? <CheckCircle2 className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
                      {log.status}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-slate-500 max-w-xs truncate">{log.detail}</td>
                </tr>
              ))}
              {logs.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-slate-600 italic">
                    No system events recorded in the current session.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
