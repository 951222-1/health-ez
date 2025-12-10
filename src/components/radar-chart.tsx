"use client";

import React from 'react';

export const RadarChart = () => {
  return (
    <div className="relative w-full h-48 flex items-center justify-center">
      <svg viewBox="0 0 100 100" className="w-full h-full max-w-[200px]">
        {/* Grid */}
        <polygon points="50,10 90,30 90,70 50,90 10,70 10,30" fill="none" stroke="#e2e8f0" strokeWidth="1" />
        <polygon points="50,30 70,40 70,60 50,70 30,60 30,40" fill="none" stroke="#e2e8f0" strokeWidth="1" />
        
        {/* Data Area - Risk Zone */}
        <polygon points="50,20 80,35 70,65 50,80 20,60 30,35" fill="rgba(239, 68, 68, 0.2)" stroke="#ef4444" strokeWidth="2" />
        
        {/* Labels */}
        <text x="50" y="8" fontSize="6" textAnchor="middle" fill="#64748b">心血管風險</text>
        <text x="92" y="30" fontSize="6" textAnchor="start" fill="#64748b">關節活動度</text>
        <text x="92" y="72" fontSize="6" textAnchor="start" fill="#64748b">骨質密度</text>
        <text x="50" y="98" fontSize="6" textAnchor="middle" fill="#64748b">平衡能力</text>
        <text x="8" y="72" fontSize="6" textAnchor="end" fill="#64748b">血壓穩定</text>
        <text x="8" y="30" fontSize="6" textAnchor="end" fill="#64748b">疼痛耐受</text>
      </svg>
      {/* Alert Dot */}
      <div className="absolute top-[35%] right-[25%] w-3 h-3 bg-red-500 rounded-full animate-ping"></div>
    </div>
  );
};
