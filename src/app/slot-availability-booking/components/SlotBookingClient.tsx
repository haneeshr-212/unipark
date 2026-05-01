'use client';
import React, { useState, useMemo } from 'react';
import SlotFilterBar from './SlotFilterBar';
import LotTabs from './LotTabs';
import SlotGrid from './SlotGrid';
import BookingPanel from './BookingPanel';
import BookingConfirmModal from './BookingConfirmModal';
import LotStatsBar from './LotStatsBar';

export type SlotStatus = 'available' | 'reserved' | 'occupied' | 'maintenance' | 'ev' | 'handicap' | 'selected';
export type SlotType = 'standard' | 'ev' | 'handicap' | 'faculty';

export interface ParkingSlot {
  id: string;
  number: string;
  row: string;
  status: SlotStatus;
  type: SlotType;
  floor: number;
  zone: string;
  ratePerHour: number;
  nearEntrance: boolean;
  features: string[];
}

export interface BookingFilters {
  lot: string;
  date: string;
  timeFrom: string;
  timeTo: string;
  vehicleId: string;
  slotType: string;
}

const generateSlots = (lotId: string): ParkingSlot[] => {
  const rows = ['A', 'B', 'C', 'D', 'E', 'F'];
  const slotsPerRow = 8;
  const slots: ParkingSlot[] = [];

  const statusDistributions: Record<string, SlotStatus[]> = {
    'lot-a': ['occupied', 'occupied', 'occupied', 'reserved', 'available', 'available', 'occupied', 'reserved'],
    'lot-b': ['available', 'available', 'reserved', 'available', 'available', 'occupied', 'available', 'available'],
    'lot-c': ['occupied', 'occupied', 'reserved', 'occupied', 'occupied', 'reserved', 'occupied', 'maintenance'],
  };

  rows.forEach((row, rowIdx) => {
    for (let i = 1; i <= slotsPerRow; i++) {
      const baseStatus = statusDistributions[lotId][(i - 1) % 8];
      let status: SlotStatus = baseStatus;
      let type: SlotType = 'standard';

      // Special slots
      if (row === 'A' && i <= 2) { type = 'handicap'; status = i === 1 ? 'occupied' : 'available'; }
      else if (row === 'F' && i >= 7) { type = 'ev'; status = i === 7 ? 'occupied' : 'available'; }
      else if (row === 'A' && (i === 7 || i === 8)) { type = 'faculty'; status = 'reserved'; }

      slots.push({
        id: `${lotId}-${row}${i}`,
        number: `${row}${i.toString().padStart(2, '0')}`,
        row,
        status,
        type,
        floor: rowIdx < 3 ? 1 : 2,
        zone: rowIdx < 2 ? 'North' : rowIdx < 4 ? 'Central' : 'South',
        ratePerHour: type === 'ev' ? 3.50 : type === 'faculty' ? 2.00 : type === 'handicap' ? 1.50 : 2.50,
        nearEntrance: rowIdx === 0 && i <= 3,
        features: [
          ...(type === 'ev' ? ['EV Charging', 'Level 2'] : []),
          ...(type === 'handicap' ? ['ADA Accessible', 'Wide Bay'] : []),
          ...(type === 'faculty' ? ['Faculty Only', 'Reserved'] : []),
          ...(rowIdx === 0 && i <= 3 ? ['Near Entrance'] : []),
        ],
      });
    }
  });

  return slots;
};

const lots = [
  { id: 'lot-a', name: 'Lot A', label: 'North Campus', total: 48, available: 11, reserved: 8, occupied: 27, maintenance: 2 },
  { id: 'lot-b', name: 'Lot B', label: 'Engineering', total: 48, available: 31, reserved: 5, occupied: 12, maintenance: 0 },
  { id: 'lot-c', name: 'Lot C', label: 'Library', total: 48, available: 4, reserved: 6, occupied: 35, maintenance: 3 },
];

