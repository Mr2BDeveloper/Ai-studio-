import React, { useState } from 'react';
import { useSchool } from '../context/SchoolContext';
import {
  Sparkles,
  CheckCircle2,
  FileText,
  UserCheck,
  Calculator,
  Send,
  HelpCircle,
  Calendar,
  DollarSign,
  ShieldCheck,
} from 'lucide-react';

export const AdmissionsPage: React.FC = () => {
  const { submitAdmissionEnquiry } = useSchool();

  // Form State
  const [formData, setFormData] = useState({
    studentName: '',
    parentName: '',
    email: '',
    phone: '',
    gradeApplying: 'Nursery',
    previousSchool: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  // Fee Calculator State
  const [calcGrade, setCalcGrade] = useState<'pre-primary' | 'lower-primary' | 'upper-primary'>('pre-primary');
  const [busTransport, setBusTransport] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.studentName || !formData.email || !formData.phone) return;

    submitAdmissionEnquiry(formData);
    setSubmitted(true);
    setFormData({
      studentName: '',
      parentName: '',
      email: '',
      phone: '',
      gradeApplying: 'Nursery',
      previousSchool: '',
      message: '',
    });
  };

  const getTuitionFee = () => {
    if (calcGrade === 'pre-primary') return 1800;
    if (calcGrade === 'lower-primary') return 2200;
    return 2600;
  };

  const totalFee = getTuitionFee() + (busTransport ? 600 : 0);

  return (
    <div id="admissions-page" className="space-y-16 py-10 bg-slate-50">
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-sky-900 via-blue-900 to-indigo-900 text-white rounded-3xl p-8 sm:p-12 shadow-xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-500/20 text-amber-300 border border-amber-400/30 rounded-full text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Admissions Open 2026 - 2027</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-serif font-extrabold leading-tight">
            Join the Peace Academy Academic Family
          </h1>
          <p className="text-sky-100 text-sm sm:text-base max-w-2xl leading-relaxed">
            We welcome families looking for academic rigor, character development, and state-of-the-art facilities. Learn about our admissions process, eligibility, and apply online.
          </p>
        </div>
      </section>

      {/* Step-by-Step Admission Process */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-2 max-w-xl mx-auto">
          <span className="text-sky-700 font-semibold text-xs uppercase tracking-widest">
            Admission Journey
          </span>
          <h2 className="text-3xl font-serif font-bold text-slate-900">
            5 Simple Steps to Enrollment
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {[
            {
              step: '01',
              title: 'Online Application',
              desc: 'Submit the online admission enquiry form with basic details.',
            },
            {
              step: '02',
              title: 'Campus Tour',
              desc: 'Schedule a personalized campus walkthrough and lab tour.',
            },
            {
              step: '03',
              title: 'Entrance Assessment',
              desc: 'Age-appropriate assessment in English and Mathematics.',
            },
            {
              step: '04',
              title: 'Parent Interaction',
              desc: 'Brief meeting with Principal / Admissions Committee.',
            },
            {
              step: '05',
              title: 'Fee & Enrollment',
              desc: 'Document verification and seat confirmation.',
            },
          ].map((s, idx) => (
            <div
              key={idx}
              className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-sm text-center space-y-2 relative"
            >
              <span className="w-10 h-10 rounded-full bg-sky-100 text-sky-800 flex items-center justify-center font-bold font-serif text-sm mx-auto">
                {s.step}
              </span>
              <h3 className="font-bold font-serif text-slate-900 text-sm">{s.title}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Application Form & Requirements Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Form */}
          <div className="lg:col-span-7 bg-white p-8 rounded-3xl border border-slate-200 shadow-xl space-y-6">
            <div className="border-b border-slate-100 pb-4">
              <h2 className="text-2xl font-serif font-bold text-slate-900">
                Online Admission Enquiry & Application
              </h2>
              <p className="text-xs text-slate-500">
                Fill out the form below and our Admissions Desk will get in touch within 24 hours.
              </p>
            </div>

            {submitted ? (
              <div className="p-6 bg-emerald-50 border border-emerald-200 rounded-2xl text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                <h3 className="text-xl font-bold text-emerald-900 font-serif">
                  Application Submitted Successfully!
                </h3>
                <p className="text-xs text-emerald-800 max-w-md mx-auto">
                  Thank you for applying to Peace Academy. Our Admissions Officer will contact you via email and phone with tour scheduling details.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-4 py-2 bg-emerald-700 text-white rounded-xl text-xs font-semibold cursor-pointer"
                >
                  Submit Another Application
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Student's Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.studentName}
                      onChange={(e) => setFormData({ ...formData, studentName: e.target.value })}
                      placeholder="e.g. Leo Sterling"
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-sky-600"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Parent / Guardian Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.parentName}
                      onChange={(e) => setFormData({ ...formData, parentName: e.target.value })}
                      placeholder="e.g. Arthur Sterling"
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-sky-600"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="parent@example.com"
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-sky-600"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+1 (555) 000-0000"
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-sky-600"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Grade Applying For
                    </label>
                    <select
                      value={formData.gradeApplying}
                      onChange={(e) => setFormData({ ...formData, gradeApplying: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-sky-600"
                    >
                      <option>Nursery</option>
                      <option>L.K.G. (Lower Kindergarten)</option>
                      <option>U.K.G. (Upper Kindergarten)</option>
                      <option>Grade 1</option>
                      <option>Grade 2</option>
                      <option>Grade 3</option>
                      <option>Grade 4</option>
                      <option>Grade 5</option>
                      <option>Grade 6</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Previous School Attended
                    </label>
                    <input
                      type="text"
                      value={formData.previousSchool}
                      onChange={(e) => setFormData({ ...formData, previousSchool: e.target.value })}
                      placeholder="e.g. St. Jude International School"
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-sky-600"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Special Message or Questions for Admissions Team
                  </label>
                  <textarea
                    rows={3}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Mention any specific academic interests, sports, or questions..."
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-sky-600"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-gradient-to-r from-sky-700 to-blue-800 hover:from-sky-800 hover:to-blue-900 text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Admission Application</span>
                </button>
              </form>
            )}
          </div>

          {/* Eligibility & Documents Required */}
          <div className="lg:col-span-5 space-y-6">
            {/* Required Documents */}
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-3">
              <div className="flex items-center gap-2 text-sky-800 font-bold font-serif text-lg">
                <FileText className="w-5 h-5 text-sky-700" />
                <h3>Required Documents Checklist</h3>
              </div>
              <ul className="space-y-2 text-xs text-slate-600">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Official Birth Certificate (original copy)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Transfer Certificate (TC) from previous school</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Last 2 Years Academic Report Cards & Transcripts</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>4 Passport-sized Recent Photos of Student</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Immunization & Medical Fitness Record</span>
                </li>
              </ul>
            </div>

            {/* Fee Estimator Calculator */}
            <div className="bg-slate-900 text-white p-6 rounded-3xl border border-slate-800 shadow-md space-y-4">
              <div className="flex items-center gap-2 text-amber-400 font-bold font-serif text-lg">
                <Calculator className="w-5 h-5" />
                <h3>Annual Fee Calculator</h3>
              </div>

              <div className="space-y-3 text-xs">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">
                    Select Grade Level:
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      onClick={() => setCalcGrade('pre-primary')}
                      className={`py-2 px-1 text-center rounded-lg font-semibold cursor-pointer text-[11px] sm:text-xs ${
                        calcGrade === 'pre-primary' ? 'bg-sky-600 text-white' : 'bg-slate-800 text-slate-300'
                      }`}
                    >
                      Pre-Primary (Nursery-UKG)
                    </button>
                    <button
                      onClick={() => setCalcGrade('lower-primary')}
                      className={`py-2 px-1 text-center rounded-lg font-semibold cursor-pointer text-[11px] sm:text-xs ${
                        calcGrade === 'lower-primary' ? 'bg-sky-600 text-white' : 'bg-slate-800 text-slate-300'
                      }`}
                    >
                      Lower Primary (1-3)
                    </button>
                    <button
                      onClick={() => setCalcGrade('upper-primary')}
                      className={`py-2 px-1 text-center rounded-lg font-semibold cursor-pointer text-[11px] sm:text-xs ${
                        calcGrade === 'upper-primary' ? 'bg-sky-600 text-white' : 'bg-slate-800 text-slate-300'
                      }`}
                    >
                      Upper Primary (4-6)
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between p-2.5 bg-slate-800 rounded-xl">
                  <span>Include School Bus Transportation:</span>
                  <input
                    type="checkbox"
                    checked={busTransport}
                    onChange={(e) => setBusTransport(e.target.checked)}
                    className="w-4 h-4 accent-sky-500 cursor-pointer"
                  />
                </div>

                <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-1">
                  <div className="flex justify-between text-slate-400">
                    <span>Base Tuition & Academic Fee:</span>
                    <span className="font-bold text-white">${getTuitionFee()} / yr</span>
                  </div>
                  {busTransport && (
                    <div className="flex justify-between text-slate-400">
                      <span>Annual Bus Transportation:</span>
                      <span className="font-bold text-white">$850 / yr</span>
                    </div>
                  )}
                  <div className="pt-2 border-t border-slate-800 flex justify-between text-sm font-bold">
                    <span className="text-amber-400">Estimated Total Annual Fee:</span>
                    <span className="text-emerald-400">${totalFee} / yr</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
