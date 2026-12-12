import React, { useState } from 'react';
import { useSchool } from '../context/SchoolContext';
import { INITIAL_EXAMS } from '../data/mockData';
import {
  Calendar,
  Clock,
  MapPin,
  Sparkles,
  FileText,
  Search,
  CheckCircle2,
  Bookmark,
} from 'lucide-react';

export const EventsPage: React.FC = () => {
  const { events, showToast } = useSchool();
  const [activeTab, setActiveTab] = useState<'events' | 'exams'>('events');

  const handleRsvp = (title: string) => {
    showToast(`RSVP Confirmed for "${title}". Confirmation sent to your portal.`);
  };

  return (
    <div id="events-page" className="space-y-16 py-10 bg-slate-50">
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-blue-950 via-slate-900 to-sky-900 text-white rounded-3xl p-8 sm:p-12 shadow-xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-500/20 text-amber-300 border border-amber-400/30 rounded-full text-xs font-semibold">
            <Calendar className="w-3.5 h-3.5" />
            <span>School Calendar & Academic Dates</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-serif font-extrabold leading-tight">
            Upcoming Events, News & Exam Schedules
          </h1>
          <p className="text-slate-200 text-sm sm:text-base max-w-2xl leading-relaxed">
            Stay informed about annual sports tournaments, STEM expos, parent-teacher conferences, cultural performances, and mid-term exam timetables.
          </p>
        </div>
      </section>

      {/* Main Switcher Tabs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex justify-center border-b border-slate-200 pb-2">
          <div className="bg-white p-1.5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-2">
            <button
              onClick={() => setActiveTab('events')}
              className={`px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center gap-2 ${
                activeTab === 'events'
                  ? 'bg-sky-800 text-white shadow'
                  : 'text-slate-700 hover:bg-slate-100'
              }`}
            >
              <Calendar className="w-4 h-4" />
              <span>School Events & News</span>
            </button>

            <button
              onClick={() => setActiveTab('exams')}
              className={`px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center gap-2 ${
                activeTab === 'exams'
                  ? 'bg-sky-800 text-white shadow'
                  : 'text-slate-700 hover:bg-slate-100'
              }`}
            >
              <FileText className="w-4 h-4" />
              <span>Upcoming Exam Schedule</span>
            </button>
          </div>
        </div>

        {/* Tab 1: School Events */}
        {activeTab === 'events' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {events.map((ev) => (
              <div
                key={ev.id}
                className="bg-white rounded-3xl overflow-hidden border border-slate-200/90 shadow-sm hover:shadow-xl transition-all space-y-4 flex flex-col justify-between"
              >
                <div className="h-56 relative bg-slate-900">
                  <img
                    src={ev.image}
                    alt={ev.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4 bg-slate-950/80 backdrop-blur-md px-3 py-1 rounded-md text-amber-300 text-xs font-bold uppercase border border-slate-700">
                    {ev.category}
                  </div>
                </div>

                <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <h3 className="text-xl font-serif font-bold text-slate-900">
                      {ev.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {ev.description}
                    </p>
                  </div>

                  <div className="space-y-2 pt-2 border-t border-slate-100 text-xs text-slate-600">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-sky-700 shrink-0" />
                      <span><strong>Date:</strong> {ev.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-sky-700 shrink-0" />
                      <span><strong>Time:</strong> {ev.time}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-amber-600 shrink-0" />
                      <span><strong>Venue:</strong> {ev.location}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => handleRsvp(ev.title)}
                    className="w-full py-3 bg-sky-800 hover:bg-sky-900 text-white font-semibold text-xs rounded-xl shadow transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Bookmark className="w-4 h-4" />
                    <span>RSVP / Add to Parent Calendar</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab 2: Upcoming Exam Schedule */}
        {activeTab === 'exams' && (
          <div className="bg-white rounded-3xl border border-slate-200 shadow-xl p-6 sm:p-8 space-y-6">
            <div className="border-b border-slate-100 pb-4">
              <h2 className="text-2xl font-serif font-bold text-slate-900">
                Mid-Term Examinations Timetable 2026
              </h2>
              <p className="text-xs text-slate-500">
                Official date sheet for Grades 9, 10, 11 & 12. Hall passes issued via Student Portal.
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left border-collapse">
                <thead>
                  <tr className="bg-slate-900 text-white font-serif">
                    <th className="p-3.5 rounded-tl-xl border-b border-slate-800">Grade / Class</th>
                    <th className="p-3.5 border-b border-slate-800">Subject</th>
                    <th className="p-3.5 border-b border-slate-800">Exam Date & Time</th>
                    <th className="p-3.5 border-b border-slate-800">Room Venue</th>
                    <th className="p-3.5 rounded-tr-xl border-b border-slate-800">Syllabus Outline</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-slate-800">
                  {INITIAL_EXAMS.map((exam) => (
                    <tr key={exam.id} className="hover:bg-slate-50">
                      <td className="p-3.5 font-bold text-sky-800 whitespace-nowrap">{exam.grade}</td>
                      <td className="p-3.5 font-bold text-slate-900">{exam.subject}</td>
                      <td className="p-3.5 whitespace-nowrap">
                        <div className="font-semibold text-slate-900">{exam.date}</div>
                        <div className="text-[11px] text-slate-500">{exam.time}</div>
                      </td>
                      <td className="p-3.5 font-medium text-slate-700">{exam.room}</td>
                      <td className="p-3.5 text-slate-600 max-w-xs leading-relaxed">{exam.syllabus}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </section>
    </div>
  );
};
