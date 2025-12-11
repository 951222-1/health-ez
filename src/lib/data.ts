
import { Activity, Dumbbell, Stethoscope } from 'lucide-react';
import type { Patient, Role, Course } from './types';

export const PATIENTS: Patient[] = [
  // 1. Rehab Patient
  { 
    id: 1, 
    type: 'rehab', 
    name: '林阿姨', 
    age: 68, 
    height: 158, 
    condition: '全膝關節置換 (TKA)', 
    risk: '骨質疏鬆',
    lastVas: 2,
    lastRpe: 3,
    status: 'green',
    recoveryRate: 78,
    injuredPart: 'left-knee',
    history: [
      { date: '2024/05/20', event: '左膝全人工關節置換手術' },
      { date: '2023/11/10', event: '診斷為退化性關節炎 (第四期)' }
    ],
    inbody: { weight: '58.5 kg', smm: '21.0 kg', pbf: '32.5 %', bmi: '23.4', bmr: '1150 kcal', score: 72, lastSync: '2024/06/15 09:30' },
    aiSummary: '恢復狀況良好。InBody 顯示肌肉流失已趨緩。',
    aiRiskWarning: '偵測到疼痛異常，建議暫停訓練改為冰敷。',
    aiPlan: { focus: '肌耐力與步態穩定', frequency: '3次/週', keyExercises: ['股四頭肌等長收縮', '坐姿抬腿', '平衡板重心轉移'], precautions: '屈膝角度限制 < 120度 (醫師囑咐)' },
    advice: { doc: '傷口癒合良好，可嘗試輕度負重。', pt: '發現股四頭肌內側頭萎縮，需加強 VMO。', coach: '今日課表：靠牆微蹲、坐姿抬腿。' }
  },
  // 2. Rehab Patient (High Risk)
  { 
    id: 2, 
    type: 'rehab',
    name: '陳先生', 
    age: 35, 
    height: 178,
    condition: '前十字韌帶 (ACL) 重建', 
    risk: '高血壓',
    lastVas: 7,
    lastRpe: 8,
    status: 'red',
    recoveryRate: 45,
    injuredPart: 'right-knee',
    history: [ { date: '2024/06/01', event: '右膝 ACL 重建手術' } ],
    inbody: { weight: '82.0 kg', smm: '38.5 kg', pbf: '18.2 %', bmi: '25.8', bmr: '1750 kcal', score: 85, lastSync: '2024/06/14 14:20' },
    aiSummary: '目前處於發炎期，建議專注於消腫與靜態收縮。',
    aiRiskWarning: 'VAS 指數過高 (7)，高強度課表已鎖定。',
    aiPlan: { focus: '消腫、止痛、維持活動度', frequency: '每日 (低強度)', keyExercises: ['踝關節幫浦', '直膝抬腿 (協助下)', '冰敷'], precautions: '嚴禁開放式動力鍊 (OKC) 伸膝動作' },
    advice: { doc: '手術傷口紅腫，請監控血壓。', pt: '膝蓋伸直角度受限，需加強伸直擺位。', coach: '暫停負重深蹲。' }
  },
  // 3. Fitness Student
  { 
    id: 5, 
    type: 'fitness',
    name: '周同學', 
    age: 20, 
    height: 185,
    condition: '大專籃球聯賽備賽期', 
    risk: '無', 
    lastVas: 0,
    lastRpe: 6,
    status: 'blue', 
    recoveryRate: 95, 
    injuredPart: null,
    history: [], 
    inbody: { weight: '88.2 kg', smm: '45.1 kg', pbf: '12.5 %', bmi: '25.7', bmr: '2100 kcal', score: 92, lastSync: '剛剛' },
    aiSummary: '體能狀態極佳。肌肉量較上月提升 0.5kg。', 
    aiRiskWarning: '',
    aiPlan: { focus: '爆發力 (Power) 與敏捷性 (Agility)', frequency: '4次/週 (高強度)', keyExercises: ['瞬發上博 (Power Clean)', '跳箱 (Box Jump)', '全場衝刺'], precautions: '注意落地緩衝機制，避免過度訓練' },
    advice: { doc: '定期體檢正常。', pt: '動作模式良好，無代償。', coach: '今日重點：增強式訓練 (Plyometrics)。' },
    trainingGoals: ['提升垂直起跳高度', '強化對抗性']
  }
];

export const COURSES: Course[] = [
  { id: 1, type: '1on1', title: '專屬復健指導 (1對1)', coach: '王治療師', time: '每週二 14:00', duration: '60 min', location: 'A區 徒手治療室', nextDate: '2024/06/18', status: 'confirmed' },
  { id: 2, type: 'group', title: '樂齡肌力團體課', coach: 'Ken 教練', time: '每週四 10:00', duration: '50 min', location: 'B區 團課教室', nextDate: '2024/06/20', status: 'confirmed' },
  { id: 3, type: '1on1', title: '術後高階運動訓練', coach: 'Sam 教練', time: '每週六 15:30', duration: '90 min', location: 'C區 重量訓練區', nextDate: '2024/06/22', status: 'pending' },
];

export const ROLES: { [key: string]: Role } = {
  doctor: { id: 'doctor', name: '復健醫師', icon: Stethoscope, color: 'violet', bg: 'bg-violet-600', text: 'text-violet-600', light: 'bg-violet-50', hex: '#7c3aed', desc: '診斷、開立處方與禁忌症管理' },
  pt: { id: 'pt', name: '物理治療師', icon: Activity, color: 'blue', bg: 'bg-blue-600', text: 'text-blue-600', light: 'bg-blue-50', hex: '#2563eb', desc: '功能性評估、動作分析與治療' },
  coach: { id: 'coach', name: '運動教練', icon: Dumbbell, color: 'orange', bg: 'bg-orange-500', text: 'text-orange-500', light: 'bg-orange-50', hex: '#ea580c', desc: '肌力體能訓練與運動執行監控' }
};
