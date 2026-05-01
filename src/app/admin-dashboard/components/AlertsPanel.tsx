'use client';
import React, { useState } from 'react';
import { AlertTriangle, Clock, XCircle, CheckCircle2, ChevronRight, Bell } from 'lucide-react';
import Icon from '@/components/ui/AppIcon';


interface Alert {
  id: string;
  type: 'overstay' | 'unauthorized' | 'no-show' | 'maintenance' | 'capacity';
  severity: 'critical' | 'warning' | 'info';
  title: string;
  detail: string;
  slot: string;
  lot: string;
  time: string;
  resolved: boolean;
}

const alerts: Alert[] = [
  { id: 'alert-001', type: 'overstay', severity: 'critical', title: 'Overstay Violation', detail: 'Vehicle ABC-1234 exceeded reservation by 47 min', slot: 'A03', lot: 'Lot A', time: '2h ago', resolved: false },
  { id: 'alert-002', type: 'unauthorized', severity: 'critical', title: 'Unauthorized Entry', detail: 'Unregistered plate XYZ-9988 entered via Gate 2', slot: 'B07', lot: 'Lot B', time: '1h 12m ago', resolved: false },
  { id: 'alert-003', type: 'capacity', severity: 'warning', title: 'Lot C Near Capacity', detail: 'Lot C — Library at 97% occupancy. Dynamic pricing active.', slot: '—', lot: 'Lot C', time: '18m ago', resolved: false },
  { id: 'alert-004', type: 'no-show', severity: 'warning', title: 'No-Show Cluster', detail: '8 bookings for 9–10 AM window never checked in', slot: 'Multiple', lot: 'Lot A', time: '42m ago', resolved: false },
  { id: 'alert-005', type: 'maintenance', severity: 'info', title: 'Slot Under Maintenance', detail: 'Slot C08 flagged for repainting — blocked for 2 days', slot: 'C08', lot: 'Lot C', time: '3h ago', resolved: true },
  { id: 'alert-006', type: 'unauthorized', severity: 'critical', title: 'Gate Sensor Fault', detail: 'Exit gate sensor at Lot B reporting intermittent failure', slot: 'Gate B2', lot: 'Lot B', time: '4h ago', resolved: false },
];

const severityConfig = {
  critical: { bg: '#FEF2F2', border: '#FECACA', text: '#991B1B', icon: XCircle, dot: '#EF4444' },
  warning: { bg: '#FFFBEB', border: '#FDE68A', text: '#92400E', icon: AlertTriangle, dot: '#F59E0B' },
  info: { bg: '#EFF6FF', border: '#BFDBFE', text: '#1E40AF', icon: Clock, dot: '#3B82F6' },
};

export default function AlertsPanel() {
  const [filter, setFilter] = useState<'all' | 'critical' | 'warning'>('all');
  const [resolvedIds, setResolvedIds] = useState<Set<string>>(new Set(alerts.filter(a => a.resolved).map(a => a.id)));

  const filtered = alerts.filter((a) => {
    if (filter === 'critical') return a.severity === 'critical' && !resolvedIds.has(a.id);
    if (filter === 'warning') return a.severity === 'warning' && !resolvedIds.has(a.id);
    return true;
  });

  const activeCount = alerts.filter((a) => !resolvedIds.has(a.id)).length;

  return (
    <div
      className="rounded-xl border shadow-card flex flex-col h-full"
      style={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)' }}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3.5 border-b" style={{ borderColor: 'var(--border)' }}>
        <div className="flex items-center gap-2">
          <Bell size={15} style={{ color: 'var(--danger)' }} />
          <span className="text-sm font-semibold" style={{ color: 'var(--foreground)' }}>Active Alerts</span>
          {activeCount > 0 && (
            <span className="text-xs font-semibold px-1.5 py-0.5 rounded-full" style={{ backgroundColor: '#FEF2F2', color: '#991B1B' }}>
              {activeCount}
            </span>
          )}
        </div>
        <div className="flex rounded-lg border overflow-hidden" style={{ borderColor: 'var(--border)' }}>
          {(['all', 'critical', 'warning'] as const).map((f) => (
            <button
              key={`alert-filter-${f}`}
              onClick={() => setFilter(f)}
              className="px-2.5 py-1 text-xs font-medium transition-colors capitalize"
              style={{
                backgroundColor: filter === f ? 'var(--primary)' : 'var(--card)',
                color: filter === f ? 'var(--primary-foreground)' : 'var(--muted-foreground)',
              }}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Alert list */}
      <div className="flex-1 overflow-y-auto divide-y" style={{ divideColor: 'var(--border)' }}>
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-10 gap-2">
            <CheckCircle2 size={24} style={{ color: '#10B981' }} />
            <p className="text-sm font-medium" style={{ color: 'var(--foreground)' }}>All clear</p>
            <p className="text-xs" style={{ color: 'var(--muted-foreground)' }}>No active alerts in this category</p>
          </div>
        ) : (
          filtered.map((alert) => {
            const config = severityConfig[alert.severity];
            const Icon = config.icon;
            const isResolved = resolvedIds.has(alert.id);

            return (
              <div
                key={alert.id}
                className={`px-4 py-3 transition-all duration-200 ${isResolved ? 'opacity-40' : 'hover:bg-muted/30'}`}
              >
                <div className="flex items-start gap-2.5">
                  <div
                    className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
                    style={{ backgroundColor: config.bg }}
                  >
                    <Icon size={13} style={{ color: config.text }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold" style={{ color: 'var(--foreground)' }}>{alert.title}</span>
                      <span
                        className="text-xs px-1.5 py-0.5 rounded font-medium flex-shrink-0"
                        style={{ backgroundColor: config.bg, color: config.text }}
                      >
                        {alert.lot}
                      </span>
                    </div>
                    <p className="text-xs mt-0.5 leading-relaxed" style={{ color: 'var(--muted-foreground)' }}>{alert.detail}</p>
                    <div className="flex items-center gap-3 mt-1.5">
                      <span className="text-xs font-mono" style={{ color: 'var(--muted-foreground)' }}>Slot {alert.slot}</span>
                      <span className="text-xs" style={{ color: 'var(--muted-foreground)' }}>{alert.time}</span>
                      {!isResolved && (
                        <button
                          onClick={() => setResolvedIds((prev) => new Set([...prev, alert.id]))}
                          className="text-xs font-medium ml-auto flex items-center gap-1 hover:underline"
                          style={{ color: 'var(--accent)' }}
                        >
                          Resolve
                          <ChevronRight size={11} />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Footer */}
      <div className="px-4 py-3 border-t" style={{ borderColor: 'var(--border)' }}>
        <button className="text-xs font-medium w-full text-center hover:underline" style={{ color: 'var(--primary)' }}>
          View all alerts & violation log →
        </button>
      </div>
    </div>
  );
}