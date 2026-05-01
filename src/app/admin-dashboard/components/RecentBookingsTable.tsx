'use client';
import React, { useState } from 'react';
import {
  Search, Filter, Download, ChevronUp, ChevronDown,
  MoreHorizontal, CheckCircle2, Clock, XCircle, Car,
  Eye, Edit2, Trash2, ChevronLeft, ChevronRight,
} from 'lucide-react';

interface Booking {
  id: string;
  ref: string;
  userName: string;
  userEmail: string;
  userRole: 'student' | 'faculty' | 'visitor';
  vehiclePlate: string;
  vehicleModel: string;
  lot: string;
  slot: string;
  date: string;
  timeFrom: string;
  timeTo: string;
  duration: string;
  status: 'active' | 'completed' | 'cancelled' | 'no-show' | 'pending';
  fee: number;
  paymentStatus: 'paid' | 'unpaid' | 'refunded';
}

const bookings: Booking[] = [
  { id: 'booking-001', ref: 'BK-4821', userName: 'Maya Chen', userEmail: 'maya.chen@state.edu', userRole: 'student', vehiclePlate: 'ABC-1234', vehicleModel: 'Toyota Camry', lot: 'Lot A', slot: 'A03', date: 'May 1', timeFrom: '9:00 AM', timeTo: '11:00 AM', duration: '2h 00m', status: 'active', fee: 5.50, paymentStatus: 'paid' },
  { id: 'booking-002', ref: 'BK-4819', userName: 'Prof. James Williams', userEmail: 'j.williams@state.edu', userRole: 'faculty', vehiclePlate: 'FAC-0091', vehicleModel: 'Volvo XC60', lot: 'Lot B', slot: 'B01', date: 'May 1', timeFrom: '8:00 AM', timeTo: '5:00 PM', duration: '9h 00m', status: 'active', fee: 20.50, paymentStatus: 'paid' },
  { id: 'booking-003', ref: 'BK-4817', userName: 'Rahul Patel', userEmail: 'r.patel@state.edu', userRole: 'student', vehiclePlate: 'XYZ-5678', vehicleModel: 'Honda Civic', lot: 'Lot C', slot: 'C12', date: 'May 1', timeFrom: '7:30 AM', timeTo: '9:30 AM', duration: '2h 00m', status: 'completed', fee: 5.50, paymentStatus: 'paid' },
  { id: 'booking-004', ref: 'BK-4815', userName: 'Aisha Okonkwo', userEmail: 'a.okonkwo@state.edu', userRole: 'student', vehiclePlate: 'LMN-3344', vehicleModel: 'Nissan Sentra', lot: 'Lot A', slot: 'A11', date: 'May 1', timeFrom: '10:00 AM', timeTo: '12:00 PM', duration: '2h 00m', status: 'pending', fee: 5.50, paymentStatus: 'unpaid' },
  { id: 'booking-005', ref: 'BK-4812', userName: 'Dr. Sarah Kim', userEmail: 's.kim@state.edu', userRole: 'faculty', vehiclePlate: 'FAC-0047', vehicleModel: 'BMW 3 Series', lot: 'Lot B', slot: 'B04', date: 'May 1', timeFrom: '9:00 AM', timeTo: '1:00 PM', duration: '4h 00m', status: 'active', fee: 9.00, paymentStatus: 'paid' },
  { id: 'booking-006', ref: 'BK-4810', userName: 'Carlos Rivera', userEmail: 'c.rivera@state.edu', userRole: 'student', vehiclePlate: 'PQR-7766', vehicleModel: 'Ford Focus', lot: 'Lot C', slot: 'C05', date: 'May 1', timeFrom: '8:00 AM', timeTo: '10:00 AM', duration: '2h 00m', status: 'no-show', fee: 5.50, paymentStatus: 'unpaid' },
  { id: 'booking-007', ref: 'BK-4808', userName: 'Emma Thompson', userEmail: 'e.thompson@state.edu', userRole: 'student', vehiclePlate: 'STU-2211', vehicleModel: 'Subaru Impreza', lot: 'Lot A', slot: 'A07', date: 'May 1', timeFrom: '11:00 AM', timeTo: '2:00 PM', duration: '3h 00m', status: 'pending', fee: 8.00, paymentStatus: 'unpaid' },
  { id: 'booking-008', ref: 'BK-4805', userName: 'Marcus Johnson', userEmail: 'm.johnson@state.edu', userRole: 'student', vehiclePlate: 'GHI-4455', vehicleModel: 'Chevrolet Malibu', lot: 'Lot B', slot: 'B14', date: 'May 1', timeFrom: '1:00 PM', timeTo: '4:00 PM', duration: '3h 00m', status: 'active', fee: 8.00, paymentStatus: 'paid' },
  { id: 'booking-009', ref: 'BK-4801', userName: 'Priya Sharma', userEmail: 'p.sharma@state.edu', userRole: 'student', vehiclePlate: 'JKL-8899', vehicleModel: 'Hyundai Elantra', lot: 'Lot C', slot: 'C09', date: 'May 1', timeFrom: '9:30 AM', timeTo: '11:30 AM', duration: '2h 00m', status: 'cancelled', fee: 5.50, paymentStatus: 'refunded' },
  { id: 'booking-010', ref: 'BK-4798', userName: 'Guest Visitor', userEmail: 'visitor@gmail.com', userRole: 'visitor', vehiclePlate: 'TMP-0001', vehicleModel: 'Unknown', lot: 'Lot A', slot: 'A15', date: 'May 1', timeFrom: '2:00 PM', timeTo: '3:30 PM', duration: '1h 30m', status: 'pending', fee: 4.25, paymentStatus: 'unpaid' },
];

