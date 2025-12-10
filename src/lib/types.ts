import type { LucideIcon } from 'lucide-react';

export type PatientStatus = 'green' | 'red';

export interface Patient {
  id: number;
  name: string;
  age: number;
  condition: string;
  risk: string;
  lastVas: number;
  lastRpe: number;
  status: PatientStatus;
  recoveryRate: number;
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
}
