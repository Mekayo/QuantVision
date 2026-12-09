"use client";

import React from 'react';
import { Search } from 'lucide-react';

export function DashboardHeader({ ticker, onSearch }: { ticker: string, onSearch: (val: string) => void }) {
  const [inputValue, setInputValue] = React.useState(ticker);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue) onSearch(inputValue.toUpperCase());
  };

  return (
    <header className="h-20 flex items-center justify-between px-10 border-b border-card-border bg-background/50 backdrop-blur-sm sticky top-0 z-10">
      <div className="flex items-center flex-1 max-w-xl">
        <form onSubmit={handleSubmit} className="w-full relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-primary transition-colors" />
          <input
            type="text"
            placeholder="Search symbols (e.g., AAPL, BTC-USD, NVDA)..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 pl-12 pr-4 outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all text-sm"
          />
        </form>
      </div>
      
      <div className="flex items-center space-x-6">
        {/* Profile/Notification section removed as per user request */}
      </div>
    </header>
  );
}
