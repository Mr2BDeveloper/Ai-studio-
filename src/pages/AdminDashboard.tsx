import React, { useState } from 'react';
import { useSchool } from '../context/SchoolContext';
import {
  Lock,
  PlusCircle,
  Trash2,
  Bell,
  Calendar,
  Image as ImageIcon,
  FileText,
  Users,
  CheckCircle2,
  ShieldCheck,
  AlertTriangle,
} from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const {
    notices,
    addNotice,
    deleteNotice,
    events,
    addEvent,
    deleteEvent,
    admissionEnquiries,
    contactMessages,
    showToast,
  } = useSchool();

  const [adminTab, setAdminTab] = useState<'notices' | 'events' | 'enquiries'>('notices');

  // Notice Form State
  const [noticeForm, setNoticeForm] = useState({
    title: '',
    category: 'Academic' as any,
    date: new Date().toLocaleDateString('en-US', { month: 'long', day: '2-digit', year: 'numeric' }),
    isUrgent: false,
    content: '',
    attachmentName: '',
    postedBy: 'Principal Office',
  });

  // Event Form State
  const [eventForm, setEventForm] = useState({
    title: '',
    category: 'Academic' as any,
    date: 'September 10, 2026',
    time: '10:00 AM - 02:00 PM',
    location: 'Main Auditorium',
    description: '',
    image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80',
    featured: false,
  });

  const handleCreateNotice = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noticeForm.title || !noticeForm.content) return;

    addNotice(noticeForm);
    setNoticeForm({
      title: '',
      category: 'Academic',
      date: new Date().toLocaleDateString('en-US', { month: 'long', day: '2-digit', year: 'numeric' }),
      isUrgent: false,
      content: '',
      attachmentName: '',
      postedBy: 'Principal Office',
    });
  };

  const handleCreateEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!eventForm.title || !eventForm.description) return;

    addEvent(eventForm);
    setEventForm({
      title: '',
      category: 'Academic',
      date: 'September 10, 2026',
      time: '10:00 AM - 02:00 PM',
      location: 'Main Auditorium',
      description: '',
      image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80',
      featured: false,
    });
  };

  return (
    <div id="admin-page" className="space-y-10 py-10 bg-slate-50 min-h-screen">
      {/* Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-amber-950 via-slate-900 to-amber-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-amber-800/80">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="p-3.5 bg-amber-500/20 text-amber-400 border border-amber-500/30 rounded-2xl">
                <Lock className="w-8 h-8" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-2xl sm:text-3xl font-serif font-bold text-white">
                    Peace Academy Admin Control Panel
                  </h1>
                  <span className="px-2.5 py-0.5 bg-amber-400 text-slate-950 font-bold text-[10px] uppercase rounded-full">
                    Authenticated
                  </span>
                </div>
                <p className="text-xs text-slate-300 pt-1">
                  Post new notices, update school events, and review parent inquiries.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Admin Tabs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white p-2 rounded-2xl border border-slate-200 shadow-sm flex flex-wrap gap-2">
          {[
            { id: 'notices', label: `Manage Notices (${notices.length})` },
            { id: 'events', label: `Manage Events (${events.length})` },
            { id: 'enquiries', label: `Submitted Enquiries (${admissionEnquiries.length + contactMessages.length})` },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setAdminTab(tab.id as any)}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                adminTab === tab.id
                  ? 'bg-amber-700 text-white shadow'
                  : 'text-slate-700 hover:bg-slate-100'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </section>

      {/* Tab 1: Notices Admin */}
      {adminTab === 'notices' && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Create Form */}
            <div className="lg:col-span-5 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xl space-y-4">
              <h2 className="text-xl font-serif font-bold text-slate-900 flex items-center gap-2">
                <PlusCircle className="w-5 h-5 text-amber-600" />
                <span>Publish New Circular / Notice</span>
              </h2>

              <form onSubmit={handleCreateNotice} className="space-y-3 text-xs">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Notice Title *</label>
                  <input
                    type="text"
                    required
                    value={noticeForm.title}
                    onChange={(e) => setNoticeForm({ ...noticeForm, title: e.target.value })}
                    placeholder="e.g. Schedule for Olympiad Registration"
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-900 focus:outline-none focus:border-amber-600"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Category</label>
                    <select
                      value={noticeForm.category}
                      onChange={(e) => setNoticeForm({ ...noticeForm, category: e.target.value as any })}
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-900 focus:outline-none focus:border-amber-600"
                    >
                      <option>Academic</option>
                      <option>Admission</option>
                      <option>Examinations</option>
                      <option>Sports</option>
                      <option>Holidays</option>
                      <option>General</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Mark Urgent?</label>
                    <button
                      type="button"
                      onClick={() => setNoticeForm({ ...noticeForm, isUrgent: !noticeForm.isUrgent })}
                      className={`w-full py-2 rounded-xl font-bold cursor-pointer transition-colors ${
                        noticeForm.isUrgent ? 'bg-red-600 text-white' : 'bg-slate-200 text-slate-700'
                      }`}
                    >
                      {noticeForm.isUrgent ? 'URGENT NOTICE' : 'Normal Priority'}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Notice Content *</label>
                  <textarea
                    rows={4}
                    required
                    value={noticeForm.content}
                    onChange={(e) => setNoticeForm({ ...noticeForm, content: e.target.value })}
                    placeholder="Write detailed circular message..."
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-900 focus:outline-none focus:border-amber-600"
                  ></textarea>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Attachment File Name (Optional)</label>
                  <input
                    type="text"
                    value={noticeForm.attachmentName}
                    onChange={(e) => setNoticeForm({ ...noticeForm, attachmentName: e.target.value })}
                    placeholder="e.g. Olympiad_Guidelines_2026.pdf"
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-900 focus:outline-none focus:border-amber-600"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-amber-600 hover:bg-amber-500 text-white font-bold rounded-xl shadow cursor-pointer transition-colors"
                >
                  Publish Live to School Website
                </button>
              </form>
            </div>

            {/* List */}
            <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-4">
              <h2 className="text-xl font-serif font-bold text-slate-900">
                Active Notices Live on Board
              </h2>

              <div className="space-y-3">
                {notices.map((notice) => (
                  <div
                    key={notice.id}
                    className="p-4 bg-slate-50 rounded-2xl border border-slate-200 flex items-start justify-between gap-4 text-xs"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 bg-sky-100 text-sky-800 font-bold rounded">
                          {notice.category}
                        </span>
                        {notice.isUrgent && (
                          <span className="px-2 py-0.5 bg-red-100 text-red-700 font-bold rounded">
                            URGENT
                          </span>
                        )}
                        <span className="text-slate-400">{notice.date}</span>
                      </div>
                      <h4 className="font-bold text-slate-900 text-sm">{notice.title}</h4>
                      <p className="text-slate-600 line-clamp-2">{notice.content}</p>
                    </div>

                    <button
                      onClick={() => deleteNotice(notice.id)}
                      className="p-2 bg-red-100 text-red-700 hover:bg-red-200 rounded-lg cursor-pointer transition-colors shrink-0"
                      title="Delete Notice"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Tab 2: Events Admin */}
      {adminTab === 'events' && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xl space-y-4">
              <h2 className="text-xl font-serif font-bold text-slate-900 flex items-center gap-2">
                <PlusCircle className="w-5 h-5 text-amber-600" />
                <span>Create New School Event</span>
              </h2>

              <form onSubmit={handleCreateEvent} className="space-y-3 text-xs">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Event Title *</label>
                  <input
                    type="text"
                    required
                    value={eventForm.title}
                    onChange={(e) => setEventForm({ ...eventForm, title: e.target.value })}
                    placeholder="e.g. Annual Drama & Musical Play"
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-900"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Date</label>
                    <input
                      type="text"
                      value={eventForm.date}
                      onChange={(e) => setEventForm({ ...eventForm, date: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-900"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Venue / Location</label>
                    <input
                      type="text"
                      value={eventForm.location}
                      onChange={(e) => setEventForm({ ...eventForm, location: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-900"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Event Description *</label>
                  <textarea
                    rows={3}
                    required
                    value={eventForm.description}
                    onChange={(e) => setEventForm({ ...eventForm, description: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-900"
                  ></textarea>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Cover Image URL</label>
                  <input
                    type="text"
                    value={eventForm.image}
                    onChange={(e) => setEventForm({ ...eventForm, image: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-900"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-amber-600 hover:bg-amber-500 text-white font-bold rounded-xl shadow cursor-pointer transition-colors"
                >
                  Publish Event
                </button>
              </form>
            </div>

            {/* List */}
            <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-4">
              <h2 className="text-xl font-serif font-bold text-slate-900">Current Events Feed</h2>
              <div className="space-y-3">
                {events.map((ev) => (
                  <div
                    key={ev.id}
                    className="p-4 bg-slate-50 rounded-2xl border border-slate-200 flex items-center justify-between gap-4 text-xs"
                  >
                    <div>
                      <h4 className="font-bold text-slate-900 text-sm">{ev.title}</h4>
                      <p className="text-slate-500">{ev.date} at {ev.location}</p>
                    </div>
                    <button
                      onClick={() => deleteEvent(ev.id)}
                      className="p-2 bg-red-100 text-red-700 hover:bg-red-200 rounded-lg cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Tab 3: Submitted Enquiries & Contact Messages */}
      {adminTab === 'enquiries' && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
            <h2 className="text-2xl font-serif font-bold text-slate-900">
              Parent Admission Enquiries & Messages
            </h2>

            {admissionEnquiries.length === 0 && contactMessages.length === 0 ? (
              <p className="text-xs text-slate-500 italic">
                No parent enquiries submitted yet. Use the Admissions or Contact pages to test submitting!
              </p>
            ) : (
              <div className="space-y-4">
                {admissionEnquiries.map((enq) => (
                  <div key={enq.id} className="p-4 bg-sky-50 rounded-2xl border border-sky-200 space-y-2 text-xs">
                    <div className="flex justify-between font-bold text-sky-900">
                      <span>Admission Enquiry: {enq.studentName} (Applying for {enq.gradeApplying})</span>
                      <span>Submitted: {enq.submittedAt}</span>
                    </div>
                    <p><strong>Parent:</strong> {enq.parentName} ({enq.email} | {enq.phone})</p>
                    {enq.previousSchool && <p><strong>Prev School:</strong> {enq.previousSchool}</p>}
                    {enq.message && <p className="italic text-slate-600">"{enq.message}"</p>}
                  </div>
                ))}

                {contactMessages.map((msg) => (
                  <div key={msg.id} className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2 text-xs">
                    <div className="flex justify-between font-bold text-slate-900">
                      <span>Contact Inquiry for {msg.department}</span>
                      <span>Submitted: {msg.submittedAt}</span>
                    </div>
                    <p><strong>From:</strong> {msg.name} ({msg.email} | {msg.phone})</p>
                    <p className="text-slate-700"><strong>Subject:</strong> {msg.subject || 'General Enquiry'}</p>
                    <p className="text-slate-600 italic">"{msg.message}"</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  );
};
