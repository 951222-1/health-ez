
"use client";

import React, { useState } from 'react';
import PatientApp from '@/components/patient-app';
import TherapistDashboard from '@/components/therapist-dashboard';
import { cn } from "@/lib/utils"

export default function HealthEZ_Prototype() {
  const [view, setView] = useState('dashboard'); // 'app' or 'dashboard'

  return (
    <div className="h-screen w-full bg-slate-200 flex flex-col items-center justify-center font-body">
      
      <div className="fixed top-4 z-50 bg-white/90 backdrop-blur shadow-lg rounded-full p-1.5 flex gap-1 border border-slate-300">
        <button 
          onClick={() => setView('app')}
          className={cn(
            'px-4 py-1.5 rounded-full text-sm font-bold transition-all',
            view === 'app' ? 'bg-primary text-primary-foreground shadow' : 'text-slate-500 hover:bg-slate-100'
          )}
        >
          病患端 App
        </button>
        <button 
          onClick={() => setView('dashboard')}
          className={cn(
            'px-4 py-1.5 rounded-full text-sm font-bold transition-all',
            view === 'dashboard' ? 'bg-primary text-primary-foreground shadow' : 'text-slate-500 hover:bg-slate-100'
          )}
        >
          治療師端 Web
        </button>
      </div>

      <div className="w-full h-full sm:h-[90vh] sm:w-[95vw] max-w-[1400px] bg-white sm:rounded-2xl shadow-2xl overflow-hidden relative">
        {view === 'app' ? (
          <div className="w-full h-full flex justify-center bg-slate-800">
            <div className="w-full max-w-md h-full bg-slate-50 sm:my-8 sm:h-auto sm:max-h-[800px] sm:rounded-[3rem] sm:border-8 sm:border-slate-900 overflow-hidden relative">
               <div className="hidden sm:block absolute top-0 left-1/2 -translate-x-1/2 w-40 h-7 bg-slate-900 rounded-b-2xl z-50"></div>
               <PatientApp />
            </div>
          </div>
        ) : (
          <TherapistDashboard />
        )}
      </div>
      
      <div className="fixed bottom-4 text-xs text-slate-500 font-medium">
        健康EZ UI Prototype v8.3 (Fixed Imports)
      </div>
    </div>
  );
}