const statusConfig: Record<Booking['status'], { label: string; bg: string; color: string; icon: React.ElementType }> = {
  active: { label: 'Active', bg: '#ECFDF5', color: '#065F46', icon: CheckCircle2 },
  completed: { label: 'Completed', bg: '#EFF6FF', color: '#1E40AF', icon: CheckCircle2 },
  cancelled: { label: 'Cancelled', bg: '#F1F5F9', color: '#475569', icon: XCircle },
  'no-show': { label: 'No-Show', bg: '#FEF2F2', color: '#991B1B', icon: XCircle },
  pending: { label: 'Pending', bg: '#FFFBEB', color: '#92400E', icon: Clock },
};

const paymentConfig: Record<Booking['paymentStatus'], { label: string; bg: string; color: string }> = {
  paid: { label: 'Paid', bg: '#ECFDF5', color: '#065F46' },
  unpaid: { label: 'Unpaid', bg: '#FEF2F2', color: '#991B1B' },
  refunded: { label: 'Refunded', bg: '#F5F3FF', color: '#5B21B6' },
};

const roleColors: Record<Booking['userRole'], { bg: string; color: string }> = {
  student: { bg: '#E0EDF8', color: '#0F4C81' },
  faculty: { bg: '#ECFDF5', color: '#065F46' },
  visitor: { bg: '#FFFBEB', color: '#92400E' },
};

type SortKey = keyof Booking;

