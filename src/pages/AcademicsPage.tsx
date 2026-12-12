import React, { useState } from 'react';
import { useSchool } from '../context/SchoolContext';
import { INITIAL_CLASSES } from '../data/mockData';
import {
  BookOpen,
  Award,
  Sparkles,
  CheckCircle2,
  GraduationCap,
  FileSpreadsheet,
  Clock,
  Layers,
  Search,
} from 'lucide-react';

export const AcademicsPage: React.FC = () => {
  const { setCurrentPage } = useSchool();
  const [selectedLevel, setSelectedLevel] = useState<string>('All');

  const filteredClasses =
    selectedLevel === 'All'
      ? INITIAL_CLASSES
      : INITIAL_CLASSES.filter((c) => c.level === selectedLevel);

  return (
    <div id="academics-page" className="space-y-16 py-10 bg-slate-50">
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-sky-800 text-white rounded-3xl p-8 sm:p-12 shadow-xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-sky-500/20 text-sky-300 border border-sky-400/30 rounded-full text-xs font-semibold">
            <BookOpen className="w-3.5 h-3.5 text-amber-300" />
            <span>Academic Curriculum & Programs</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-serif font-extrabold leading-tight">
            Academic Excellence & World-Class Pedagogy
          </h1>
          <p className="text-slate-200 text-sm sm:text-base max-w-2xl leading-relaxed">
            Discover our comprehensive educational pathways from Early Years Kindergarten through High School Senior Graduation with Advanced Placement & IB coursework.
          </p>
        </div>
      </section>

      {/* Class Levels Filter Bar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-800">
            <Layers className="w-5 h-5 text-sky-700" />
            <span>Filter by Education Stage:</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {['All', 'Primary', 'Middle', 'High School'].map((lvl) => (
              <button
                key={lvl}
                onClick={() => setSelectedLevel(lvl)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  selectedLevel === lvl
                    ? 'bg-sky-800 text-white shadow-md'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>
        </div>

        {/* Classes Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredClasses.map((cls) => (
            <div
              key={cls.id}
              className="bg-white rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-lg transition-all p-6 space-y-4"
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div>
                  <span className="px-2.5 py-1 bg-sky-100 text-sky-800 text-[11px] font-bold rounded-md uppercase tracking-wider">
                    {cls.level}
                  </span>
                  <h3 className="text-xl font-serif font-bold text-slate-900 pt-1">
                    {cls.grade}
                  </h3>
                </div>
                <div className="text-right">
                  <span className="text-xs font-semibold text-slate-500">Sections</span>
                  <p className="text-xs font-bold text-sky-800">{cls.sections.join(', ')}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 text-xs bg-slate-50 p-3 rounded-xl">
                <div>
                  <span className="text-slate-500 font-medium">Head Teacher:</span>
                  <p className="font-bold text-slate-900">{cls.classTeacher}</p>
                </div>
                <div>
                  <span className="text-slate-500 font-medium">Location:</span>
                  <p className="font-bold text-slate-900">{cls.roomNumber}</p>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                  Core Subjects & Electives:
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {cls.subjects.map((sub, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 bg-slate-100 text-slate-800 rounded-lg text-[11px] font-medium border border-slate-200"
                    >
                      {sub}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-2 flex items-center justify-between border-t border-slate-100 text-xs">
                <span className="text-slate-500 font-medium">
                  Capacity: {cls.studentsCount} Students Enrolled
                </span>
                <button
                  onClick={() => setCurrentPage('classes')}
                  className="text-sky-700 font-bold hover:underline cursor-pointer"
                >
                  View Schedule & Class Details →
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* STEM, Olympiad & Language Initiatives */}
      <section className="bg-slate-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center space-y-2 max-w-xl mx-auto">
            <span className="text-sky-400 font-semibold text-xs uppercase tracking-widest">
              Special Enriched Programs
            </span>
            <h2 className="text-3xl font-serif font-bold text-white">
              Beyond Standard Textbooks
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-slate-800/90 p-6 rounded-2xl border border-slate-700 space-y-3">
              <div className="p-3 bg-sky-500/20 text-sky-400 rounded-xl w-fit">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-serif font-bold">STEM & Robotics Lab</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Students construct autonomous robots, write Python algorithms, build IoT sensors, and compete in international STEM Olympiads.
              </p>
            </div>

            <div className="bg-slate-800/90 p-6 rounded-2xl border border-slate-700 space-y-3">
              <div className="p-3 bg-emerald-500/20 text-emerald-400 rounded-xl w-fit">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-serif font-bold">Olympiad & AP Training</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Specialized coaching for National Science Olympiad, International Math Olympiad (IMO), and SAT/AP Subject preparation.
              </p>
            </div>

            <div className="bg-slate-800/90 p-6 rounded-2xl border border-slate-700 space-y-3">
              <div className="p-3 bg-amber-500/20 text-amber-400 rounded-xl w-fit">
                <GraduationCap className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-serif font-bold">Global Languages & Arts</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                French, Spanish, Mandarin language certifications alongside classical orchestra, fine arts studio, and theater arts.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Examination & Evaluation Policy */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm space-y-4">
          <h2 className="text-2xl font-serif font-bold text-slate-900">
            Assessment & Evaluation Philosophy
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            At Peace Academy, assessment is designed to support learning rather than merely rank performance. We utilize a balanced continuous evaluation model combining formative weekly quizzes, practical laboratory examinations, term research papers, and summative mid-term/final examinations.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-100">
            <div className="p-4 bg-sky-50 rounded-xl border border-sky-100">
              <span className="text-xs font-bold text-sky-800 uppercase">Continuous Formative (40%)</span>
              <p className="text-xs text-slate-600 pt-1">Quizzes, Class Presentations, Lab Experiments, Project Work.</p>
            </div>

            <div className="p-4 bg-blue-50 rounded-xl border border-blue-100">
              <span className="text-xs font-bold text-blue-800 uppercase">Mid-Term Exams (30%)</span>
              <p className="text-xs text-slate-600 pt-1">Comprehensive written examinations covering Semester 1 syllabus.</p>
            </div>

            <div className="p-4 bg-indigo-50 rounded-xl border border-indigo-100">
              <span className="text-xs font-bold text-indigo-800 uppercase">Final Examinations (30%)</span>
              <p className="text-xs text-slate-600 pt-1">Year-end board standard paper and practical oral evaluations.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
