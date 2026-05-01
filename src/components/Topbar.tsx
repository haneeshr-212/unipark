'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { Menu, Bell, Search, ChevronLeft, ChevronRight, RefreshCw } from 'lucide-react';

interface TopbarProps {
  onMenuToggle: () => void;
  onSidebarToggle: () => void;
  sidebarCollapsed: boolean;
}

export default function Topbar({ onMenuToggle, onSidebarToggle, sidebarCollapsed }: TopbarProps) {
  const [searchFocused, setSearchFocused] = useState(false);

  return (
    <header
      className="flex items-center justify-between px-4 lg:px-6 h-14 border-b flex-shrink-0 z-20"
      style={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)' }}
    >
      {/* Left */}
      <div className="flex items-center gap-3">
        {/* Mobile hamburger */}
        <button
          onClick={onMenuToggle}
          className="p-1.5 rounded-lg hover:bg-muted transition-colors lg:hidden"
          aria-label="Open menu"
        >
          <Menu size={20} style={{ color: 'var(--muted-foreground)' }} />
        </button>

        {/* Desktop sidebar toggle */}
        <button
          onClick={onSidebarToggle}
          className="p-1.5 rounded-lg hover:bg-muted transition-colors hidden lg:flex items-center justify-center"
          aria-label="Toggle sidebar"
        >
          {sidebarCollapsed ? (
            <ChevronRight size={18} style={{ color: 'var(--muted-foreground)' }} />
          ) : (
            <ChevronLeft size={18} style={{ color: 'var(--muted-foreground)' }} />
          )}
        </button>

        {/* Search */}
        <div className={`hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg border transition-all duration-200 ${searchFocused ? 'ring-2' : ''}`}
          style={{
            borderColor: searchFocused ? 'var(--primary)' : 'var(--border)',
            backgroundColor: 'var(--muted)',
            ringColor: 'rgba(15,76,129,0.15)',
          }}
        >
          <Search size={15} style={{ color: 'var(--muted-foreground)' }} />
          <input
            type="text"
            placeholder="Search bookings, users, slots..."
            className="bg-transparent text-sm outline-none w-56 xl:w-72"
            style={{ color: 'var(--foreground)' }}
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
          />
          <kbd className="hidden xl:inline-flex items-center gap-0.5 px-1.5 py-0.5 text-xs rounded border" style={{ borderColor: 'var(--border)', color: 'var(--muted-foreground)', backgroundColor: 'var(--card)' }}>
            ⌘K
          </kbd>
        </div>
      </div>

      {/* Right */}
      <div className="flex items-center gap-2">
        {/* Last updated */}
        <div className="hidden xl:flex items-center gap-1.5 text-xs" style={{ color: 'var(--muted-foreground)' }}>
          <RefreshCw size={12} />
          <span>Updated 2 min ago</span>
        </div>

        {/* Nav links */}
        <nav className="hidden md:flex items-center gap-1 mr-2">
          <Link
            href="/"
            className="px-3 py-1.5 rounded-lg text-sm font-medium transition-colors hover:bg-muted"
            style={{ color: 'var(--muted-foreground)' }}
          >
            Login
          </Link>
          <Link
            href="/slot-availability-booking"
            className="px-3 py-1.5 rounded-lg text-sm font-medium transition-colors hover:bg-muted"
            style={{ color: 'var(--muted-foreground)' }}
          >
            Book Parking
          </Link>
        </nav>

        {/* Notifications */}
        <button className="relative p-2 rounded-lg hover:bg-muted transition-colors" aria-label="Notifications">
          <Bell size={18} style={{ color: 'var(--muted-foreground)' }} />
          <span
            className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full border-2"
            style={{ backgroundColor: 'var(--danger)', borderColor: 'var(--card)' }}
          />
        </button>

        {/* Avatar */}
        <div
          className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold cursor-pointer"
          style={{ backgroundColor: 'var(--primary)', color: 'var(--primary-foreground)' }}
        >
          PA
        </div>
      </div>
    </header>
  );
}