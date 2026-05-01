'use client';
import React from 'react';
import { Calendar, Clock, Car, Filter } from 'lucide-react';
import type { BookingFilters } from './SlotBookingClient';

interface SlotFilterBarProps {
  filters: BookingFilters;
  onFilterChange: (f: Partial<BookingFilters>) => void;
}

const vehicles = [
  { id: 'vehicle-001', label: 'Toyota Camry — ABC-1234' },
  { id: 'vehicle-002', label: 'Honda Civic — XYZ-5678' },
  { id: 'vehicle-003', label: 'Tesla Model 3 — EV-9012' },
];

const slotTypes = [
  { value: 'all', label: 'All Types' },
  { value: 'standard', label: 'Standard' },
  { value: 'ev', label: 'EV Charging' },
  { value: 'handicap', label: 'ADA Accessible' },
  { value: 'faculty', label: 'Faculty' },
];

export default function SlotFilterBar({ filters, onFilterChange }: SlotFilterBarProps) {
  return (
    <div
      className="flex flex-wrap items-center gap-3 p-4 rounded-xl border"
      style={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)' }}
    >
      {/* Date */}
      <div className="flex flex-col gap-1 min-w-[140px]">
        <label className="text-xs font-medium flex items-center gap-1.5" style={{ color: 'var(--muted-foreground)' }}>
          <Calendar size={12} />
          Date
        </label>
        <input
          type="date"
          value={filters.date}
          onChange={(e) => onFilterChange({ date: e.target.value })}
          className="input-field text-sm py-1.5 h-9"
          min="2026-05-01"
        />
      </div>

      {/* Time from */}
      <div className="flex flex-col gap-1 min-w-[110px]">
        <label className="text-xs font-medium flex items-center gap-1.5" style={{ color: 'var(--muted-foreground)' }}>
          <Clock size={12} />
          From
        </label>
        <input
          type="time"
          value={filters.timeFrom}
          onChange={(e) => onFilterChange({ timeFrom: e.target.value })}
          className="input-field text-sm py-1.5 h-9 font-mono"
        />
      </div>

      {/* Time to */}
      <div className="flex flex-col gap-1 min-w-[110px]">
        <label className="text-xs font-medium flex items-center gap-1.5" style={{ color: 'var(--muted-foreground)' }}>
          <Clock size={12} />
          Until
        </label>
        <input
          type="time"
          value={filters.timeTo}
          onChange={(e) => onFilterChange({ timeTo: e.target.value })}
          className="input-field text-sm py-1.5 h-9 font-mono"
        />
      </div>

      <div className="w-px h-8 self-end mb-0.5" style={{ backgroundColor: 'var(--border)' }} />

      {/* Vehicle */}
      <div className="flex flex-col gap-1 min-w-[200px]">
        <label className="text-xs font-medium flex items-center gap-1.5" style={{ color: 'var(--muted-foreground)' }}>
          <Car size={12} />
          Vehicle
        </label>
        <select
          value={filters.vehicleId}
          onChange={(e) => onFilterChange({ vehicleId: e.target.value })}
          className="input-field text-sm py-1.5 h-9 cursor-pointer"
        >
          {vehicles.map((v) => (
            <option key={`vehicle-${v.id}`} value={v.id}>{v.label}</option>
          ))}
        </select>
      </div>

      {/* Slot type */}
      <div className="flex flex-col gap-1 min-w-[140px]">
        <label className="text-xs font-medium flex items-center gap-1.5" style={{ color: 'var(--muted-foreground)' }}>
          <Filter size={12} />
          Slot Type
        </label>
        <select
          value={filters.slotType}
          onChange={(e) => onFilterChange({ slotType: e.target.value })}
          className="input-field text-sm py-1.5 h-9 cursor-pointer"
        >
          {slotTypes.map((t) => (
            <option key={`slottype-${t.value}`} value={t.value}>{t.label}</option>
          ))}
        </select>
      </div>

      {/* Legend */}
      <div className="ml-auto flex items-center gap-3 flex-wrap">
        {[
          { label: 'Available', className: 'slot-available' },
          { label: 'Reserved', className: 'slot-reserved' },
          { label: 'Occupied', className: 'slot-occupied' },
          { label: 'EV', className: 'slot-ev' },
          { label: 'Maintenance', className: 'slot-maintenance' },
        ].map((item) => (
          <div key={`legend-${item.label}`} className="flex items-center gap-1.5">
            <div className={`w-3.5 h-3.5 rounded border ${item.className}`} />
            <span className="text-xs" style={{ color: 'var(--muted-foreground)' }}>{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}