
"use client";

import React, { useState, useEffect } from 'react';
import { Home, CalendarDays, Settings, ShieldAlert, Camera, Key, Mail, LogOut, PenTool, ChevronRight } from 'lucide-react';
import PatientHomeTab from './patient-home-tab';
import PatientPlanTab from './patient-plan-tab';
import PatientCoursesTab from './patient-courses-tab';
import { PATIENTS } from '@/lib/data';
import { InBodyDetailModal } from './in-body-detail-modal';
import type { Patient } from '@/lib/types';
import { useAuth } from '@/hooks/use-auth';

const PatientSettingsTab = ({ patient, onLogout }: { patient: Patient, onLogout: () => void }) => {
    const { signOutUser } = useAuth();

    const handleLogout = async () => {
        await signOutUser();
        onLogout();
    }

    return (
        <div className="animate-fade-in p-6">
          <h2 className="text-2xl font-black text-slate-800 mb-6">設定</h2>
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 flex flex-col items-center mb-6 relative">
             <div className="w-24 h-24 rounded-full bg-slate-200 border-4 border-white shadow-md flex items-center justify-center text-3xl font-bold text-slate-500 relative overflow-hidden group cursor-pointer">{patient.name[0]}<div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition"><Camera size={24} className="text-white"/></div></div>
             <h3 className="font-bold text-xl text-slate-800 mt-4">{patient.name}</h3><p className="text-sm text-slate-400">ID: {patient.id * 839201}</p>
             <button className="absolute top-4 right-4 text-slate-400 hover:text-slate-600"><PenTool size={16}/></button>
          </div>
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden mb-6">
             <div className="p-4 border-b border-slate-100 flex items-center gap-3 cursor-pointer hover:bg-slate-50"><div className="w-8 h-8 rounded-full bg-primary-foreground flex items-center justify-center text-primary"><Key size={16}/></div><div className="flex-1 text-sm font-bold text-slate-700">修改密碼</div><ChevronRight size={16} className="text-slate-300"/></div>
             <div className="p-4 border-b border-slate-100 flex items-center gap-3 cursor-pointer hover:bg-slate-50"><div className="w-8 h-8 rounded-full bg-primary-foreground flex items-center justify-center text-primary"><Mail size={16}/></div><div className="flex-1 text-sm font-bold text-slate-700">綁定信箱</div><ChevronRight size={16} className="text-slate-300"/></div>
          </div>
          <button onClick={handleLogout} className="w-full py-4 bg-red-50 text-red-600 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-red-100 transition"><LogOut size={18}/> 登出帳號</button>
        </div>
      );
};


export default function PatientApp({ currentMemberId, onLogout }: { currentMemberId: number | null, onLogout: () => void }) {
    const patient = PATIENTS.find(p => p.id === currentMemberId) || PATIENTS[0];
    const isFitness = patient.type === 'fitness'; 
    const [activeTab, setActiveTab] = useState('home');
    const [vas, setVas] = useState(patient.lastVas);
    const [rpe, setRpe] = useState(patient.lastRpe || 3);
    const [isLocked, setIsLocked] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [showInBody, setShowInBody] = useState(false);
    const [showRiskModal, setShowRiskModal] = useState(false);
  
    useEffect(() => { 
      if (!isFitness && vas > 5) {
        setShowRiskModal(true);
      } else {
        setShowRiskModal(false);
      }
      if (!isFitness) {
        setIsLocked(vas > 5);
      }
    }, [vas, isFitness]);

    const handleSubmit = () => {
        setSubmitted(true);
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
          {activeTab === 'settings' && <PatientSettingsTab patient={patient} onLogout={onLogout} />}
        </div>
  
        <div className="h-20 bg-white border-t border-slate-200 grid grid-cols-3 items-center px-2 z-20 pb-safe-bottom absolute bottom-0 w-full">
            <button onClick={() => setActiveTab('home')} className={`flex flex-col items-center justify-center w-full h-full gap-1 transition-all ${activeTab === 'home' ? 'text-primary scale-110' : 'text-slate-400'}`}><Home size={24}/><span className="text-[10px] font-bold mt-1">首頁</span></button>
            <button onClick={() => setActiveTab('courses')} className={`flex flex-col items-center justify-center w-full h-full gap-1 transition-all ${activeTab === 'courses' ? 'text-primary scale-110' : 'text-slate-400'}`}><CalendarDays size={24}/><span className="text-[10px] font-bold mt-1">課程</span></button>
            <button onClick={() => setActiveTab('settings')} className={`flex flex-col items-center justify-center w-full h-full gap-1 transition-all ${activeTab === 'settings' ? 'text-primary scale-110' : 'text-slate-400'}`}><Settings size={24}/><span className="text-[10px] font-bold mt-1">設定</span></button>
        </div>
  
        {showInBody && <InBodyDetailModal patient={patient} onClose={() => setShowInBody(false)} />}
        
        {showRiskModal && (
            <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
                <div className="bg-white rounded-2xl w-full max-w-sm p-6 shadow-2xl">
                    <div className="flex items-center gap-3 text-red-600 mb-4"><ShieldAlert size={32} /><h3 className="text-xl font-bold">風險護欄已啟動</h3></div>
                    <p className="text-slate-600 mb-6">疼痛指數過高 (VAS {'>'} 5)。高強度課表已鎖定，並已通知您的治療師。</p>
                    <button onClick={() => setShowRiskModal(false)} className="w-full py-3 bg-red-600 text-white font-bold rounded-xl">了解</button>
                </div>
            </div>
        )}
      </div>
    );
  };
