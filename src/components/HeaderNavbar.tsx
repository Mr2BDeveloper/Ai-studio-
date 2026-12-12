import React, { useState, useEffect } from 'react';
import {
  Menu,
  X,
  ChevronDown,
  Sparkles,
  BookOpen,
  Award,
  Users,
  Bell,
  Calendar,
  Image as ImageIcon,
  PhoneCall,
  UserCheck,
  ShieldAlert,
  FileText,
} from 'lucide-react';
import { useSchool } from '../context/SchoolContext';
import { PageId } from '../types';
import { PeaceAcademySeal } from './PeaceAcademySeal';
import { LanguageSelector } from './LanguageSelector';

interface NavItem {
  id: PageId;
  label: string;
  icon?: React.ReactNode;
}

export const HeaderNavbar: React.FC = () => {
  const { currentPage, setCurrentPage, t } = useSchool();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems: NavItem[] = [
    { id: 'home', label: t('nav_home') },
    { id: 'about', label: t('nav_about') },
    { id: 'founder', label: t('nav_founder') },
    { id: 'admissions', label: t('nav_admissions') },
    { id: 'classes', label: t('nav_classes') },
    { id: 'notice-board', label: t('nav_notice') },
    { id: 'events', label: t('nav_events') },
    { id: 'contact', label: t('nav_contact') },
  ];

  const handleNavClick = (pageId: PageId) => {
    setCurrentPage(pageId);
    setMobileMenuOpen(false);
  };

  return (
    <header
      id="main-header"
      className={`sticky top-0 z-40 bg-white transition-all duration-300 ${
        isScrolled
          ? 'shadow-md py-2 border-b border-slate-200'
          : 'py-3.5 border-b border-slate-100'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          {/* Logo Brand matching uploaded banner image */}
          <div
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3 sm:gap-4 cursor-pointer group py-0.5 select-none shrink-0"
          >
            <PeaceAcademySeal className="w-12 h-12 sm:w-16 sm:h-16 shrink-0 group-hover:scale-105 transition-transform duration-300" />
            
            <div className="flex flex-col justify-center">
              <h1 className="font-extrabold text-2xl sm:text-3xl lg:text-4xl tracking-tight text-[#0b2341] font-sans leading-none">
                Peace Academy
              </h1>
              <span className="font-extrabold text-[10px] sm:text-xs md:text-sm tracking-wider text-[#0b2341] uppercase font-sans mt-1 sm:mt-1.5">
                HARINAGAR-2(Bhu-3) , SUNSARI
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold tracking-wide transition-all cursor-pointer relative ${
                    isActive
                      ? 'text-sky-700 bg-sky-50 font-bold'
                      : 'text-slate-700 hover:text-sky-800 hover:bg-slate-50'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-2 right-2 h-0.5 bg-sky-600 rounded-full"></span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Action CTAs */}
          <div className="hidden sm:flex items-center gap-2.5">
          </div>

          {/* Mobile Menu Trigger Button */}
          <div className="flex items-center gap-2 xl:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-700 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-white border-t border-slate-200 shadow-xl animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="max-w-7xl mx-auto px-4 py-4 space-y-1">
            <div className="p-2 mb-2 bg-slate-50 rounded-lg border border-slate-200/80 flex items-center justify-between text-xs text-slate-600">
              <span>{t('admin_login')}:</span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleNavClick('admin')}
                  className="px-2 py-1 bg-amber-100 text-amber-900 rounded font-semibold text-[11px]"
                >
                  {t('admin_login')}
                </button>
              </div>
            </div>

            {/* Mobile Language Selector */}
            <div className="p-3 mb-2 bg-slate-50 rounded-xl border border-slate-200">
              <LanguageSelector variant="drawer" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 pt-1">
              {navItems.map((item) => {
                const isActive = currentPage === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-colors text-left ${
                      isActive
                        ? 'bg-sky-600 text-white font-semibold'
                        : 'text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && <span className="w-2 h-2 rounded-full bg-white"></span>}
                  </button>
                );
              })}
            </div>

            <div className="pt-3 mt-3 border-t border-slate-200">
              <button
                onClick={() => handleNavClick('admissions')}
                className="w-full py-2.5 bg-sky-800 text-white font-semibold rounded-lg text-center text-sm shadow flex items-center justify-center gap-2 cursor-pointer hover:bg-sky-900 transition-colors"
              >
                <Sparkles className="w-4 h-4 text-amber-300" />
                <span>{t('apply_now')}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
