'use client';
import React from 'react';
import dynamic from 'next/dynamic';

const HourlyChartInner = dynamic(() => import('./HourlyChartInner'), { ssr: false });

export default function HourlyUtilizationChart() {
  return <HourlyChartInner />;
}