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
          <Card key={course.id} className="p-4">
            <div className="flex gap-4">
              <div className={cn(
                "w-16 h-16 rounded-lg flex flex-col items-center justify-center text-white",
                course.type === '1on1' ? 'bg-blue-500' : 'bg-orange-500'
              )}>
                <span className="text-xs">{course.type === '1on1' ? '一對一' : '團體課'}</span>
                <span className="font-bold text-lg">{course.duration.split(' ')[0]}</span>
                <span className="text-xs">min</span>
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <h3 className="font-bold text-slate-800">{course.title}</h3>
                  <span className={cn(
                    "text-xs font-bold px-2 py-0.5 rounded-full",
                    course.status === 'confirmed' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
                  )}>
                    {course.status === 'confirmed' ? '已確認' : '待確認'}
                  </span>
                </div>
                <div className="text-xs text-slate-500 mt-2 space-y-1">
                  <div className="flex items-center gap-1.5"><User size={12}/>{course.coach}</div>
                  <div className="flex items-center gap-1.5"><MapPin size={12}/>{course.location}</div>
                  <div className="flex items-center gap-1.5"><CalendarDays size={12}/>{course.time} (下次: {course.nextDate})</div>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
