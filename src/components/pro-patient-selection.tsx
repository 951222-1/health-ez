
"use client";

import React from 'react';
import { ArrowLeft, Bell, ChevronRight, AlertTriangle, Zap } from 'lucide-react';
import { PATIENTS, ROLES } from '@/lib/data';

const ProPatientSelection = ({ roleId, onSelectPatient, onBack }: { roleId: string, onSelectPatient: (id: number) => void, onBack: () => void }) => {
    const role = ROLES[roleId];
    if (!role) return <div>Role Error</div>;
    const Icon = role.icon;
    const highRiskPatients = PATIENTS.filter(p => p.lastVas > 5);
  
    return (
      <div className="flex flex-col h-full bg-slate-50 animate-fade-in">
        <div className="bg-white p-6 pb-4 shadow-sm border-b border-slate-100 z-10">
          <button onClick={onBack} className="text-slate-400 hover:text-slate-600 flex items-center gap-1 text-sm font-bold mb-4"><ArrowLeft size={18}/> 更換身分</button>
          <div className="flex items-center justify-between">
            <div><h2 className="text-2xl font-black text-slate-800">個案列表</h2><p className="text-slate-500 text-sm">請選擇您要進行評估或訓練的對象</p></div>
            <div className="flex flex-col items-end">
               <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white shadow-md mb-1`} style={{ backgroundColor: role.hex }}><Icon size={20} /></div>
               <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{role.name}</span>
            </div>
          </div>
        </div>
        {highRiskPatients.length > 0 && (
          <div className="px-6 pt-4 animate-fade-in">
             <div className="bg-red-50 border border-red-100 p-3 rounded-xl flex items-center gap-3 shadow-sm">
                <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center text-red-600 shrink-0"><Bell size={16} className="animate-pulse" /></div>
                <div className="flex-1"><div className="text-xs font-bold text-red-700">緊急風險通知</div><div className="text-xs text-red-600">偵測到 {highRiskPatients.length} 位個案疼痛指數異常 (VAS {'>'} 5)。</div></div>
             </div>
          </div>
        )}
        <div className="flex-1 overflow-y-auto p-6 space-y-3">
          {PATIENTS.map(p => (
            <button key={p.id} onClick={() => onSelectPatient(p.id)} className={`w-full bg-white p-4 rounded-xl border shadow-sm flex items-center gap-4 hover:shadow-md transition group ${p.lastVas > 5 ? 'border-red-300 ring-1 ring-red-200' : 'border-slate-200 hover:border-primary hover:ring-1 hover:ring-primary'}`}>
              <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg text-white shadow-sm ${p.status === 'red' ? 'bg-red-500' : p.status === 'blue' ? 'bg-blue-600' : 'bg-green-500'}`}>{p.name[0]}</div>
              <div className="text-left flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-bold text-lg text-slate-800">{p.name}</span>
                  {p.status === 'red' && <span className="bg-red-100 text-red-600 text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1"><AlertTriangle size={10}/> 風險</span>}
                  {p.status === 'blue' && <span className="bg-blue-100 text-blue-600 text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1"><Zap size={10}/> 訓練</span>}
                </div>
                <div className="text-xs text-slate-500 truncate">{p.condition}</div>
              </div>
              <div className="text-right hidden sm:block"><div className="text-xs text-slate-400 font-bold mb-1">{p.type === 'fitness' ? '體能分數' : '恢復進度'}</div><div className="text-lg font-bold text-primary">{p.recoveryRate}{p.type === 'fitness' ? '' : '%'}</div></div>
              <ChevronRight size={20} className="text-slate-300 group-hover:text-primary ml-2" />
            </button>
          ))}
        </div>
      </div>
    );
  };
  
  export default ProPatientSelection;
  
