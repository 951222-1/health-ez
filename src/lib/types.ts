import type { LucideIcon } from 'lucide-react';

export type PatientStatus = 'green' | 'red' | 'blue';
export type PatientType = 'rehab' | 'fitness';

interface InBodyData {
  weight: string;
  smm: string;
  pbf: string;
  bmi: string;
  bmr: string;
  score: number;
  lastSync: string;
}

interface AIPlan {
  focus: string;
  frequency: string;
  keyExercises: string[];
  precautions: string;
}

interface Advice {
  doc: string;
  pt: string;
  coach: string;
}

interface PatientHistory {
    date: string;
    event: string;
}

export interface Patient {
  id: number;
  type: PatientType;
  name: string;
  age: number;
  height: number;
  condition: string;
  risk: string;
  lastVas: number;
  lastRpe?: number; // RPE is in the old patient home tab state, but not in new data
  status: PatientStatus;
  recoveryRate: number;
  injuredPart: string | null;
  history: PatientHistory[];
  inbody: InBodyData;
  aiSummary: string;
  aiRiskWarning: string;
  aiPlan: AIPlan;
  advice: Advice;
  trainingGoals?: string[];
}

export interface Role {
  id: string;
  name: string;
  icon: LucideIcon;
  color: string;
  bg: string;
  text: string;
  light: string;
  hex: string;
  desc: string;
}

export interface Course {
    id: number;
    type: '1on1' | 'group';
    title: string;
    coach: string;
    time: string;
    duration: string;
    location: string;
    nextDate: string;
    status: 'confirmed' | 'pending';
}
