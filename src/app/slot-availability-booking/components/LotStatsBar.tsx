'use client';
import React from 'react';
import { CheckCircle2, Clock, XCircle, Wrench } from 'lucide-react';
import Icon from '@/components/ui/AppIcon';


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

interface LotStatsBarProps {
  lot: Lot;
}

export default function LotStatsBar({ lot }: LotStatsBarProps) {
  const availablePct = Math.round((lot.available / lot.total) * 100);
  const reservedPct = Math.round((lot.reserved / lot.total) * 100);
  const occupiedPct = Math.round((lot.occupied / lot.total) * 100);
  const maintenancePct = Math.round((lot.maintenance / lot.total) * 100);

  return (
    <div
      className="flex items-center gap-6 px-4 py-3 rounded-xl border"
      style={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)' }}
    >
      {/* Stacked bar */}
      <div className="flex-1">
        <div className="flex h-2.5 rounded-full overflow-hidden gap-0.5">
          <div className="rounded-full transition-all duration-500" style={{ width: `${availablePct}%`, backgroundColor: '#10B981' }} />
          <div className="rounded-full transition-all duration-500" style={{ width: `${reservedPct}%`, backgroundColor: '#F59E0B' }} />
          <div className="rounded-full transition-all duration-500" style={{ width: `${occupiedPct}%`, backgroundColor: '#EF4444' }} />
          <div className="rounded-full transition-all duration-500" style={{ width: `${maintenancePct}%`, backgroundColor: '#94A3B8' }} />
        </div>
      </div>

      {/* Stats */}
      <div className="flex items-center gap-5 flex-shrink-0">
        {[
          { label: 'Available', value: lot.available, icon: CheckCircle2, color: '#10B981' },
          { label: 'Reserved', value: lot.reserved, icon: Clock, color: '#F59E0B' },
          { label: 'Occupied', value: lot.occupied, icon: XCircle, color: '#EF4444' },
          { label: 'Maintenance', value: lot.maintenance, icon: Wrench, color: '#94A3B8' },
        ].map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={`stat-${stat.label}`} className="flex items-center gap-1.5">
              <Icon size={14} style={{ color: stat.color }} />
              <span className="text-sm font-semibold tabular-nums" style={{ color: 'var(--foreground)' }}>{stat.value}</span>
              <span className="text-xs" style={{ color: 'var(--muted-foreground)' }}>{stat.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}