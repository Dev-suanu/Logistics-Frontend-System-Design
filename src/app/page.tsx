import React from 'react';
import dynamic from 'next/dynamic';
import { generateMockShipments } from '@/mock/data-factory';
import ShipmentWizard from '@/components/dashboard/ShipmentWizard';

// Bundle Split the heavy grid system. Turn off server-side execution 
// to prevent windowing layout calculations from triggering hydration mismatch errors.
const VirtualManifestTable = dynamic(
  () => import('@/components/dashboard/VirtualManifestTable'),
  { 
    ssr: false, 
    loading: () => (
      <div className="w-full h-[400px] bg-slate-50 border border-slate-200 animate-pulse rounded-xl flex items-center justify-center">
        <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Mounting virtualized grid pipeline...</span>
      </div>
    )
  }
);

export default async function Home() {
  // Generate 10,000 components securely directly inside the Server Node execution layer
  const shipments = generateMockShipments(10000);

  return (
    <main className="min-h-screen bg-slate-50/50 p-6 md:p-12 space-y-12">
      <header className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight sm:text-3xl">Command Operations Deck</h1>
          <p className="text-xs text-slate-500 mt-1">Staging sandbox practicing high performance frontend system patterns.</p>
        </div>
        <div className="flex items-center">
          <span className="text-xs font-bold bg-blue-50 text-blue-700 px-3 py-1.5 rounded-full border border-blue-200 tracking-wide">
            Network Status: Operational Ecosystem
          </span>
        </div>
      </header>

      {/* State Architecture Segment */}
      <section className="max-w-7xl mx-auto">
        <ShipmentWizard />
      </section>

      {/* High-Performance Rendering Segment */}
      <section className="max-w-7xl mx-auto space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold text-slate-800 uppercase tracking-wider">Active Fleet Resource Manifest</h2>
          <span className="text-xs font-bold text-slate-500 bg-white border border-slate-200 px-3 py-1 rounded-md shadow-sm">
            Rows Instantiated: {shipments.length.toLocaleString()}
          </span>
        </div>
        <VirtualManifestTable data={shipments} rowHeight={52} viewportHeight={500} />
      </section>
    </main>
  );
}