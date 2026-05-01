'use client';
import React from 'react';
import Link from 'next/link';
import AppLogo from '@/components/ui/AppLogo';
import {
  LayoutDashboard,
  ParkingSquare,
  CalendarCheck,
  Users,
  CreditCard,
  BarChart3,
  Settings,
  Bell,
  ShieldCheck,
  Car,
  AlertTriangle,
  ChevronRight,
} from 'lucide-react';
import Icon from '@/components/ui/AppIcon';


interface SidebarProps {
  collapsed: boolean;
  mobileOpen: boolean;
  onMobileClose: () => void;
  activeRoute?: string;
}

interface NavItem {
  label: string;
  icon: React.ElementType;
  href: string;
  badge?: number;
  group?: string;
}

const navItems: NavItem[] = [
  { label: 'Dashboard', icon: LayoutDashboard, href: '/admin-dashboard', group: 'Operations' },
  { label: 'Parking Slots', icon: ParkingSquare, href: '/admin-dashboard', group: 'Operations' },
  { label: 'Bookings', icon: CalendarCheck, href: '/slot-availability-booking', badge: 12, group: 'Operations' },
  { label: 'Violations', icon: AlertTriangle, href: '/admin-dashboard', badge: 3, group: 'Operations' },
  { label: 'Users', icon: Users, href: '/admin-dashboard', group: 'Management' },
  { label: 'Vehicles', icon: Car, href: '/admin-dashboard', group: 'Management' },
  { label: 'Payments', icon: CreditCard, href: '/admin-dashboard', group: 'Management' },
  { label: 'Reports', icon: BarChart3, href: '/admin-dashboard', group: 'Analytics' },
  { label: 'Alerts', icon: Bell, href: '/admin-dashboard', badge: 5, group: 'Analytics' },
  { label: 'Access Control', icon: ShieldCheck, href: '/admin-dashboard', group: 'System' },
  { label: 'Settings', icon: Settings, href: '/admin-dashboard', group: 'System' },
];

const groups = ['Operations', 'Management', 'Analytics', 'System'];

export default function Sidebar({ collapsed, mobileOpen, onMobileClose, activeRoute }: SidebarProps) {
  const sidebarWidth = collapsed ? 'w-16' : 'w-60';

  return (
    <>
      {/* Desktop sidebar */}
      <aside
        className={`
          fixed left-0 top-0 h-full z-30 flex-col border-r transition-all duration-300 ease-in-out
          hidden lg:flex
          ${sidebarWidth}
        `}
        style={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)' }}
      >
        <SidebarContent collapsed={collapsed} activeRoute={activeRoute} />
      </aside>

      {/* Mobile sidebar */}
      <aside
        className={`
          fixed left-0 top-0 h-full z-50 flex flex-col border-r w-60 transition-transform duration-300 ease-in-out lg:hidden
          ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
        style={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)' }}
      >
        <div className="flex items-center justify-between px-4 py-4 border-b" style={{ borderColor: 'var(--border)' }}>
          <div className="flex items-center gap-2">
            <AppLogo size={32} />
            <span className="font-semibold text-base" style={{ color: 'var(--primary)' }}>UniPark</span>
          </div>
          <button
            onClick={onMobileClose}
            className="p-1.5 rounded-lg hover:bg-muted transition-colors"
            aria-label="Close sidebar"
          >
            <ChevronRight size={18} style={{ color: 'var(--muted-foreground)' }} />
          </button>
        </div>
        <SidebarContent collapsed={false} activeRoute={activeRoute} />
      </aside>
    </>
  );
}

function SidebarContent({ collapsed, activeRoute }: { collapsed: boolean; activeRoute?: string }) {
  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Logo */}
      {!collapsed && (
        <div className="flex items-center gap-2.5 px-4 py-4 border-b" style={{ borderColor: 'var(--border)' }}>
          <AppLogo size={32} />
          <div>
            <span className="font-semibold text-base block" style={{ color: 'var(--primary)' }}>UniPark</span>
            <span className="text-xs" style={{ color: 'var(--muted-foreground)' }}>Admin Portal</span>
          </div>
        </div>
      )}
      {collapsed && (
        <div className="flex items-center justify-center py-4 border-b" style={{ borderColor: 'var(--border)' }}>
          <AppLogo size={32} />
        </div>
      )}

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-3 px-2 space-y-0.5">
        {groups.map((group) => {
          const groupItems = navItems.filter((item) => item.group === group);
          return (
            <div key={`group-${group}`} className="mb-1">
              {!collapsed && (
                <p
                  className="px-3 pt-3 pb-1 text-xs font-semibold uppercase tracking-widest"
                  style={{ color: 'var(--muted-foreground)', letterSpacing: '0.08em' }}
                >
                  {group}
                </p>
              )}
              {collapsed && <div className="my-2 border-t mx-2" style={{ borderColor: 'var(--border)' }} />}
              {groupItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeRoute === item.href;
                return (
                  <Link
                    key={`nav-${item.label}`}
                    href={item.href}
                    className={`sidebar-item ${isActive ? 'active' : ''} ${collapsed ? 'justify-center px-2' : ''}`}
                    title={collapsed ? item.label : undefined}
                  >
                    <Icon size={18} className="flex-shrink-0" />
                    {!collapsed && (
                      <>
                        <span className="flex-1 text-sm">{item.label}</span>
                        {item.badge && (
                          <span
                            className="text-xs font-semibold px-1.5 py-0.5 rounded-full min-w-[20px] text-center"
                            style={{
                              backgroundColor: item.badge > 4 ? '#FEF2F2' : '#FFF7ED',
                              color: item.badge > 4 ? '#991B1B' : '#92400E',
                            }}
                          >
                            {item.badge}
                          </span>
                        )}
                      </>
                    )}
                    {collapsed && item.badge && (
                      <span
                        className="absolute top-1 right-1 w-2 h-2 rounded-full"
                        style={{ backgroundColor: 'var(--danger)' }}
                      />
                    )}
                  </Link>
                );
              })}
            </div>
          );
        })}
      </nav>

      {/* User profile */}
      {!collapsed && (
        <div className="border-t p-3" style={{ borderColor: 'var(--border)' }}>
          <div className="flex items-center gap-2.5 px-2 py-2 rounded-lg hover:bg-muted transition-colors cursor-pointer">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold flex-shrink-0"
              style={{ backgroundColor: 'var(--primary)', color: 'var(--primary-foreground)' }}
            >
              PA
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">Parking Admin</p>
              <p className="text-xs truncate" style={{ color: 'var(--muted-foreground)' }}>admin@unipark.edu</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}