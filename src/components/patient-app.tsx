
"use client";

import React, { useState, useEffect } from 'react';
import { Home, List, Settings, ShieldAlert, CalendarDays } from 'lucide-react';
import PatientHomeTab from './patient-home-tab';
import PatientPlanTab from './patient-plan-tab';
import PatientCoursesTab from './patient-courses-tab';
import { PATIENTS } from '@/lib/data';
import { InBodyDetailModal } from './in-body-detail-modal';

const PatientSettingsTab = ({ onLogout }: { onLogout: () => void }) => {
    // This is a placeholder for the settings tab content
    return (
        <div className="p-6">
            <h2 className="text-2xl font-bold mb-4">Settings</h2>
            <button onClick={onLogout} className="bg-red-500 text-white px-4 py-2 rounded-lg">Logout</button>
        </div>
    )
};


export default function PatientApp() {
  const [activeTab, setActiveTab] = useState('home');
  const [patient, setPatient] = useState(PATIENTS[0]);
  const [vas, setVas] = useState(patient.lastVas);
  const [rpe, setRpe] = useState(3);
  const [isLocked, setIsLocked] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [showRiskModal, setShowRiskModal] = useState(false);
  const [showInBody, setShowInBody] = useState(false);
  const isFitness = patient.type === 'fitness';

  useEffect(() => {
    if (!isFitness && vas > 5) {
      setIsLocked(true);
      setShowRiskModal(true);
    } else {
      setIsLocked(false);
      setShowRiskModal(false);
    }
  }, [vas, isFitness]);

  const handleSubmit = async () => {
    if (isLocked) return;
    setSubmitted(true);
    setTimeout(() => setActiveTab('plan'), 1000);
  };
  
  const handleLogout = () => {
    // In a real app, you'd clear session, etc.
    // For this prototype, we can just reload or reset state.
    window.location.reload();
  }

  return (
    <div className="bg-slate-50 h-full relative flex flex-col font-body">
      <div className="flex-1 overflow-y-auto">
        {activeTab === 'home' && (
            <PatientHomeTab 
                patient={patient}
                vas={vas}
                setVas={setVas}
                rpe={rpe}
                setRpe={setRpe}
                isLocked={isLocked}
                submitted={submitted}
                handleSubmit={handleSubmit}
                setActiveTab={setActiveTab}
                setShowInBody={setShowInBody}
            />
        )}
        {activeTab === 'plan' && <PatientPlanTab patient={patient} isLocked={isLocked} vas={vas} />}
        {activeTab === 'courses' && <PatientCoursesTab />}
        {activeTab === 'settings' && <PatientSettingsTab onLogout={handleLogout} />}
      </div>

      <div className="h-20 bg-white border-t border-slate-200 grid grid-cols-4 items-center px-2 z-20 pb-safe-bottom absolute bottom-0 w-full">
        <button 
          onClick={() => setActiveTab('home')}
          className={`flex flex-col items-center justify-center w-full h-full gap-1 transition-colors ${activeTab === 'home' ? 'text-primary' : 'text-slate-400 hover:text-slate-600'}`}
        >
          <Home size={24} strokeWidth={activeTab === 'home' ? 2.5 : 2} />
          <span className="text-[10px] font-bold">首頁</span>
        </button>
        
        <button 
          onClick={() => setActiveTab('plan')}
          className={`flex flex-col items-center justify-center w-full h-full gap-1 transition-colors ${activeTab === 'plan' ? 'text-primary' : 'text-slate-400 hover:text-slate-600'}`}
        >
          <List size={24} strokeWidth={activeTab === 'plan' ? 2.5 : 2} />
          <span className="text-[10px] font-bold">今日課表</span>
        </button>
        
        <button 
          onClick={() => setActiveTab('courses')}
          className={`flex flex-col items-center justify-center w-full h-full gap-1 transition-colors ${activeTab === 'courses' ? 'text-primary' : 'text-slate-400 hover:text-slate-600'}`}
        >
          <CalendarDays size={24} strokeWidth={activeTab === 'courses' ? 2.5 : 2} />
          <span className="text-[10px] font-bold">我的課程</span>
        </button>

        <button 
          onClick={() => setActiveTab('settings')}
          className={`flex flex-col items-center justify-center w-full h-full gap-1 transition-colors ${activeTab === 'settings' ? 'text-primary' : 'text-slate-400 hover:text-slate-600'}`}
        >
          <Settings size={24} strokeWidth={activeTab === 'settings' ? 2.5 : 2} />
          <span className="text-[10px] font-bold">設定</span>
        </button>
      </div>

      {showInBody && <InBodyDetailModal patient={patient} onClose={() => setShowInBody(false)} />}
      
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
