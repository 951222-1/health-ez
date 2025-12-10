"use client";

import React from 'react';
import { User, CheckCircle, Activity, Send } from 'lucide-react';
import { Card, RecoveryChart, InBodyCard, AiIntegratedPlanCard } from '@/components/shared-components';
import { AiAdviceCard } from '@/components/ai-advice-card';
import { Button } from './ui/button';
import type { Patient } from '@/lib/types';

interface PatientHomeTabProps {
    patient: Patient;
    vas: number;
    setVas: (value: number) => void;
    rpe: number;
    setRpe: (value: number) => void;
    isLocked: boolean;
    submitted: boolean;
    handleSubmit: () => void;
    setActiveTab: (tab: string) => void;
}

const PatientHomeTab: React.FC<PatientHomeTabProps> = ({ patient, vas, setVas, rpe, setRpe, isLocked, submitted, handleSubmit, setActiveTab }) => {
    return (
        <div className="p-6 space-y-6 pb-24 animate-fade-in">
            <div className="bg-white p-6 shadow-sm rounded-3xl relative overflow-hidden">
                <div className="absolute right-0 top-0 w-32 h-32 bg-blue-50 rounded-full -mr-10 -mt-10 opacity-50"></div>
                <div className="relative z-10">
                <div className="flex justify-between items-start mb-4">
                    <div>
                    <p className="text-sm text-slate-500 mb-1">早安</p>
                    <h1 className="text-2xl font-black text-slate-800">{patient.name}</h1>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center">
                    <User size={20} className="text-slate-600" />
                    </div>
                </div>
                
                <div className="flex gap-3 mb-6">
                    <div className="flex-1 bg-green-50 p-3 rounded-2xl border border-green-100">
                    <div className="text-xs text-green-600 font-bold mb-1">今日狀態</div>
                    <div className="text-lg font-bold text-green-700 flex items-center gap-1">
                        良好 <CheckCircle size={16} />
                    </div>
                    </div>
                    <div className="flex-1 bg-blue-50 p-3 rounded-2xl border border-blue-100">
                    <div className="text-xs text-blue-600 font-bold mb-1">連續復健</div>
                    <div className="text-lg font-bold text-blue-700">12 天</div>
                    </div>
                </div>

                <div className="border-t border-slate-100 pt-4">
                    <div className="flex justify-between items-end mb-1">
                    <span className="text-sm font-bold text-slate-600">康復進度預測</span>
                    <span className="text-xl font-bold text-blue-600">{patient.recoveryRate}%</span>
                    </div>
                    <RecoveryChart rate={patient.recoveryRate} />
                </div>
                </div>
            </div>

            <div className="animate-fade-in-up animation-delay-100">
                {submitted ? (
                     <AiIntegratedPlanCard patient={patient} />
                ) : (
                    <AiAdviceCard isHighRisk={vas > 5} />
                )}
            </div>

            <InBodyCard data={patient.inbody} onClick={() => alert('詳細 InBody 數據頁面 (尚未實作)')} />

            {!submitted ? (
                <div className="animate-fade-in-up animation-delay-200">
                <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2 mb-4">
                    <Activity size={20} className="text-blue-500" />
                    每日極簡打卡
                </h3>
                
                <div className="space-y-4">
                    <Card className="p-5 relative overflow-hidden">
                        <div className="flex justify-between mb-4">
                            <label className="font-bold text-slate-700">疼痛指數 (VAS)</label>
                            <span className={`text-xl font-bold ${vas > 5 ? 'text-red-500' : 'text-blue-600'}`}>{vas}</span>
                        </div>
                        <input 
                            type="range" 
                            min="0" 
                            max="10" 
                            value={vas} 
                            onChange={(e) => setVas(Number(e.target.value))}
                            className="w-full h-3 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                        />
                        <div className="flex justify-between text-xs text-slate-400 mt-2">
                            <span>不痛</span>
                            <span>劇痛</span>
                        </div>
                    </Card>

                    <Card className={`p-5 transition-all duration-300 ${isLocked ? 'opacity-50 grayscale pointer-events-none' : ''}`}>
                        <div className="flex justify-between mb-4">
                            <label className="font-bold text-slate-700">疲勞程度 (RPE)</label>
                            <span className="text-xl font-bold text-amber-500">{rpe}</span>
                        </div>
                        <input 
                            type="range" 
                            min="0" 
                            max="10" 
                            value={rpe} 
                            onChange={(e) => setRpe(Number(e.target.value))}
                            className="w-full h-3 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-amber-500"
                        />
                        <div className="flex justify-between text-xs text-slate-400 mt-2">
                            <span>輕鬆</span>
                            <span>力竭</span>
                        </div>
                    </Card>

                    <Button 
                        onClick={handleSubmit}
                        disabled={isLocked}
                        className="w-full py-4 h-auto rounded-xl text-lg font-bold shadow-lg transform transition active:scale-95 flex items-center justify-center gap-2 disabled:bg-slate-300 disabled:text-slate-500 disabled:shadow-none bg-gradient-to-r from-blue-600 to-blue-500 text-white hover:shadow-blue-200 hover:from-blue-600 hover:to-blue-500"
                    >
                        {isLocked ? '風險鎖定中' : '提交並生成今日課表'}
                        {!isLocked && <Send size={20} />}
                    </Button>
                </div>
                </div>
            ) : (
                <div className="bg-green-50 rounded-2xl p-6 text-center border border-green-100 animate-fade-in">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <CheckCircle size={32} className="text-green-600" />
                    </div>
                    <h3 className="text-xl font-bold text-green-800 mb-2">打卡完成！</h3>
                    <p className="text-green-700 mb-4">AI 已為您更新今日課表。</p>
                    <Button 
                        onClick={() => setActiveTab('plan')}
                        className="bg-green-600 text-white font-bold rounded-full shadow-lg shadow-green-200 hover:bg-green-700 transition"
                    >
                        前往查看課表
                    </Button>
                </div>
            )}
        </div>
    );
}

export default PatientHomeTab;
