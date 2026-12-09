"use client";

import React, { useEffect, useState } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import { Loader2 } from 'lucide-react';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

interface ChartProps {
  history: any[];
  forecast: any;
  anomalies: any;
  loading: boolean;
}

export function StockChart({ history, forecast, anomalies, loading }: ChartProps) {
  if (loading) {
    return (
      <div className="h-[400px] flex items-center justify-center glass-card">
        <Loader2 className="w-10 h-10 text-primary animate-spin" />
      </div>
    );
  }

  const historyDates = history.map(d => d.Date || d.index);
  const historyClose = history.map(d => d.Close);
  
  const forecastDates = forecast?.dates || [];
  const forecastValues = forecast?.forecast || [];
  const upperBand = forecast?.confidence_upper || [];
  const lowerBand = forecast?.confidence_lower || [];

  const labels = [...historyDates, ...forecastDates];

  const data = {
    labels,
    datasets: [
      {
        label: 'Historical',
        data: [...historyClose, ...Array(forecastValues.length).fill(null)],
        borderColor: '#3b82f6',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        borderWidth: 2,
        pointRadius: 0,
        fill: true,
        tension: 0.1,
      },
      {
        label: 'Forecast',
        data: [...Array(historyClose.length).fill(null), ...forecastValues],
        borderColor: '#8b5cf6',
        borderDash: [5, 5],
        borderWidth: 2,
        pointRadius: 0,
        tension: 0.1,
      },
      {
        label: 'Confidence Band',
        data: [...Array(historyClose.length).fill(null), ...upperBand],
        borderColor: 'transparent',
        backgroundColor: 'rgba(139, 92, 246, 0.1)',
        pointRadius: 0,
        fill: '+1', // Fill to lower band
      },
      {
        label: 'Lower Band',
        data: [...Array(historyClose.length).fill(null), ...lowerBand],
        borderColor: 'transparent',
        backgroundColor: 'transparent',
        pointRadius: 0,
        fill: false,
      }
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top' as const,
        labels: { color: '#94a3b8', font: { family: 'Inter' } }
      },
      tooltip: {
        mode: 'index' as const,
        intersect: false,
        backgroundColor: '#1e293b',
        titleColor: '#f8fafc',
        bodyColor: '#cbd5e1',
        borderColor: '#334155',
        borderWidth: 1,
      },
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { color: '#64748b', maxTicksLimit: 10 }
      },
      y: {
        grid: { color: 'rgba(255, 255, 255, 0.05)' },
        ticks: { color: '#64748b' }
      },
    },
    interaction: {
      intersect: false,
      mode: 'index' as const,
    },
  };

  return (
    <div className="h-[450px] w-full p-4 glass-card relative overflow-hidden">
        {/* Subtle background glow */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 blur-[120px] rounded-full -mr-32 -mt-32" />
        <Line data={data} options={options} />
    </div>
  );
}
