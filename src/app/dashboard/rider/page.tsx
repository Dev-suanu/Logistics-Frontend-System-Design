"use client";
import { useState } from "react";
import { createMockParcel, Parcel } from "@/utils/mockData";

export default function RiderDashboard() {
  const [activeJob, setActiveJob] = useState<Parcel>(
    createMockParcel({ trackingId: "TRK-RIDER99", status: "pending", recipient: "Precious Alali" })
  );

  const updateStatus = (nextStatus: Parcel["status"]) => {
    setActiveJob((prev) => ({ ...prev, status: nextStatus }));
  };

  return (
    <div className="max-w-md mx-auto p-4 min-h-screen bg-slate-50 flex flex-col justify-between pb-8">
      {/* Top Section: Assignment Metrics card */}
      <div className="space-y-4">
        <header className="flex justify-between items-center py-2">
          <h2 className="text-xl font-black text-slate-800">Rider Console</h2>
          <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse" />
        </header>

        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
          <div>
            <span className="text-xs font-mono font-bold px-2 py-1 bg-slate-100 rounded text-slate-600">
              {activeJob.trackingId}
            </span>
            <h3 className="text-lg font-bold text-slate-800 mt-3">Drop-off Assignment</h3>
            <p className="text-sm text-slate-600 mt-1">Contact: {activeJob.recipient}</p>
          </div>

          <div className="border-t border-slate-100 pt-3 flex justify-between items-center">
            <span className="text-xs text-slate-400 font-medium">Manifest Status:</span>
            <span className={`px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider ${
              activeJob.status === "delivered" ? "bg-emerald-100 text-emerald-800" :
              activeJob.status === "in-transit" ? "bg-amber-100 text-amber-800" : "bg-blue-100 text-blue-800"
            }`}>
              {activeJob.status}
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Section: Primary Tactical Status Update Action Buttons */}
      <div className="space-y-3 mt-6">
        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest text-center">Update Dispatch State</p>
        
        <button
          onClick={() => updateStatus("in-transit")}
          disabled={activeJob.status !== "pending"}
          className="w-full bg-slate-900 text-white font-bold py-4 rounded-xl active:scale-[0.99] transition-transform disabled:opacity-40 disabled:pointer-events-none"
        >
          Confirm Pickup (Start Transit)
        </button>

        <button
          onClick={() => updateStatus("delivered")}
          disabled={activeJob.status !== "in-transit"}
          className="w-full bg-emerald-600 text-white font-bold py-4 rounded-xl active:scale-[0.99] transition-transform disabled:opacity-40 disabled:pointer-events-none shadow-sm shadow-emerald-200"
        >
          Mark as Complete & Delivered
        </button>
      </div>
    </div>
  );
}