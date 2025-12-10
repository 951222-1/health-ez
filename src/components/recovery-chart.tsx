"use client";

import React from 'react';

export const RecoveryChart = () => (
  <div className="w-full h-32 mt-4 relative bg-slate-50 rounded-lg p-2 overflow-hidden">
    <svg viewBox="0 0 300 100" className="w-full h-full" preserveAspectRatio="none">
      {/* Target Curve */}
      <path d="M0,90 Q150,50 300,10" fill="none" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="5,5" vectorEffect="non-scaling-stroke" />
      {/* Actual Progress */}
      <path d="M0,90 Q100,60 180,45" fill="none" stroke="#10b981" strokeWidth="3" vectorEffect="non-scaling-stroke" />
      {/* Current Point */}
      <circle cx="180" cy="45" r="4" fill="#10b981" vectorEffect="non-scaling-stroke" />
      {/* Projection Area */}
      <path d="M180,45 Q240,30 300,10" fill="none" stroke="#10b981" strokeWidth="2" strokeOpacity="0.4" strokeDasharray="2,2" vectorEffect="non-scaling-stroke" />
    </svg>
    <div className="absolute top-2 right-2 text-xs text-emerald-600 font-bold bg-emerald-100 px-2 py-1 rounded">
      預測：兩週後達標
    </div>
  </div>
);
