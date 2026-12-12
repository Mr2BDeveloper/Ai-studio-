import React, { useState, useRef, useEffect } from 'react';
import { Globe, ChevronDown, Check } from 'lucide-react';
import { useSchool } from '../context/SchoolContext';
import { LANGUAGES } from '../utils/translations';
import { Language } from '../types';

interface LanguageSelectorProps {
  id?: string;
  className?: string;
  variant?: 'topbar' | 'compact' | 'drawer';
}

export const LanguageSelector: React.FC<LanguageSelectorProps> = ({
  id = 'language-selector',
  className = '',
  variant = 'topbar',
}) => {
  const { language, setLanguage, currentLangOption } = useSchool();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (code: Language) => {
    setLanguage(code);
    setIsOpen(false);
  };

  if (variant === 'drawer') {
    return (
      <div id={id} className={`space-y-2 ${className}`}>
        <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
          <Globe className="w-3.5 h-3.5 text-sky-500" />
          Select Language
        </label>
        <div className="grid grid-cols-2 gap-2">
          {LANGUAGES.map((lang) => {
            const isSelected = language === lang.code;
            return (
              <button
                key={lang.code}
                id={`lang-btn-${lang.code}`}
                onClick={() => handleSelect(lang.code)}
                className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium border transition-all ${
                  isSelected
                    ? 'bg-sky-600 text-white border-sky-600 shadow-sm'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                <span className="text-base leading-none">{lang.flag}</span>
                <span className="truncate">{lang.nativeName}</span>
                {isSelected && <Check className="w-3.5 h-3.5 ml-auto" />}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div id={id} ref={dropdownRef} className={`relative inline-block ${className}`}>
      {/* Trigger Button */}
      <button
        id="language-dropdown-toggle"
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-haspopup="true"
        className="flex items-center gap-1.5 bg-slate-800/90 hover:bg-slate-750 text-slate-200 hover:text-white px-2.5 py-1 rounded-full text-xs font-medium border border-slate-700/80 hover:border-slate-600 shadow-sm transition-all duration-150 group cursor-pointer"
        title="Select Language: English, Hindi, Nepali, Urdu, Arabic"
      >
        <Globe className="w-3.5 h-3.5 text-sky-400 group-hover:text-sky-300 transition-colors" />
        <span className="text-sm leading-none">{currentLangOption.flag}</span>
        <span className="font-semibold text-[11px] sm:text-xs">
          {currentLangOption.nativeName}
        </span>
        <ChevronDown
          className={`w-3 h-3 text-slate-400 group-hover:text-slate-200 transition-transform duration-200 ${
            isOpen ? 'rotate-180 text-sky-400' : ''
          }`}
        />
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div
          id="language-dropdown-menu"
          className="absolute right-0 mt-1.5 w-44 bg-slate-900 border border-slate-700 rounded-xl shadow-2xl z-50 py-1.5 backdrop-blur-md overflow-hidden animate-in fade-in zoom-in-95 duration-150"
          role="menu"
        >
          <div className="px-3 py-1 text-[10px] uppercase font-bold tracking-wider text-slate-400 border-b border-slate-800">
            Languages
          </div>

          <div className="py-1">
            {LANGUAGES.map((lang) => {
              const isSelected = language === lang.code;
              return (
                <button
                  key={lang.code}
                  id={`lang-option-${lang.code}`}
                  onClick={() => handleSelect(lang.code)}
                  role="menuitem"
                  className={`w-full flex items-center justify-between px-3 py-2 text-xs transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-sky-600/20 text-sky-300 font-semibold'
                      : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span className="text-base leading-none">{lang.flag}</span>
                    <div className="text-left">
                      <div className="font-medium leading-tight">
                        {lang.nativeName}
                      </div>
                      <div className="text-[10px] text-slate-400 font-normal">
                        {lang.name}
                      </div>
                    </div>
                  </div>

                  {isSelected && (
                    <Check className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
