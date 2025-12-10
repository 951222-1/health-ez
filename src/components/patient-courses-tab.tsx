
"use client";

import React from 'react';
import { Card } from '@/components/shared-components';
import { COURSES } from '@/lib/data';
import { Clock, MapPin, User, CalendarDays } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function PatientCoursesTab() {
  return (
    <div className="p-6 space-y-6 pb-24 animate-fade-in">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-slate-800">我的課程</h2>
        <p className="text-slate-500 text-sm">查看已預約的一對一與團體課程</p>
      </div>

      <div className="space-y-4">
        {COURSES.map(course => (
          <div key={course.id} className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden group hover:border-blue-300 transition">
             <div className="p-5 flex gap-4">
                <div className={`w-16 h-16 rounded-2xl flex flex-col items-center justify-center text-white shrink-0 ${course.type === '1on1' ? 'bg-blue-600' : 'bg-orange-500'}`}>
                    <span className="text-xs font-bold opacity-80">{course.type === '1on1' ? '1對1' : '團課'}</span>
                    <span className="text-xl font-black">{course.duration.replace(' min','')}</span>
                    <span className="text-[9px]">mins</span>
                </div>
                <div className="flex-1">
                    <div className="flex justify-between items-start">
                        <h3 className="font-bold text-slate-800 text-lg">{course.title}</h3>
                        <span className={`text-[10px] px-2 py-1 rounded-full font-bold ${course.status === 'confirmed' ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-500'}`}>
                            {course.status === 'confirmed' ? '已預約' : '候補中'}
                        </span>
                    </div>
                    <div className="text-sm text-slate-500 mt-1 flex items-center gap-2"><User size={14}/> {course.coach}</div>
                    <div className="text-sm text-slate-500 mt-1 flex items-center gap-2"><MapPin size={14}/> {course.location}</div>
                </div>
             </div>
             <div className="bg-slate-50 px-5 py-3 border-t border-slate-100 flex justify-between items-center text-xs">
                <div className="flex items-center gap-2 text-slate-600 font-bold"><CalendarDays size={14}/> {course.time}</div>
                <div className="text-blue-600 font-bold">下一次上課：{course.nextDate}</div>
             </div>
          </div>
        ))}
      </div>
    </div>
  );
}
