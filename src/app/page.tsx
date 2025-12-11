
"use client";

import React, { useState } from 'react';
import LoginHome from '@/components/login-home';
import MemberSelect from '@/components/member-select';
import PatientApp from '@/components/patient-app';
import ProRoleSelection from '@/components/pro-role-selection';
import ProPatientSelection from '@/components/pro-patient-selection';
import TherapistDashboard from '@/components/therapist-dashboard';

export default function HealthEZ_Prototype() {
  const [view, setView] = useState('login'); 
  const [currentMemberId, setCurrentMemberId] = useState<number | null>(null);
  const [proRole, setProRole] = useState<string | null>(null);
  const [proPatientId, setProPatientId] = useState<number | null>(null);

  const resetToHome = () => {
    setView('login');
    setCurrentMemberId(null);
    setProRole(null);
    setProPatientId(null);
  };
  
  const handleMemberSelect = (id: number) => { setCurrentMemberId(id); setView('member_app'); };
  const handleProRoleSelect = (roleId: string) => { setProRole(roleId); setView('pro_patient_select'); };
  const handleProPatientSelect = (patientId: number) => { setProPatientId(patientId); setView('pro_dashboard'); };

  const renderContent = () => {
    switch (view) {
      case 'login':
        return <LoginHome onSelectType={(type) => setView(type === 'member' ? 'member_select' : 'pro_role_select')} />;
      case 'member_select':
        return <MemberSelect onSelectMember={handleMemberSelect} onLogout={resetToHome} />;
      case 'member_app':
        return (
            <div className="w-full h-full flex justify-center bg-slate-800">
                <div className="w-full max-w-md h-full bg-white sm:my-8 sm:h-auto sm:max-h-[800px] sm:rounded-[3rem] sm:border-8 sm:border-slate-900 overflow-hidden relative">
                    <div className="hidden sm:block absolute top-0 left-1/2 -translate-x-1/2 w-40 h-7 bg-slate-900 rounded-b-2xl z-50"></div>
                    <PatientApp currentMemberId={currentMemberId} onLogout={resetToHome} />
                </div>
            </div>
        );
      case 'pro_role_select':
        return <ProRoleSelection onSelectRole={handleProRoleSelect} onBack={resetToHome} />;
      case 'pro_patient_select':
        if (proRole) {
          return <ProPatientSelection roleId={proRole} onSelectPatient={handleProPatientSelect} onBack={() => setView('pro_role_select')} />;
        }
        break;
      case 'pro_dashboard':
        if (proRole && proPatientId) {
          return <TherapistDashboard roleId={proRole} patientId={proPatientId} onBack={() => setView('pro_patient_select')} />;
        }
        break;
      default:
        return <LoginHome onSelectType={(type) => setView(type === 'member' ? 'member_select' : 'pro_role_select')} />;
    }
  };

  return (
    <div className="h-screen w-full bg-slate-200 flex flex-col items-center justify-center font-body">
      <div className="w-full h-full sm:h-[90vh] sm:w-[95vw] max-w-[1400px] bg-white sm:rounded-2xl shadow-2xl overflow-hidden relative">
        {renderContent()}
      </div>
      <div className="fixed bottom-4 text-xs text-slate-500 font-medium">健康EZ UI Prototype v10.0 (Refactored)</div>
    </div>
  );
}
