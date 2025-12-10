
"use client";

import React from 'react';
import Image from 'next/image';
import { BrainCircuit, Scale, ShieldAlert, Smartphone, Target, Clock, Sparkles } from 'lucide-react';
import type { Patient } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export const Card = ({ children, className = "" }: { children: React.ReactNode, className?: string }) => (
  <div className={`bg-white rounded-xl shadow-sm border border-slate-100 ${className}`}>
    {children}
  </div>
);

export const RadarChart = () => (
  <div className="relative w-full h-48 flex items-center justify-center">
    <svg viewBox="0 0 100 100" className="w-full h-full max-w-[200px]">
      <polygon points="50,10 90,30 90,70 50,90 10,70 10,30" fill="none" stroke="#e2e8f0" strokeWidth="1" />
      <polygon points="50,30 70,40 70,60 50,70 30,60 30,40" fill="none" stroke="#e2e8f0" strokeWidth="1" />
      <polygon points="50,20 80,35 70,65 50,80 20,60 30,35" fill="rgba(239, 68, 68, 0.2)" stroke="#ef4444" strokeWidth="2" />
      <text x="50" y="8" fontSize="6" textAnchor="middle" fill="#64748b">心血管風險</text>
      <text x="92" y="30" fontSize="6" textAnchor="start" fill="#64748b">關節活動度</text>
      <text x="92" y="72" fontSize="6" textAnchor="start" fill="#64748b">骨質密度</text>
      <text x="50" y="98" fontSize="6" textAnchor="middle" fill="#64748b">平衡能力</text>
      <text x="8" y="72" fontSize="6" textAnchor="end" fill="#64748b">血壓穩定</text>
      <text x="8" y="30" fontSize="6" textAnchor="end" fill="#64748b">疼痛耐受</text>
    </svg>
    <div className="absolute top-[35%] right-[25%] w-3 h-3 bg-red-500 rounded-full animate-ping"></div>
  </div>
);

export const RecoveryChart = ({ rate }: { rate: number }) => (
    <div className="w-full h-32 mt-4 relative bg-slate-50 rounded-lg p-2 overflow-hidden">
    <svg viewBox="0 0 300 100" className="w-full h-full" preserveAspectRatio="none">
      <path d="M0,90 Q150,50 300,10" fill="none" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="5,5" vectorEffect="non-scaling-stroke" />
      <path d={`M0,90 Q${rate * 1.5},${90 - rate * 0.5} ${rate * 3},${90 - rate * 0.8}`} fill="none" stroke={rate > 50 ? "#10b981" : "#f59e0b"} strokeWidth="3" vectorEffect="non-scaling-stroke" />
      <circle cx={rate * 3} cy={90 - rate * 0.8} r="4" fill={rate > 50 ? "#10b981" : "#f59e0b"} vectorEffect="non-scaling-stroke" />
    </svg>
    <div className={`absolute top-2 right-2 text-xs font-bold px-2 py-1 rounded ${rate > 80 ? 'text-emerald-600 bg-emerald-100' : rate > 50 ? 'text-emerald-600 bg-emerald-100' : 'text-amber-600 bg-amber-100'}`}>
      {rate > 80 ? '狀態極佳' : rate > 50 ? '進度穩定' : '需持續努力'}
    </div>
  </div>
);

export const InBodyCard = ({ data, onClick }: { data: any, onClick: () => void }) => (
  <div onClick={onClick} className="bg-gradient-to-r from-slate-800 to-slate-900 p-5 rounded-2xl text-white shadow-lg relative overflow-hidden cursor-pointer hover:shadow-xl transition group">
    <Scale size={80} className="absolute -right-4 -bottom-4 text-white/10 rotate-12 group-hover:scale-110 transition duration-500" />
    <div className="flex justify-between items-start mb-2 relative z-10">
       <div className="flex items-center gap-2">
          <Scale size={16} className="text-teal-400"/>
          <span className="font-bold text-sm">InBody 身體組成</span>
       </div>
       <div className="flex items-center gap-1 text-[10px] bg-white/10 px-2 py-1 rounded-full">
          <Smartphone size={10} />
          自動同步: {data.lastSync}
       </div>
    </div>
    <div className="grid grid-cols-3 gap-4 relative z-10 mt-3">
       <div><div className="text-xs text-slate-400 mb-1">體重</div><div className="text-xl font-bold">{data.weight}</div></div>
       <div><div className="text-xs text-slate-400 mb-1">骨骼肌</div><div className="text-xl font-bold">{data.smm}</div></div>
       <div><div className="text-xs text-slate-400 mb-1">體脂率</div><div className="text-xl font-bold">{data.pbf}</div></div>
    </div>
    <div className="absolute bottom-2 right-4 text-[10px] text-teal-400 opacity-0 group-hover:opacity-100 transition">點擊查看詳情 &gt;</div>
  </div>
);

export const AiIntegratedPlanCard = ({ patient }: { patient: Patient }) => (
    <div className="bg-gradient-to-br from-indigo-50 to-blue-50 border border-indigo-100 rounded-2xl p-5 relative overflow-hidden mb-6">
      <div className="flex items-center gap-2 mb-4 relative z-10">
         <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center text-white shadow-md">
            <BrainCircuit size={16} />
         </div>
         <div>
            <h3 className="font-bold text-slate-800 text-sm">AI 整合運動計畫</h3>
            <p className="text-[10px] text-slate-500">綜合 醫師 / 治療師 / 教練 數據統計</p>
         </div>
      </div>
      <div className="grid grid-cols-2 gap-4 relative z-10">
         <div className="bg-white/60 p-3 rounded-xl border border-white/50">
            <div className="text-xs text-slate-500 font-bold mb-1 flex items-center gap-1"><Target size={12} className="text-blue-500"/> 訓練重點</div>
            <div className="text-sm font-bold text-slate-800">{patient.aiPlan.focus}</div>
         </div>
         <div className="bg-white/60 p-3 rounded-xl border border-white/50">
            <div className="text-xs text-slate-500 font-bold mb-1 flex items-center gap-1"><Clock size={12} className="text-orange-500"/> 頻率建議</div>
            <div className="text-sm font-bold text-slate-800">{patient.aiPlan.frequency}</div>
         </div>
      </div>
      <div className="mt-4 relative z-10">
         <div className="text-xs text-slate-500 font-bold mb-2">關鍵動作 (AI 推薦)</div>
         <div className="flex flex-wrap gap-2">
            {patient.aiPlan.keyExercises.map((ex: string, i: number) => (
               <span key={i} className="text-xs bg-white border border-indigo-100 text-indigo-700 px-3 py-1 rounded-full font-medium shadow-sm">{ex}</span>
            ))}
         </div>
      </div>
      <div className="mt-3 pt-3 border-t border-indigo-100 relative z-10">
         <div className="flex items-start gap-2 text-xs text-red-600 bg-red-50 p-2 rounded-lg">
            <ShieldAlert size={14} className="shrink-0 mt-0.5"/>
            <span><span className="font-bold">安全護欄：</span> {patient.aiPlan.precautions}</span>
         </div>
      </div>
      <Sparkles size={100} className="absolute -right-6 -top-6 text-indigo-200/40 rotate-12" />
    </div>
  );
