
"use client";

import React from 'react';
import { Home, ChevronRight } from 'lucide-react';
import { ROLES } from '@/lib/data';
import { useAuth } from '@/hooks/use-auth';

interface ProRoleSelectionProps {
    onSelectRole: (roleId: string) => void;
    onBack: () => void;
}

const ProRoleSelection = ({ onSelectRole, onBack }: ProRoleSelectionProps) => {
    const { signOutUser } = useAuth();

    const handleBack = async () => {
        await signOutUser();
        onBack();
    }
    return (
        <div className="flex flex-col h-full bg-slate-50 animate-fade-in">
          <div className="p-6">
            <button onClick={handleBack} className="text-slate-400 hover:text-slate-600 flex items-center gap-2 text-sm font-bold transition">
               <div className="w-8 h-8 bg-white border border-slate-200 rounded-full flex items-center justify-center shadow-sm"><Home size={16} /></div>
               登出
            </button>
          </div>
          <div className="flex-1 flex flex-col items-center justify-center p-6 -mt-10">
            <h2 className="text-2xl font-black text-slate-800 mb-2 text-center">請選擇您的專業身分</h2>
            <div className="grid gap-4 w-full max-w-md">
              {Object.values(ROLES).map((role) => {
                const Icon = role.icon;
                return (
                  <button key={role.id} onClick={() => onSelectRole(role.id)} className="relative bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition text-left group overflow-hidden">
                    <div className={`absolute top-0 right-0 w-24 h-24 -mr-6 -mt-6 rounded-full opacity-10 transition group-hover:scale-110`} style={{ backgroundColor: role.hex }}></div>
                    <div className="flex items-center gap-4 relative z-10">
                      <div className={`w-14 h-14 rounded-xl flex items-center justify-center text-white shadow-md`} style={{ backgroundColor: role.hex }}><Icon size={28} /></div>
                      <div><h3 className="font-bold text-lg text-slate-800">{role.name}</h3><p className="text-xs text-slate-500 mt-1">{role.desc}</p></div>
                      <ChevronRight size={20} className="ml-auto text-slate-300 group-hover:text-primary" />
                    </div>
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      );
}

export default ProRoleSelection;
