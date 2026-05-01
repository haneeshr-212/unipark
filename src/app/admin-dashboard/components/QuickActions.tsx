'use client';
import React, { useState } from 'react';
import { Plus, Download, Settings, ChevronDown, ParkingSquare, Users, FileText, Wrench } from 'lucide-react';
import Icon from '@/components/ui/AppIcon';


export default function QuickActions() {
  const [open, setOpen] = useState(false);

  const actions = [
    { id: 'qa-add-slot', icon: ParkingSquare, label: 'Add Parking Slot', color: 'var(--primary)' },
    { id: 'qa-manage-users', icon: Users, label: 'Manage Users', color: 'var(--accent)' },
    { id: 'qa-export-report', icon: FileText, label: 'Export Report', color: '#6366F1' },
    { id: 'qa-maintenance', icon: Wrench, label: 'Flag Maintenance', color: '#F59E0B' },
    { id: 'qa-settings', icon: Settings, label: 'System Settings', color: 'var(--muted-foreground)' },
  ];

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="btn-primary gap-1.5 h-8 text-xs px-3"
      >
        <Plus size={14} />
        <span>Quick Actions</span>
        <ChevronDown size={13} className={`transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} />
          <div
            className="absolute right-0 top-full mt-1.5 w-52 rounded-xl border shadow-elevated z-20 py-1.5 animate-fade-in"
            style={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)' }}
          >
            {actions?.map((action) => {
              const Icon = action?.icon;
              return (
                <button
                  key={action?.id}
                  onClick={() => setOpen(false)}
                  className="w-full flex items-center gap-2.5 px-3 py-2 hover:bg-muted transition-colors text-left"
                >
                  <Icon size={14} style={{ color: action?.color }} />
                  <span className="text-sm" style={{ color: 'var(--foreground)' }}>{action?.label}</span>
                </button>
              );
            })}
            <div className="border-t mt-1 pt-1" style={{ borderColor: 'var(--border)' }}>
              <button
                onClick={() => setOpen(false)}
                className="w-full flex items-center gap-2.5 px-3 py-2 hover:bg-muted transition-colors text-left"
              >
                <Download size={14} style={{ color: 'var(--muted-foreground)' }} />
                <span className="text-sm" style={{ color: 'var(--foreground)' }}>Download Full Report</span>
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}