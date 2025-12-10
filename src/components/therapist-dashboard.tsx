"use client";

import React, { useState } from 'react';
import { AlertTriangle, BrainCircuit, PenTool, UserCog, FileText, Send, Lock, TrendingUp } from 'lucide-react';
import { PATIENTS, ROLES } from '@/lib/data';
import { Card, CardContent } from '@/components/ui/card';
import { RadarChart } from '@/components/shared-components';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useAiTherapistSuggestion } from '@/hooks/use-ai-therapist-suggestion';
import { Skeleton } from './ui/skeleton';
import type { Patient } from '@/lib/types';

export default function TherapistDashboard() {
  const [selectedId, setSelectedId] = useState(1);
  const patient = PATIENTS.find(p => p.id === selectedId);

  const [currentRoleKey, setCurrentRoleKey] = useState('pt');
  const [isAiMode, setIsAiMode] = useState(true);
  const [manualNote, setManualNote] = useState('建議增加本體感覺訓練，並加強下肢穩定度測試。');
  
  const currentRole = ROLES[currentRoleKey];
  const RoleIcon = currentRole.icon;

  const { suggestion, isLoading: isSuggestionLoading } = useAiTherapistSuggestion(patient, currentRole);


  if (!patient) {
    return <div>Loading patient data...</div>;
  }

  const AiModeContent = () => (
    <>
      <div 
        className={`rounded-xl p-6 text-white shadow-lg relative overflow-hidden transition-all duration-500`}
        style={{ backgroundColor: currentRole.hex }}
      >
        <div className="absolute right-0 top-0 opacity-10 transform translate-x-10 -translate-y-10">
          <BrainCircuit size={150} />
        </div>
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-2 text-white/80 font-bold text-sm uppercase tracking-widest">
            <BrainCircuit size={16} />
            AI 決策建議 ({currentRole.name}觀點)
          </div>
          {isSuggestionLoading ? (
            <>
              <Skeleton className="h-6 w-3/4 my-2 bg-white/20" />
              <Skeleton className="h-4 w-full bg-white/20" />
            </>
          ) : (
            <>
              <h2 className="text-xl font-bold mb-1">{suggestion?.suggestions || "系統建議：調整強度並增加穩定性"}</h2>
              <p className="text-white/90 text-sm">{suggestion?.reasoning || `依據 ${patient.name} 昨日回饋，AI 已自動生成適合 ${currentRole.name} 審核的草稿。`}</p>
            </>
          )}
        </div>
      </div>

      <Card className="min-h-[300px] animate-fade-in">
        <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50 rounded-t-xl">
          <h3 className="font-bold text-slate-700 flex items-center gap-2">
            <FileText size={18} className={currentRole.text} />
            AI 生成菜單
          </h3>
          <Button 
            className={`text-sm font-bold shadow-sm hover:opacity-90`}
            style={{ backgroundColor: currentRole.hex, color: 'white' }}
          >
            <Send size={14} /> 以 {currentRole.name} 身分發送
          </Button>
        </div>
        <div className="p-0">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50/50 text-slate-500 font-medium">
              <tr>
                <th className="px-6 py-3">動作項目</th>
                <th className="px-6 py-3">組數/次數</th>
                <th className="px-6 py-3">強度調整</th>
                <th className="px-6 py-3">狀態</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr className="hover:bg-slate-50/50">
                <td className="px-6 py-4 font-bold text-slate-700">股四頭肌等長收縮</td>
                <td className="px-6 py-4">3組 x 15次</td>
                <td className="px-6 py-4 text-green-600 flex items-center gap-1"><TrendingUp size={14} /> 維持</td>
                <td className="px-6 py-4"><span className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs font-bold">AI 推薦</span></td>
              </tr>
              <tr className="bg-amber-50/50">
                <td className="px-6 py-4 font-bold text-slate-700">靠牆微蹲</td>
                <td className="px-6 py-4">2組 x 30秒</td>
                <td className="px-6 py-4 text-amber-600 font-bold">↓ 降低</td>
                <td className="px-6 py-4"><span className="bg-amber-100 text-amber-700 px-2 py-1 rounded text-xs font-bold">自動修正</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </Card>
    </>
  );

  const ManualModeContent = () => (
    <div className="animate-fade-in">
       <div 
        className="rounded-xl p-6 text-white shadow-lg mb-6 relative overflow-hidden"
        style={{ backgroundColor: currentRole.hex }}
      >
          <div className="absolute right-0 top-0 opacity-10"><PenTool size={150} /></div>
          <div className="relative z-10 flex items-center gap-4">
            <div className="w-12 h-12 rounded-full flex items-center justify-center bg-white/20"><UserCog size={24} /></div>
            <div>
               <div className="font-bold text-sm text-white/80 uppercase tracking-widest">專家自定義模式</div>
               <h2 className="text-xl font-bold">您正在使用 {currentRole.name} 專業權限</h2>
            </div>
          </div>
       </div>
       <Card className="min-h-[300px]">
          <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50 rounded-t-xl">
            <h3 className="font-bold text-slate-700 flex items-center gap-2"><PenTool size={18} className="text-slate-500" />手寫處方 / 醫囑</h3>
             <Button 
              className={`text-sm font-bold shadow-sm hover:opacity-90`}
              style={{ backgroundColor: currentRole.hex, color: 'white' }}
             ><Send size={14} />發送專家建議</Button>
          </div>
          <div className="p-6">
            <label className="block text-sm font-bold text-slate-700 mb-2">{currentRole.name} 建議內容</label>
            <Textarea value={manualNote} onChange={(e) => setManualNote(e.target.value)} className="w-full h-40 p-4 bg-slate-50/50 text-slate-800 leading-relaxed border-slate-300 focus:ring-2 focus:ring-blue-500" placeholder="請輸入您的專業建議..." />
            <div className="mt-4 flex items-center gap-2 text-xs text-slate-500 bg-slate-100 p-3 rounded-lg"><AlertTriangle size={14} />即便在手動模式下，系統仍會於背景檢查禁忌症風險 (Silent Guard)。</div>
          </div>
       </Card>
    </div>
  );

  return (
    <div className="flex h-full bg-slate-100 text-slate-800 overflow-hidden font-body">
      <div className="w-64 bg-white border-r border-slate-200 flex-col hidden md:flex">
        <div className="p-5 border-b border-slate-100 flex items-center">
           <h1 className="text-2xl font-black text-primary italic tracking-tighter">健康EZ</h1>
           <span className="ml-2 text-xs not-italic font-normal text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full">Pro</span>
        </div>
        <div className="flex-1 overflow-y-auto p-3 space-y-1">
          <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 px-2">個案列表</div>
          {PATIENTS.map((p: Patient) => (
            <div 
              key={p.id}
              onClick={() => setSelectedId(p.id)}
              className={`p-3 rounded-lg cursor-pointer flex items-center justify-between transition-all group ${selectedId === p.id ? 'bg-blue-50 border-l-4 border-l-blue-500' : 'hover:bg-slate-50/50 border-l-4 border-l-transparent'}`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-1 h-8 rounded-full ${p.status === 'red' ? 'bg-red-400' : p.status === 'green' ? 'bg-green-400' : 'bg-blue-400'}`}></div>
                <div>
                  <div className="font-bold text-slate-700">{p.name}</div>
                  <div className="text-xs text-slate-500 truncate w-32">{p.condition}</div>
                </div>
              </div>
              {p.status === 'red' && <AlertTriangle size={16} className="text-red-500" />}
            </div>
          ))}
        </div>
      </div>

      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 shadow-sm z-10 shrink-0">
          <div className="flex items-center gap-2">
            <span className="text-slate-400">個案管理 / </span>
            <span className="font-bold text-slate-800">{patient.name}</span>
            {patient.status === 'red' && (
              <span className="bg-red-100 text-red-600 text-xs font-bold px-2 py-1 rounded-full flex items-center gap-1">
                <AlertTriangle size={12} /> 風險警示
              </span>
            )}
          </div>
          
          <div className="flex items-center gap-3">
             <div className="flex bg-slate-100 p-1 rounded-lg">
                {Object.values(ROLES).map(role => {
                  const Icon = role.icon;
                  return (
                    <button
                      key={role.id}
                      onClick={() => setCurrentRoleKey(role.id)}
                      className={`px-3 py-1.5 rounded-md text-xs font-bold flex items-center gap-1.5 transition-all ${currentRoleKey === role.id ? 'bg-white text-slate-800 shadow-sm ring-1 ring-slate-200' : 'text-slate-400 hover:text-slate-600'}`}
                    >
                      <Icon size={14} className={currentRoleKey === role.id ? role.text : ''} />
                      {role.name}
                    </button>
                  );
                })}
             </div>
             <div 
                className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-xs`}
                style={{ backgroundColor: currentRole.hex }}
            >
                <RoleIcon size={16} />
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          <div className="grid grid-cols-12 gap-6">
            <div className="col-span-12 lg:col-span-8 space-y-6">
              <div className="flex items-center justify-between">
                <div><h2 className="text-2xl font-bold text-slate-800">今日訓練處方</h2><p className="text-slate-500 text-sm">請檢視或編輯發送給病患的內容</p></div>
                <div className="flex items-center gap-3 bg-white px-4 py-2 rounded-full border border-slate-200 shadow-sm">
                   <span className={`text-xs font-bold ${isAiMode ? 'text-slate-400' : 'text-slate-800'}`}>專家手動</span>
                   <button onClick={() => setIsAiMode(!isAiMode)} 
                    className={`w-12 h-6 rounded-full p-1 transition-colors duration-300`}
                    style={{ backgroundColor: isAiMode ? currentRole.hex : '#d1d5db' }}
                    >
                     <div className={`w-4 h-4 bg-white rounded-full shadow-md transform transition-transform duration-300 ${isAiMode ? 'translate-x-6' : 'translate-x-0'}`}></div>
                   </button>
                   <span 
                    className={`text-xs font-bold flex items-center gap-1`}
                    style={{ color: isAiMode ? currentRole.hex : '#6b7280' }}
                    ><BrainCircuit size={14} />AI 副駕駛</span>
                </div>
              </div>
              {isAiMode ? <AiModeContent /> : <ManualModeContent />}
            </div>

            <div className="col-span-12 lg:col-span-4 space-y-6">
              <Card className="p-5">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-bold text-slate-700 text-sm">禁忌症雷達</h3>
                  <span className="text-xs bg-red-100 text-red-600 px-2 py-0.5 rounded font-bold">{patient.risk}</span>
                </div>
                <div className="bg-slate-50/50 rounded-xl p-2 mb-4 border border-slate-100"><RadarChart /></div>
                <div className="space-y-2"><div className="flex items-start gap-2 text-xs text-slate-600 p-2 bg-red-50/50 rounded border border-red-100"><AlertTriangle size={14} className="text-red-500 mt-0.5 shrink-0" /><p>注意：患者有<strong>{patient.risk}</strong>病史，請避免膝關節過度負重與大角度彎曲。</p></div></div>
              </Card>

              <Card className={`p-5 border-l-4`} style={{ borderLeftColor: currentRole.hex }}>
                <h3 className="font-bold text-slate-700 text-sm mb-4 flex items-center gap-2"><Send size={16} style={{color: currentRole.hex}} />數位交接 ({currentRole.name})</h3>
                <div className="space-y-3">
                   <div className="flex items-center gap-2 mb-4 p-2 bg-slate-50/50 rounded border border-slate-100">
                      <div className={`w-2 h-2 rounded-full ${isAiMode ? 'bg-green-500' : 'bg-slate-500'}`}></div>
                      <div className="text-xs"><span className="text-slate-400">來源：</span><span className="font-bold text-slate-700">{currentRole.name} {isAiMode ? '(AI 輔助)' : '(手動建議)'}</span></div>
                   </div>
                  <div>
                    <label className="text-xs font-bold text-slate-500 uppercase">安全 ROM 限制</label>
                    <div className="flex items-center gap-2 mt-1"><Input type="text" value="膝彎曲 < 90度" className="flex-1 text-sm bg-slate-50/50" readOnly /><Lock size={14} className="text-slate-400" /></div>
                  </div>
                  <div><label className="text-xs font-bold text-slate-500 uppercase">目標心率</label><Input type="text" defaultValue="Max 130 bpm" className="w-full text-sm mt-1" /></div>
                  <Button 
                    className={`w-full mt-2 text-sm font-bold hover:opacity-90`}
                    style={{ backgroundColor: currentRole.hex, color: 'white' }}
                  >更新安全參數</Button>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
