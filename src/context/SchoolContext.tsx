import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  PageId,
  Language,
  Notice,
  EventItem,
  AdmissionEnquiry,
  ContactMessage,
  StudentProfile,
  HomeworkAssignment,
} from '../types';
import {
  INITIAL_NOTICES,
  INITIAL_EVENTS,
  MOCK_STUDENT,
  MOCK_HOMEWORK,
} from '../data/mockData';
import { LANGUAGES, TRANSLATIONS, LanguageOption } from '../utils/translations';

interface SchoolContextType {
  currentPage: PageId;
  setCurrentPage: (page: PageId) => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  currentLangOption: LanguageOption;
  notices: Notice[];
  addNotice: (notice: Omit<Notice, 'id'>) => void;
  deleteNotice: (id: string) => void;
  events: EventItem[];
  addEvent: (event: Omit<EventItem, 'id'>) => void;
  deleteEvent: (id: string) => void;
  admissionEnquiries: AdmissionEnquiry[];
  submitAdmissionEnquiry: (enquiry: Omit<AdmissionEnquiry, 'id' | 'submittedAt' | 'status'>) => void;
  contactMessages: ContactMessage[];
  submitContactMessage: (msg: Omit<ContactMessage, 'id' | 'submittedAt'>) => void;
  student: StudentProfile;
  homeworkList: HomeworkAssignment[];
  toggleHomeworkStatus: (id: string) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  activeNoticeFilter: string;
  setActiveNoticeFilter: (cat: string) => void;
  quickToast: string | null;
  showToast: (msg: string) => void;
}

const SchoolContext = createContext<SchoolContextType | undefined>(undefined);

