'use client';

import React from 'react';
import { useWizardStore } from '@/store/useWizardStore';

export default function ShipmentWizard() {
  // Select exact atomic slices of state to prevent unnecessary component re-renders
  const { 
    step, originAddress, destinationAddress, weight, hazardousMaterial, validationError,
    setField, nextStep, prevStep, reset 
  } = useWizardStore();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Manifest secure dispatch executed via Zustand:', { originAddress, destinationAddress, weight, hazardousMaterial });
    reset();
  };

  return (
    <div className="w-full max-w-xl mx-auto bg-white border border-slate-200 shadow-sm rounded-xl p-6">
      <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-6">
        <h3 className="font-bold text-slate-800">Corporate Manifest Pipeline</h3>
        <span className="text-xs font-bold text-slate-400 bg-slate-50 px-2.5 py-1 rounded-md">
          Step {step} of 3
        </span>
      </div>

      {validationError && (
        <div className="mb-4 p-3 bg-rose-50 border border-rose-100 rounded-lg text-xs font-semibold text-rose-600">
          ⚠️ {validationError}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {step === 1 && (
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Origin Corporate Hub</label>
              <input 
                type="text" 
                value={originAddress}
                onChange={(e) => setField('originAddress', e.target.value)}
                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-blue-500" 
                placeholder="e.g. Northeast Logistics Node (NYC)"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Destination Facility</label>
              <input 
                type="text" 
                value={destinationAddress}
                onChange={(e) => setField('destinationAddress', e.target.value)}
                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-blue-500" 
                placeholder="e.g. Southwest Fulfilment Cluster (LAX)"
              />
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Payload Weight (kg)</label>
              <input 
                type="number" 
                value={weight || ''}
                onChange={(e) => setField('weight', Number(e.target.value))}
                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-blue-500" 
              />
            </div>
            <div className="flex items-center space-x-3 bg-amber-50/60 border border-amber-100 p-3 rounded-lg">
              <input 
                type="checkbox" 
                id="hazmat"
                checked={hazardousMaterial}
                onChange={(e) => setField('hazardousMaterial', e.target.checked)}
                className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500 border-slate-300"
              />
              <label htmlFor="hazmat" className="text-xs font-bold text-slate-700 select-none">
                Classified HAZMAT Cargo Tracking Flags Apply
              </label>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="bg-slate-50 border border-slate-100 rounded-xl p-4 space-y-2 text-xs text-slate-600">
            <h4 className="font-bold text-slate-800 uppercase tracking-wider mb-2">Verify Manifest Specifications</h4>
            <p><span className="font-semibold text-slate-700">Internal Route:</span> {originAddress} ➔ {destinationAddress}</p>
            <p><span className="font-semibold text-slate-700">Total Mass Payload:</span> {weight.toLocaleString()} kg</p>
            <p><span className="font-semibold text-slate-700">Cargo Type Class:</span> {hazardousMaterial ? '⚠️ HAZMAT Restricted Freight' : 'General Transit Freight'}</p>
          </div>
        )}

        <div className="flex items-center justify-between pt-4 border-t border-slate-100 mt-6">
          {step > 1 ? (
            <button
              type="button"
              onClick={prevStep}
              className="px-4 py-2 text-xs font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
            >
              Back
            </button>
          ) : <div />}

          {step < 3 ? (
            <button
              type="button"
              onClick={nextStep}
              className="px-4 py-2 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
            >
              Next
            </button>
          ) : (
            <button
              type="submit"
              className="px-4 py-2 text-xs font-bold text-white bg-green-600 hover:bg-green-700 rounded-lg transition-colors"
            >
              Confirm and Dispatch
            </button>
          )}
        </div>
      </form>
    </div>
  );
}