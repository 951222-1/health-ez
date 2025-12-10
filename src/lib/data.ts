import { Activity, Dumbbell, Stethoscope } from 'lucide-react';
import type { Patient, Role } from './types';

export const PATIENTS: Patient[] = [
  { 
    id: 1, 
    name: '林阿姨', 
    age: 68, 
    condition: '全膝關節置換 (TKA) 術後第四週', 
    risk: '骨質疏鬆',
    lastVas: 2,
    lastRpe: 3,
    status: 'green',
    recoveryRate: 78
  },
  { 
    id: 2, 
    name: '陳先生', 
    age: 35, 
    condition: '前十字韌帶 (ACL) 重建術後第二週', 
    risk: '高血壓',
    lastVas: 6,
    lastRpe: 7,
    status: 'red',
    recoveryRate: 45
  },
  { 
    id: 3, 
    name: '王小弟', 
    age: 22, 
    condition: '腳踝扭傷復健', 
    risk: '無',
    lastVas: 1,
    lastRpe: 2,
    status: 'green',
    recoveryRate: 92
  }
];

export const ROLES: { [key: string]: Role } = {
  doctor: { 
    id: 'doctor', 
    name: '復健醫師', 
    icon: Stethoscope, 
    color: 'violet', 
    bg: 'bg-violet-600', 
    text: 'text-violet-600', 
    light: 'bg-violet-50',
    hex: '#7c3aed'
  },
  pt: { 
    id: 'pt', 
    name: '物理治療師', 
    icon: Activity, 
    color: 'blue', 
    bg: 'bg-blue-600', 
    text: 'text-blue-600', 
    light: 'bg-blue-50',
    hex: '#2563eb'
  },
  coach: { 
    id: 'coach', 
    name: '運動教練', 
    icon: Dumbbell, 
    color: 'orange', 
    bg: 'bg-orange-500', 
    text: 'text-orange-500', 
    light: 'bg-orange-50',
    hex: '#ea580c'
  }
};
