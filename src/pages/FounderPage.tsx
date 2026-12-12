import React from 'react';
import { useSchool } from '../context/SchoolContext';
import {
  Quote,
  Award,
  BookOpen,
  Heart,
  Globe,
  GraduationCap,
  Sparkles,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';

export const FounderPage: React.FC = () => {
  const { setCurrentPage } = useSchool();

  const boardMembers = [
    {
      name: 'Dr. Alexander Peace',
      role: 'Founder & Chairman',
      affiliation: 'Harvard Ed.D. • Philanthropist',
    },
    {
      name: 'Dr. Eleanor Vance',
      role: 'Board Director',
      affiliation: 'Professor Emerita, MIT STEM Sciences',
    },
    {
      name: 'Mr. Richard Sterling',
      role: 'Trustee & Treasurer',
      affiliation: 'Former Managing Director, Global EduTrust',
    },
    {
      name: 'Mrs. Fatima Al-Mansoor',
      role: 'Board Governor',
      affiliation: 'Global Education Quality Assurance Advisor',
    },
  ];

  return (
    <div id="founder-page" className="space-y-16 py-10 bg-slate-50">
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-blue-950 text-white rounded-3xl p-8 sm:p-12 shadow-xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-500/20 text-amber-300 border border-amber-400/30 rounded-full text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>School Founder & Leadership</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-serif font-extrabold leading-tight">
            Meet Our Founder: Dr. Alexander Peace
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl leading-relaxed">
            A pioneer in holistic educational reform, dedicated to providing world-class learning that shapes future leaders with intellect, compassion, and resilience.
          </p>
        </div>
      </section>

      {/* Main Founder Profile */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xl p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Photo & Badges */}
          <div className="lg:col-span-5 space-y-4">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-slate-100">
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80"
                alt="Dr. Alexander Peace"
                className="w-full h-[420px] object-cover"
              />
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-transparent p-6 text-white">
                <h3 className="text-2xl font-serif font-bold">Dr. Alexander Peace</h3>
                <p className="text-xs text-sky-400 font-semibold">Founder & Chairman of Peace Academy</p>
              </div>
            </div>

            <div className="p-4 bg-sky-50 rounded-xl border border-sky-100 flex items-center gap-3">
              <GraduationCap className="w-6 h-6 text-sky-700 shrink-0" />
              <div className="text-xs text-sky-900">
                <p className="font-bold">Ph.D. Educational Leadership</p>
                <p className="text-sky-700">Harvard Graduate School of Education</p>
              </div>
            </div>
          </div>

          {/* Detailed Biography & Philosophy */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <span className="text-sky-700 font-semibold text-xs uppercase tracking-widest">
                Founder's Story
              </span>
              <h2 className="text-3xl font-serif font-bold text-slate-900">
                A Lifelong Dedication to Transforming Education
              </h2>
            </div>

            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Driven by a deep passion to create an inspiring educational sanctuary in Harinagar where high academic standards go hand-in-hand with authentic Islamic tarbiyah and child-centric care, he established Peace Academy in 2080 B.S., providing comprehensive education from Nursery to Grade 6.
            </p>

            {/* Quote Callout */}
            <div className="bg-slate-900 text-slate-100 p-6 rounded-2xl border border-slate-800 space-y-3 relative">
              <Quote className="w-8 h-8 text-sky-500/30 absolute top-4 right-4" />
              <p className="text-sm italic leading-relaxed text-slate-200">
                "Our fundamental duty as educators is not to prepare children for exams, but to prepare them for life. When we nurture curious minds, ethical hearts, and courageous spirits, there is no limit to what our students can achieve."
              </p>
              <p className="text-xs text-sky-400 font-bold font-serif">— Dr. Alexander Peace</p>
            </div>

            {/* Key Contributions */}
            <div className="space-y-2 pt-2">
              <h4 className="font-bold text-sm text-slate-900">Key Educational Pillars Established:</h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Integrated STEM & Humanities</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Merit Scholarship Endowment Fund</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Global Student Exchange Program</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Character & Leadership Mentorship</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Board of Governors & Advisory Council */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-2 max-w-xl mx-auto">
          <span className="text-sky-700 font-semibold text-xs uppercase tracking-widest">
            Governance & Oversight
          </span>
          <h2 className="text-3xl font-serif font-bold text-slate-900">
            Board of Governors & Trustees
          </h2>
          <p className="text-xs text-slate-600">
            Ensuring institutional integrity, fiscal sustainability, and academic quality.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {boardMembers.map((bm, idx) => (
            <div
              key={idx}
              className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-sm space-y-2 text-center"
            >
              <div className="w-12 h-12 rounded-full bg-slate-900 text-sky-400 flex items-center justify-center font-bold text-lg mx-auto">
                {bm.name.charAt(4)}
              </div>
              <h3 className="font-bold text-slate-900 font-serif text-base">{bm.name}</h3>
              <p className="text-xs text-sky-700 font-semibold">{bm.role}</p>
              <p className="text-[11px] text-slate-500">{bm.affiliation}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-sky-800 text-white rounded-2xl p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl font-serif font-bold">Discover Peace Academy's Academic Programs</h3>
            <p className="text-sky-100 text-xs sm:text-sm">
              Explore how our founder's vision translates into daily classroom learning.
            </p>
          </div>
          <button
            onClick={() => setCurrentPage('academics')}
            className="px-6 py-3 bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs rounded-xl cursor-pointer"
          >
            Explore Academics
          </button>
        </div>
      </section>
    </div>
  );
};
