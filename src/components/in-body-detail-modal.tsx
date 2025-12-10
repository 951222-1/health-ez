
"use client";

import React from 'react';
import { X, Scale, User, Ruler, Activity } from 'lucide-react';
import type { Patient } from '@/lib/types';

export const InBodyDetailModal = ({ patient, onClose }: { patient: Patient, onClose: () => void }) => (
    <div className="absolute inset-0 bg-slate-900/90 backdrop-blur-sm z-[60] flex items-center justify-center p-4 animate-fade-in">
      <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden relative">
         <button onClick={onClose} className="absolute top-4 right-4 p-2 bg-slate-100 rounded-full hover:bg-slate-200 transition z-10">
            <X size={20} className="text-slate-600" />
         </button>
         <div className="bg-slate-800 p-6 text-white text-center relative overflow-hidden">
            <Scale size={120} className="absolute -bottom-6 -left-6 text-white/5 rotate-12" />
            <h3 className="text-2xl font-black mb-1">InBody 分析報告</h3>
            <p className="text-slate-400 text-xs">測量時間：{patient.inbody.lastSync}</p>
            <div className="mt-6 flex justify-center gap-8">
               <div className="text-center">
                  <div className="text-3xl font-black text-teal-400">{patient.inbody.score}</div>
                  <div className="text-[10px] text-slate-400 uppercase tracking-widest mt-1">InBody Score</div>
               </div>
            </div>
         </div>
         <div className="p-6 space-y-6">
            <div className="flex gap-4">
               <div className="flex-1 bg-slate-50 p-3 rounded-xl border border-slate-100 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600"><User size={20}/></div>
                  <div><div className="text-[10px] text-slate-400 font-bold uppercase">年齡 Age</div><div className="text-lg font-bold text-slate-800">{patient.age}</div></div>
               </div>
               <div className="flex-1 bg-slate-50 p-3 rounded-xl border border-slate-100 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600"><Ruler size={20}/></div>
                  <div><div className="text-[10px] text-slate-400 font-bold uppercase">身高 Height</div><div className="text-lg font-bold text-slate-800">{patient.height} cm</div></div>
               </div>
            </div>
            <div>
               <h4 className="font-bold text-slate-800 mb-3 flex items-center gap-2 text-sm"><Activity size={16} className="text-blue-500"/> 身體組成詳情</h4>
               <div className="space-y-3">
                  {[
                     { label: '體重 Weight', val: patient.inbody.weight, bar: 'w-[60%] bg-slate-400' },
                     { label: '骨骼肌重 SMM', val: patient.inbody.smm, bar: 'w-[75%] bg-blue-500' },
                     { label: '體脂肪率 PBF', val: patient.inbody.pbf, bar: 'w-[40%] bg-teal-500' },
                     { label: '身體質量指數 BMI', val: patient.inbody.bmi, bar: 'w-[55%] bg-indigo-500' },
                     { label: '基礎代謝率 BMR', val: patient.inbody.bmr, bar: 'w-[80%] bg-orange-500' },
                  ].map((item, i) => (
                     <div key={i}>
                        <div className="flex justify-between text-xs mb-1">
                           <span className="text-slate-500 font-bold">{item.label}</span>
                           <span className="text-slate-800 font-black">{item.val}</span>
                        </div>
                        <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                           <div className={`h-full rounded-full ${item.bar}`}></div>
                        </div>
                     </div>
                  ))}
               </div>
            </div>
         </div>
      </div>
    </div>
  );
