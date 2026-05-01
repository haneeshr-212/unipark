import React from 'react';
import AppLayout from '@/components/AppLayout';
import SlotBookingClient from './components/SlotBookingClient';

export default function SlotAvailabilityBookingPage() {
  return (
    <AppLayout activeRoute="/slot-availability-booking">
      <SlotBookingClient />
    </AppLayout>
  );
}