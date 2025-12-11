
"use client";

import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { PATIENTS } from '@/lib/data';
import { useAuth } from '@/hooks/use-auth';

interface MemberSelectProps {
    onSelectMember: (id: number) => void;
    onLogout: () => void;
}

const MemberSelect = ({ onSelectMember, onLogout }: MemberSelectProps) => {
    const { signOutUser } = useAuth();

    const handleLogout = async () => {
        await signOutUser();
        onLogout();
    }

    return (
        <div className="flex flex-col items-center justify-center h-full p-8 bg-slate-50 animate-fade-in">
        <div className="w-full max-w-sm">
          <button onClick={handleLogout} className="text-slate-400 mb-6 flex items-center gap-1 text-sm font-bold"><ChevronLeft size={16}/> 登出</button>
          <h2 className="text-2xl font-black text-slate-800 mb-2">會員身分確認</h2>
          <p className="text-slate-500 mb-8">模擬模式：請選擇您要載入的個案資料</p>
          <div className="space-y-3">
              {PATIENTS.map(p => (
                  <button key={p.id} onClick={() => onSelectMember(p.id)} className="w-full bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4 hover:border-primary hover:shadow-md transition group">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-white ${p.status === 'red' ? 'bg-red-500' : p.status === 'blue' ? 'bg-blue-600' : 'bg-green-500'}`}>{p.name[0]}</div>
                      <div className="text-left flex-1">
                          <div className="font-bold text-slate-700">{p.name}</div>
                          <div className="text-xs text-slate-400">{p.type === 'fitness' ? '運動訓練' : p.condition}</div>
                      </div>
                      <ChevronRight size={16} className="text-slate-300 group-hover:text-primary" />
                  </button>
              ))}
          </div>
        </div>
      </div>
    );
}

export default MemberSelect;
