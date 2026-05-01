'use client';
import React, { useState } from 'react';
import { X, QrCode, CheckCircle2, Clock, MapPin, Car, Download, Share2, Loader2 } from 'lucide-react';
import type { ParkingSlot, BookingFilters } from './SlotBookingClient';
import Icon from '@/components/ui/AppIcon';


interface BookingConfirmModalProps {
  slot: ParkingSlot;
  filters: BookingFilters;
  durationHours: number;
  onConfirm: () => void;
  onClose: () => void;
}

const vehicles: Record<string, string> = {
  'vehicle-001': 'Toyota Camry — ABC-1234',
  'vehicle-002': 'Honda Civic — XYZ-5678',
  'vehicle-003': 'Tesla Model 3 — EV-9012',
};

export default function BookingConfirmModal({ slot, filters, durationHours, onConfirm, onClose }: BookingConfirmModalProps) {
  const [loading, setLoading] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const [bookingRef] = useState(() => `BK-${Math.floor(Math.random() * 90000 + 10000)}`);

  const baseFee = slot.ratePerHour * durationHours;
  const serviceFee = 0.50;
  const total = baseFee + serviceFee;

  const handleConfirm = async () => {
    setLoading(true);
    // BACKEND INTEGRATION: POST /api/bookings/confirm + POST /api/payments/initiate (Stripe)
    await new Promise((r) => setTimeout(r, 1800));
    setLoading(false);
    setConfirmed(true);
    setTimeout(() => onConfirm(), 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div
        className="relative w-full max-w-md rounded-2xl border shadow-modal overflow-hidden animate-slide-up"
        style={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)' }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b" style={{ borderColor: 'var(--border)' }}>
          <div className="flex items-center gap-2">
            {confirmed ? (
              <CheckCircle2 size={18} style={{ color: '#10B981' }} />
            ) : (
              <QrCode size={18} style={{ color: 'var(--primary)' }} />
            )}
            <h2 className="text-base font-semibold" style={{ color: 'var(--foreground)' }}>
              {confirmed ? 'Booking Confirmed!' : 'Confirm Reservation'}
            </h2>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-muted transition-colors" aria-label="Close">
            <X size={16} style={{ color: 'var(--muted-foreground)' }} />
          </button>
        </div>

        <div className="p-5">
          {!confirmed ? (
            <div className="space-y-4">
              {/* Booking summary */}
              <div className="rounded-xl p-4 space-y-3" style={{ backgroundColor: 'var(--muted)' }}>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { icon: MapPin, label: 'Slot', value: slot.number },
                    { icon: Clock, label: 'Duration', value: `${durationHours.toFixed(1)} hours` },
                    { icon: Car, label: 'Vehicle', value: (vehicles[filters.vehicleId] ?? 'Unknown').split('—')[0].trim() },
                    { icon: QrCode, label: 'Ref', value: bookingRef },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <div key={`summary-${item.label}`} className="flex items-start gap-2">
                        <Icon size={14} className="mt-0.5 flex-shrink-0" style={{ color: 'var(--muted-foreground)' }} />
                        <div>
                          <p className="text-xs" style={{ color: 'var(--muted-foreground)' }}>{item.label}</p>
                          <p className="text-sm font-medium" style={{ color: 'var(--foreground)' }}>{item.value}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
                <div className="flex items-center justify-between pt-3 border-t" style={{ borderColor: 'var(--border)' }}>
                  <div>
                    <p className="text-xs" style={{ color: 'var(--muted-foreground)' }}>{filters.date}</p>
                    <p className="text-sm font-semibold font-mono" style={{ color: 'var(--foreground)' }}>
                      {filters.timeFrom} — {filters.timeTo}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs" style={{ color: 'var(--muted-foreground)' }}>Total charge</p>
                    <p className="text-xl font-bold tabular-nums" style={{ color: 'var(--primary)' }}>
                      ${total.toFixed(2)}
                    </p>
                  </div>
                </div>
              </div>

              {/* Payment method */}
              <div className="flex items-center gap-3 p-3 rounded-xl border" style={{ borderColor: 'var(--border)' }}>
                <div className="w-10 h-7 rounded flex items-center justify-center text-xs font-bold" style={{ backgroundColor: '#1A1F71', color: 'white' }}>VISA</div>
                <div>
                  <p className="text-sm font-medium" style={{ color: 'var(--foreground)' }}>Visa ending ···· 4821</p>
                  <p className="text-xs" style={{ color: 'var(--muted-foreground)' }}>Default payment method</p>
                </div>
                <button className="ml-auto text-xs font-medium" style={{ color: 'var(--accent)' }}>Change</button>
              </div>

              <p className="text-xs" style={{ color: 'var(--muted-foreground)' }}>
                Your card will be charged ${total.toFixed(2)} immediately. Cancellations within 15 minutes of booking are fully refunded.
              </p>

              <div className="flex gap-3">
                <button onClick={onClose} className="btn-secondary flex-1 justify-center">Cancel</button>
                <button onClick={handleConfirm} disabled={loading} className="btn-primary flex-1 justify-center">
                  {loading ? (
                    <>
                      <Loader2 size={15} className="animate-spin" />
                      <span>Processing...</span>
                    </>
                  ) : (
                    <span>Confirm & Pay ${total.toFixed(2)}</span>
                  )}
                </button>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="w-16 h-16 rounded-full flex items-center justify-center" style={{ backgroundColor: '#ECFDF5' }}>
                <CheckCircle2 size={32} style={{ color: '#10B981' }} />
              </div>
              <div>
                <h3 className="text-lg font-bold" style={{ color: 'var(--foreground)' }}>You&apos;re all set!</h3>
                <p className="text-sm mt-1" style={{ color: 'var(--muted-foreground)' }}>
                  Slot {slot.number} is reserved for you
                </p>
              </div>

              {/* QR code placeholder */}
              <div className="w-40 h-40 rounded-xl border-2 flex flex-col items-center justify-center gap-2" style={{ borderColor: 'var(--primary)', backgroundColor: '#E0EDF8' }}>
                <QrCode size={48} style={{ color: 'var(--primary)' }} />
                <span className="text-xs font-mono font-semibold" style={{ color: 'var(--primary)' }}>{bookingRef}</span>
              </div>

              <p className="text-xs" style={{ color: 'var(--muted-foreground)' }}>
                Show this QR code at the entry gate. Valid for {filters.timeFrom}–{filters.timeTo} on {filters.date}.
              </p>

              <div className="flex gap-2 w-full">
                <button className="btn-secondary flex-1 justify-center text-xs gap-1.5">
                  <Download size={13} />
                  Save Pass
                </button>
                <button className="btn-secondary flex-1 justify-center text-xs gap-1.5">
                  <Share2 size={13} />
                  Share
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}