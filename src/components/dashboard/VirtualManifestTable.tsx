'use client';

import React, { useState, useRef, UIEvent } from 'react';
import { Shipment } from '@/types/logistics';

interface TableProps {
  data: Shipment[];
  rowHeight: number;
  viewportHeight: number;
}

export default function VirtualManifestTable({ data, rowHeight, viewportHeight }: TableProps) {
  const [scrollTop, setScrollTop] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const totalHeight = data.length * rowHeight;
  
  // Calculate index window boundaries with a 2-row buffer above and below
  const startIndex = Math.max(0, Math.floor(scrollTop / rowHeight) - 2);
  const endIndex = Math.min(data.length - 1, Math.floor((scrollTop + viewportHeight) / rowHeight) + 2);

  const visibleRows = data.slice(startIndex, endIndex + 1);
  const offsetY = startIndex * rowHeight;

  const handleScroll = (e: UIEvent<HTMLDivElement>) => {
    setScrollTop(e.currentTarget.scrollTop);
  };

  return (
    <div className="w-full border border-slate-200 rounded-xl bg-white overflow-hidden shadow-sm">
      {/* Fixed Sticky Header */}
      <div className="grid grid-cols-5 gap-4 bg-slate-50 border-b border-slate-200 p-4 text-xs font-bold text-slate-500 uppercase tracking-wider">
        <div>Tracking Number</div>
        <div>Carrier</div>
        <div>Origin ➔ Destination</div>
        <div>Weight</div>
        <div>Status</div>
      </div>

      {/* Visible Scrolling Window Wrapper */}
      <div 
        ref={containerRef}
        onScroll={handleScroll}
        style={{ height: viewportHeight }}
        className="overflow-y-auto relative w-full"
      >
        {/* Invisible canvas spacer setting the absolute scroll height boundary */}
        <div style={{ height: totalHeight }} className="w-full pointer-events-none absolute top-0 left-0" />

        {/* Dynamic sliding layout tray holding the current recycled DOM nodes */}
        <div 
          style={{ transform: `translateY(${offsetY}px)` }}
          className="absolute top-0 left-0 right-0 w-full flex flex-col"
        >
          {visibleRows.map((shipment) => (
            <div 
              key={shipment.id} 
              style={{ height: rowHeight }}
              className="grid grid-cols-5 gap-4 px-4 items-center border-b border-slate-100 text-sm text-slate-700 hover:bg-slate-50/80 transition-colors"
            >
              <div className="font-mono font-medium text-blue-600">{shipment.trackingNumber}</div>
              <div>{shipment.carrier}</div>
              <div className="truncate text-xs text-slate-500">
                {shipment.origin.address.split(',')[0]} ➔ {shipment.destination.address.split(',')[0]}
              </div>
              <div className="font-medium">{shipment.weight.toLocaleString()} kg</div>
              <div>
                <span className={`inline-flex items-center px-2.5 py-0.5 text-xs font-semibold rounded-full ${
                  shipment.status === 'DELIVERED' ? 'bg-green-50 text-green-700 ring-1 ring-green-600/20' :
                  shipment.status === 'IN_TRANSIT' ? 'bg-blue-50 text-blue-700 ring-1 ring-blue-600/20' :
                  shipment.status === 'EXCEPTION' ? 'bg-rose-50 text-rose-700 ring-1 ring-rose-600/10' :
                  'bg-amber-50 text-amber-700 ring-1 ring-amber-600/10'
                }`}>
                  {shipment.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}