'use client';
import React, { useState } from 'react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, ReferenceLine, Legend,
} from 'recharts';
import { TrendingUp, Zap } from 'lucide-react';

const hourlyData = [
  { hour: '6 AM', lotA: 12, lotB: 8, lotC: 5, total: 25 },
  { hour: '7 AM', lotA: 34, lotB: 22, lotC: 18, total: 74 },
  { hour: '8 AM', lotA: 68, lotB: 55, lotC: 49, total: 172 },
  { hour: '9 AM', lotA: 82, lotB: 74, lotC: 71, total: 227 },
  { hour: '10 AM', lotA: 94, lotB: 88, lotC: 97, total: 279 },
  { hour: '11 AM', lotA: 91, lotB: 85, lotC: 95, total: 271 },
  { hour: '12 PM', lotA: 76, lotB: 69, lotC: 88, total: 233 },
  { hour: '1 PM', lotA: 71, lotB: 63, lotC: 82, total: 216 },
  { hour: '2 PM', lotA: 78, lotB: 70, lotC: 86, total: 234 },
  { hour: '3 PM', lotA: 88, lotB: 79, lotC: 91, total: 258 },
  { hour: '4 PM', lotA: 85, lotB: 76, lotC: 89, total: 250 },
  { hour: '5 PM', lotA: 62, lotB: 48, lotC: 71, total: 181 },
  { hour: '6 PM', lotA: 38, lotB: 29, lotC: 44, total: 111 },
  { hour: '7 PM', lotA: 18, lotB: 14, lotC: 22, total: 54 },
  { hour: '8 PM', lotA: 8, lotB: 6, lotC: 11, total: 25 },
];

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{ name: string; value: number; color: string }>;
  label?: string;
}

function CustomTooltip({ active, payload, label }: CustomTooltipProps) {
  if (!active || !payload?.length) return null;
  return (
    <div
      className="rounded-xl border shadow-elevated px-4 py-3 text-sm min-w-[180px]"
      style={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)' }}
    >
      <p className="font-semibold mb-2" style={{ color: 'var(--foreground)' }}>{label}</p>
      {payload.map((entry) => (
        <div key={`tooltip-${entry.name}`} className="flex items-center justify-between gap-4 py-0.5">
          <div className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: entry.color }} />
            <span style={{ color: 'var(--muted-foreground)' }}>{entry.name}</span>
          </div>
          <span className="font-semibold tabular-nums" style={{ color: 'var(--foreground)' }}>{entry.value}%</span>
        </div>
      ))}
    </div>
  );
}

export default function HourlyChartInner() {
  const [viewMode, setViewMode] = useState<'combined' | 'byLot'>('combined');

  return (
    <div
      className="rounded-xl border p-5 shadow-card"
      style={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)' }}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-5">
        <div>
          <div className="flex items-center gap-2">
            <TrendingUp size={16} style={{ color: 'var(--primary)' }} />
            <h3 className="text-base font-semibold" style={{ color: 'var(--foreground)' }}>
              Hourly Slot Utilization
            </h3>
          </div>
          <p className="text-xs mt-0.5" style={{ color: 'var(--muted-foreground)' }}>
            Occupancy % across all lots — today, May 1 2026
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div
            className="flex items-center gap-1.5 text-xs px-2.5 py-1.5 rounded-lg font-medium"
            style={{ backgroundColor: '#FFFBEB', color: '#92400E' }}
          >
            <Zap size={11} />
            Peak: 10 AM
          </div>
          <div className="flex rounded-lg border overflow-hidden" style={{ borderColor: 'var(--border)' }}>
            {(['combined', 'byLot'] as const).map((mode) => (
              <button
                key={`mode-${mode}`}
                onClick={() => setViewMode(mode)}
                className="px-3 py-1.5 text-xs font-medium transition-colors"
                style={{
                  backgroundColor: viewMode === mode ? 'var(--primary)' : 'var(--card)',
                  color: viewMode === mode ? 'var(--primary-foreground)' : 'var(--muted-foreground)',
                }}
              >
                {mode === 'combined' ? 'Combined' : 'By Lot'}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Chart */}
      <ResponsiveContainer width="100%" height={260}>
        <AreaChart data={hourlyData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="gradTotal" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#0F4C81" stopOpacity={0.25} />
              <stop offset="95%" stopColor="#0F4C81" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="gradLotA" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#0F4C81" stopOpacity={0.2} />
              <stop offset="95%" stopColor="#0F4C81" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="gradLotB" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#00A896" stopOpacity={0.2} />
              <stop offset="95%" stopColor="#00A896" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="gradLotC" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#EF4444" stopOpacity={0.2} />
              <stop offset="95%" stopColor="#EF4444" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
          <XAxis
            dataKey="hour"
            tick={{ fontSize: 11, fill: 'var(--muted-foreground)' }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fontSize: 11, fill: 'var(--muted-foreground)' }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v) => `${v}%`}
            domain={[0, 100]}
          />
          <Tooltip content={<CustomTooltip />} />
          <ReferenceLine y={85} stroke="#EF4444" strokeDasharray="4 4" strokeWidth={1.5} label={{ value: 'Alert threshold', position: 'insideTopRight', fontSize: 10, fill: '#EF4444' }} />

          {viewMode === 'combined' ? (
            <Area
              type="monotone"
              dataKey="total"
              name="Total"
              stroke="#0F4C81"
              strokeWidth={2.5}
              fill="url(#gradTotal)"
              dot={false}
              activeDot={{ r: 5, fill: '#0F4C81', strokeWidth: 2, stroke: 'white' }}
            />
          ) : (
            <>
              <Area type="monotone" dataKey="lotA" name="Lot A" stroke="#0F4C81" strokeWidth={2} fill="url(#gradLotA)" dot={false} activeDot={{ r: 4 }} />
              <Area type="monotone" dataKey="lotB" name="Lot B" stroke="#00A896" strokeWidth={2} fill="url(#gradLotB)" dot={false} activeDot={{ r: 4 }} />
              <Area type="monotone" dataKey="lotC" name="Lot C" stroke="#EF4444" strokeWidth={2} fill="url(#gradLotC)" dot={false} activeDot={{ r: 4 }} />
              <Legend
                iconType="circle"
                iconSize={8}
                wrapperStyle={{ fontSize: '11px', paddingTop: '8px' }}
              />
            </>
          )}
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}