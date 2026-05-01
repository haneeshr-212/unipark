'use client';
import React, { useState } from 'react';
import KPIBentoGrid from './KPIBentoGrid';
import HourlyUtilizationChart from './HourlyUtilizationChart';
import LotHeatmap from './LotHeatmap';
import RecentBookingsTable from './RecentBookingsTable';
import AlertsPanel from './AlertsPanel';
import QuickActions from './QuickActions';

export default function AdminDashboardClient() {
  const [dateRange, setDateRange] = useState('today');

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold" style={{ color: 'var(--foreground)' }}>Operations Dashboard</h1>
          <p className="text-sm mt-0.5" style={{ color: 'var(--muted-foreground)' }}>
            Friday, May 1, 2026 · Real-time parking operations overview
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium" style={{ backgroundColor: '#ECFDF5', color: '#065F46' }}>
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
            Live
          </div>
          <div className="flex rounded-lg border overflow-hidden" style={{ borderColor: 'var(--border)' }}>
            {(['today', '7d', '30d'] as const).map((range) => (
              <button
                key={`range-${range}`}
                onClick={() => setDateRange(range)}
                className="px-3 py-1.5 text-xs font-medium transition-colors"
                style={{
                  backgroundColor: dateRange === range ? 'var(--primary)' : 'var(--card)',
                  color: dateRange === range ? 'var(--primary-foreground)' : 'var(--muted-foreground)',
                }}
              >
                {range === 'today' ? 'Today' : range === '7d' ? '7 Days' : '30 Days'}
              </button>
            ))}
          </div>
          <QuickActions />
        </div>
      </div>

      {/* KPI Bento Grid */}
      <KPIBentoGrid />

      {/* Charts row */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2">
          <HourlyUtilizationChart />
        </div>
        <div>
          <AlertsPanel />
        </div>
      </div>

      {/* Heatmap */}
      <LotHeatmap />

      {/* Bookings table */}
      <RecentBookingsTable />
    </div>
  );
}