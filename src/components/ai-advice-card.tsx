"use client";

import { ShieldAlert, Sparkles, Quote, Info } from 'lucide-react';
import React, { type FC, useState, useEffect } from 'react';

interface AiAdviceCardProps {
  isHighRisk: boolean;
}

export const AiAdviceCard: FC<AiAdviceCardProps> = ({ isHighRisk }) => {
    const [dateStr, setDateStr] = useState('');

    useEffect(() => {
        setDateStr(new Date().toLocaleDateString());
    }, []);

    return (
        <div className={`border rounded-2xl p-5 mb-6 relative overflow-hidden transition-all duration-500 ${isHighRisk ? 'bg-red-50 border-red-100' : 'bg-gradient-to-br from-indigo-50 to-blue-50 border-blue-100'}`}>
        <div className="flex items-start gap-3 relative z-10">
            <div className={`w-10 h-10 rounded-full shadow-sm flex items-center justify-center shrink-0 ${isHighRisk ? 'bg-white text-red-500' : 'bg-white text-amber-500'}`}>
                {isHighRisk ? <ShieldAlert size={20} /> : <Sparkles size={20} />}
            </div>
            <div className="flex-1">
            <div className="flex items-center justify-between mb-2">
                <h3 className={`font-bold text-sm flex items-center gap-2 ${isHighRisk ? 'text-red-700' : 'text-slate-800'}`}>
                {isHighRisk ? 'AI 風險警示摘要' : 'AI 專家建議摘要'}
                <span className={`text-[10px] px-2 py-0.5 rounded-full border ${isHighRisk ? 'bg-white border-red-200 text-red-600' : 'bg-white border-blue-100 text-blue-600'}`}>
                    {dateStr}
                </span>
                </h3>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed text-justify">
                {isHighRisk ? (
                <>
                    <span className="font-bold text-red-600">偵測到疼痛指數升高：</span>
                    AI 分析顯示目前發炎反應可能較明顯。<span className="text-slate-800 font-bold border-b border-slate-300">陳醫師</span> 特別標註：
                    『請林阿姨多注意膝蓋腫脹情形，切勿勉強。』
                    <br/><br/>
                    <span className="flex items-center gap-1 text-red-600 font-bold"><Info size={12}/> AI 建議：今日重點轉為「消腫與休息」，暫停肌力訓練。</span>
                </>
                ) : (
                <>
                    <span className="font-bold text-slate-700">復健進度穩定：</span>
                    綜合 <span className="text-blue-600 font-bold">王治療師</span> 的評估，您的膝蓋活動度 (ROM) 已達標。
                    <span className="text-slate-800 font-bold border-b border-slate-300">專家建議</span>：
                    『股四頭肌控制力已有改善，今日可嘗試增加秒數。』
                    <br/><br/>
                    <span className="flex items-center gap-1 text-amber-600 font-bold"><Sparkles size={12}/> AI 建議：維持目前節奏，特別留意「下壓」時的感覺。</span>
                </>
                )}
            </p>
            </div>
        </div>
        {/* Background Decor */}
        <Quote size={80} className={`absolute -right-4 -bottom-4 rotate-12 ${isHighRisk ? 'text-red-200/40' : 'text-blue-200/40'}`} />
        </div>
    )
};