export default function SlotBookingClient() {
  const [activeLot, setActiveLot] = useState('lot-a');
  const [selectedSlot, setSelectedSlot] = useState<ParkingSlot | null>(null);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [confirmedBookingId, setConfirmedBookingId] = useState('');
  const [filters, setFilters] = useState<BookingFilters>({
    lot: 'lot-a',
    date: '2026-05-01',
    timeFrom: '09:00',
    timeTo: '11:00',
    vehicleId: 'vehicle-001',
    slotType: 'all',
  });

  const slots = useMemo(() => generateSlots(activeLot), [activeLot]);
  const activeLotData = lots.find((l) => l.id === activeLot) ?? lots[0];

  const displaySlots = useMemo(() => {
    return slots.map((s) => {
      if (selectedSlot?.id === s.id) return { ...s, status: 'selected' as SlotStatus };
      return s;
    });
  }, [slots, selectedSlot]);

  const handleSlotClick = (slot: ParkingSlot) => {
    if (slot.status === 'occupied' || slot.status === 'maintenance') return;
    if (slot.status === 'reserved' && slot.type !== 'faculty') return;
    if (selectedSlot?.id === slot.id) {
      setSelectedSlot(null);
    } else {
      setSelectedSlot(slot);
    }
  };

  const handleBookingConfirm = () => {
    const bookingId = `BK-${Date.now().toString(36).toUpperCase()}`;
    setConfirmedBookingId(bookingId);
    setBookingConfirmed(true);
    setShowConfirmModal(false);
    // BACKEND INTEGRATION: POST /api/bookings with { slotId, vehicleId, startTime, endTime, userId }
  };

  const handleFilterChange = (newFilters: Partial<BookingFilters>) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
    setSelectedSlot(null);
  };

  const durationHours = useMemo(() => {
    const [fh, fm] = filters.timeFrom.split(':').map(Number);
    const [th, tm] = filters.timeTo.split(':').map(Number);
    return Math.max(0, (th * 60 + tm - fh * 60 - fm) / 60);
  }, [filters.timeFrom, filters.timeTo]);

  return (
    <div className="space-y-4">
      {/* Page header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold" style={{ color: 'var(--foreground)' }}>Find Parking</h1>
          <p className="text-sm mt-0.5" style={{ color: 'var(--muted-foreground)' }}>
            Select a lot, choose your time window, and reserve your spot
          </p>
        </div>
        {bookingConfirmed && (
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl animate-slide-up" style={{ backgroundColor: '#ECFDF5', color: '#065F46' }}>
            <span className="text-sm font-medium">Booking confirmed!</span>
            <span className="font-mono text-xs font-semibold">{confirmedBookingId}</span>
          </div>
        )}
      </div>

      {/* Filter bar */}
      <SlotFilterBar filters={filters} onFilterChange={handleFilterChange} />

      {/* Lot tabs + stats */}
      <LotTabs lots={lots} activeLot={activeLot} onLotChange={(id) => { setActiveLot(id); setSelectedSlot(null); }} />
      <LotStatsBar lot={activeLotData} />

      {/* Main grid + booking panel */}
      <div className="flex gap-4 items-start">
        <div className="flex-1 min-w-0">
          <SlotGrid
            slots={displaySlots}
            onSlotClick={handleSlotClick}
            selectedSlotId={selectedSlot?.id ?? null}
          />
        </div>

        {/* Booking panel */}
        <div className="w-80 flex-shrink-0">
          <BookingPanel
            selectedSlot={selectedSlot}
            filters={filters}
            durationHours={durationHours}
            onBook={() => setShowConfirmModal(true)}
            onClear={() => setSelectedSlot(null)}
          />
        </div>
      </div>

      {/* Confirm modal */}
      {showConfirmModal && selectedSlot && (
        <BookingConfirmModal
          slot={selectedSlot}
          filters={filters}
          durationHours={durationHours}
          onConfirm={handleBookingConfirm}
          onClose={() => setShowConfirmModal(false)}
        />
      )}
    </div>
  );
}