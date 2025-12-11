
"use client";

import React, { useState } from 'react';
import { Activity, AlertTriangle, BrainCircuit, PenTool, UserCog, FileText, Send, Lock, TrendingUp, History, ClipboardList, ShieldAlert, Bell, ChevronLeft, Home, User, Users, ChevronRight, ArrowLeft, Zap } from 'lucide-react';
import { PATIENTS, ROLES } from '@/lib/data';
import { Card } from '@/components/ui/card';
import { RadarChart, AiIntegratedPlanCard, InBodyCard } from '@/components/shared-components';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Skeleton } from './ui/skeleton';
import type { Patient, Role } from '@/lib/types';
import { InBodyDetailModal } from './in-body-detail-modal';
import Image from 'next/image';

const TherapistDashboard = ({ roleId, patientId, onBack }: { roleId: string, patientId: number, onBack: () => void }) => {
    const patient = PATIENTS.find(p => p.id === patientId);
    const currentRole = ROLES[roleId];
    
    const [showNotification, setShowNotification] = useState(false);
    const [showInBody, setShowInBody] = useState(false);
  
    if (!patient || !currentRole) return <div className="p-10 text-center text-slate-400">Loading Error...</div>;
    
    const RoleIcon = currentRole.icon;
    const alertCount = PATIENTS.filter(p => p.lastVas > 5).length;
  
    return (
      <div className="flex flex-col h-full bg-slate-100 text-slate-800 font-body animate-fade-in relative">
        {/* Top Bar */}
        <div className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 shadow-sm z-10 shrink-0">
          <div className="flex items-center gap-4">
            <button onClick={onBack} className="text-slate-400 hover:text-slate-600 flex items-center gap-1 text-sm font-bold"><ChevronLeft size={20}/> 返回列表</button>
            <div className="h-6 w-px bg-slate-200"></div>
            <div className="flex items-center gap-2"><span className="font-bold text-slate-800 text-lg">{patient.name}</span>{patient.status === 'red' && <span className="bg-red-100 text-red-600 text-xs font-bold px-2 py-1 rounded-full flex items-center gap-1"><AlertTriangle size={12}/> 風險</span>}</div>
          </div>
          
          <div className="flex items-center gap-3">
             <button onClick={() => setShowNotification(!showNotification)} className="w-8 h-8 rounded-full flex items-center justify-center text-slate-400 hover:bg-slate-100 relative">
               <Bell size={20} className={alertCount > 0 ? "text-red-500 animate-pulse" : ""} />
               {alertCount > 0 && <div className="absolute top-0 right-0 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></div>}
             </button>
             <div className={`px-3 py-1.5 rounded-full text-white text-xs font-bold flex items-center gap-2 shadow-sm`} style={{ backgroundColor: currentRole.hex }}><RoleIcon size={14} />{currentRole.name} 模式</div>
          </div>
        </div>
  
        {showNotification && (
          <div className="absolute top-14 right-6 w-72 bg-white rounded-xl shadow-xl border border-slate-100 z-50 p-4 animate-fade-in-up">
             <h4 className="text-xs font-bold text-slate-400 mb-2 flex items-center gap-1"><ShieldAlert size={12}/> 風險警示中心</h4>
             {alertCount > 0 ? (
               <div className="space-y-2">
                 {PATIENTS.filter(p => p.lastVas > 5).map(p => (
                   <div key={p.id} className="bg-red-50 border border-red-100 p-2 rounded-lg flex gap-3 items-center">
                      <div className="w-8 h-8 bg-red-200 rounded-full flex items-center justify-center text-red-700 font-bold text-xs">{p.name[0]}</div>
                      <div><div className="text-xs font-bold text-red-700">{p.name} - VAS {p.lastVas}</div><div className="text-[10px] text-red-500">疼痛指數異常，已鎖定課表</div></div>
                   </div>
                 ))}
               </div>
             ) : <div className="text-xs text-slate-400 text-center py-2">目前無緊急風險通知</div>}
          </div>
        )}
  
        <div className="flex-1 overflow-y-auto p-6">
          <div className="grid grid-cols-12 gap-6 max-w-7xl mx-auto">
            {/* Left Column */}
            <div className="col-span-12 lg:col-span-8 space-y-6">
              <AiIntegratedPlanCard patient={patient} />
              <Card className="min-h-[250px]">
                <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50 rounded-t-xl">
                  <h3 className="font-bold text-slate-700 flex items-center gap-2"><FileText size={18} className={currentRole.text} /> AI 生成運動處方</h3>
                  <Button className="text-sm font-bold hover:opacity-90" style={{ backgroundColor: currentRole.hex, color: 'white' }}><Send size={14} /> 確認並發送</Button>
                </div>
                <table className="w-full text-sm text-left">
                  <thead className="bg-slate-50/50 text-slate-500 font-medium"><tr><th className="px-6 py-3">動作項目</th><th className="px-6 py-3">組數/次數</th><th className="px-6 py-3">AI 調整建議</th><th className="px-6 py-3">狀態</th></tr></thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr className="hover:bg-slate-50/50">
                      <td className="px-6 py-4 font-bold text-slate-700">{patient.type === 'fitness' ? '深蹲 (Squat)' : '股四頭肌等長收縮'}</td>
                      <td className="px-6 py-4">{patient.type === 'fitness' ? '5組 x 5次' : '3組 x 15次'}</td>
                      <td className="px-6 py-4 text-green-600 flex items-center gap-1"><TrendingUp size={14} /> {patient.type === 'fitness' ? '增加重量' : '維持強度'}</td>
                      <td className="px-6 py-4"><span className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs font-bold">AI 推薦</span></td>
                    </tr>
                  </tbody>
                </table>
              </Card>
              
              {/* Role Specific Areas */}
              <div className="animate-fade-in-up animation-delay-100">
                {roleId === 'doctor' && (
                  <div className="grid grid-cols-2 gap-4">
                     <Card className="p-4 bg-violet-50 border border-violet-100">
                        <h4 className="text-sm font-bold text-violet-700 mb-2 flex items-center gap-2"><History size={16}/> 過去病史 (Clinic Record)</h4>
                        <ul className="space-y-2">{patient.history.length > 0 ? patient.history.map((h, i) => (<li key={i} className="text-xs text-slate-600 bg-white p-2 rounded border border-violet-100"><span className="block font-bold text-slate-400 mb-0.5">{h.date}</span>{h.event}</li>)) : <li className="text-xs text-slate-400">無特殊病史記錄</li>}</ul>
                     </Card>
                     <Card className="p-4 bg-red-50 border border-red-100">
                        <h4 className="text-sm font-bold text-red-700 mb-2 flex items-center gap-2"><ShieldAlert size={16}/> 禁忌風險分析</h4>
                        <div className="text-xs text-slate-600 space-y-2"><p>AI 根據病史分析，建議加入以下醫囑：</p><ul className="list-disc pl-4 space-y-1 font-bold text-red-600"><li>禁止膝關節屈曲 {'>'} 120度</li><li>避免高衝擊跳躍動作</li></ul></div>
                     </Card>
                  </div>
                )}
                {roleId === 'pt' && (
                  <div className="grid grid-cols-2 gap-4">
                     <div className="bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl p-4 text-white shadow relative overflow-hidden">
                        <div className="relative z-10">
                           <h4 className="font-bold text-sm mb-2 flex items-center gap-2"><BrainCircuit size={16}/> AI 病因推論助手</h4>
                           <p className="text-xs opacity-90 leading-relaxed mb-3">{patient.injuredPart && patient.injuredPart.includes('knee') ? <>步態分析顯示支撐期膝蓋內扣。<br/><span className="font-bold text-yellow-300">推論：</span> 臀中肌無力。</> : <>未發現顯著生物力學異常。<br/><span className="font-bold text-yellow-300">建議：</span> 動作優化。</>}</p>
                           <Button variant="secondary" size="sm" className="bg-white/20 hover:bg-white/30 text-xs">採納推論</Button>
                        </div>
                     </div>
                     <Card className="p-4"><h4 className="text-sm font-bold text-slate-700 mb-2 flex items-center gap-2"><PenTool size={16} className="text-blue-500"/> 治療師評估筆記</h4><Textarea className="w-full h-24 text-xs bg-slate-50/50" placeholder="輸入評估..." defaultValue="建議加強 VMO 誘發訓練。"></Textarea></Card>
                  </div>
                )}
                {roleId === 'coach' && (
                  <Card className="p-5 border-t-4 border-t-orange-500">
                     <h3 className="font-bold text-orange-800 mb-4 flex items-center gap-2"><ClipboardList size={18} /> 訓練執行記錄</h3>
                     <div className="flex gap-4 items-end">
                        <div className="flex-1"><label className="block text-xs font-bold text-slate-500 mb-1">動作項目</label><Input type="text" placeholder="靠牆微蹲" className="w-full" /></div>
                        <div className="w-24"><label className="block text-xs font-bold text-slate-500 mb-1">重量</label><Input type="number" placeholder="0" className="w-full"/></div>
                        <div className="w-24"><label className="block text-xs font-bold text-slate-500 mb-1">次數</label><Input type="text" placeholder="12" className="w-full"/></div>
                        <Button className="bg-orange-600 hover:bg-orange-700">記錄</Button>
                     </div>
                  </Card>
                )}
              </div>
            </div>
  
            {/* Right Column */}
            <div className="col-span-12 lg:col-span-4 space-y-6">
              <InBodyCard data={patient.inbody} onClick={() => setShowInBody(true)} />
              {patient.type !== 'fitness' && (
                <Card className="p-5">
                  <div className="flex items-center justify-between mb-2"><h3 className="font-bold text-slate-700 text-sm">禁忌症雷達</h3><span className="text-xs bg-red-100 text-red-600 px-2 py-0.5 rounded font-bold">{patient.risk}</span></div>
                  <div className="bg-slate-50/50 rounded-xl p-2 mb-4 border border-slate-100"><RadarChart /></div>
                </Card>
              )}
              <Card className={`p-5 border-l-4`} style={{ borderLeftColor: currentRole.hex }}>
                <h3 className="font-bold text-slate-700 text-sm mb-4 flex items-center gap-2"><Send size={16} className={currentRole.text} /> 數位交接 ({currentRole.name})</h3>
                <div className="space-y-3">
                  <div><label className="text-xs font-bold text-slate-500 uppercase">{patient.type === 'fitness' ? '訓練重點' : '安全 ROM 限制'}</label><div className="flex items-center gap-2 mt-1"><Input type="text" value={patient.type === 'fitness' ? '加強離心收縮' : '膝彎曲 < 90度'} className="flex-1 bg-slate-50/50" readOnly /><Lock size={14} className="text-slate-400" /></div></div>
                  <Button className="w-full mt-2 text-sm font-bold hover:opacity-90" style={{ backgroundColor: currentRole.hex, color: 'white' }}>更新參數</Button>
                </div>
              </Card>
            </div>
          </div>
        </div>
        {showInBody && <InBodyDetailModal patient={patient} onClose={() => setShowInBody(false)} />}
      </div>
    );
};

export default TherapistDashboard;
