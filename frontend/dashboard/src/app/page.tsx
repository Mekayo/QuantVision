"use client";

import React, { useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { fetchCurrentUser } from '@/services/api';

export default function LandingPage() {
  const router = useRouter();

  useEffect(() => {
    async function checkAuth() {
      try {
        const token = localStorage.getItem('token');
        if (token) {
          await fetchCurrentUser();
          router.push('/dashboard');
        }
      } catch (err) {
        // Stay on landing page
      }
    }
    checkAuth();
  }, [router]);

  return (
    <div className="font-mono bg-[#030a0f] text-[#e8f4f0] min-h-screen relative selection:bg-[#00d2b4]/30 cursor-crosshair overflow-x-hidden">
      {/* NOISE OVERLAY */}
      <div className="fixed inset-0 pointer-events-none z-[9999] opacity-[0.04]" 
           style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' /%3E%3C/svg%3E")` }} />

      {/* GRID BACKGROUND */}
      <div className="fixed inset-0 pointer-events-none z-0 bg-[linear-gradient(rgba(0,210,180,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(0,210,180,0.04)_1px,transparent_1px)] bg-[size:60px_60px]" />

      {/* NAV */}
      <nav className="fixed top-0 w-full z-[100] px-8 py-5 bg-[#030a0f]/85 backdrop-blur-xl border-b border-[#00d2b4]/10 flex items-center justify-between">
        <div className="text-xl font-black font-sans tracking-tight">
          Quant<span className="text-[#00d2b4]">Vision</span>
        </div>
        
        <ul className="hidden md:flex items-center gap-10 text-[10px] uppercase tracking-[0.15em] text-[#5a7d8a]">
          {['Features', 'Platform', 'Technology', 'Security'].map(item => (
            <li key={item}><a href={`#${item.toLowerCase()}`} className="hover:text-[#00d2b4] transition-colors">{item}</a></li>
          ))}
        </ul>

        <Link href="/login" className="text-[10px] uppercase tracking-widest px-6 py-2.5 border border-[#00d2b4] text-[#00d2b4] hover:bg-[#00d2b4] hover:text-[#030a0f] transition-all">
          Request Access
        </Link>
      </nav>

      {/* HERO SECTION */}
      <section className="relative min-h-screen pt-40 pb-20 px-8 flex flex-col justify-center z-10 overflow-hidden">
        {/* SCAN LINE */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
           <motion.div 
             animate={{ top: ['-2px', '100%'] }} 
             transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
             className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#00d2b4]/30 to-transparent opacity-50" 
           />
        </div>

        {/* Abstract Chart SVG Background */}
        <div className="absolute right-[-5%] top-1/2 -translate-y-1/2 w-[55%] opacity-15 pointer-events-none hidden lg:block">
           <svg viewBox="0 0 600 400" className="w-full h-auto">
              <motion.polyline 
                points="0,300 60,280 120,310 180,220 240,250 300,180 360,160 420,120 480,90 540,60 600,40" 
                fill="none" stroke="#00d2b4" strokeWidth="2"
                initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 3, delay: 0.5 }}
              />
              <motion.polyline 
                points="0,350 60,330 120,360 180,290 240,300 300,240 360,220 420,180 480,160 540,130 600,100" 
                fill="none" stroke="#00aaff" strokeWidth="1" opacity="0.4"
                initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 3, delay: 0.8 }}
              />
              <line x1="0" y1="100" x2="600" y2="100" stroke="#00d2b4" strokeWidth="0.5" opacity="0.2"/>
              <line x1="0" y1="200" x2="600" y2="200" stroke="#00d2b4" strokeWidth="0.5" opacity="0.2"/>
              <line x1="0" y1="300" x2="600" y2="300" stroke="#00d2b4" strokeWidth="0.5" opacity="0.2"/>
              <motion.polyline 
                points="480,90 540,55 600,30" 
                fill="none" stroke="#f0c040" strokeWidth="1.5" strokeDasharray="6,4" opacity="0.8"
              />
              <polygon points="480,90 540,40 600,15 600,50 540,70 480,110" fill="#f0c040" opacity="0.06"/>
              <circle cx="300" cy="180" r="6" fill="#ff4d6d" opacity="0.9" />
              <motion.circle cx="300" cy="180" r="14" fill="none" stroke="#ff4d6d" strokeWidth="1" opacity="0.4"
                animate={{ r: [12, 16, 12], opacity: [0.3, 0.6, 0.3] }} transition={{ duration: 2, repeat: Infinity }}
              />
           </svg>
        </div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="max-w-7xl lg:px-12 space-y-8">
          <div className="inline-flex items-center gap-3 px-4 py-1.5 border border-[#00d2b4]/30 text-[10px] uppercase tracking-[0.2em] text-[#00d2b4]">
             <div className="w-1.5 h-1.5 rounded-full bg-[#00d2b4] shadow-[0_0_8px_#00d2b4] animate-pulse" />
             Live Intelligence Feed — v3.6.1
          </div>

          <h1 className="text-6xl md:text-[7.5rem] font-sans font-black leading-[0.9] tracking-tighter">
             INSTITUTIONAL <br />
             <span className="font-serif italic font-normal text-[#00d2b4]">Market Intelligence</span> <br />
             <span className="text-[#5a7d8a]">ENGINE</span>
          </h1>

          <p className="max-w-md text-sm leading-relaxed text-[#5a7d8a]">
             Advanced statistical models and machine learning pipelines. Predictive trajectories, anomaly detection, and institutional-grade portfolio surveillance — built for professionals who demand precision.
          </p>

          <div className="flex flex-wrap gap-4 pt-4">
             <Link href="/login" className="bg-[#00d2b4] text-[#030a0f] px-10 py-4 text-[11px] font-bold uppercase tracking-widest hover:brightness-110 transition-all">
                Access Platform
             </Link>
             <button className="px-10 py-4 border border-[#5a7d8a]/30 text-[11px] font-bold uppercase tracking-widest text-[#5a7d8a] hover:border-white hover:text-white transition-all">
                View Docs →
             </button>
          </div>
        </motion.div>

        {/* TICKER */}
        <div className="mt-20 w-screen relative left-1/2 -translate-x-1/2 overflow-hidden border-y border-[#00d2b4]/10 bg-[#00d2b4]/[0.02] py-4">
           <div className="flex animate-[ticker_40s_linear_infinite] w-fit gap-16 whitespace-nowrap px-8">
              {[
                { s: 'AAPL', p: '214.72', c: '+2.14%' },
                { s: 'MSFT', p: '422.18', c: '+0.87%' },
                { s: 'SHOP', p: '91.44', c: '-1.23%', dn: true },
                { s: 'NVDA', p: '878.30', c: '+3.51%' },
                { s: 'TSLA', p: '182.60', c: '-0.62%', dn: true },
                { s: 'GOOG', p: '171.29', c: '+1.08%' },
                { s: 'META', p: '548.90', c: '+0.44%' },
                { s: 'AMZN', p: '195.04', c: '-0.31%', dn: true },
              ].concat([
                { s: 'AAPL', p: '214.72', c: '+2.14%' },
                { s: 'MSFT', p: '422.18', c: '+0.87%' },
                { s: 'SHOP', p: '91.44', c: '-1.23%', dn: true },
                { s: 'NVDA', p: '878.30', c: '+3.51%' },
                { s: 'TSLA', p: '182.60', c: '-0.62%', dn: true },
                { s: 'GOOG', p: '171.29', c: '+1.08%' },
                { s: 'META', p: '548.90', c: '+0.44%' },
                { s: 'AMZN', p: '195.04', c: '-0.31%', dn: true },
              ]).map((stk, idx) => (
                <div key={idx} className="flex items-center gap-3 text-[10px] tracking-widest font-bold">
                   <span className="text-white">{stk.s}</span>
                   <span className="text-[#5a7d8a] font-mono">${stk.p}</span>
                   <span className={stk.dn ? "text-[#ff4d6d]" : "text-[#00e5a0]"}>{stk.c}</span>
                </div>
              ))}
           </div>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#00d2b4]/50 to-transparent" />

      {/* STATS ROW */}
      <div className="grid grid-cols-2 lg:grid-cols-4 border border-[#00d2b4]/10 bg-[#00d2b4]/10 m-8 lg:m-12 gap-px">
        {[
          { v: '30D', l: 'Forecast Horizon', i: '01' },
          { v: '95%', l: 'Confidence Interval', i: '02' },
          { v: '4', l: 'Global Exchanges', i: '03' },
          { v: '<50ms', l: 'API Latency', i: '04' }
        ].map(stat => (
          <div key={stat.i} className="bg-[#030a0f] p-10 relative group hover:bg-[#08141e] transition-all">
             <span className="absolute top-4 right-4 text-[9px] tracking-widest text-[#00d2b4]/20">{stat.i}</span>
             <p className="font-sans font-black text-5xl text-[#00d2b4] mb-2">{stat.v}</p>
             <p className="text-[10px] uppercase tracking-widest text-[#5a7d8a]">{stat.l}</p>
          </div>
        ))}
      </div>

      {/* TRUSTED BY */}
      <div className="py-20 text-center border-b border-[#00d2b4]/10">
         <p className="text-[9px] uppercase tracking-[0.3em] text-[#5a7d8a] mb-12">Trusted Intelligence For</p>
         <div className="flex flex-wrap justify-center items-center gap-16 lg:gap-24 opacity-20 hover:opacity-50 transition-opacity">
            {['Apple', 'Microsoft', 'Shopify', 'NVIDIA', 'Stripe'].map(brand => (
               <span key={brand} className="text-2xl font-sans font-black tracking-tighter cursor-default">{brand}</span>
            ))}
         </div>
      </div>

      {/* FEATURES */}
      <section id="features" className="py-32 px-8 lg:px-24">
         <div className="flex items-center gap-4 text-[9px] uppercase tracking-[0.3em] text-[#00d2b4] mb-4">
            <div className="w-8 h-px bg-[#00d2b4]" /> Core Modules
         </div>
         <h2 className="text-5xl lg:text-6xl font-sans font-black tracking-tight leading-none mb-6">
            Six instruments. <br /> One <span className="font-serif italic font-normal text-[#00d2b4]">terminal.</span>
          </h2>
          <p className="max-w-md text-sm text-[#5a7d8a] leading-relaxed mb-16">
            Every layer of institutional analysis consolidated — from real-time anomaly detection to exportable research artifacts.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#00d2b4]/10 border border-[#00d2b4]/10">
            {[
              { t: 'Omega Landing Interface', d: 'State-of-the-art public interface with brand integration, live market previews, and interactive dashboard entry points.', tag: 'UI', icon: '◎' },
              { t: 'Algorithmic Forecasting', d: 'Automated Auto-ARIMA processing projects 30-day price trajectories with statistically calculated confidence bands per instrument.', tag: 'ML', icon: '◈', badge: 'Forecast Active' },
              { t: 'Anomaly Guard', d: 'Real-time volatility and pattern surveillance using Isolation Forest algorithms. Unusual price action flagged the moment it emerges.', tag: 'AI', icon: '⬡', alert: 'Anomaly Detected' },
              { t: 'Asset Surveillance', d: 'Personalized monitoring terminal. Track watchlist performance, market sentiment scores, and cross-asset correlations.', tag: 'Portfolio', icon: '▦' },
              { t: 'AI Artifact Generator', d: 'Institutional-grade report engine. One-click production of professional PDF and DOCX analysis exports with branded layouts.', tag: 'Export', icon: '◧' },
              { t: 'Authenticated Entity Portal', d: 'Secure JWT-based user profiles with membership metadata, activity indices, and granular permission scoping.', tag: 'Auth', icon: '◉' }
            ].map(f => (
              <div key={f.t} className="bg-[#030a0f] p-10 group hover:bg-[#08141e] transition-all relative">
                <span className="text-2xl text-[#5a7d8a] group-hover:text-[#00d2b4] transition-colors mb-6 block">{f.icon}</span>
                <h4 className="font-sans font-bold text-lg mb-3 tracking-tight">{f.t}</h4>
                <p className="text-xs text-[#5a7d8a] leading-relaxed mb-6">{f.d}</p>
                {f.badge && <span className="inline-block px-2 py-1 text-[9px] border border-[#f0c040]/30 text-[#f0c040] bg-[#f0c040]/5 uppercase tracking-widest font-bold">Forecast Active</span>}
                {f.alert && <span className="inline-block px-2 py-1 text-[9px] border border-[#ff4d6d]/30 text-[#ff4d6d] bg-[#ff4d6d]/5 uppercase tracking-widest font-bold flex items-center gap-1.5 animate-pulse">▲ Anomaly Detected</span>}
                <span className="absolute bottom-6 right-6 text-[8px] uppercase tracking-widest text-[#00d2b4]/30 border border-[#00d2b4]/10 px-2 py-0.5">{f.tag}</span>
              </div>
            ))}
          </div>
      </section>

      {/* PLATFORM PREVIEW */}
      <section id="platform" className="pb-32 px-8 lg:px-24">
         <div className="flex items-center gap-4 text-[9px] uppercase tracking-[0.3em] text-[#00d2b4] mb-4">
            <div className="w-8 h-px bg-[#00d2b4]" /> Live Preview
         </div>
         <h2 className="text-5xl lg:text-6xl font-sans font-black tracking-tight leading-none mb-12">
            The <span className="font-serif italic font-normal text-[#00d2b4]">terminal</span> interface.
          </h2>

          <div className="bg-[#08141e] border border-[#00d2b4]/10 overflow-hidden shadow-2xl relative">
             <div className="bg-[#0d1f2d] border-b border-[#00d2b4]/10 p-4 flex items-center gap-3">
                <div className="flex gap-1.5">
                   <div className="w-2.5 h-2.5 rounded-full bg-[#ff4d6d]" />
                   <div className="w-2.5 h-2.5 rounded-full bg-[#f0c040]" />
                   <div className="w-2.5 h-2.5 rounded-full bg-[#00d2b4]" />
                </div>
                <div className="flex-1 bg-[#030a0f]/50 border border-[#00d2b4]/10 py-1.5 px-4 text-[10px] text-[#5a7d8a] font-mono">
                   quantvision.io/dashboard — Intelligence Terminal v3.6
                </div>
             </div>

             <div className="flex flex-col lg:flex-row h-[500px]">
                {/* Sidebar Mockup */}
                <div className="hidden lg:block w-56 border-r border-[#00d2b4]/10 p-6 space-y-1">
                   <p className="text-[9px] uppercase tracking-widest text-[#00d2b4] mb-6 px-3">QV System</p>
                   {['Dashboard', 'Forecasting', 'Anomaly Guard', 'Portfolio', 'Reports', 'Profile'].map((item, i) => (
                     <div key={item} className={`p-3 text-[10px] tracking-widest uppercase flex items-center gap-3 ${i === 0 ? 'bg-[#00d2b4]/10 text-[#00d2b4]' : 'text-[#5a7d8a]'}`}>
                        <span className="text-xs">{['⬡','◈','◎','▦','◧','◉'][i]}</span> {item}
                     </div>
                   ))}
                </div>

                {/* Main View Mockup */}
                <div className="flex-1 p-8 overflow-hidden bg-[#030a0f]/20">
                   <div className="flex items-center justify-between mb-8 text-[10px] uppercase tracking-widest text-[#5a7d8a]">
                      <span>AAPL — 30-Day Forecast Analysis</span>
                      <span className="text-[#00d2b4] flex items-center gap-1.5 animate-pulse font-bold">● LIVE</span>
                   </div>

                   <div className="grid grid-cols-3 gap-4 mb-8">
                      <div className="bg-[#0d1f2d] p-5 border border-[#00d2b4]/10">
                         <p className="text-[8px] uppercase tracking-widest text-[#5a7d8a] mb-2">Current Price</p>
                         <h5 className="text-2xl font-bold tracking-tight">$214.72</h5>
                         <p className="text-[9px] text-[#00e5a0] font-bold mt-1">▲ +2.14% today</p>
                      </div>
                      <div className="bg-[#0d1f2d] p-5 border border-[#00d2b4]/10">
                         <p className="text-[8px] uppercase tracking-widest text-[#5a7d8a] mb-2">30D Forecast</p>
                         <h5 className="text-2xl font-bold tracking-tight text-[#00e5a0]">$231.40</h5>
                         <p className="text-[9px] text-[#00e5a0] font-bold mt-1">▲ +7.8% projected</p>
                      </div>
                      <div className="bg-[#0d1f2d] p-5 border border-[#00d2b4]/10">
                         <p className="text-[8px] uppercase tracking-widest text-[#5a7d8a] mb-2">Anomaly Score</p>
                         <h5 className="text-2xl font-bold tracking-tight text-[#f0c040]">0.14</h5>
                         <p className="text-[9px] text-[#f0c040] font-bold mt-1">⬡ Low Risk</p>
                      </div>
                   </div>

                   <div className="bg-[#0d1f2d] border border-[#00d2b4]/10 h-64 p-6 relative overflow-hidden">
                      <p className="text-[9px] uppercase tracking-widest text-[#5a7d8a] mb-4">Price Trajectory + 95% Confidence Band — Auto-ARIMA</p>
                      <svg className="w-full h-40 overflow-visible" viewBox="0 0 700 130" preserveAspectRatio="none">
                        <polygon points="460,30 520,20 580,15 640,12 700,8 700,55 640,50 580,45 520,40 460,50" fill="#f0c040" opacity="0.08"/>
                        <motion.polyline 
                          points="0,90 40,85 80,92 120,78 160,82 200,70 240,75 280,62 320,66 360,55 400,58 440,45 460,40" 
                          fill="none" stroke="#00d2b4" strokeWidth="2"
                        />
                        <polyline points="460,40 520,30 580,22 640,18 700,12" fill="none" stroke="#f0c040" strokeWidth="1.5" strokeDasharray="5,3"/>
                        <line x1="460" y1="0" x2="460" y2="130" stroke="#f0c040" strokeWidth="1" strokeDasharray="3,3" opacity="0.4"/>
                        <line x1="0" y1="125" x2="700" y2="125" stroke="rgba(0,210,180,0.15)" strokeWidth="1"/>
                      </svg>
                   </div>
                </div>
             </div>
          </div>
      </section>

      {/* STACK SECTION */}
      <section id="stack" className="py-32 px-8 lg:px-24 bg-[#08141e] border-y border-[#00d2b4]/10">
         <div className="flex items-center gap-4 text-[9px] uppercase tracking-[0.3em] text-[#00d2b4] mb-4">
            <div className="w-8 h-px bg-[#00d2b4]" /> Technology Stack
         </div>
         <h2 className="text-5xl lg:text-6xl font-sans font-black tracking-tight leading-none mb-16">
            Engineered for <br /><span className="font-serif italic font-normal text-[#00d2b4]">institutional</span> scale.
          </h2>

          <div className="grid lg:grid-cols-2 gap-16">
            <div className="space-y-6">
              <div className="flex gap-4 items-center text-[10px] uppercase tracking-[0.2em] text-[#00d2b4]">
                 Intelligence Engine (Backend) <div className="flex-1 h-px bg-[#00d2b4]/10" />
              </div>
              <div className="space-y-3">
                 {[
                   { n: 'FastAPI', d: 'Async API framework', b: 'Core' },
                   { n: 'MongoDB', d: 'NoSQL persistence layer', b: 'DB' },
                   { n: 'pmdarima + scikit-learn', d: 'Auto-ARIMA + Isolation Forest', b: 'ML' },
                   { n: 'yfinance', d: 'Global exchange data', b: 'Data' },
                   { n: 'ReportLab + python-docx', d: 'PDF & DOCX generation', b: 'Export' }
                 ].map(t => (
                   <div key={t.n} className="flex items-center justify-between p-4 border border-[#00d2b4]/10 bg-[#030a0f] hover:bg-[#00d2b4]/[0.02] transition-colors">
                      <div>
                         <p className="text-[11px] font-bold text-white tracking-widest">{t.n}</p>
                         <p className="text-[10px] text-[#5a7d8a]">{t.d}</p>
                      </div>
                      <span className="text-[8px] uppercase px-2 py-0.5 border border-[#0af]/30 text-[#0af]">{t.b}</span>
                   </div>
                 ))}
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex gap-4 items-center text-[10px] uppercase tracking-[0.2em] text-[#00d2b4]">
                 Application Layer (Frontend) <div className="flex-1 h-px bg-[#00d2b4]/10" />
              </div>
              <div className="space-y-3">
                 {[
                   { n: 'Next.js 15 (Turbopack)', d: 'SSR React framework', b: 'Core' },
                   { n: 'Tailwind CSS', d: 'Utility-first design system', b: 'UI' },
                   { n: 'Framer Motion', d: 'High-fidelity animations', b: 'FX' },
                   { n: 'Chart.js', d: 'Responsive data visualization', b: 'Viz' },
                   { n: 'Lucide Icons', d: 'Minimalist iconography', b: 'UI' }
                 ].map(t => (
                   <div key={t.n} className="flex items-center justify-between p-4 border border-[#00d2b4]/10 bg-[#030a0f] hover:bg-[#00d2b4]/[0.02] transition-colors">
                      <div>
                         <p className="text-[11px] font-bold text-white tracking-widest">{t.n}</p>
                         <p className="text-[10px] text-[#5a7d8a]">{t.d}</p>
                      </div>
                      <span className="text-[8px] uppercase px-2 py-0.5 border border-[#0af]/30 text-[#0af]">{t.b}</span>
                   </div>
                 ))}
              </div>
            </div>
          </div>
      </section>

      {/* DEPLOYMENT SECTION */}
      <section className="py-32 px-8 lg:px-24 bg-[#08141e] border-b border-[#00d2b4]/10">
         <div className="flex items-center gap-4 text-[9px] uppercase tracking-[0.3em] text-[#00d2b4] mb-4">
            <div className="w-8 h-px bg-[#00d2b4]" /> Deployment
         </div>
         <h2 className="text-5xl lg:text-6xl font-sans font-black tracking-tight leading-none mb-16">
            Operational in <br /><span className="font-serif italic font-normal text-[#00d2b4]">minutes.</span>
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
             <div className="bg-[#030a0f] border border-[#00d2b4]/10 p-8 space-y-6">
                <div className="flex items-center gap-3 text-[10px] uppercase tracking-widest text-[#00d2b4]">
                   <span>◈</span> Backend Synchronization
                </div>
                <div className="font-mono text-[11px] leading-relaxed text-[#5a7d8a] whitespace-pre p-4 bg-black/40 border border-white/5 overflow-x-auto">
                   <span className="text-[#00d2b4]">$</span> cd backend <br />
                   <span className="text-[#00d2b4]">$</span> python -m venv venv <br />
                   <span className="text-[#00d2b4]">$</span> ./venv/Scripts/activate <br />
                   <span className="text-[#00d2b4]">$</span> pip install -r requirements.txt <br />
                   <span className="text-[#00d2b4]">$</span> uvicorn app.main:app --reload
                </div>
                <p className="text-[9px] uppercase tracking-widest text-[#00d2b4]/40">● API LIVE AT LOCALHOST:8000</p>
             </div>

             <div className="bg-[#030a0f] border border-[#00d2b4]/10 p-8 space-y-6">
                <div className="flex items-center gap-3 text-[10px] uppercase tracking-widest text-[#0af]">
                   <span>◎</span> Frontend Launch
                </div>
                <div className="font-mono text-[11px] leading-relaxed text-[#5a7d8a] whitespace-pre p-4 bg-black/40 border border-white/5 overflow-x-auto">
                   <span className="text-[#0af]">$</span> cd frontend/dashboard <br />
                   <span className="text-[#0af]">$</span> npm install <br />
                   <span className="text-[#0af]">$</span> npm run dev <br />
                   <br />
                   <span className="text-[#f0c040]">→</span> http://localhost:3000
                </div>
                <p className="text-[9px] uppercase tracking-widest text-[#0af]/40">● UI LIVE AT LOCALHOST:3000</p>
             </div>
          </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-48 px-8 text-center relative overflow-hidden">
         <div className="absolute inset-0 z-0 bg-radial-gradient(ellipse 60% 60% at 50% 50%, rgba(0,210,180,0.06), transparent) pointer-events-none" />
         <h2 className="text-6xl lg:text-[7rem] font-sans font-black tracking-tighter leading-[0.9] mb-8 relative z-10">
            Ready to see <br /> the <span className="font-serif italic font-normal text-[#00d2b4]">signal</span> <br /> in the noise?
         </h2>
         <p className="text-[#5a7d8a] text-lg max-w-xl mx-auto mb-12 relative z-10">Join institutional traders and analysts using QuantVision to forecast, detect, and act.</p>
         <div className="flex flex-wrap justify-center gap-4 relative z-10">
            <Link href="/register" className="bg-[#00d2b4] text-[#030a0f] px-12 py-5 text-[12px] font-bold uppercase tracking-widest hover:brightness-110 transition-all">
               Request Institutional Access
            </Link>
            <button className="px-12 py-5 border border-[#5a7d8a]/30 text-[12px] font-bold uppercase tracking-widest text-[#5a7d8a] hover:border-white hover:text-white transition-all">
               View on GitHub →
            </button>
         </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#00d2b4]/50 to-transparent" />

      {/* FOOTER */}
      <footer className="py-12 px-8 lg:px-24 flex flex-col md:flex-row items-center justify-between gap-8 z-10 relative">
         <p className="text-[10px] uppercase tracking-widest text-[#5a7d8a]">© 2026 QuantVision Systems. Optimized for Institutional Intelligence.</p>
         <div className="flex gap-8 text-[10px] uppercase tracking-widest text-[#5a7d8a]">
            {['Documentation', 'API Reference', 'GitHub', 'Contact'].map(link => (
              <a key={link} href="#" className="hover:text-[#00d2b4] transition-colors">{link}</a>
            ))}
         </div>
      </footer>
    </div>
  );
}
