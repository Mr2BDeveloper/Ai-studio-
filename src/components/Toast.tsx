import React from 'react';
import { BellRing, CheckCircle2 } from 'lucide-react';
import { useSchool } from '../context/SchoolContext';

export const Toast: React.FC = () => {
  const { quickToast } = useSchool();

  if (!quickToast) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 max-w-md bg-slate-900 border border-sky-500/40 text-white p-4 rounded-xl shadow-2xl flex items-center gap-3 animate-in slide-in-from-bottom-5 duration-300">
      <div className="p-2 bg-emerald-950/80 rounded-lg text-emerald-400 shrink-0">
        <CheckCircle2 className="w-5 h-5" />
      </div>
      <div className="text-xs sm:text-sm font-medium pr-2 text-slate-100">
        {quickToast}
      </div>
    </div>
  );
};
