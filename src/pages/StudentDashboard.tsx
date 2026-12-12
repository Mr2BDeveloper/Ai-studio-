import React, { useState } from 'react';
import { useSchool } from '../context/SchoolContext';
import { MOCK_GRADES, MOCK_ATTENDANCE, INITIAL_EXAMS } from '../data/mockData';
import {
  User,
  GraduationCap,
  Calendar,
  CheckCircle2,
  Clock,
  Award,
  FileSpreadsheet,
  DollarSign,
  BookOpen,
  Check,
  AlertCircle,
  Download,
  ShieldCheck,
} from 'lucide-react';

export const StudentDashboard: React.FC = () => {
  const { student, homeworkList, toggleHomeworkStatus, showToast } = useSchool();
  const [activeTab, setActiveTab] = useState<'overview' | 'homework' | 'grades' | 'fees' | 'timetable'>('overview');

  const handleDownloadReport = () => {
    showToast('Downloading Ethan Vance - Term 1 Report Card (PDF)');
  };

  return (
    <div id="student-dashboard-page" className="space-y-10 py-10 bg-slate-50 min-h-screen">
      {/* Student Profile Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-blue-950 text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-slate-800">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-5">
              <img
                src={student.avatar}
                alt={student.name}
                className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover border-2 border-sky-400 shadow-md"
              />
              <div className="space-y-1 text-center sm:text-left">
                <div className="flex items-center gap-2 justify-center sm:justify-start">
                  <h1 className="text-2xl sm:text-3xl font-serif font-bold text-white">
                    {student.name}
                  </h1>
                  <span className="px-2.5 py-0.5 bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-[11px] font-bold rounded-full">
                    Active Student
                  </span>
                </div>

                <p className="text-xs text-slate-300">
                  {student.grade} - {student.section} | Roll No: <span className="text-amber-300 font-mono font-bold">{student.rollNo}</span>
                </p>
                <p className="text-[11px] text-slate-400">
                  Guardian: {student.guardianName} ({student.guardianPhone})
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={handleDownloadReport}
                className="px-4 py-2.5 bg-sky-700 hover:bg-sky-600 text-white font-semibold text-xs rounded-xl shadow transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download Report Card</span>
              </button>
            </div>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-6 mt-6 border-t border-slate-800/80 text-center">
            <div className="bg-slate-900/80 p-3 rounded-xl border border-slate-800">
              <span className="text-xs text-slate-400">Overall Attendance</span>
              <p className="text-xl font-bold text-emerald-400 font-serif">{student.attendancePercentage}%</p>
            </div>
            <div className="bg-slate-900/80 p-3 rounded-xl border border-slate-800">
              <span className="text-xs text-slate-400">Current GPA</span>
              <p className="text-xl font-bold text-sky-400 font-serif">{student.gpa} / 4.0</p>
            </div>
            <div className="bg-slate-900/80 p-3 rounded-xl border border-slate-800">
              <span className="text-xs text-slate-400">Academic Standing</span>
              <p className="text-xl font-bold text-amber-300 font-serif">{student.rank}</p>
            </div>
            <div className="bg-slate-900/80 p-3 rounded-xl border border-slate-800">
              <span className="text-xs text-slate-400">Tuition Fee Status</span>
              <p className="text-xl font-bold text-emerald-400 font-serif">Cleared (Paid)</p>
            </div>
          </div>
        </div>
      </section>

      {/* Tabs Menu */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white p-2 rounded-2xl border border-slate-200 shadow-sm flex flex-wrap gap-2">
          {[
            { id: 'overview', label: 'Overview Dashboard' },
            { id: 'homework', label: `Assignments & Homework (${homeworkList.filter((h) => h.status === 'Pending').length} Pending)` },
            { id: 'grades', label: 'Report Card & Marks' },
            { id: 'fees', label: 'Fee Payment & Invoices' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-sky-800 text-white shadow'
                  : 'text-slate-700 hover:bg-slate-100'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </section>

      {/* Tab 1: Overview */}
      {activeTab === 'overview' && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left: Homework Summary */}
            <div className="lg:col-span-7 bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <h3 className="font-serif font-bold text-lg text-slate-900 flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-sky-700" />
                  <span>Pending Homework Assignments</span>
                </h3>
                <button
                  onClick={() => setActiveTab('homework')}
                  className="text-xs font-semibold text-sky-700 hover:underline cursor-pointer"
                >
                  View All →
                </button>
              </div>

              <div className="space-y-3">
                {homeworkList.map((hw) => (
                  <div
                    key={hw.id}
                    className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/80 flex items-center justify-between gap-3 text-xs"
                  >
                    <div>
                      <span className="font-bold text-sky-800">{hw.subject}:</span>
                      <p className="font-semibold text-slate-900">{hw.title}</p>
                      <p className="text-[11px] text-slate-500">Due Date: {hw.dueDate}</p>
                    </div>

                    <button
                      onClick={() => toggleHomeworkStatus(hw.id)}
                      className={`px-3 py-1.5 rounded-lg text-[11px] font-bold cursor-pointer transition-colors shrink-0 ${
                        hw.status === 'Submitted'
                          ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                          : 'bg-amber-100 text-amber-900 border border-amber-300 hover:bg-amber-200'
                      }`}
                    >
                      {hw.status === 'Submitted' ? '✓ Submitted' : 'Mark as Done'}
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Exam Calendar Preview */}
            <div className="lg:col-span-5 bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
              <h3 className="font-serif font-bold text-lg text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-3">
                <Calendar className="w-5 h-5 text-amber-600" />
                <span>Upcoming Mid-Term Exams</span>
              </h3>

              <div className="space-y-3 text-xs">
                {INITIAL_EXAMS.slice(0, 3).map((ex) => (
                  <div key={ex.id} className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
                    <div className="flex justify-between font-bold text-slate-900">
                      <span>{ex.subject}</span>
                      <span className="text-sky-700">{ex.date}</span>
                    </div>
                    <p className="text-[11px] text-slate-500">{ex.time} ({ex.room})</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Tab 2: Homework List */}
      {activeTab === 'homework' && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-4">
            <h2 className="text-2xl font-serif font-bold text-slate-900">
              Student Assignment Portal
            </h2>
            <p className="text-xs text-slate-500">
              Click "Mark as Done" when you complete your homework. Status will update in real-time.
            </p>

            <div className="space-y-3">
              {homeworkList.map((hw) => (
                <div
                  key={hw.id}
                  className="p-4 bg-slate-50 rounded-2xl border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs"
                >
                  <div className="space-y-1">
                    <span className="px-2 py-0.5 bg-sky-100 text-sky-800 font-bold rounded">
                      {hw.subject}
                    </span>
                    <h4 className="text-sm font-bold text-slate-900 pt-1">{hw.title}</h4>
                    <p className="text-slate-500">Due Date: {hw.dueDate}</p>
                    {hw.marksObtained && (
                      <p className="text-emerald-700 font-bold">Grade: {hw.marksObtained}</p>
                    )}
                  </div>

                  <button
                    onClick={() => toggleHomeworkStatus(hw.id)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold cursor-pointer transition-colors ${
                      hw.status === 'Submitted'
                        ? 'bg-emerald-600 text-white'
                        : 'bg-sky-800 text-white hover:bg-sky-900'
                    }`}
                  >
                    {hw.status === 'Submitted' ? 'Completed & Submitted ✓' : 'Mark Completed'}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Tab 3: Grades Report */}
      {activeTab === 'grades' && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
              <div>
                <h2 className="text-2xl font-serif font-bold text-slate-900">
                  Grade Transcript & Report Card
                </h2>
                <p className="text-xs text-slate-500">Academic Year 2083/2026 - Grade 6 Section A</p>
              </div>

              <button
                onClick={handleDownloadReport}
                className="px-4 py-2 bg-sky-800 text-white font-semibold text-xs rounded-xl cursor-pointer"
              >
                Download PDF Official Transcript
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left border-collapse">
                <thead>
                  <tr className="bg-slate-900 text-white font-serif">
                    <th className="p-3.5 rounded-tl-xl border-b border-slate-800">Subject</th>
                    <th className="p-3.5 border-b border-slate-800">Teacher</th>
                    <th className="p-3.5 border-b border-slate-800">Mid-Term Score</th>
                    <th className="p-3.5 border-b border-slate-800">Final Score</th>
                    <th className="p-3.5 rounded-tr-xl border-b border-slate-800">Grade Letter</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-slate-800">
                  {MOCK_GRADES.map((g, idx) => (
                    <tr key={idx} className="hover:bg-slate-50">
                      <td className="p-3.5 font-bold text-slate-900">{g.subject}</td>
                      <td className="p-3.5 text-slate-600">{g.teacher}</td>
                      <td className="p-3.5 font-semibold text-slate-900">{g.midTermScore} / 100</td>
                      <td className="p-3.5 font-semibold text-slate-900">{g.finalScore} / 100</td>
                      <td className="p-3.5">
                        <span className="px-2.5 py-1 bg-emerald-100 text-emerald-800 font-bold rounded">
                          {g.grade}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {/* Tab 4: Fee Status */}
      {activeTab === 'fees' && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
            <h2 className="text-2xl font-serif font-bold text-slate-900">
              Tuition Fee & Invoice History
            </h2>

            <div className="p-6 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-center justify-between text-xs">
              <div className="space-y-1">
                <span className="font-bold text-emerald-900 text-sm">
                  Annual Tuition Fee Account: FULLY PAID ✓
                </span>
                <p className="text-emerald-800">
                  Receipt #PA-INV-2026-9042 issued on April 05, 2026.
                </p>
              </div>
              <button
                onClick={() => showToast('Downloading Official Fee Receipt #PA-INV-2026-9042')}
                className="px-4 py-2 bg-emerald-700 text-white rounded-xl font-bold cursor-pointer"
              >
                Download Receipt
              </button>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};
