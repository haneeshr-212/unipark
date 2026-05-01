'use client';
import React, { useState } from 'react';
import { Flame } from 'lucide-react';

const hours = ['6AM', '7AM', '8AM', '9AM', '10AM', '11AM', '12PM', '1PM', '2PM', '3PM', '4PM', '5PM', '6PM', '7PM'];

const heatmapData: Record<string, number[]> = {
  'Lot A — North': [10, 32, 65, 80, 94, 91, 75, 70, 78, 87, 84, 60, 36, 16],
  'Lot B — Eng.':  [8,  20, 52, 72, 88, 85, 68, 62, 70, 78, 76, 48, 28, 12],
  'Lot C — Lib.':  [5,  18, 48, 71, 97, 95, 88, 82, 86, 91, 89, 71, 44, 22],
};

function getHeatColor(value: number): { bg: string; text: string } {
  if (value >= 90) return { bg: '#7F1D1D', text: '#FEF2F2' };
  if (value >= 80) return { bg: '#DC2626', text: '#FFF' };
  if (value >= 70) return { bg: '#F97316', text: '#FFF' };
  if (value >= 60) return { bg: '#FBBF24', text: '#78350F' };
  if (value >= 45) return { bg: '#FDE68A', text: '#78350F' };
  if (value >= 30) return { bg: '#BBF7D0', text: '#064E3B' };
  if (value >= 15) return { bg: '#6EE7B7', text: '#064E3B' };
  return { bg: '#D1FAE5', text: '#064E3B' };
}

export default function LotHeatmap() {
  const [hoveredCell, setHoveredCell] = useState<{ lot: string; hour: string; value: number } | null>(null);

  return (
    <div
      className="rounded-xl border p-5 shadow-card"
      style={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)' }}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <Flame size={16} style={{ color: '#F97316' }} />
          <div>
            <h3 className="text-base font-semibold" style={{ color: 'var(--foreground)' }}>Occupancy Heatmap</h3>
            <p className="text-xs mt-0.5" style={{ color: 'var(--muted-foreground)' }}>Per-lot utilization % by hour — today</p>
          </div>
        </div>

        {/* Color scale legend */}
        <div className="flex items-center gap-2">
          <span className="text-xs" style={{ color: 'var(--muted-foreground)' }}>Low</span>
          <div className="flex h-4 rounded overflow-hidden w-32">
            {['#D1FAE5', '#6EE7B7', '#FDE68A', '#FBBF24', '#F97316', '#DC2626', '#7F1D1D'].map((c, i) => (
              <div key={`scale-${i}`} className="flex-1" style={{ backgroundColor: c }} />
            ))}
          </div>
          <span className="text-xs" style={{ color: 'var(--muted-foreground)' }}>High</span>
        </div>
      </div>

      {/* Heatmap grid */}
      <div className="overflow-x-auto">
        <div style={{ minWidth: '680px' }}>
          {/* Hour headers */}
          <div className="grid mb-1" style={{ gridTemplateColumns: '120px repeat(14, 1fr)' }}>
            <div />
            {hours.map((h) => (
              <div key={`hh-${h}`} className="text-center text-xs font-medium py-1" style={{ color: 'var(--muted-foreground)' }}>
                {h}
              </div>
            ))}
          </div>

          {/* Rows */}
          {Object.entries(heatmapData).map(([lot, values]) => (
            <div
              key={`heatrow-${lot}`}
              className="grid mb-1.5"
              style={{ gridTemplateColumns: '120px repeat(14, 1fr)' }}
            >
              <div className="flex items-center pr-3">
                <span className="text-xs font-medium truncate" style={{ color: 'var(--foreground)' }}>{lot}</span>
              </div>
              {values.map((val, idx) => {
                const { bg, text } = getHeatColor(val);
                const isHovered = hoveredCell?.lot === lot && hoveredCell?.hour === hours[idx];
                return (
                  <div
                    key={`cell-${lot}-${hours[idx]}`}
                    className="relative mx-0.5 rounded-md h-10 flex items-center justify-center text-xs font-semibold tabular-nums cursor-default transition-transform duration-100 hover:scale-110 hover:z-10"
                    style={{
                      backgroundColor: bg,
                      color: text,
                      boxShadow: isHovered ? '0 4px 12px rgba(0,0,0,0.2)' : undefined,
                    }}
                    onMouseEnter={() => setHoveredCell({ lot, hour: hours[idx], value: val })}
                    onMouseLeave={() => setHoveredCell(null)}
                  >
                    {val}%
                    {isHovered && (
                      <div
                        className="absolute -top-10 left-1/2 -translate-x-1/2 px-2 py-1 rounded-lg text-xs whitespace-nowrap z-20 shadow-elevated"
                        style={{ backgroundColor: 'var(--foreground)', color: 'var(--background)' }}
                      >
                        {lot} · {hours[idx]}: {val}% full
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {/* Insight bar */}
      <div
        className="mt-4 flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs"
        style={{ backgroundColor: '#FFF7ED', color: '#92400E' }}
      >
        <Flame size={13} style={{ color: '#F97316' }} />
        <span>
          <strong>Peak congestion:</strong> Lot C — Library at 10 AM (97% full). Dynamic pricing surcharge active.
          Consider redirecting overflow to Lot B which has capacity.
        </span>
      </div>
    </div>
  );
}