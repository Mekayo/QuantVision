"use client";

import React, { useState, useEffect } from 'react';
import { Navbar } from '@/components/Navbar';
import { MainDashboard } from '@/components/MainDashboard';
import { AnomaliesView } from '@/components/AnomaliesView';
import { ForecastView } from '@/components/ForecastView';
import { MarketView } from '@/components/MarketView';
import { AuditView } from '@/components/AuditView';
import { ProfileView } from '@/components/ProfileView';
import { PortfolioView } from '@/components/PortfolioView';
import { DashboardHeader } from '@/components/DashboardHeader';
import { useRouter } from 'next/navigation';
import { fetchCurrentUser } from '@/services/api';
import { ViewType } from '@/components/Sidebar';

export default function DashboardPage() {
  const [ticker, setTicker] = useState('AAPL');
  const [view, setView] = useState<ViewType>('dashboard');
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    async function checkAuth() {
      try {
        await fetchCurrentUser();
        setLoading(false);
      } catch (err) {
        router.push('/login');
      }
    }
    checkAuth();
  }, [router]);

  const handleSearch = (newTicker: string) => {
    setTicker(newTicker);
    if (view === 'audit') setView('dashboard');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const renderView = () => {
    switch(view) {
      case 'dashboard':
        return <MainDashboard ticker={ticker} />;
      case 'market':
        return <MarketView ticker={ticker} />;
      case 'forecast':
        return <ForecastView ticker={ticker} />;
      case 'anomalies':
        return <AnomaliesView ticker={ticker} />;
      case 'audit':
        return <AuditView />;
      case 'profile':
        return <ProfileView />;
      case 'portfolio':
        return <PortfolioView />;
      default:
        return <MainDashboard ticker={ticker} />;
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col overflow-hidden">
      {/* Top Navigation */}
      <Navbar currentView={view} onNavigate={(v) => setView(v)} />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Sub-Header for Search */}
        <DashboardHeader ticker={ticker} onSearch={handleSearch} />

        {/* Scrollable Content Body */}
        <main className="flex-1 overflow-y-auto bg-gradient-to-br from-background via-background to-primary/5">
          <div className="max-w-[1600px] mx-auto px-8 py-6">
            {renderView()}
          </div>
        </main>
      </div>
    </div>
  );
}
