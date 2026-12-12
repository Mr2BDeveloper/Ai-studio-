import React, { useState } from 'react';
import { useSchool } from '../context/SchoolContext';
import {
  Bell,
  Search,
  Filter,
  Download,
  Clock,
  CheckCircle2,
  AlertTriangle,
  FileText,
  Tag,
  ArrowRight,
  ShieldAlert,
} from 'lucide-react';

export const NoticeBoardPage: React.FC = () => {
  const { notices, showToast } = useSchool();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedNoticeId, setSelectedNoticeId] = useState<string | null>(null);

  const categories = ['All', 'Admission', 'Academic', 'Examinations', 'Sports', 'Holidays', 'General'];

  const filteredNotices = notices.filter((n) => {
    const matchesCat = selectedCategory === 'All' || n.category === selectedCategory;
    const matchesSearch =
      n.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      n.content.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const handleDownload = (attachmentName?: string, title?: string) => {
    const name = attachmentName || `${title?.replace(/\s+/g, '_')}_Notice.pdf`;
    showToast(`Downloading official document: ${name}`);
  };

  return (
    <div id="notice-board-page" className="space-y-16 py-10 bg-slate-50">
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-red-950 via-slate-900 to-indigo-950 text-white rounded-3xl p-8 sm:p-12 shadow-xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-red-500/20 text-red-300 border border-red-400/30 rounded-full text-xs font-semibold">
            <Bell className="w-3.5 h-3.5 animate-bounce" />
            <span>Official Circulars & Announcements</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-serif font-extrabold leading-tight">
            Peace Academy Notice Board
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl leading-relaxed">
            Real-time updates regarding admissions, examination dates, academic schedules, sports trials, and holiday notifications.
          </p>
        </div>
      </section>

      {/* Controls Bar: Search & Category Tabs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="bg-white p-4 sm:p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            {/* Search Input */}
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search notices by keyword or subject..."
                className="w-full bg-slate-50 border border-slate-300 rounded-xl pl-10 pr-4 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-sky-600"
              />
            </div>

            {/* Total Count */}
            <div className="text-xs font-semibold text-slate-500">
              Showing <span className="text-sky-800 font-bold">{filteredNotices.length}</span> notices
            </div>
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100">
            <span className="text-xs font-bold text-slate-600 mr-2 flex items-center gap-1">
              <Filter className="w-3.5 h-3.5" />
              <span>Category:</span>
            </span>

            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-sky-800 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Notice List */}
        <div className="space-y-4">
          {filteredNotices.length === 0 ? (
            <div className="bg-white p-12 text-center rounded-2xl border border-slate-200 text-slate-500 space-y-2">
              <FileText className="w-10 h-10 mx-auto text-slate-300" />
              <p className="font-bold text-sm">No notices found matching your search.</p>
              <p className="text-xs">Try selecting 'All' categories or searching with a different keyword.</p>
            </div>
          ) : (
            filteredNotices.map((notice) => {
              const isExpanded = selectedNoticeId === notice.id;
              return (
                <div
                  key={notice.id}
                  className={`bg-white rounded-2xl border transition-all p-6 space-y-4 ${
                    notice.isUrgent
                      ? 'border-l-4 border-l-red-600 border-slate-200/90 shadow-sm hover:shadow-md'
                      : 'border-slate-200/90 shadow-sm hover:shadow-md'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span
                        className={`px-2.5 py-0.5 text-[11px] font-bold rounded-md uppercase tracking-wider ${
                          notice.isUrgent
                            ? 'bg-red-100 text-red-700 border border-red-200'
                            : 'bg-sky-100 text-sky-800 border border-sky-200'
                        }`}
                      >
                        {notice.category}
                      </span>

                      {notice.isUrgent && (
                        <span className="px-2 py-0.5 bg-red-600 text-white text-[10px] font-bold rounded flex items-center gap-1">
                          <AlertTriangle className="w-3 h-3" />
                          URGENT
                        </span>
                      )}

                      <span className="text-xs text-slate-500 flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-slate-400" />
                        Posted: {notice.date}
                      </span>
                    </div>

                    <span className="text-xs font-semibold text-slate-500">
                      By: {notice.postedBy || 'Academic Office'}
                    </span>
                  </div>

                  <h3
                    onClick={() => setSelectedNoticeId(isExpanded ? null : notice.id)}
                    className="text-lg font-bold font-serif text-slate-900 hover:text-sky-800 cursor-pointer transition-colors"
                  >
                    {notice.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    {notice.content}
                  </p>

                  <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs">
                    {notice.attachmentName ? (
                      <button
                        onClick={() => handleDownload(notice.attachmentName, notice.title)}
                        className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold rounded-lg border border-slate-300 transition-colors flex items-center gap-1.5 cursor-pointer"
                      >
                        <Download className="w-3.5 h-3.5 text-sky-700" />
                        <span>Download Circular ({notice.attachmentName})</span>
                      </button>
                    ) : (
                      <span className="text-slate-400 italic">No attachment required</span>
                    )}

                    <button
                      onClick={() => handleDownload(undefined, notice.title)}
                      className="text-sky-700 font-bold hover:underline flex items-center gap-1 cursor-pointer"
                    >
                      <span>Print PDF Copy</span>
                      <Download className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </section>
    </div>
  );
};