export default function RecentBookingsTable() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [sortKey, setSortKey] = useState<SortKey>('ref');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');
  const [page, setPage] = useState(1);
  const [selectedRows, setSelectedRows] = useState<Set<string>>(new Set());
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const perPage = 8;

  const filtered = bookings.filter((b) => {
    const matchSearch =
      search === '' ||
      b.ref.toLowerCase().includes(search.toLowerCase()) ||
      b.userName.toLowerCase().includes(search.toLowerCase()) ||
      b.vehiclePlate.toLowerCase().includes(search.toLowerCase()) ||
      b.slot.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'all' || b.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const sorted = [...filtered].sort((a, b) => {
    const av = a[sortKey];
    const bv = b[sortKey];
    if (av < bv) return sortDir === 'asc' ? -1 : 1;
    if (av > bv) return sortDir === 'asc' ? 1 : -1;
    return 0;
  });

  const totalPages = Math.ceil(sorted.length / perPage);
  const paginated = sorted.slice((page - 1) * perPage, page * perPage);

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDir('asc');
    }
  };

  const toggleRow = (id: string) => {
    setSelectedRows((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleAll = () => {
    if (selectedRows.size === paginated.length) {
      setSelectedRows(new Set());
    } else {
      setSelectedRows(new Set(paginated.map((b) => b.id)));
    }
  };

  function SortIcon({ col }: { col: SortKey }) {
    if (sortKey !== col) return <ChevronUp size={12} className="opacity-20" />;
    return sortDir === 'asc' ? (
      <ChevronUp size={12} style={{ color: 'var(--primary)' }} />
    ) : (
      <ChevronDown size={12} style={{ color: 'var(--primary)' }} />
    );
  }

  return (
    <div
      className="rounded-xl border shadow-card overflow-hidden"
      style={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)' }}
    >
      {/* Table header */}
      <div className="flex items-center justify-between gap-3 px-5 py-4 border-b flex-wrap" style={{ borderColor: 'var(--border)' }}>
        <div className="flex items-center gap-2">
          <Car size={16} style={{ color: 'var(--primary)' }} />
          <h3 className="text-base font-semibold" style={{ color: 'var(--foreground)' }}>Recent Bookings</h3>
          <span className="text-xs px-2 py-0.5 rounded-full font-medium" style={{ backgroundColor: 'var(--muted)', color: 'var(--muted-foreground)' }}>
            {filtered.length} records
          </span>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {/* Search */}
          <div className="relative">
            <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2" style={{ color: 'var(--muted-foreground)' }} />
            <input
              type="text"
              placeholder="Search ref, name, plate..."
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(1); }}
              className="input-field pl-8 h-8 text-xs w-52"
            />
          </div>

          {/* Status filter */}
          <div className="relative">
            <Filter size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2" style={{ color: 'var(--muted-foreground)' }} />
            <select
              value={statusFilter}
              onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}
              className="input-field pl-7 h-8 text-xs pr-6 cursor-pointer"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="pending">Pending</option>
              <option value="completed">Completed</option>
              <option value="no-show">No-Show</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>

          <button className="btn-secondary h-8 text-xs gap-1.5 px-3">
            <Download size={13} />
            Export CSV
          </button>
        </div>
      </div>

      {/* Bulk action bar */}
      {selectedRows.size > 0 && (
        <div
          className="flex items-center gap-3 px-5 py-2.5 text-sm animate-slide-up"
          style={{ backgroundColor: '#E0EDF8', borderBottom: `1px solid var(--border)` }}
        >
          <span className="font-medium" style={{ color: 'var(--primary)' }}>{selectedRows.size} selected</span>
          <div className="flex items-center gap-2 ml-auto">
            <button className="text-xs font-medium px-3 py-1.5 rounded-lg hover:bg-white/50 transition-colors" style={{ color: 'var(--primary)' }}>
              Mark as Resolved
            </button>
            <button className="text-xs font-medium px-3 py-1.5 rounded-lg hover:bg-red-100 transition-colors" style={{ color: '#991B1B' }}>
              Cancel Selected
            </button>
            <button onClick={() => setSelectedRows(new Set())} className="text-xs" style={{ color: 'var(--muted-foreground)' }}>
              Clear
            </button>
          </div>
        </div>
      )}

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full" style={{ minWidth: '1100px' }}>
          <thead>
            <tr style={{ backgroundColor: 'var(--muted)' }}>
              <th className="px-4 py-3 w-10">
                <input
                  type="checkbox"
                  checked={selectedRows.size === paginated.length && paginated.length > 0}
                  onChange={toggleAll}
                  className="w-3.5 h-3.5 cursor-pointer"
                />
              </th>
              {[
                { key: 'ref' as SortKey, label: 'Ref #' },
                { key: 'userName' as SortKey, label: 'User' },
                { key: 'vehiclePlate' as SortKey, label: 'Vehicle' },
                { key: 'lot' as SortKey, label: 'Lot / Slot' },
                { key: 'date' as SortKey, label: 'Date' },
                { key: 'timeFrom' as SortKey, label: 'Time Window' },
                { key: 'duration' as SortKey, label: 'Duration' },
                { key: 'status' as SortKey, label: 'Status' },
                { key: 'fee' as SortKey, label: 'Fee' },
                { key: 'paymentStatus' as SortKey, label: 'Payment' },
              ].map((col) => (
                <th
                  key={`th-${col.key}`}
                  className="px-3 py-3 text-left cursor-pointer select-none group"
                  onClick={() => handleSort(col.key)}
                >
                  <div className="flex items-center gap-1.5">
                    <span
                      className="text-xs font-semibold uppercase tracking-wide group-hover:text-foreground transition-colors"
                      style={{ color: sortKey === col.key ? 'var(--primary)' : 'var(--muted-foreground)', letterSpacing: '0.05em' }}
                    >
                      {col.label}
                    </span>
                    <SortIcon col={col.key} />
                  </div>
                </th>
              ))}
              <th className="px-3 py-3 text-right">
                <span className="text-xs font-semibold uppercase tracking-wide" style={{ color: 'var(--muted-foreground)', letterSpacing: '0.05em' }}>
                  Actions
                </span>
              </th>
            </tr>
          </thead>
          <tbody>
            {paginated.length === 0 ? (
              <tr>
                <td colSpan={12} className="px-4 py-12 text-center">
                  <div className="flex flex-col items-center gap-2">
                    <Car size={24} style={{ color: 'var(--muted-foreground)' }} />
                    <p className="text-sm font-medium" style={{ color: 'var(--foreground)' }}>No bookings found</p>
                    <p className="text-xs" style={{ color: 'var(--muted-foreground)' }}>Try adjusting your search or filter</p>
                  </div>
                </td>
              </tr>
            ) : (
              paginated.map((booking, idx) => {
                const status = statusConfig[booking.status];
                const payment = paymentConfig[booking.paymentStatus];
                const role = roleColors[booking.userRole];
                const StatusIcon = status.icon;
                const isSelected = selectedRows.has(booking.id);

                return (
                  <tr
                    key={booking.id}
                    className={`border-t transition-colors ${idx % 2 === 1 ? '' : ''} ${isSelected ? '' : 'hover:bg-muted/40'}`}
                    style={{
                      borderColor: 'var(--border)',
                      backgroundColor: isSelected ? '#E0EDF8' : idx % 2 === 1 ? 'var(--muted)' : 'var(--card)',
                    }}
                  >
                    {/* Checkbox */}
                    <td className="px-4 py-3 w-10">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => toggleRow(booking.id)}
                        className="w-3.5 h-3.5 cursor-pointer"
                      />
                    </td>

                    {/* Ref */}
                    <td className="px-3 py-3">
                      <span className="text-xs font-mono font-semibold" style={{ color: 'var(--primary)' }}>{booking.ref}</span>
                    </td>

                    {/* User */}
                    <td className="px-3 py-3">
                      <div className="flex items-center gap-2">
                        <div
                          className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold flex-shrink-0"
                          style={{ backgroundColor: role.bg, color: role.color }}
                        >
                          {booking.userName.split(' ').map((n) => n[0]).join('').slice(0, 2)}
                        </div>
                        <div>
                          <p className="text-xs font-medium" style={{ color: 'var(--foreground)' }}>{booking.userName}</p>
                          <p className="text-xs" style={{ color: 'var(--muted-foreground)' }}>{booking.userRole}</p>
                        </div>
                      </div>
                    </td>

                    {/* Vehicle */}
                    <td className="px-3 py-3">
                      <p className="text-xs font-mono font-semibold" style={{ color: 'var(--foreground)' }}>{booking.vehiclePlate}</p>
                      <p className="text-xs" style={{ color: 'var(--muted-foreground)' }}>{booking.vehicleModel}</p>
                    </td>

                    {/* Lot/Slot */}
                    <td className="px-3 py-3">
                      <p className="text-xs font-medium" style={{ color: 'var(--foreground)' }}>{booking.lot}</p>
                      <p className="text-xs font-mono" style={{ color: 'var(--muted-foreground)' }}>Slot {booking.slot}</p>
                    </td>

                    {/* Date */}
                    <td className="px-3 py-3">
                      <span className="text-xs" style={{ color: 'var(--foreground)' }}>{booking.date}</span>
                    </td>

                    {/* Time */}
                    <td className="px-3 py-3">
                      <span className="text-xs font-mono" style={{ color: 'var(--foreground)' }}>
                        {booking.timeFrom} – {booking.timeTo}
                      </span>
                    </td>

                    {/* Duration */}
                    <td className="px-3 py-3">
                      <span className="text-xs font-mono tabular-nums" style={{ color: 'var(--foreground)' }}>{booking.duration}</span>
                    </td>

                    {/* Status */}
                    <td className="px-3 py-3">
                      <span
                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium whitespace-nowrap"
                        style={{ backgroundColor: status.bg, color: status.color }}
                      >
                        <StatusIcon size={10} />
                        {status.label}
                      </span>
                    </td>

                    {/* Fee */}
                    <td className="px-3 py-3">
                      <span className="text-xs font-semibold tabular-nums" style={{ color: 'var(--foreground)' }}>
                        ${booking.fee.toFixed(2)}
                      </span>
                    </td>

                    {/* Payment */}
                    <td className="px-3 py-3">
                      <span
                        className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium"
                        style={{ backgroundColor: payment.bg, color: payment.color }}
                      >
                        {payment.label}
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="px-3 py-3">
                      <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <div className="flex items-center gap-1">
                          <button
                            className="p-1.5 rounded-lg hover:bg-muted transition-colors"
                            title="View booking details"
                            aria-label="View booking"
                          >
                            <Eye size={13} style={{ color: 'var(--muted-foreground)' }} />
                          </button>
                          <button
                            className="p-1.5 rounded-lg hover:bg-muted transition-colors"
                            title="Edit booking"
                            aria-label="Edit booking"
                          >
                            <Edit2 size={13} style={{ color: 'var(--muted-foreground)' }} />
                          </button>
                          <button
                            className="p-1.5 rounded-lg hover:bg-red-50 transition-colors"
                            title="Cancel booking — this cannot be undone"
                            aria-label="Cancel booking"
                          >
                            <Trash2 size={13} style={{ color: '#EF4444' }} />
                          </button>
                          <div className="relative">
                            <button
                              className="p-1.5 rounded-lg hover:bg-muted transition-colors"
                              title="More actions"
                              aria-label="More actions"
                              onClick={() => setActiveMenu(activeMenu === booking.id ? null : booking.id)}
                            >
                              <MoreHorizontal size={13} style={{ color: 'var(--muted-foreground)' }} />
                            </button>
                            {activeMenu === booking.id && (
                              <div
                                className="absolute right-0 top-full mt-1 w-40 rounded-xl border shadow-elevated z-10 py-1 animate-fade-in"
                                style={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)' }}
                              >
                                {[
                                  { label: 'Send reminder', action: () => {} },
                                  { label: 'Issue refund', action: () => {} },
                                  { label: 'Mark no-show', action: () => {} },
                                  { label: 'Copy ref', action: () => {} },
                                ].map((item) => (
                                  <button
                                    key={`menu-${item.label}`}
                                    onClick={() => { item.action(); setActiveMenu(null); }}
                                    className="w-full text-left px-3 py-2 text-xs hover:bg-muted transition-colors"
                                    style={{ color: 'var(--foreground)' }}
                                  >
                                    {item.label}
                                  </button>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between px-5 py-3 border-t" style={{ borderColor: 'var(--border)' }}>
        <p className="text-xs" style={{ color: 'var(--muted-foreground)' }}>
          Showing {Math.min((page - 1) * perPage + 1, sorted.length)}–{Math.min(page * perPage, sorted.length)} of {sorted.length} bookings
        </p>
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            className="p-1.5 rounded-lg border transition-colors disabled:opacity-40 hover:bg-muted"
            style={{ borderColor: 'var(--border)' }}
            aria-label="Previous page"
          >
            <ChevronLeft size={14} style={{ color: 'var(--muted-foreground)' }} />
          </button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
            <button
              key={`page-${p}`}
              onClick={() => setPage(p)}
              className="w-7 h-7 rounded-lg text-xs font-medium transition-colors"
              style={{
                backgroundColor: page === p ? 'var(--primary)' : 'var(--card)',
                color: page === p ? 'var(--primary-foreground)' : 'var(--muted-foreground)',
                border: page === p ? 'none' : '1px solid var(--border)',
              }}
            >
              {p}
            </button>
          ))}
          <button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className="p-1.5 rounded-lg border transition-colors disabled:opacity-40 hover:bg-muted"
            style={{ borderColor: 'var(--border)' }}
            aria-label="Next page"
          >
            <ChevronRight size={14} style={{ color: 'var(--muted-foreground)' }} />
          </button>
        </div>
      </div>
    </div>
  );
}