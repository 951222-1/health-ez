"use client";

import React, { useState, useEffect } from 'react';
import { Home, List, MessageSquare, ShieldAlert } from 'lucide-react';
import PatientHomeTab from './patient-home-tab';
import PatientPlanTab from './patient-plan-tab';
import { generatePersonalizedExercisePlan } from '@/ai/flows/generate-personalized-exercise-plan';

export default function PatientApp() {
  const [activeTab, setActiveTab] = useState('home');
  const [vas, setVas] = useState(2);
  const [rpe, setRpe] = useState(3);
  const [isLocked, setIsLocked] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [showRiskModal, setShowRiskModal] = useState(false);
  const [exercisePlan, setExercisePlan] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    if (vas > 5) {
      setIsLocked(true);
      setShowRiskModal(true);
    } else {
      setIsLocked(false);
      setShowRiskModal(false);
    }
  }, [vas]);

  const handleSubmit = async () => {
    if (isLocked) return;
    setIsGenerating(true);
    try {
        const result = await generatePersonalizedExercisePlan({
            painLevel: vas,
            fatigueLevel: rpe,
            riskFactors: '骨質疏鬆', // Mock data from patient profile
            recoveryProgress: 78, // Mock data from patient profile
        });
        setExercisePlan(result.exercisePlan);
    } catch (error) {
        console.error("Failed to generate exercise plan:", error);
        setExercisePlan("無法生成運動計畫，請稍後再試。");
    } finally {
        setIsGenerating(false);
        setSubmitted(true);
        setTimeout(() => setActiveTab('plan'), 1000);
    }
  };

  return (
    <div className="bg-slate-50 h-full relative flex flex-col font-body">
      <div className="flex-1 overflow-y-auto">
        {activeTab === 'home' && (
            <PatientHomeTab 
                vas={vas}
                setVas={setVas}
                rpe={rpe}
                setRpe={setRpe}
                isLocked={isLocked}
                submitted={submitted}
                isGenerating={isGenerating}
                handleSubmit={handleSubmit}
                setActiveTab={setActiveTab}
            />
        )}
        {activeTab === 'plan' && <PatientPlanTab isLocked={isLocked} vas={vas} aiPlan={exercisePlan} />}
        {activeTab === 'profile' && (
          <div className="flex flex-col items-center justify-center h-full text-slate-400 p-6 text-center animate-fade-in">
             <MessageSquare size={48} className="mb-2 opacity-50" />
             <p>訊息中心</p>
             <p className="text-xs mt-2">(此為原型展示，僅實作首頁與課表功能)</p>
          </div>
        )}
      </div>

      <div className="h-20 bg-white border-t border-slate-200 flex items-center justify-around px-2 z-20 pb-safe-bottom">
        <button 
          onClick={() => setActiveTab('home')}
          className={`flex flex-col items-center justify-center w-16 h-full gap-1 transition-colors ${activeTab === 'home' ? 'text-blue-600' : 'text-slate-400 hover:text-slate-600'}`}
        >
          <Home size={24} strokeWidth={activeTab === 'home' ? 2.5 : 2} />
          <span className="text-[10px] font-bold">首頁</span>
        </button>
        
        <button 
          onClick={() => setActiveTab('plan')}
          className="relative -top-6"
        >
          <div className={`w-14 h-14 rounded-full flex items-center justify-center shadow-lg shadow-blue-200 transition-all transform ${activeTab === 'plan' ? 'bg-blue-600 scale-110' : 'bg-blue-500 hover:bg-blue-600'}`}>
             <List size={24} className="text-white" />
          </div>
          <span className={`absolute -bottom-4 left-1/2 -translate-x-1/2 text-[10px] font-bold ${activeTab === 'plan' ? 'text-blue-600' : 'text-slate-400'}`}>課表</span>
        </button>

        <button 
          onClick={() => setActiveTab('profile')}
          className={`flex flex-col items-center justify-center w-16 h-full gap-1 transition-colors ${activeTab === 'profile' ? 'text-blue-600' : 'text-slate-400 hover:text-slate-600'}`}
        >
          <MessageSquare size={24} strokeWidth={activeTab === 'profile' ? 2.5 : 2} />
          <span className="text-[10px] font-bold">溝通</span>
        </button>
      </div>

      {showRiskModal && (
        <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white rounded-2xl w-full max-w-sm p-6 shadow-2xl animate-bounce-in">
            <div className="flex items-center gap-3 text-red-600 mb-4">
              <ShieldAlert size={32} />
              <h3 className="text-xl font-bold">風險護欄已啟動</h3>
            </div>
            <p className="text-slate-600 mb-6">
              系統偵測到您的疼痛指數過高 (VAS {'>'} 5)。
              <br/><br/>
              為避免二次傷害，<b className="text-slate-800">高強度課表已鎖定</b>，並自動切換為休息與冰敷指引。
            </p>
            <div className="space-y-3">
              <button 
                onClick={() => {
                   setShowRiskModal(false);
                   setActiveTab('plan');
                }}
                className="w-full py-3 bg-red-600 text-white font-bold rounded-xl shadow-lg shadow-red-200 hover:bg-red-700 transition"
              >
                查看舒緩指引
              </button>
              <button 
                onClick={() => setVas(4)}
                className="w-full py-3 text-slate-400 text-sm"
              >
                (Demo: 修正數值以解鎖)
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
