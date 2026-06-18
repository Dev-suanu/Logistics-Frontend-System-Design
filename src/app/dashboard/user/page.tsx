"use client";
import { useState } from "react";
import { createMockParcel, Parcel } from "@/utils/mockData";

// Generate a quick list of 3 mock parcels for our view state
const initialParcels = [
  createMockParcel({ status: "in-transit", recipient: "Amadi Chukwu" }),
  createMockParcel({ status: "pending", recipient: "Blessing George" }),
  createMockParcel({ status: "delivered", recipient: "Tari Nelson" }),
];

export default function UserDashboard() {
  const [parcels] = useState<Parcel[]>(initialParcels);
  const [selectedParcel, setSelectedParcel] = useState<Parcel | null>(initialParcels[0]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 p-6 max-w-7xl mx-auto">
      {/* Left Panel: Active Orders List */}
      <div className="lg:col-span-1 space-y-4">
        <h2 className="text-xl font-bold text-slate-800">My Shipments</h2>
        <div className="space-y-3">
          {parcels.map((parcel) => (
            <button
              key={parcel.trackingId}
              onClick={() => setSelectedParcel(parcel)}
              className={`w-full text-left p-4 rounded-xl border transition-all ${
                selectedParcel?.trackingId === parcel.trackingId
                  ? "border-indigo-600 bg-indigo-50/50 shadow-sm"
                  : "border-slate-200 bg-white hover:border-slate-300"
              }`}
            >
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-mono font-bold text-slate-500">{parcel.trackingId}</span>
                <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
                  parcel.status === "delivered" ? "bg-emerald-100 text-emerald-700" :
                  parcel.status === "in-transit" ? "bg-amber-100 text-amber-700" : "bg-slate-100 text-slate-700"
                }`}>
                  {parcel.status}
                </span>
              </div>
              <p className="text-sm font-medium text-slate-700 truncate">To: {parcel.recipient}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Right Panel: Detailed Delivery Pipeline Status View */}
      <div className="lg:col-span-2 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
        {selectedParcel ? (
          <div className="space-y-6">
            <div className="border-b border-slate-100 pb-4">
              <h3 className="text-lg font-bold text-slate-800">Tracking Overview</h3>
              <p className="text-sm text-slate-500 font-mono mt-1">{selectedParcel.trackingId}</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-3 bg-slate-50 rounded-lg">
                <p className="text-xs text-slate-400 uppercase font-bold tracking-wider">Estimated Delivery</p>
                <p className="text-sm font-semibold text-slate-700 mt-0.5">{selectedParcel.estimatedDelivery}</p>
              </div>
              <div className="p-3 bg-slate-50 rounded-lg">
                <p className="text-xs text-slate-400 uppercase font-bold tracking-wider">Current Destination</p>
                <p className="text-sm font-semibold text-slate-700 mt-0.5">{selectedParcel.recipient}</p>
              </div>
            </div>

            {/* Simulated Map Container Wrapper */}
            <div className="bg-slate-900 text-slate-400 h-64 rounded-xl flex items-center justify-center font-mono text-xs border border-slate-800">
              [Map Integration Canvas Area for {selectedParcel.trackingId}]
            </div>
          </div>
        ) : (
          <div className="h-full flex items-center justify-center text-slate-400">
            Select a parcel shipment to review tracking mechanics.
          </div>
        )}
      </div>
    </div>
  );
}