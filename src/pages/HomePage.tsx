import React, { useState, useEffect } from 'react';
import { HeroSlider } from '../components/HeroSlider';
import islamicClassroomImg from '../assets/images/islamic_classroom_illustration_1787409223351.jpg';
import { useSchool } from '../context/SchoolContext';
import {
  GraduationCap,
  Award,
  Users,
  BookOpen,
  Calendar,
  Bell,
  ArrowRight,
  Download,
  Clock,
  MapPin,
  Quote,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
  ChevronRight,
  Eye,
  FileText,
  Home,
  HeartHandshake,
} from 'lucide-react';

export const HomePage: React.FC = () => {
  const {
    setCurrentPage,
    notices,
    events,
    setActiveNoticeFilter,
    t,
  } = useSchool();

  // Countdown timer calculation for the next featured event
  const featuredEvent = events.find((e) => e.featured) || events[0];
  const [timeLeft, setTimeLeft] = useState({ days: 18, hours: 6, minutes: 42, seconds: 15 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        return { ...prev, seconds: 59, minutes: prev.minutes > 0 ? prev.minutes - 1 : 59 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div id="home-page" className="space-y-16 pb-16 bg-slate-50">
      {/* Hero Banner Slider */}
      <HeroSlider />

      {/* Boarding School Core Pillars Card Row */}
      <section id="core-pillars" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 sm:-mt-14 relative z-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {/* Pillar 1 */}
          <div
            id="pillar-tahfiz"
            className="bg-white rounded-2xl p-6 shadow-xl shadow-slate-900/5 border border-slate-200/80 flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4">
                <BookOpen className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">Spiritual Foundation</span>
              <h3 className="text-lg font-bold font-serif text-slate-900 mt-1 mb-2">
                {t('pillar_islamic')}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {t('pillar_islamic_desc')}
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center text-xs font-semibold text-emerald-700">
              <span>{t('pillar_islamic')}</span>
            </div>
          </div>

          {/* Pillar 2 */}
          <div
            id="pillar-classes"
            className="bg-white rounded-2xl p-6 shadow-xl shadow-slate-900/5 border border-slate-200/80 flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center mb-4">
                <GraduationCap className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold uppercase tracking-wider text-sky-700">Classrooms & STEM</span>
              <h3 className="text-lg font-bold font-serif text-slate-900 mt-1 mb-2">
                {t('pillar_academic')}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {t('pillar_academic_desc')}
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center text-xs font-semibold text-sky-700">
              <span>{t('pillar_academic')}</span>
            </div>
          </div>

          {/* Pillar 3 */}
          <div
            id="pillar-tarbiyah"
            className="bg-white rounded-2xl p-6 shadow-xl shadow-slate-900/5 border border-slate-200/80 flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center mb-4">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold uppercase tracking-wider text-amber-700">Character Formation</span>
              <h3 className="text-lg font-bold font-serif text-slate-900 mt-1 mb-2">
                {t('pillar_tarbiyah')}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {t('pillar_tarbiyah_desc')}
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center text-xs font-semibold text-amber-700">
              <span>{t('pillar_tarbiyah')}</span>
            </div>
          </div>

          {/* Pillar 4 - Hadiths & Masnoon Duas */}
          <div
            id="pillar-hadith"
            className="bg-white rounded-2xl p-6 shadow-xl shadow-slate-900/5 border border-slate-200/80 flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center mb-4">
                <Sparkles className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold uppercase tracking-wider text-purple-700">Prophetic Guidance</span>
              <h3 className="text-lg font-bold font-serif text-slate-900 mt-1 mb-2">
                {t('pillar_hadith')}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {t('pillar_hadith_desc')}
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center text-xs font-semibold text-purple-700">
              <span>{t('pillar_hadith')}</span>
            </div>
          </div>
        </div>
      </section>

      {/* About Peace Academy Snippet */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-sky-100 text-sky-800 rounded-full text-xs font-semibold">
              <ShieldCheck className="w-4 h-4 text-sky-700" />
              <span>{t('about_title')}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold font-serif text-slate-900 leading-tight">
              {t('hero_title')}
            </h2>
            <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
              {t('about_subtitle')}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="p-3.5 bg-white rounded-xl border border-slate-200/80 shadow-sm flex items-start gap-3">
                <div className="p-2 bg-sky-50 rounded-lg text-sky-700">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-slate-900">{t('nav_classes')}</h4>
                  <p className="text-xs text-slate-500">{t('curriculum_primary_desc')}</p>
                </div>
              </div>

              <div className="p-3.5 bg-white rounded-xl border border-slate-200/80 shadow-sm flex items-start gap-3">
                <div className="p-2 bg-amber-50 rounded-lg text-amber-700">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-slate-900">{t('estd_year')}</h4>
                  <p className="text-xs text-slate-500">{t('pillar_islamic')}</p>
                </div>
              </div>
            </div>

            <div className="pt-2 flex items-center gap-4">
              <button
                onClick={() => setCurrentPage('about')}
                className="px-5 py-3 bg-sky-800 hover:bg-sky-900 text-white font-semibold text-sm rounded-xl shadow-md transition-colors flex items-center gap-2 cursor-pointer"
              >
                <span>{t('nav_about')}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => setCurrentPage('founder')}
                className="px-5 py-3 bg-white hover:bg-slate-100 text-slate-800 font-semibold text-sm rounded-xl border border-slate-300 transition-colors cursor-pointer"
              >
                {t('nav_founder')}
              </button>
            </div>
          </div>

          {/* Image & Video Frame Preview */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
              <img
                src={islamicClassroomImg}
                alt="Peace Academy Islamic Classroom & Tarbiyah"
                className="w-full h-[400px] object-cover object-center"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent flex items-end p-6">
                <div className="text-white space-y-1">
                  <p className="text-xs uppercase tracking-wider font-semibold text-emerald-300">
                    {t('pillar_academic')}
                  </p>
                  <h3 className="text-lg font-bold font-serif">
                    {t('pillar_islamic')}
                  </h3>
                </div>
              </div>
            </div>

            {/* Floating Badge */}
            <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-xl border border-slate-200 hidden sm:flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold font-serif text-lg">
                #1
              </div>
              <div>
                <p className="font-bold text-sm text-slate-900">{t('school_name')}</p>
                <p className="text-xs text-slate-500">{t('school_address_full')}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Principal Message Section */}
      <section id="principal-section" className="bg-slate-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center space-y-2 max-w-2xl mx-auto">
            <span className="text-sky-400 font-semibold text-xs uppercase tracking-widest inline-flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-amber-300" />
              <span>{t('principal_section_badge')}</span>
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-slate-100">
              {t('principal_section_title')}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Principal Quote Card */}
            <div className="lg:col-span-7 bg-slate-800/90 rounded-2xl p-6 sm:p-8 border border-slate-700/80 space-y-6 relative shadow-xl">
              <Quote className="w-12 h-12 text-sky-500/20 absolute top-6 right-6 pointer-events-none" />
              
              <div className="flex items-center gap-4">
                <img
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=240&q=80"
                  alt="Principal - Peace Academy"
                  className="w-20 h-20 rounded-2xl object-cover border-2 border-sky-400 shadow-md shrink-0"
                />
                <div>
                  <h3 className="text-xl font-bold font-serif text-white">{t('principal_name')}</h3>
                  <p className="text-xs text-sky-400 font-semibold">{t('principal_role')}</p>
                  <p className="text-[11px] text-slate-400 mt-0.5">{t('school_name')} • {t('school_address_full')}</p>
                </div>
              </div>

              <p className="text-slate-200 text-sm sm:text-base leading-relaxed italic border-l-2 border-sky-500/50 pl-4 py-1">
                "{t('principal_quote')}"
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  onClick={() => setCurrentPage('contact')}
                  className="px-5 py-2.5 bg-sky-600 hover:bg-sky-500 text-white font-semibold text-xs rounded-xl shadow-md transition-colors flex items-center gap-2 cursor-pointer"
                >
                  <span>{t('principal_action_contact')}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <button
                  onClick={() => setCurrentPage('about')}
                  className="px-4 py-2.5 bg-slate-700/80 hover:bg-slate-700 text-slate-200 font-semibold text-xs rounded-xl border border-slate-600 transition-colors cursor-pointer"
                >
                  {t('nav_about')}
                </button>
              </div>
            </div>

            {/* Principal Strategic Priorities */}
            <div className="lg:col-span-5 space-y-4">
              <div className="bg-slate-800/60 border border-slate-700/60 rounded-xl p-4.5 flex items-start gap-3.5">
                <div className="p-2.5 bg-sky-500/20 text-sky-400 rounded-lg shrink-0 mt-0.5">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-slate-100">{t('principal_highlight_1_title')}</h4>
                  <p className="text-xs text-slate-300 mt-1 leading-relaxed">{t('principal_highlight_1_desc')}</p>
                </div>
              </div>

              <div className="bg-slate-800/60 border border-slate-700/60 rounded-xl p-4.5 flex items-start gap-3.5">
                <div className="p-2.5 bg-emerald-500/20 text-emerald-400 rounded-lg shrink-0 mt-0.5">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-slate-100">{t('principal_highlight_2_title')}</h4>
                  <p className="text-xs text-slate-300 mt-1 leading-relaxed">{t('principal_highlight_2_desc')}</p>
                </div>
              </div>

              <div className="bg-slate-800/60 border border-slate-700/60 rounded-xl p-4.5 flex items-start gap-3.5">
                <div className="p-2.5 bg-amber-500/20 text-amber-400 rounded-lg shrink-0 mt-0.5">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-slate-100">{t('principal_highlight_3_title')}</h4>
                  <p className="text-xs text-slate-300 mt-1 leading-relaxed">{t('principal_highlight_3_desc')}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Live Notice Board Snippet */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <div className="bg-white rounded-2xl border border-slate-200/90 shadow-lg p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-red-100 text-red-700 rounded-xl">
                <Bell className="w-6 h-6 animate-bounce" />
              </div>
              <div>
                <h2 className="text-2xl font-serif font-bold text-slate-900">{t('latest_notices_title')}</h2>
                <p className="text-xs text-slate-500">{t('latest_notices_sub')}</p>
              </div>
            </div>

            <button
              onClick={() => setCurrentPage('notice-board')}
              className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs rounded-xl transition-colors flex items-center gap-2 cursor-pointer self-start sm:self-auto"
            >
              <span>{t('view_all_notices')}</span>
              <ArrowRight className="w-3.5 h-3.5 text-sky-400" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {notices.slice(0, 3).map((notice) => (
              <div
                key={notice.id}
                className="bg-slate-50 hover:bg-white p-5 rounded-xl border border-slate-200/80 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-3 group"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`px-2.5 py-0.5 text-[11px] font-bold rounded-md uppercase tracking-wider ${
                        notice.isUrgent
                          ? 'bg-red-100 text-red-700 border border-red-200'
                          : 'bg-sky-100 text-sky-800 border border-sky-200'
                      }`}
                    >
                      {notice.category}
                    </span>
                    <span className="text-[11px] text-slate-500 flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {notice.date}
                    </span>
                  </div>

                  <h3 className="font-bold text-sm text-slate-900 group-hover:text-sky-800 transition-colors leading-snug line-clamp-2">
                    {notice.title}
                  </h3>

                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                    {notice.content}
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-200/60 flex items-center justify-between text-xs">
                  <span className="text-slate-400 font-medium">By: {notice.postedBy || 'Admin'}</span>
                  <button
                    onClick={() => setCurrentPage('notice-board')}
                    className="text-sky-700 font-semibold hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <span>{t('view_all_notices')}</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Event with Countdown */}
      {featuredEvent && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-blue-950 via-slate-900 to-indigo-950 text-white rounded-3xl p-8 sm:p-12 border border-slate-800 shadow-2xl overflow-hidden relative">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center relative z-10">
              <div className="space-y-5">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-500/20 text-amber-300 border border-amber-400/30 rounded-full text-xs font-semibold">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{t('upcoming_events_title')}</span>
                </div>

                <h2 className="text-3xl sm:text-4xl font-serif font-bold leading-tight">
                  {featuredEvent.title}
                </h2>

                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                  {featuredEvent.description}
                </p>

                <div className="flex flex-wrap items-center gap-4 text-xs text-slate-300 pt-1">
                  <div className="flex items-center gap-1.5 bg-slate-800/80 px-3 py-1.5 rounded-lg border border-slate-700">
                    <Calendar className="w-4 h-4 text-sky-400" />
                    <span>{featuredEvent.date}</span>
                  </div>
                  <div className="flex items-center gap-1.5 bg-slate-800/80 px-3 py-1.5 rounded-lg border border-slate-700">
                    <Clock className="w-4 h-4 text-sky-400" />
                    <span>{featuredEvent.time}</span>
                  </div>
                  <div className="flex items-center gap-1.5 bg-slate-800/80 px-3 py-1.5 rounded-lg border border-slate-700">
                    <MapPin className="w-4 h-4 text-amber-400" />
                    <span>{featuredEvent.location}</span>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    onClick={() => setCurrentPage('events')}
                    className="px-6 py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-xl transition-colors flex items-center gap-2 cursor-pointer shadow-lg"
                  >
                    <span>{t('view_all_events')}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Event Image */}
              <div className="rounded-2xl overflow-hidden border-2 border-slate-700 shadow-xl max-h-[360px]">
                <img
                  src={featuredEvent.image}
                  alt={featuredEvent.title}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>
      )}

      {/* CTA Box */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-sky-800 to-blue-900 text-white rounded-2xl p-8 sm:p-10 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2">
            <h3 className="text-2xl sm:text-3xl font-serif font-bold">
              {t('admissions_title')}
            </h3>
            <p className="text-sky-100 text-xs sm:text-sm max-w-xl">
              {t('admissions_subtitle')}
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => setCurrentPage('admissions')}
              className="px-6 py-3.5 bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs rounded-xl transition-colors shadow-md cursor-pointer"
            >
              {t('apply_now')}
            </button>
            <button
              onClick={() => setCurrentPage('contact')}
              className="px-6 py-3.5 bg-white/10 hover:bg-white/20 text-white font-semibold text-xs rounded-xl border border-white/20 transition-colors cursor-pointer"
            >
              {t('nav_contact')}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
