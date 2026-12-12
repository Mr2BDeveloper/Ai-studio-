import React, { useState } from 'react';
import { useSchool } from '../context/SchoolContext';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  Building,
  HelpCircle,
  MessageSquare,
} from 'lucide-react';

export const ContactPage: React.FC = () => {
  const { submitContactMessage, t } = useSchool();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    department: 'Admissions Office',
    subject: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    submitContactMessage(formData);
    setSubmitted(true);
    setFormData({
      name: '',
      email: '',
      phone: '',
      department: 'Admissions Office',
      subject: '',
      message: '',
    });
  };

  return (
    <div id="contact-page" className="space-y-16 py-10 bg-slate-50">
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-indigo-950 text-white rounded-3xl p-8 sm:p-12 shadow-xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-sky-500/20 text-sky-300 border border-sky-400/30 rounded-full text-xs font-semibold">
            <Phone className="w-3.5 h-3.5 text-amber-300" />
            <span>Connect with Us</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-serif font-extrabold leading-tight">
            Contact Peace Academy Administration
          </h1>
          <p className="text-slate-200 text-sm sm:text-base max-w-2xl leading-relaxed">
            Have questions regarding admissions, transport, fee payments, or campus visits? Reach out directly to our administration office.
          </p>
        </div>
      </section>

      {/* Main Grid: Contact Form & Info Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Form */}
          <div className="lg:col-span-7 bg-white p-8 rounded-3xl border border-slate-200 shadow-xl space-y-6">
            <div className="border-b border-slate-100 pb-4">
              <h2 className="text-2xl font-serif font-bold text-slate-900">
                Send Us a Direct Inquiry
              </h2>
              <p className="text-xs text-slate-500">
                Please complete the form below. We respond to all parental enquiries within 24 hours.
              </p>
            </div>

            {submitted ? (
              <div className="p-6 bg-emerald-50 border border-emerald-200 rounded-2xl text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                <h3 className="text-xl font-bold text-emerald-900 font-serif">
                  Message Sent Successfully!
                </h3>
                <p className="text-xs text-emerald-800 max-w-md mx-auto">
                  Thank you for reaching out. Our representative from the selected department will get back to you shortly.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-4 py-2 bg-emerald-700 text-white rounded-xl text-xs font-semibold cursor-pointer"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Your Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Sarah Miller"
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-sky-600"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="sarah@example.com"
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-sky-600"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+1 (555) 000-0000"
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-sky-600"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Select Department *
                    </label>
                    <select
                      value={formData.department}
                      onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-sky-600"
                    >
                      <option>Admissions Office</option>
                      <option>Academic Affairs & Principal</option>
                      <option>Accounts & Fee Desk</option>
                      <option>Transport & Bus Service</option>
                      <option>Examination & Evaluation Cell</option>
                      <option>General Information Desk</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Subject Line
                  </label>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="Brief summary of your enquiry..."
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-sky-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Your Message / Inquiry *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Write your message here..."
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-sky-600"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-sky-800 hover:bg-sky-900 text-white font-bold text-xs rounded-xl shadow transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Contact Message</span>
                </button>
              </form>
            )}
          </div>

          {/* Contact Details & Map Placeholder */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
              <h3 className="font-bold font-serif text-lg text-slate-900">
                School Contact Directory
              </h3>

              <div className="space-y-3 text-xs text-slate-600">
                <div className="flex items-start gap-3 p-3 bg-slate-50 rounded-xl">
                  <MapPin className="w-5 h-5 text-sky-700 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-slate-900">Campus Address:</p>
                    <p>250 Academy Boulevard, Education City, Sector 4, Capital Region</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 bg-slate-50 rounded-xl">
                  <Phone className="w-5 h-5 text-sky-700 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-slate-900">Phone Numbers:</p>
                    <p>Primary: +977981-0434490</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 bg-slate-50 rounded-xl">
                  <Mail className="w-5 h-5 text-sky-700 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-slate-900">Email Contact:</p>
                    <p>General: info@peaceacademy.edu</p>
                    <p>Admissions: admissions@peaceacademy.edu</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 bg-slate-50 rounded-xl">
                  <Clock className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-slate-900">Office Working Hours:</p>
                    <p>Monday - Friday: 08:00 AM - 04:30 PM</p>
                    <p>Saturday: 08:30 AM - 01:00 PM</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Embedded Google Map Placeholder */}
            <div className="bg-slate-900 text-white p-4 rounded-3xl border border-slate-800 shadow-md space-y-2">
              <div className="flex items-center justify-between text-xs font-bold text-sky-400">
                <span className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  <span>Peace Academy Campus Map</span>
                </span>
                <span className="text-slate-400 font-normal">Sector 4</span>
              </div>

              {/* Styled Interactive Map Box */}
              <div className="relative w-full h-48 rounded-2xl bg-slate-950 overflow-hidden border border-slate-800 flex flex-col items-center justify-center p-4 text-center">
                <div className="w-12 h-12 rounded-full bg-sky-600/20 text-sky-400 border border-sky-500/40 flex items-center justify-center mb-2 animate-pulse">
                  <MapPin className="w-6 h-6 text-amber-400" />
                </div>
                <p className="text-xs font-bold text-white font-serif">PEACE ACADEMY MAIN CAMPUS</p>
                <p className="text-[11px] text-slate-400">250 Academy Boulevard, Education City</p>
                <a
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 px-3 py-1 bg-sky-700 hover:bg-sky-600 text-white rounded-lg text-[11px] font-semibold transition-colors"
                >
                  Open in Google Maps
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
