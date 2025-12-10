
"use client";

import React from 'react';
import { BrainCircuit, ShieldAlert, Activity, Clock, User, PlayCircle, ChevronRight, Lock } from 'lucide-react';
import { Card } from '@/components/ui/card';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

interface PatientPlanTabProps {
    isLocked: boolean;
    vas: number;
    aiPlan: string;
}

const NormalPlanCard = ({ title, details, isRecommended, videoId }: { title: string, details: string, isRecommended: boolean, videoId: string }) => {
    const imageData = PlaceHolderImages.find(img => img.id === videoId);

    return (
        <Card className="p-4 flex gap-4 items-center group cursor-pointer hover:shadow-md transition">
            <div className="w-16 h-16 bg-slate-200 rounded-lg relative overflow-hidden shrink-0">
                {imageData && <Image src={imageData.imageUrl} alt={imageData.description} data-ai-hint={imageData.imageHint} width={64} height={64} className="object-cover" />}
                <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                    <PlayCircle size={24} className="text-white drop-shadow-md" />
                </div>
            </div>
            <div className="flex-1">
                <div className="flex justify-between items-start">
                    <h4 className="font-bold text-slate-800">{title}</h4>
                    {isRecommended && <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-bold">AI 推薦</span>}
                </div>
                <p className="text-xs text-slate-500 mt-1">{details}</p>
            </div>
            <ChevronRight size={20} className="text-slate-300" />
        </Card>
    );
};


const LockedPlanCard = () => (
    <Card className="p-4 flex gap-4 items-center group cursor-not-allowed opacity-60">
        <div className="w-16 h-16 bg-slate-100 rounded-lg flex items-center justify-center shrink-0">
            <Lock size={20} className="text-slate-400" />
        </div>
        <div className="flex-1">
            <h4 className="font-bold text-slate-400">深蹲跳 (已鎖定)</h4>
            <p className="text-xs text-red-400 mt-1 flex items-center gap-1">
                <ShieldAlert size={12} />
                風險護欄介入：動作強度過高
            </p>
        </div>
    </Card>
);

const HighRiskPlanCard = ({ icon: Icon, title, details }: { icon: React.ElementType, title: string, details: string }) => (
    <Card className="p-4 flex gap-4 items-center border-l-4 border-l-red-500">
        <div className="w-12 h-12 bg-red-50 rounded-lg flex items-center justify-center text-red-500 shrink-0">
            <Icon size={24} />
        </div>
        <div className="flex-1">
            <h4 className="font-bold text-slate-800">{title}</h4>
            <p className="text-xs text-slate-500">{details}</p>
        </div>
        <button className="px-3 py-1 text-sm bg-slate-100 rounded-full font-bold text-slate-600">開始</button>
    </Card>
);


const PatientPlanTab: React.FC<PatientPlanTabProps> = ({ isLocked, vas, aiPlan }) => {
    return (
        <div className="p-6 space-y-6 pb-24 animate-fade-in">
        <div className={`p-4 rounded-2xl text-white shadow-lg relative overflow-hidden ${isLocked ? 'bg-red-500' : 'bg-indigo-600'}`}>
            <div className="relative z-10">
            <div className="flex items-center gap-2 font-bold text-white/80 text-sm mb-1 uppercase tracking-wider">
                <BrainCircuit size={16} />
                {isLocked ? 'Risk Guard Activated' : 'AI Powered Plan'}
            </div>
            <h2 className="text-2xl font-bold">
                {isLocked ? '今日建議：休息與冰敷' : '今日訓練菜單'}
            </h2>
            <p className="text-white/90 text-sm mt-1">
                {isLocked 
                ? '偵測到疼痛指數過高，AI 已自動暫停高強度訓練。' 
                : `根據您剛剛輸入的 VAS ${vas}，今日強度維持適中。`}
            </p>
            </div>
            <div className="absolute -right-4 -bottom-4 text-white/10 rotate-12">
            {isLocked ? <ShieldAlert size={100} /> : <Activity size={100} />}
            </div>
        </div>

        <div>
            <h3 className="text-lg font-bold text-slate-800 mb-4">待辦項目</h3>
            <div className="space-y-4">
            {isLocked ? (
                <>
                    <HighRiskPlanCard icon={Clock} title="冰敷患部" details="每次 15 分鐘，減輕發炎反應" />
                    <HighRiskPlanCard icon={User} title="抬高患肢" details="高於心臟位置，幫助回流" />
                </>
            ) : (
                <>
                    <NormalPlanCard 
                        title="股四頭肌等長收縮"
                        details="3 組 x 15 次 | 專注膝蓋下壓"
                        isRecommended={true}
                        videoId="quad-contraction"
                    />
                    <NormalPlanCard 
                        title="坐姿抬腿"
                        details="3 組 x 12 次 | 腳尖勾起"
                        isRecommended={false}
                        videoId="seated-leg-raise"
                    />
                    <LockedPlanCard />
                </>
            )}
            </div>
        </div>
         {aiPlan && !isLocked && (
            <Card className="mt-6">
                <div className="p-4 bg-indigo-50 border-b border-indigo-100 rounded-t-lg">
                    <h4 className="font-bold text-sm text-indigo-700 flex items-center gap-2">
                        <BrainCircuit size={16}/> AI 綜合建議
                    </h4>
                </div>
                <div className="p-4 text-sm text-slate-600 whitespace-pre-wrap leading-relaxed">
                    {aiPlan}
                </div>
            </Card>
        )}
        </div>
    );
};

export default PatientPlanTab;