export const SchoolProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentPage, setCurrentPageState] = useState<PageId>('home');
  const [quickToast, setQuickToast] = useState<string | null>(null);

  const [language, setLanguageState] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem('pa_language');
      return (saved as Language) || 'en';
    } catch {
      return 'en';
    }
  });

  const currentLangOption =
    LANGUAGES.find((l) => l.code === language) || LANGUAGES[0];

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('pa_language', lang);
    const opt = LANGUAGES.find((l) => l.code === lang);
    document.documentElement.dir = opt?.dir || 'ltr';
    document.documentElement.lang = lang;
  };

  useEffect(() => {
    const opt = LANGUAGES.find((l) => l.code === language);
    document.documentElement.dir = opt?.dir || 'ltr';
    document.documentElement.lang = language;
  }, [language]);

  const t = (key: string): string => {
    if (!key) return '';
    const dict = TRANSLATIONS[language] || TRANSLATIONS.en;
    if (dict[key]) return dict[key];

    // If key not directly present, check if key matches any English dictionary value or key
    if (language !== 'en') {
      const enEntries = Object.entries(TRANSLATIONS.en);
      const matched = enEntries.find(
        ([k, val]) =>
          val.trim().toLowerCase() === key.trim().toLowerCase() ||
          k.toLowerCase() === key.toLowerCase()
      );
      if (matched && dict[matched[0]]) {
        return dict[matched[0]];
      }
    }

    return TRANSLATIONS.en[key] || key;
  };

  const showToast = (msg: string) => {
    setQuickToast(msg);
    setTimeout(() => {
      setQuickToast(null);
    }, 4000);
  };

  const setCurrentPage = (page: PageId) => {
    setCurrentPageState(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // State with LocalStorage persistence
  const [notices, setNotices] = useState<Notice[]>(() => {
    try {
      const saved = localStorage.getItem('pa_notices');
      return saved ? JSON.parse(saved) : INITIAL_NOTICES;
    } catch {
      return INITIAL_NOTICES;
    }
  });

  const [events, setEvents] = useState<EventItem[]>(() => {
    try {
      const saved = localStorage.getItem('pa_events');
      return saved ? JSON.parse(saved) : INITIAL_EVENTS;
    } catch {
      return INITIAL_EVENTS;
    }
  });

  const [admissionEnquiries, setAdmissionEnquiries] = useState<AdmissionEnquiry[]>(() => {
    try {
      const saved = localStorage.getItem('pa_admissions');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [contactMessages, setContactMessages] = useState<ContactMessage[]>(() => {
    try {
      const saved = localStorage.getItem('pa_contacts');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [homeworkList, setHomeworkList] = useState<HomeworkAssignment[]>(MOCK_HOMEWORK);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeNoticeFilter, setActiveNoticeFilter] = useState<string>('All');

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem('pa_notices', JSON.stringify(notices));
  }, [notices]);

  useEffect(() => {
    localStorage.setItem('pa_events', JSON.stringify(events));
  }, [events]);

  useEffect(() => {
    localStorage.setItem('pa_admissions', JSON.stringify(admissionEnquiries));
  }, [admissionEnquiries]);

  useEffect(() => {
    localStorage.setItem('pa_contacts', JSON.stringify(contactMessages));
  }, [contactMessages]);

  const addNotice = (newNoticeData: Omit<Notice, 'id'>) => {
    const newNotice: Notice = {
      ...newNoticeData,
      id: `n-${Date.now()}`,
    };
    setNotices((prev) => [newNotice, ...prev]);
    showToast(`Notice "${newNotice.title}" published successfully!`);
  };

  const deleteNotice = (id: string) => {
    setNotices((prev) => prev.filter((n) => n.id !== id));
    showToast('Notice deleted successfully.');
  };

  const addEvent = (newEventData: Omit<EventItem, 'id'>) => {
    const newEv: EventItem = {
      ...newEventData,
      id: `e-${Date.now()}`,
    };
    setEvents((prev) => [newEv, ...prev]);
    showToast(`Event "${newEv.title}" created successfully!`);
  };

  const deleteEvent = (id: string) => {
    setEvents((prev) => prev.filter((e) => e.id !== id));
    showToast('Event removed.');
  };

  const submitAdmissionEnquiry = (
    data: Omit<AdmissionEnquiry, 'id' | 'submittedAt' | 'status'>
  ) => {
    const enquiry: AdmissionEnquiry = {
      ...data,
      id: `adm-${Date.now()}`,
      submittedAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
      status: 'Pending',
    };
    setAdmissionEnquiries((prev) => [enquiry, ...prev]);
    showToast('Admission Enquiry submitted! Our team will contact you shortly.');
  };

  const submitContactMessage = (data: Omit<ContactMessage, 'id' | 'submittedAt'>) => {
    const msg: ContactMessage = {
      ...data,
      id: `cnt-${Date.now()}`,
      submittedAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
    };
    setContactMessages((prev) => [msg, ...prev]);
    showToast('Thank you! Your message has been sent to Peace Academy office.');
  };

  const toggleHomeworkStatus = (id: string) => {
    setHomeworkList((prev) =>
      prev.map((hw) => {
        if (hw.id === id) {
          const nextStatus = hw.status === 'Pending' ? 'Submitted' : 'Pending';
          return { ...hw, status: nextStatus };
        }
        return hw;
      })
    );
    showToast('Homework assignment status updated!');
  };

  return (
    <SchoolContext.Provider
      value={{
        currentPage,
        setCurrentPage,
        language,
        setLanguage,
        t,
        currentLangOption,
        notices,
        addNotice,
        deleteNotice,
        events,
        addEvent,
        deleteEvent,
        admissionEnquiries,
        submitAdmissionEnquiry,
        contactMessages,
        submitContactMessage,
        student: MOCK_STUDENT,
        homeworkList,
        toggleHomeworkStatus,
        searchQuery,
        setSearchQuery,
        activeNoticeFilter,
        setActiveNoticeFilter,
        quickToast,
        showToast,
      }}
    >
      {children}
    </SchoolContext.Provider>
  );
};

export const useSchool = () => {
  const context = useContext(SchoolContext);
  if (!context) {
    throw new Error('useSchool must be used within a SchoolProvider');
  }
  return context;
};
