'use client';
import React from 'react';
import { Zap, Accessibility, User, Lock } from 'lucide-react';
import type { ParkingSlot, SlotStatus } from './SlotBookingClient';

interface SlotGridProps {
  slots: ParkingSlot[];
  onSlotClick: (slot: ParkingSlot) => void;
  selectedSlotId: string | null;
}

const statusStyles: Record<SlotStatus, string> = {
  available: 'slot-available cursor-pointer hover:scale-105',
  reserved: 'slot-reserved cursor-not-allowed opacity-75',
  occupied: 'slot-occupied cursor-not-allowed opacity-60',
  maintenance: 'slot-maintenance cursor-not-allowed opacity-50',
  ev: 'slot-ev cursor-pointer hover:scale-105',
  handicap: 'slot-handicap cursor-pointer hover:scale-105',
  selected: 'bg-blue-50 border-primary text-primary ring-2 ring-primary/30 cursor-pointer scale-105',
};

const statusLabel: Record<SlotStatus, string> = {
  available: 'Available',
  reserved: 'Reserved',
  occupied: 'Occupied',
  maintenance: 'Maintenance',
  ev: 'EV',
  handicap: 'ADA',
  selected: 'Selected',
};

function SlotIcon({ slot }: { slot: ParkingSlot }) {
  if (slot.type === 'ev') return <Zap size={10} className="absolute top-1 right-1 opacity-70" />;
  if (slot.type === 'handicap') return <Accessibility size={10} className="absolute top-1 right-1 opacity-70" />;
  if (slot.type === 'faculty') return <User size={10} className="absolute top-1 right-1 opacity-70" />;
  if (slot.status === 'reserved') return <Lock size={10} className="absolute top-1 right-1 opacity-60" />;
  return null;
}

export default function SlotGrid({ slots, onSlotClick, selectedSlotId }: SlotGridProps) {
  const rows = ['A', 'B', 'C', 'D', 'E', 'F'];

  return (
    <div
      className="rounded-xl border p-4"
      style={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)' }}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-sm font-semibold" style={{ color: 'var(--foreground)' }}>Slot Map</h3>
          <p className="text-xs mt-0.5" style={{ color: 'var(--muted-foreground)' }}>Click an available slot to select it</p>
        </div>
        <div className="flex items-center gap-1.5 text-xs px-2 py-1 rounded-lg" style={{ backgroundColor: 'var(--muted)', color: 'var(--muted-foreground)' }}>
          <span>🚗</span>
          <span>Entry Gate →</span>
        </div>
      </div>

      {/* Column headers */}
      <div className="grid grid-cols-9 gap-1.5 mb-2">
        <div className="text-xs font-medium text-center py-1" style={{ color: 'var(--muted-foreground)' }}>Row</div>
        {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
          <div key={`col-${n}`} className="text-xs font-medium text-center py-1" style={{ color: 'var(--muted-foreground)' }}>
            {n}
          </div>
        ))}
      </div>

      {/* Slot rows */}
      <div className="space-y-1.5">
        {rows.map((row) => {
          const rowSlots = slots.filter((s) => s.row === row);
          return (
            <div key={`row-${row}`} className="grid grid-cols-9 gap-1.5">
              {/* Row label */}
              <div className="flex items-center justify-center">
                <span
                  className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold"
                  style={{ backgroundColor: 'var(--muted)', color: 'var(--muted-foreground)' }}
                >
                  {row}
                </span>
              </div>

              {/* Slots */}
              {rowSlots.map((slot) => {
                const effectiveStatus = selectedSlotId === slot.id ? 'selected' : slot.status;
                return (
                  <button
                    key={`slot-${slot.id}`}
                    onClick={() => onSlotClick(slot)}
                    disabled={slot.status === 'occupied' || slot.status === 'maintenance'}
                    title={`${slot.number} — ${statusLabel[effectiveStatus]}${slot.nearEntrance ? ' · Near Entrance' : ''}`}
                    className={`
                      relative aspect-square rounded-lg border-2 flex flex-col items-center justify-center
                      transition-all duration-150 text-center
                      ${statusStyles[effectiveStatus]}
                    `}
                  >
                    <SlotIcon slot={slot} />
                    <span className="text-xs font-semibold leading-none font-mono">{slot.number}</span>
                    {slot.nearEntrance && (
                      <span className="text-xs leading-none opacity-60 mt-0.5">★</span>
                    )}
                  </button>
                );
              })}
            </div>
          );
        })}
      </div>

      {/* Floor indicator */}
      <div className="flex items-center gap-4 mt-4 pt-3 border-t" style={{ borderColor: 'var(--border)' }}>
        <span className="text-xs" style={{ color: 'var(--muted-foreground)' }}>Rows A–C: Ground Floor</span>
        <span className="text-xs" style={{ color: 'var(--muted-foreground)' }}>Rows D–F: Level 2</span>
        <span className="text-xs ml-auto" style={{ color: 'var(--muted-foreground)' }}>★ Near entrance</span>
      </div>
    </div>
  );
}