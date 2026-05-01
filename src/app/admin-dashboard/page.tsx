import React from 'react';
import AppLayout from '@/components/AppLayout';
import AdminDashboardClient from './components/AdminDashboardClient';

export default function AdminDashboardPage() {
  return (
    <AppLayout activeRoute="/admin-dashboard">
      <AdminDashboardClient />
    </AppLayout>
  );
}