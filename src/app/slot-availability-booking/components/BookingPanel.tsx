'use client';
import React from 'react';
import {
  ParkingSquare, Clock, DollarSign, Zap, Accessibility,
  User, MapPin, Star, ChevronRight, X, Info
} from 'lucide-react';
import type { ParkingSlot, BookingFilters } from './SlotBookingClient';
import Icon from '@/components/ui/AppIcon';


interface BookingPanelProps {
  selectedSlot: ParkingSlot | null;
  filters: BookingFilters;
  durationHours: number;
  onBook: () => void;
  onClear: () => void;
}

export default function BookingPanel({ selectedSlot, filters, durationHours, onBook, onClear }: BookingPanelProps) {
  if (!selectedSlot) {
    return (
      <div
        className="rounded-xl border p-6 flex flex-col items-center justify-center text-center min-h-[360px]"
        style={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)' }}
      >
        <div
          className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4"
          style={{ backgroundColor: 'var(--muted)' }}
        >
          <ParkingSquare size={24} style={{ color: 'var(--muted-foreground)' }} />
        </div>
        <h3 className="text-sm font-semibold mb-2" style={{ color: 'var(--foreground)' }}>No Slot Selected</h3>
        <p className="text-xs leading-relaxed" style={{ color: 'var(--muted-foreground)' }}>
          Click any available slot on the map to see pricing and booking details
        </p>
        <div className="mt-4 space-y-1.5 w-full">
          {[
            { color: '#ECFDF5', text: 'Green = Available — click to select' },
            { color: '#EEF2FF', text: 'Purple = EV Charging available' },
            { color: '#EFF6FF', text: 'Blue = ADA Accessible' },
          ].map((hint) => (
            <div
              key={`hint-${hint.color}`}
              className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs"
              style={{ backgroundColor: hint.color, color: 'var(--foreground)' }}
            >
              <div className="w-2.5 h-2.5 rounded-sm flex-shrink-0" style={{ backgroundColor: hint.color === '#ECFDF5' ? '#10B981' : hint.color === '#EEF2FF' ? '#6366F1' : '#3B82F6', border: '1.5px solid currentColor' }} />
              <span style={{ color: 'var(--muted-foreground)' }}>{hint.text}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  const baseFee = selectedSlot.ratePerHour * durationHours;
  const serviceFee = 0.50;
  const dynamicSurcharge = selectedSlot.ratePerHour === 2.50 && durationHours > 0 ? 0.25 : 0;
  const totalFee = baseFee + serviceFee + dynamicSurcharge;

  const typeIcon = selectedSlot.type === 'ev' ? Zap : selectedSlot.type === 'handicap' ? Accessibility : selectedSlot.type === 'faculty' ? User : ParkingSquare;
  const TypeIcon = typeIcon;

  return (
    <div
      className="rounded-xl border overflow-hidden animate-slide-in-right"
      style={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)' }}
    >
      {/* Header */}
      <div
        className="px-4 py-3 flex items-center justify-between"
        style={{ backgroundColor: 'var(--primary)', color: 'var(--primary-foreground)' }}
      >
        <div className="flex items-center gap-2">
          <TypeIcon size={16} />
          <span className="font-semibold text-sm">Slot {selectedSlot.number}</span>
        </div>
        <button onClick={onClear} className="p-1 rounded-lg hover:bg-white/20 transition-colors" aria-label="Clear selection">
          <X size={14} />
        </button>
      </div>

      {/* Slot details */}
      <div className="p-4 space-y-3">
        <div className="grid grid-cols-2 gap-2">
          {[
            { label: 'Zone', value: selectedSlot.zone, icon: MapPin },
            { label: 'Floor', value: `Level ${selectedSlot.floor}`, icon: ParkingSquare },
            { label: 'Type', value: selectedSlot.type.charAt(0).toUpperCase() + selectedSlot.type.slice(1), icon: TypeIcon },
            { label: 'Rate', value: `$${selectedSlot.ratePerHour.toFixed(2)}/hr`, icon: DollarSign },
          ].map((detail) => {
            const Icon = detail.icon;
            return (
              <div key={`detail-${detail.label}`} className="flex flex-col gap-0.5 p-2.5 rounded-lg" style={{ backgroundColor: 'var(--muted)' }}>
                <div className="flex items-center gap-1">
                  <Icon size={11} style={{ color: 'var(--muted-foreground)' }} />
                  <span className="text-xs" style={{ color: 'var(--muted-foreground)' }}>{detail.label}</span>
                </div>
                <span className="text-sm font-semibold" style={{ color: 'var(--foreground)' }}>{detail.value}</span>
              </div>
            );
          })}
        </div>

        {/* Features */}
        {selectedSlot.features.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {selectedSlot.features.map((f) => (
              <span
                key={`feature-${f}`}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium"
                style={{ backgroundColor: '#EEF2FF', color: '#3730A3' }}
              >
                <Star size={9} />
                {f}
              </span>
            ))}
          </div>
        )}

        {/* Booking time */}
        <div className="rounded-lg p-3 border" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--muted)' }}>
          <div className="flex items-center gap-2 mb-2">
            <Clock size={13} style={{ color: 'var(--primary)' }} />
            <span className="text-xs font-medium" style={{ color: 'var(--foreground)' }}>Booking Window</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="font-mono font-medium" style={{ color: 'var(--foreground)' }}>{filters.timeFrom}</span>
            <span className="text-xs px-2 py-0.5 rounded-full" style={{ backgroundColor: 'var(--card)', color: 'var(--muted-foreground)' }}>
              {durationHours.toFixed(1)} hrs
            </span>
            <span className="font-mono font-medium" style={{ color: 'var(--foreground)' }}>{filters.timeTo}</span>
          </div>
          <div className="mt-2 text-xs" style={{ color: 'var(--muted-foreground)' }}>{filters.date}</div>
        </div>

        {/* Pricing breakdown */}
        <div className="rounded-lg p-3 border" style={{ borderColor: 'var(--border)' }}>
          <div className="flex items-center gap-1.5 mb-2.5">
            <DollarSign size={13} style={{ color: 'var(--accent)' }} />
            <span className="text-xs font-medium" style={{ color: 'var(--foreground)' }}>Fee Breakdown</span>
          </div>
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs">
              <span style={{ color: 'var(--muted-foreground)' }}>
                Parking ({durationHours.toFixed(1)} hrs × ${selectedSlot.ratePerHour.toFixed(2)})
              </span>
              <span className="font-medium tabular-nums" style={{ color: 'var(--foreground)' }}>${baseFee.toFixed(2)}</span>
            </div>
            {dynamicSurcharge > 0 && (
              <div className="flex justify-between text-xs">
                <span className="flex items-center gap-1" style={{ color: '#92400E' }}>
                  <Info size={10} />
                  Peak demand surcharge
                </span>
                <span className="font-medium tabular-nums" style={{ color: '#92400E' }}>${dynamicSurcharge.toFixed(2)}</span>
              </div>
            )}
            <div className="flex justify-between text-xs">
              <span style={{ color: 'var(--muted-foreground)' }}>Service fee</span>
              <span className="font-medium tabular-nums" style={{ color: 'var(--foreground)' }}>${serviceFee.toFixed(2)}</span>
            </div>
            <div className="flex justify-between pt-2 border-t" style={{ borderColor: 'var(--border)' }}>
              <span className="text-sm font-semibold" style={{ color: 'var(--foreground)' }}>Total</span>
              <span className="text-sm font-bold tabular-nums" style={{ color: 'var(--primary)' }}>${totalFee.toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Book button */}
        <button
          onClick={onBook}
          disabled={durationHours <= 0}
          className="btn-primary w-full justify-center"
        >
          <span>Reserve Slot {selectedSlot.number}</span>
          <ChevronRight size={16} />
        </button>

        {durationHours <= 0 && (
          <p className="text-xs text-center" style={{ color: 'var(--danger)' }}>
            Please set a valid time window to continue
          </p>
        )}
      </div>
    </div>
  );
}