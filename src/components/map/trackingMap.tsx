// components/map/TrackingMap.tsx
"use client";
import { useState, useEffect } from "react";
import { createMockParcel, Parcel } from "@/utils/mockData";

export default function TrackingMap({ trackingId }: { trackingId: string }) {
  const [parcel, setParcel] = useState<Parcel | null>(null);

  useEffect(() => {
    // 1. Simulate initial API fetch from backend
    const activeParcel = createMockParcel({ trackingId, status: "in-transit" });
    setParcel(activeParcel);

    // 2. Simulate real-time tracking coordinates stream from Node.js
    const interval = setInterval(() => {
      setParcel((prevParcel) => {
        if (!prevParcel) return null;
        return {
          ...prevParcel,
          currentLocation: {
            // Incrementally alter coordinates slightly to simulate motion
            lat: prevParcel.currentLocation.lat + 0.0002,
            lng: prevParcel.currentLocation.lng + 0.0002,
          },
        };
      });
    }, 3000); // Updates every 3 seconds

    return () => clearInterval(interval);
  }, [trackingId]);

  if (!parcel) return <div className="text-white">Locating parcel...</div>;

  return (
    <div className="w-full h-[400px] bg-slate-900 rounded-xl border border-slate-800 p-4 relative overflow-hidden flex flex-col justify-between">
      {/* Visual Placeholder for the real map script (Leaflet/Google Maps) */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px]"></div>
      
      <div className="z-10 bg-slate-950/80 p-3 rounded-lg border border-slate-700/50 backdrop-blur-sm max-w-xs">
        <p className="text-xs text-emerald-400 font-mono tracking-wider font-bold">● LIVE TRACKING</p>
        <p className="text-sm font-semibold text-slate-200 mt-1">ID: {parcel.trackingId}</p>
        <p className="text-xs text-slate-400">Lat: {parcel.currentLocation.lat.toFixed(5)} | Lng: {parcel.currentLocation.lng.toFixed(5)}</p>
      </div>

      <div className="z-10 text-xs text-slate-500 font-mono text-right bg-slate-950/40 p-2 rounded self-end">
        [Frontend Mock Map Canvas Layer]
      </div>
    </div>
  );
}