'use client';
import React from 'react';
import { MapPin, TrendingUp } from 'lucide-react';

interface Lot {
  id: string;
  name: string;
  label: string;
  total: number;
  available: number;
  reserved: number;
  occupied: number;
  maintenance: number;
}

interface LotTabsProps {
  lots: Lot[];
  activeLot: string;
  onLotChange: (id: string) => void;
}

export default function LotTabs({ lots, activeLot, onLotChange }: LotTabsProps) {
  return (
    <div className="flex gap-3 flex-wrap">
      {lots.map((lot) => {
        const isActive = lot.id === activeLot;
        const occupancyPct = Math.round((lot.occupied / lot.total) * 100);
        const occupancyColor = occupancyPct >= 85 ? '#EF4444' : occupancyPct >= 60 ? '#F59E0B' : '#10B981';

        return (
          <button
            key={`lot-tab-${lot.id}`}
            onClick={() => onLotChange(lot.id)}
            className={`flex items-center gap-4 px-5 py-3.5 rounded-xl border-2 transition-all duration-200 text-left ${
              isActive ? 'shadow-elevated' : 'hover:border-border'
            }`}
            style={{
              backgroundColor: isActive ? 'var(--card)' : 'var(--muted)',
              borderColor: isActive ? 'var(--primary)' : 'var(--border)',
            }}
          >
            <div>
              <div className="flex items-center gap-2">
                <MapPin size={14} style={{ color: isActive ? 'var(--primary)' : 'var(--muted-foreground)' }} />
                <span
                  className="font-semibold text-sm"
                  style={{ color: isActive ? 'var(--primary)' : 'var(--foreground)' }}
                >
                  {lot.name}
                </span>
                <span className="text-xs" style={{ color: 'var(--muted-foreground)' }}>— {lot.label}</span>
              </div>
              <div className="flex items-center gap-3 mt-1.5">
                <span className="text-xs font-medium" style={{ color: '#10B981' }}>
                  {lot.available} available
                </span>
                <span className="text-xs" style={{ color: 'var(--muted-foreground)' }}>
                  {lot.total} total
                </span>
              </div>
            </div>
            <div className="flex flex-col items-center gap-1">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold tabular-nums"
                style={{
                  backgroundColor: `${occupancyColor}18`,
                  color: occupancyColor,
                }}
              >
                {occupancyPct}%
              </div>
              <div className="flex items-center gap-0.5">
                <TrendingUp size={10} style={{ color: occupancyColor }} />
                <span className="text-xs" style={{ color: 'var(--muted-foreground)' }}>full</span>
              </div>
            </div>
          </button>
        );
      })}
    </div>
  );
}