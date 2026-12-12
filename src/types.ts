export type PageId =
  | 'home'
  | 'about'
  | 'academics'
  | 'admissions'
  | 'founder'
  | 'classes'
  | 'events'
  | 'notice-board'
  | 'contact'
  | 'dashboard'
  | 'admin';

export type Language = 'en' | 'hi' | 'ne' | 'ur' | 'ar';

export interface Notice {
  id: string;
  title: string;
  category: 'Academic' | 'Admission' | 'Sports' | 'Holidays' | 'Examinations' | 'General';
  date: string;
  isUrgent?: boolean;
  content: string;
  attachmentName?: string;
  postedBy?: string;
}

export interface EventItem {
  id: string;
  title: string;
  category: 'Sports' | 'Academic' | 'Cultural' | 'Workshop' | 'Exhibition';
  date: string;
  time: string;
  location: string;
  description: string;
  image: string;
  featured?: boolean;
}

export interface ExamSchedule {
  id: string;
  grade: string;
  subject: string;
  date: string;
  time: string;
  room: string;
  totalMarks: number;
  syllabus: string;
}

export interface ClassInfo {
  id: string;
  grade: string;
  level: 'Pre-Primary' | 'Primary' | 'Basic' | string;
  sections: string[];
  classTeacher: string;
  roomNumber: string;
  subjects: string[];
  studentsCount: number;
}

export interface LeadershipMember {
  id: string;
  name: string;
  role: string;
  qualification: string;
  image: string;
  bio: string;
  message?: string;
}

export interface AdmissionEnquiry {
  id: string;
  studentName: string;
  parentName: string;
  email: string;
  phone: string;
  gradeApplying: string;
  previousSchool: string;
  message: string;
  submittedAt: string;
  status: 'Pending' | 'Reviewed' | 'Contacted';
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone: string;
  department: string;
  subject: string;
  message: string;
  submittedAt: string;
}

export interface StudentProfile {
  id: string;
  name: string;
  rollNo: string;
  grade: string;
  section: string;
  dob: string;
  bloodGroup: string;
  guardianName: string;
  guardianPhone: string;
  avatar: string;
  attendancePercentage: number;
  gpa: number;
  rank: string;
  feesPaid: boolean;
  pendingFeeAmount: number;
}

export interface HomeworkAssignment {
  id: string;
  subject: string;
  title: string;
  dueDate: string;
  status: 'Pending' | 'Submitted' | 'Graded';
  marksObtained?: string;
}

export interface AttendanceRecord {
  month: string;
  presentDays: number;
  totalDays: number;
  percentage: number;
}

export interface GradeSubject {
  subject: string;
  midTermScore: number;
  finalScore: number;
  grade: string;
  teacher: string;
}
