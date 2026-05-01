'use client';
import React from 'react';
import {
  ParkingSquare, CalendarCheck, DollarSign, Clock,
  AlertTriangle, TrendingUp, TrendingDown, Users, Activity
} from 'lucide-react';
import Icon from '@/components/ui/AppIcon';


interface KPICard {
  id: string;
  title: string;
  value: string;
  subtitle: string;
  trend: number;
  trendLabel: string;
  icon: React.ElementType;
  accentColor: string;
  bgColor: string;
  textColor: string;
  isHero?: boolean;
  isAlert?: boolean;
  colSpan?: number;
}

const kpiCards: KPICard[] = [
  {
    id: 'kpi-occupancy',
    title: 'Current Occupancy',
    value: '74.3%',
    subtitle: '893 of 1,202 slots occupied',
    trend: 6.2,
    trendLabel: 'vs yesterday same time',
    icon: ParkingSquare,
    accentColor: 'var(--primary)',
    bgColor: '#E0EDF8',
    textColor: 'var(--primary)',
    isHero: true,
    colSpan: 2,
  },
  {
    id: 'kpi-active-bookings',
    title: 'Active Bookings',
    value: '312',
    subtitle: '48 check-ins last hour',
    trend: 12.4,
    trendLabel: 'vs 1hr ago',
    icon: CalendarCheck,
    accentColor: 'var(--accent)',
    bgColor: '#E0F5F3',
    textColor: 'var(--accent)',
  },
  {
    id: 'kpi-revenue-today',
    title: "Today's Revenue",
    value: '$4,821',
    subtitle: 'Goal: $5,500 — 87.7% reached',
    trend: 3.8,
    trendLabel: 'vs yesterday',
    icon: DollarSign,
    accentColor: '#10B981',
    bgColor: '#ECFDF5',
    textColor: '#065F46',
  },
  {
    id: 'kpi-avg-duration',
    title: 'Avg Stay Duration',
    value: '2h 14m',
    subtitle: 'Median: 1h 52m',
    trend: -0.3,
    trendLabel: 'vs 7-day avg',
    icon: Clock,
    accentColor: '#6366F1',
    bgColor: '#EEF2FF',
    textColor: '#3730A3',
  },
  {
    id: 'kpi-violations',
    title: 'Active Violations',
    value: '7',
    subtitle: '3 overstay · 4 unauthorized',
    trend: 133,
    trendLabel: 'vs yesterday (3)',
    icon: AlertTriangle,
    accentColor: '#EF4444',
    bgColor: '#FEF2F2',
    textColor: '#991B1B',
    isAlert: true,
  },
  {
    id: 'kpi-no-show',
    title: 'No-Show Rate',
    value: '8.4%',
    subtitle: '26 bookings, no check-in',
    trend: -1.2,
    trendLabel: 'improving vs last week',
    icon: Users,
    accentColor: '#F59E0B',
    bgColor: '#FFFBEB',
    textColor: '#92400E',
  },
  {
    id: 'kpi-peak-utilization',
    title: 'Peak Hour',
    value: '10–11 AM',
    subtitle: '97% full — dynamic pricing active',
    trend: 0,
    trendLabel: 'Expected daily peak',
    icon: Activity,
    accentColor: '#8B5CF6',
    bgColor: '#F5F3FF',
    textColor: '#5B21B6',
  },
];

export default function KPIBentoGrid() {
  // Grid plan: 7 cards → grid-cols-4
  // Row 1: hero(2col) + 2 regular = 4 cols
  // Row 2: 3 regular (col-span-1 each) + last card spans remaining
  // Adjusted: Row 2: 4 cards in 4 cols (cards 3-6), Row 3: 1 card spanning 2 cols centered
  // Final: Row1: hero(2)+card2+card3 | Row2: card4+card5+card6+card7

  const heroCard = kpiCards[0];
  const row1Rest = kpiCards.slice(1, 3);
  const row2Cards = kpiCards.slice(3);

  return (
    <div className="space-y-4">
      {/* Row 1: Hero (2 cols) + 2 regular */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 2xl:grid-cols-4 gap-4">
        <KPICardComponent card={heroCard} isHero />
        {row1Rest.map((card) => (
          <KPICardComponent key={card.id} card={card} />
        ))}
      </div>

      {/* Row 2: 4 regular cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 2xl:grid-cols-4 gap-4">
        {row2Cards.map((card) => (
          <KPICardComponent key={card.id} card={card} />
        ))}
      </div>
    </div>
  );
}

function KPICardComponent({ card, isHero }: { card: KPICard; isHero?: boolean }) {
  const Icon = card.icon;
  const isPositiveTrend = card.trend > 0;
  const TrendIcon = isPositiveTrend ? TrendingUp : TrendingDown;
  const isBadTrend = card.isAlert && card.trend > 0;

  return (
    <div
      className={`rounded-xl border p-4 flex flex-col gap-3 shadow-card transition-shadow hover:shadow-elevated ${
        isHero ? 'xl:col-span-2' : ''
      } ${card.isAlert ? 'ring-1 ring-red-200' : ''}`}
      style={{
        backgroundColor: card.isAlert ? '#FFF8F8' : 'var(--card)',
        borderColor: card.isAlert ? '#FECACA' : 'var(--border)',
      }}
    >
      {/* Top row */}
      <div className="flex items-start justify-between">
        <div>
          <p
            className="text-xs font-medium uppercase tracking-wide"
            style={{ color: 'var(--muted-foreground)', letterSpacing: '0.06em' }}
          >
            {card.title}
          </p>
        </div>
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
          style={{ backgroundColor: card.bgColor }}
        >
          <Icon size={16} style={{ color: card.textColor }} />
        </div>
      </div>

      {/* Value */}
      <div>
        <p
          className={`font-bold tabular-nums leading-none ${isHero ? 'text-4xl' : 'text-2xl'}`}
          style={{ color: card.textColor }}
        >
          {card.value}
        </p>
        <p className="text-xs mt-1.5" style={{ color: 'var(--muted-foreground)' }}>
          {card.subtitle}
        </p>
      </div>

      {/* Trend */}
      {card.trend !== 0 && (
        <div className="flex items-center gap-1.5 mt-auto">
          <div
            className="flex items-center gap-1 px-1.5 py-0.5 rounded-md text-xs font-medium"
            style={{
              backgroundColor: isBadTrend ? '#FEE2E2' : isPositiveTrend ? '#ECFDF5' : '#FEF2F2',
              color: isBadTrend ? '#991B1B' : isPositiveTrend ? '#065F46' : '#991B1B',
            }}
          >
            <TrendIcon size={11} />
            <span>{Math.abs(card.trend)}%</span>
          </div>
          <span className="text-xs" style={{ color: 'var(--muted-foreground)' }}>{card.trendLabel}</span>
        </div>
      )}
      {card.trend === 0 && (
        <div className="flex items-center gap-1.5 mt-auto">
          <span className="text-xs" style={{ color: 'var(--muted-foreground)' }}>{card.trendLabel}</span>
        </div>
      )}
    </div>
  );
}