import React, { useState } from 'react';
import { INITIAL_CLASSES } from '../data/mockData';
import { ClassInfo } from '../types';
import {
  Users,
  BookOpen,
  MapPin,
  Calendar,
  Clock,
  Layers,
  Search,
  CheckCircle2,
} from 'lucide-react';

export const ClassesPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('All');
  const [selectedClass, setSelectedClass] = useState<ClassInfo | null>(INITIAL_CLASSES[4]); // Grade 6

  const filtered =
    activeTab === 'All'
      ? INITIAL_CLASSES
      : INITIAL_CLASSES.filter((c) => c.level === activeTab);

  const timetable = [
    { period: 'Period 1 (08:30 - 09:20)', monday: 'English Language', tuesday: 'Mathematics', wednesday: 'Nepali Sahitya', thursday: 'General Science', friday: 'Quran & Deenyat' },
    { period: 'Period 2 (09:25 - 10:15)', monday: 'Mathematics', tuesday: 'General Science', wednesday: 'English Grammar', thursday: 'Social Studies', friday: 'Arabic / Tajweed' },
    { period: 'Break (10:15 - 10:45)', monday: 'Recess & Healthy Snacks', tuesday: 'Recess & Healthy Snacks', wednesday: 'Recess & Healthy Snacks', thursday: 'Recess & Healthy Snacks', friday: 'Recess & Healthy Snacks' },
    { period: 'Period 3 (10:45 - 11:35)', monday: 'Nepali Byakaran', tuesday: 'Social & Civics', wednesday: 'Mathematics', thursday: 'Computer Practical', friday: 'Moral Science' },
    { period: 'Period 4 (11:40 - 12:30)', monday: 'Computer Studies', tuesday: 'Drawing & Art', wednesday: 'Science Activity', thursday: 'English Reading', friday: 'Physical Games & PT' },
  ];

  return (
    <div id="classes-page" className="space-y-16 py-10 bg-slate-50">
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-sky-900 text-white rounded-3xl p-8 sm:p-12 shadow-xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-sky-500/20 text-sky-300 border border-sky-400/30 rounded-full text-xs font-semibold">
            <Users className="w-3.5 h-3.5 text-amber-300" />
            <span>Class Directory & Schedules</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-serif font-extrabold leading-tight">
            Peace Academy Classes (Nursery to Grade 6)
          </h1>
          <p className="text-slate-200 text-sm sm:text-base max-w-2xl leading-relaxed">
            Explore our foundational and primary classes from Nursery to Grade 6, including sections, assigned class teachers, subject curriculums, and daily routines.
          </p>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center gap-2">
            <Layers className="w-5 h-5 text-sky-700" />
            <span className="font-bold text-sm text-slate-800">Select Grade Level:</span>
          </div>

          <div className="flex gap-2">
            {['All', 'Pre-Primary', 'Primary', 'Basic'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  activeTab === tab
                    ? 'bg-sky-800 text-white shadow'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {tab === 'All' ? 'All Classes (Nursery - 6)' : tab === 'Basic' ? 'Basic (Grade 6)' : tab}
              </button>
            ))}
          </div>
        </div>

        {/* Classes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {filtered.map((cls) => {
            const isSelected = selectedClass?.id === cls.id;
            return (
              <div
                key={cls.id}
                onClick={() => setSelectedClass(cls)}
                className={`p-6 rounded-2xl border transition-all cursor-pointer space-y-3 ${
                  isSelected
                    ? 'bg-white border-sky-600 shadow-xl ring-2 ring-sky-500/30'
                    : 'bg-white border-slate-200 hover:border-sky-300 hover:shadow-md'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-0.5 bg-sky-100 text-sky-800 text-[11px] font-bold rounded">
                    {cls.level}
                  </span>
                  <span className="text-xs text-slate-500">{cls.studentsCount} Students</span>
                </div>

                <h3 className="text-lg font-serif font-bold text-slate-900">{cls.grade}</h3>

                <div className="text-xs space-y-1 text-slate-600">
                  <p><strong>Head Teacher:</strong> {cls.classTeacher}</p>
                  <p><strong>Location:</strong> {cls.roomNumber}</p>
                  <p><strong>Sections:</strong> {cls.sections.join(', ')}</p>
                </div>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-sky-700">
                  <span>{isSelected ? 'Viewing Timetable Below' : 'Click to View Timetable'}</span>
                  <span>→</span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Selected Class Timetable Showcase */}
      {selectedClass && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-xl p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
              <div>
                <span className="text-xs uppercase tracking-wider font-bold text-sky-700">
                  Weekly Class Schedule
                </span>
                <h2 className="text-2xl font-serif font-bold text-slate-900">
                  {selectedClass.grade} Timetable
                </h2>
                <p className="text-xs text-slate-500">
                  Classroom: {selectedClass.roomNumber} | Head Teacher: {selectedClass.classTeacher}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <span className="px-3 py-1 bg-emerald-100 text-emerald-800 text-xs font-semibold rounded-lg">
                  Active Term 1 Schedule
                </span>
              </div>
            </div>

            {/* Timetable Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left border-collapse">
                <thead>
                  <tr className="bg-slate-900 text-white font-serif">
                    <th className="p-3.5 rounded-tl-xl border-b border-slate-800">Time / Period</th>
                    <th className="p-3.5 border-b border-slate-800">Monday</th>
                    <th className="p-3.5 border-b border-slate-800">Tuesday</th>
                    <th className="p-3.5 border-b border-slate-800">Wednesday</th>
                    <th className="p-3.5 border-b border-slate-800">Thursday</th>
                    <th className="p-3.5 rounded-tr-xl border-b border-slate-800">Friday</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-slate-800">
                  {timetable.map((row, idx) => (
                    <tr
                      key={idx}
                      className={row.period.includes('Break') ? 'bg-amber-50 font-bold text-amber-900' : 'hover:bg-slate-50'}
                    >
                      <td className="p-3.5 font-bold text-slate-900 whitespace-nowrap">{row.period}</td>
                      <td className="p-3.5">{row.monday}</td>
                      <td className="p-3.5">{row.tuesday}</td>
                      <td className="p-3.5">{row.wednesday}</td>
                      <td className="p-3.5">{row.thursday}</td>
                      <td className="p-3.5">{row.friday}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};
