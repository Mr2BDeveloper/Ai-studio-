import React from 'react';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  ArrowRight,
  Send,
  Twitter,
  Instagram,
  Linkedin,
  Youtube,
  ShieldCheck,
  Award,
} from 'lucide-react';
import { useSchool } from '../context/SchoolContext';
import { PeaceAcademySeal } from './PeaceAcademySeal';
import { FacebookIcon, WhatsAppIcon } from './BrandIcons';

export const Footer: React.FC = () => {
  const { setCurrentPage, showToast, t } = useSchool();
  const [email, setEmail] = React.useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    showToast(`Thank you! ${email} has been subscribed to Peace Academy Newsletter.`);
    setEmail('');
  };

  return (
    <footer id="main-footer" className="bg-slate-950 text-slate-300 pt-16 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800/80">
          {/* Column 1: School Info & Branding */}
          <div className="lg:col-span-2 space-y-4">
            <div
              onClick={() => setCurrentPage('home')}
              className="flex items-center gap-3.5 cursor-pointer inline-flex group select-none"
            >
              <div className="shrink-0 p-1 bg-white rounded-2xl shadow-md border border-slate-700/50 group-hover:scale-105 transition-transform duration-300">
                <PeaceAcademySeal className="w-12 h-12 shrink-0" />
              </div>
              <div>
                <span className="font-extrabold text-xl text-white font-serif tracking-tight group-hover:text-sky-300 transition-colors">
                  Peace Academy
                </span>
                <p className="text-[10px] text-slate-400 font-sans tracking-wide uppercase mt-0.5">
                  Harinagar-2(Bhu-3), Sunsari • Estd. 2080 B.S.
                </p>
              </div>
            </div>

            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed max-w-md">
              Peace Academy is a leading educational institution dedicated to fostering academic excellence, innovation, and character development. We prepare students to navigate a dynamic world with intellect, empathy, and leadership.
            </p>

            <div className="flex items-center gap-2 pt-2">
              <div className="p-2 bg-slate-900 border border-slate-800 rounded-lg text-emerald-400 flex items-center gap-2 text-xs">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Accredited International School</span>
              </div>
              <div className="p-2 bg-slate-900 border border-slate-800 rounded-lg text-amber-400 flex items-center gap-2 text-xs">
                <Award className="w-4 h-4 text-amber-400" />
                <span>Top STEM School Award</span>
              </div>
            </div>

            {/* Newsletter */}
            <div className="pt-2">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-200 mb-2">
                Subscribe to School Newsletter
              </h4>
              <form onSubmit={handleSubscribe} className="flex gap-2 max-w-sm">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter parent or student email..."
                  required
                  className="bg-slate-900 border border-slate-800 text-white text-xs rounded-lg px-3 py-2 focus:outline-none focus:border-sky-500 flex-1"
                />
                <button
                  type="submit"
                  className="bg-sky-600 hover:bg-sky-500 text-white px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors flex items-center gap-1 cursor-pointer"
                >
                  <span>Subscribe</span>
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white border-b border-slate-800 pb-2">
              Quick Navigation
            </h3>
            <ul className="space-y-2 text-xs">
              {[
                { label: 'Home Page', page: 'home' },
                { label: 'About Peace Academy', page: 'about' },
                { label: 'Founder & Board', page: 'founder' },
                { label: 'Admissions & Fee Guide', page: 'admissions' },
                { label: 'Classes & Timetable', page: 'classes' },
                { label: 'Notice Board & Alerts', page: 'notice-board' },
              ].map((item, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => setCurrentPage(item.page as any)}
                    className="text-slate-400 hover:text-sky-400 transition-colors flex items-center gap-1.5 cursor-pointer"
                  >
                    <ArrowRight className="w-3 h-3 text-sky-500" />
                    <span>{item.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Quick Portals & Contact */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white border-b border-slate-800 pb-2">
              Updates & Portals
            </h3>
            <ul className="space-y-2 text-xs">
              {[
                { label: 'Events & News', page: 'events' },
                { label: 'Contact Us & Map', page: 'contact' },
                { label: 'Admin Information Portal', page: 'admin' },
              ].map((item, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => setCurrentPage(item.page as any)}
                    className="text-slate-400 hover:text-sky-400 transition-colors flex items-center gap-1.5 cursor-pointer"
                  >
                    <ArrowRight className="w-3 h-3 text-sky-500" />
                    <span>{item.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact & Office Hours */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white border-b border-slate-800 pb-2">
              Contact & Hours
            </h3>
            <div className="space-y-2.5 text-xs text-slate-400">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                <span>250 Academy Boulevard, Education City, Sector 4</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-sky-400 shrink-0" />
                <span>+977981-0434490</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-sky-400 shrink-0" />
                <span>info@peaceacademy.edu</span>
              </div>
              <div className="flex items-start gap-2 pt-1 border-t border-slate-900">
                <Clock className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-slate-300">Office Working Hours:</p>
                  <p>Mon - Fri: 08:00 AM - 04:30 PM</p>
                  <p>Saturday: 08:30 AM - 01:00 PM</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom copyright and social row */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© 2026 {t('all_rights_reserved')}</p>

          <div className="flex items-center gap-4 text-slate-400">
            <a href="#" className="hover:text-sky-400 transition-colors">Privacy Policy</a>
            <span>•</span>
            <a href="#" className="hover:text-sky-400 transition-colors">Terms of Admission</a>
            <span>•</span>
            <a href="#" className="hover:text-sky-400 transition-colors">Sitemap</a>
          </div>

          <div className="flex items-center gap-3 text-slate-400">
            <a
              href="https://www.facebook.com/share/1DPwc4QcGg/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 bg-slate-900 rounded-lg hover:scale-110 transition-transform"
              title="Official Facebook Page"
            >
              <FacebookIcon className="w-4 h-4" round={true} />
            </a>
            <a
              href="https://wa.me/9779810434490"
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 bg-slate-900 rounded-lg hover:scale-110 transition-transform"
              title="Official WhatsApp Contact"
            >
              <WhatsAppIcon className="w-4 h-4" round={true} />
            </a>
            <a href="#" className="p-1.5 bg-slate-900 rounded-lg hover:text-white transition-colors" title="Twitter">
              <Twitter className="w-4 h-4" />
            </a>
            <a href="#" className="p-1.5 bg-slate-900 rounded-lg hover:text-white transition-colors" title="Instagram">
              <Instagram className="w-4 h-4" />
            </a>
            <a href="#" className="p-1.5 bg-slate-900 rounded-lg hover:text-white transition-colors" title="YouTube">
              <Youtube className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
