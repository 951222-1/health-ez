
"use client";

import React from 'react';
import { Activity, User, Users } from 'lucide-react';

const LoginHome = ({ onSelectType }: { onSelectType: (type: 'member' | 'pro') => void }) => (
    <div className="flex flex-col items-center justify-center h-full p-8 bg-gradient-to-br from-slate-900 to-slate-800 text-white animate-fade-in">
      <div className="mb-12 text-center">
        <div className="w-20 h-20 bg-primary rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-2xl shadow-blue-500/30">
          <Activity size={40} className="text-white" />
        </div>
        <h1 className="text-5xl font-black tracking-tight italic mb-2">健康EZ</h1>
        <p className="text-slate-400 text-sm font-medium tracking-[0.2em] uppercase">AI 智慧復健生態系</p>
      </div>
      <div className="w-full max-w-sm space-y-4">
        <button onClick={() => onSelectType('member')} className="w-full py-5 bg-white text-slate-900 rounded-2xl font-bold text-lg shadow-xl hover:bg-slate-50 flex items-center justify-center gap-4 group">
          <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center group-hover:bg-slate-200 transition"><User size={24} className="text-slate-700"/></div>
          <span>我是會員 (Member)</span>
        </button>
        <button onClick={() => onSelectType('pro')} className="w-full py-5 bg-slate-700/50 text-white rounded-2xl font-bold text-lg border border-slate-600 hover:bg-slate-700 transition flex items-center justify-center gap-4 group">
          <div className="w-10 h-10 rounded-full bg-slate-600 flex items-center justify-center group-hover:bg-slate-500 transition"><Users size={24} className="text-white"/></div>
          <span>專業人員 (Pro)</span>
        </button>
      </div>
    </div>
  );

  export default LoginHome;
