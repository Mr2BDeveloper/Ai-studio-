import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';
import { useSchool } from '../context/SchoolContext';
import { FacebookIcon, WhatsAppIcon } from './BrandIcons';
import { LanguageSelector } from './LanguageSelector';

export const TopBar: React.FC = () => {
  const { setCurrentPage, notices, t } = useSchool();
  const latestNotice = notices[0];

  return (
    <div id="top-bar" className="bg-slate-900 text-slate-300 text-xs border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between py-2 gap-2">
        {/* Left: Contact Info & Emergency Announcement */}
        <div className="flex flex-wrap items-center gap-4 text-slate-300">
          <a
            href="tel:+9779810434490"
            className="flex items-center gap-1.5 hover:text-sky-400 transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-sky-400" />
            <span>+977981-0434490</span>
          </a>
          <span className="hidden sm:inline text-slate-700">|</span>
          <a
            href="mailto:info@peaceacademy.edu"
            className="flex items-center gap-1.5 hover:text-sky-400 transition-colors"
          >
            <Mail className="w-3.5 h-3.5 text-sky-400" />
            <span>info@peaceacademy.edu</span>
          </a>
          <span className="hidden md:inline text-slate-700">|</span>
          <div className="hidden lg:flex items-center gap-1.5 text-slate-400">
            <MapPin className="w-3.5 h-3.5 text-amber-400" />
            <span>{t('address')}</span>
          </div>
        </div>

        {/* Center/Ticker Snippet */}
        {latestNotice && (
          <button
            onClick={() => setCurrentPage('notice-board')}
            className="hidden xl:flex items-center gap-2 bg-slate-800/80 hover:bg-slate-800 px-3 py-1 rounded-full text-slate-300 text-xs border border-slate-700/60 max-w-sm truncate group cursor-pointer transition-all"
          >
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span className="font-semibold text-emerald-400 text-[11px] uppercase tracking-wider">{t('latest')}:</span>
            <span className="truncate group-hover:text-white transition-colors">{latestNotice.title}</span>
          </button>
        )}

        {/* Right: Language Selector & Social Links */}
        <div className="flex items-center gap-3">
          {/* Language Selector Button */}
          <div id="topbar-language-container" className="flex items-center">
            <LanguageSelector id="topbar-language-selector" variant="topbar" />
          </div>

          <span className="text-slate-700">|</span>

          {/* Social Icons */}
          <div className="flex items-center gap-3">
            <a
              href="https://www.facebook.com/share/1DPwc4QcGg/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-1 rounded-full hover:bg-slate-800 hover:scale-110 transition-all duration-200 inline-flex items-center justify-center"
              title="Official Facebook Page"
            >
              <FacebookIcon className="w-5 h-5 sm:w-5.5 sm:h-5.5 shadow-sm" round={true} />
            </a>
            <a
              href="https://wa.me/9779810434490"
              target="_blank"
              rel="noopener noreferrer"
              className="p-1 rounded-full hover:bg-slate-800 hover:scale-110 transition-all duration-200 inline-flex items-center justify-center"
              title="Chat on WhatsApp (+977 981-0434490)"
            >
              <WhatsAppIcon className="w-5 h-5 sm:w-5.5 sm:h-5.5 shadow-sm" round={true} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
