import React from 'react';
import { useSchool } from '../context/SchoolContext';
import { LEADERSHIP_TEAM } from '../data/mockData';
import {
  ShieldCheck,
  Target,
  Eye,
  Heart,
  Award,
  BookOpen,
  Sparkles,
  Users,
  CheckCircle2,
  Building,
  GraduationCap,
  ArrowRight,
} from 'lucide-react';

export const AboutPage: React.FC = () => {
  const { setCurrentPage, t } = useSchool();

  const facilities = [
    {
      title: 'Smart Classrooms & Digital Boards',
      description: 'Equipped with interactive touchscreen displays, ergonomic seating, and high-speed Wi-Fi for blended digital learning.',
      image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=600&q=80',
    },
    {
      title: 'Advanced Science & Biotech Labs',
      description: 'Dedicated specialized laboratories for Physics, Chemistry, Molecular Biology, and Biotechnology research.',
      image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=600&q=80',
    },
    {
      title: 'Robotics & AI Innovation Hub',
      description: '3D printers, micro-controllers, drone kits, and Python automation suites for student engineering squads.',
      image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=600&q=80',
    },
    {
      title: 'Central Library & Digital Knowledge Hub',
      description: '45,000+ physical volumes, e-journal subscriptions, quiet study pods, and audio-visual media stations.',
      image: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=600&q=80',
    },
    {
      title: 'Olympic Swimming Pool & Sports Arena',
      description: 'Temperature-controlled 50m aquatic center, basketball courts, soccer pitch, and indoor athletic pavilion.',
      image: 'https://images.unsplash.com/photo-1530549387789-4c1017266635?auto=format&fit=crop&w=600&q=80',
    },
    {
      title: 'Performing Arts & 800-Seat Auditorium',
      description: 'Professional acoustics, theatrical lighting, music practice rooms, and orchestral equipment.',
      image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=600&q=80',
    },
  ];

  return (
    <div id="about-page" className="space-y-16 py-10 bg-slate-50">
      {/* Page Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-sky-900 text-white rounded-3xl p-8 sm:p-12 shadow-xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-sky-500/20 text-sky-300 border border-sky-400/30 rounded-full text-xs font-semibold">
            <GraduationCap className="w-3.5 h-3.5 text-amber-300" />
            <span>{t('about_title')}</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-serif font-extrabold leading-tight">
            {t('hero_title')}
          </h1>
          <p className="text-slate-200 text-sm sm:text-base max-w-2xl leading-relaxed">
            {t('about_subtitle')}
          </p>
        </div>
      </section>

      {/* School History Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-5">
            <span className="text-sky-700 font-semibold text-xs uppercase tracking-widest">
              {t('about_title')}
            </span>
            <h2 className="text-3xl font-serif font-bold text-slate-900">
              {t('pillar_academic')} & {t('pillar_islamic')}
            </h2>
            <p className="text-slate-600 text-sm leading-relaxed">
              {t('about_subtitle')}
            </p>
            <p className="text-slate-600 text-sm leading-relaxed">
              {t('pillar_islamic_desc')}
            </p>

            <div className="grid grid-cols-3 gap-4 pt-2 border-t border-slate-200">
              <div>
                <p className="text-2xl font-bold font-serif text-sky-800">2080 B.S.</p>
                <p className="text-[11px] text-slate-500">{t('estd_year')}</p>
              </div>
              <div>
                <p className="text-2xl font-bold font-serif text-sky-800">Nursery - 6</p>
                <p className="text-[11px] text-slate-500">{t('nav_classes')}</p>
              </div>
              <div>
                <p className="text-2xl font-bold font-serif text-sky-800">1:15</p>
                <p className="text-[11px] text-slate-500">{t('stat_teachers')}</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
              <img
                src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=800&q=80"
                alt="Peace Academy Campus Entrance"
                className="w-full h-[380px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Vision, Mission & Values */}
      <section className="bg-slate-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center space-y-2 max-w-xl mx-auto">
            <span className="text-sky-400 font-semibold text-xs uppercase tracking-widest">
              {t('school_name')}
            </span>
            <h2 className="text-3xl font-serif font-bold">{t('about_vision_title')} & {t('about_mission_title')}</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Vision */}
            <div className="bg-slate-800/80 p-8 rounded-2xl border border-slate-700/80 space-y-4">
              <div className="p-3 bg-sky-500/20 text-sky-400 rounded-xl w-fit">
                <Eye className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold font-serif text-white">{t('about_vision_title')}</h3>
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                {t('about_vision_desc')}
              </p>
            </div>

            {/* Mission */}
            <div className="bg-slate-800/80 p-8 rounded-2xl border border-slate-700/80 space-y-4">
              <div className="p-3 bg-blue-500/20 text-blue-400 rounded-xl w-fit">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold font-serif text-white">{t('about_mission_title')}</h3>
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                {t('about_mission_desc')}
              </p>
            </div>

            {/* Values */}
            <div className="bg-slate-800/80 p-8 rounded-2xl border border-slate-700/80 space-y-4">
              <div className="p-3 bg-amber-500/20 text-amber-400 rounded-xl w-fit">
                <Heart className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold font-serif text-white">{t('pillar_tarbiyah')}</h3>
              <ul className="space-y-1.5 text-xs text-slate-300">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-amber-400 rounded-full"></span>
                  <span><strong>{t('pillar_islamic')}:</strong> {t('pillar_islamic_desc')}</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-amber-400 rounded-full"></span>
                  <span><strong>{t('pillar_academic')}:</strong> {t('pillar_academic_desc')}</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-amber-400 rounded-full"></span>
                  <span><strong>{t('pillar_hadith')}:</strong> {t('pillar_hadith_desc')}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Campus Facilities Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-2 max-w-2xl mx-auto">
          <span className="text-sky-700 font-semibold text-xs uppercase tracking-widest">
            World-Class Infrastructure
          </span>
          <h2 className="text-3xl font-serif font-bold text-slate-900">
            State-of-the-Art Campus Facilities
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            Our 25-acre campus is thoughtfully designed to optimize physical, intellectual, and creative development.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {facilities.map((f, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl overflow-hidden border border-slate-200/90 shadow-sm hover:shadow-xl transition-all group"
            >
              <div className="h-48 overflow-hidden relative">
                <img
                  src={f.image}
                  alt={f.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6 space-y-2">
                <h3 className="font-bold font-serif text-lg text-slate-900 group-hover:text-sky-800 transition-colors">
                  {f.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">{f.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Leadership Directory */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-2 max-w-xl mx-auto">
          <span className="text-sky-700 font-semibold text-xs uppercase tracking-widest">
            Faculty Leadership
          </span>
          <h2 className="text-3xl font-serif font-bold text-slate-900">
            Meet Our School Directors & Deans
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {LEADERSHIP_TEAM.map((member) => (
            <div
              key={member.id}
              className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-sm hover:shadow-lg transition-all space-y-3 text-center"
            >
              <img
                src={member.image}
                alt={member.name}
                className="w-24 h-24 rounded-full object-cover mx-auto border-2 border-sky-600 shadow"
              />
              <div>
                <h3 className="font-bold text-slate-900 font-serif text-base">{member.name}</h3>
                <p className="text-xs text-sky-700 font-semibold">{member.role}</p>
                <p className="text-[11px] text-slate-500 pt-0.5">{member.qualification}</p>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed line-clamp-3 italic">
                "{member.bio}"
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 text-white rounded-2xl p-8 text-center space-y-4">
          <h3 className="text-2xl font-serif font-bold">Want to learn more about Peace Academy?</h3>
          <p className="text-slate-300 text-xs sm:text-sm max-w-xl mx-auto">
            Schedule a personal meeting with our Admissions Director or explore our class schedules.
          </p>
          <div className="flex items-center justify-center gap-3 pt-2">
            <button
              onClick={() => setCurrentPage('admissions')}
              className="px-6 py-3 bg-sky-600 hover:bg-sky-500 text-white font-semibold text-xs rounded-xl cursor-pointer"
            >
              Admissions Portal
            </button>
            <button
              onClick={() => setCurrentPage('contact')}
              className="px-6 py-3 bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs rounded-xl border border-slate-700 cursor-pointer"
            >
              Contact Us
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
