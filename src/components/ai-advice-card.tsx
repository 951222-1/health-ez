
"use client";

import { ShieldAlert, Sparkles, Quote, Info, ChevronDown, ChevronUp, Stethoscope, Activity, Dumbbell } from 'lucide-react';
import React, { type FC, useState, useEffect } from 'react';
import type { Patient } from '@/lib/types';

interface AiAdviceCardProps {
  patient: Patient;
  vas: number;
}

export const AiAdviceCard: FC<AiAdviceCardProps> = ({ patient, vas }) => {
    const [dateStr, setDateStr] = useState('');
    const [showDetailAdvice, setShowDetailAdvice] = useState(false);
    const isHighRisk = vas > 5;

    useEffect(() => {
        setDateStr(new Date().toLocaleDateString());
    }, []);

    return (
        <div 
            onClick={() => setShowDetailAdvice(!showDetailAdvice)}
            className={`border rounded-2xl p-5 mb-6 relative overflow-hidden transition-all duration-300 cursor-pointer hover:shadow-md ${isHighRisk ? 'bg-red-50 border-red-100' : 'bg-gradient-to-br from-indigo-50 to-blue-50 border-blue-100'}`}
        >
        <div className="flex items-start gap-3 relative z-10">
            <div className={`w-10 h-10 rounded-full shadow-sm flex items-center justify-center shrink-0 ${isHighRisk ? 'bg-white text-red-500' : 'bg-white text-amber-500'}`}>
                {isHighRisk ? <ShieldAlert size={20} /> : <Sparkles size={20} />}
            </div>
            <div className="flex-1">
            <div className="flex items-center justify-between mb-2">
                <h3 className={`font-bold text-sm flex items-center gap-2 ${isHighRisk ? 'text-red-700' : 'text-slate-800'}`}>
                {isHighRisk ? 'AI 風險警示摘要' : 'AI 專家團隊建議'}
                <span className={`text-[10px] px-2 py-0.5 rounded-full border bg-white text-slate-500`}>
                    {dateStr}
                </span>
                </h3>
                {showDetailAdvice ? <ChevronUp size={16} className="text-slate-400"/> : <ChevronDown size={16} className="text-slate-400"/>}
            </div>
            
            {!showDetailAdvice ? (
                <p className="text-xs text-slate-600 leading-relaxed">
                    <span className="font-bold text-primary">AI 總結：</span>
                    {isHighRisk ? patient.aiRiskWarning : patient.aiSummary}
                    <span className="block mt-2 text-[10px] text-slate-400 text-center">點擊查看三方詳細建議</span>
                </p>
            ) : (
              <div className="mt-3 space-y-3 animate-fade-in">
                <div className="bg-white/60 rounded-lg p-3 border border-white">
                   <div className="flex items-center gap-2 mb-1"><Stethoscope size={14} className="text-violet-600" /><span className="text-xs font-bold text-slate-700">復健醫師</span></div>
                   <p className="text-xs text-slate-600 pl-6">{patient.advice.doc}</p>
                </div>
                <div className="bg-white/60 rounded-lg p-3 border border-white">
                   <div className="flex items-center gap-2 mb-1"><Activity size={14} className="text-blue-600" /><span className="text-xs font-bold text-slate-700">物理治療師</span></div>
                   <p className="text-xs text-slate-600 pl-6">{patient.advice.pt}</p>
                </div>
                <div className="bg-white/60 rounded-lg p-3 border border-white">
                   <div className="flex items-center gap-2 mb-1"><Dumbbell size={14} className="text-orange-600" /><span className="text-xs font-bold text-slate-700">運動教練</span></div>
                   <p className="text-xs text-slate-600 pl-6">{patient.advice.coach}</p>
                </div>
              </div>
            )}
            </div>
        </div>
        {!showDetailAdvice && <Quote size={80} className={`absolute -right-4 -bottom-4 rotate-12 ${isHighRisk ? 'text-red-200/40' : 'text-blue-200/40'}`} />}
        </div>
    )
};
