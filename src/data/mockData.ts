import {
  Notice,
  EventItem,
  ExamSchedule,
  ClassInfo,
  LeadershipMember,
  StudentProfile,
  HomeworkAssignment,
  AttendanceRecord,
  GradeSubject,
} from '../types';

export const INITIAL_NOTICES: Notice[] = [
  {
    id: 'n-101',
    title: 'Admissions Open for Academic Year 2083/2026 (Nursery to Grade 6)',
    category: 'Admission',
    date: 'August 05, 2026',
    isUrgent: true,
    content:
      'Peace Academy (Estd. 2080 B.S.) announces open registration for the upcoming academic session for classes Nursery to Grade 6. Online applications and campus tours can be scheduled through our Admissions portal. Scholarships available for meritorious and needy students.',
    attachmentName: 'Admissions_Prospectus_Nursery_to_6.pdf',
    postedBy: 'Admissions Office',
  },
  {
    id: 'n-102',
    title: 'Schedule for First Terminal Examinations (Nursery to Grade 6)',
    category: 'Examinations',
    date: 'August 02, 2026',
    isUrgent: true,
    content:
      'The First Terminal Examinations for all classes (Nursery to Grade 6) are scheduled from September 10 to September 20, 2026. Detailed subject-wise syllabus and timetable are attached below.',
    attachmentName: 'Terminal_Exam_Schedule_2026.pdf',
    postedBy: 'Examination Cell',
  },
  {
    id: 'n-103',
    title: 'Junior Science & Art Exhibition "Young Innovators 2026"',
    category: 'Academic',
    date: 'July 28, 2026',
    isUrgent: false,
    content:
      'Students from Grades 1 through 6 are invited to showcase creative science experiments, handicrafts, robotics models, and Quranic calligraphy projects on August 25.',
    attachmentName: 'Junior_Expo_Guidelines.pdf',
    postedBy: 'Department of Science & Arts',
  },
  {
    id: 'n-104',
    title: 'Inter-House Sports Meet & Athletics Day (Pre-Primary to Grade 6)',
    category: 'Sports',
    date: 'July 20, 2026',
    isUrgent: false,
    content:
      'Annual Sports Day trials and fun sports activities for Nursery to Grade 6 students will take place at the school grounds this Saturday at 8:30 AM.',
    attachmentName: 'Sports_Meet_Schedule.pdf',
    postedBy: 'Department of Physical Education',
  },
  {
    id: 'n-105',
    title: 'National Holiday & Cultural Program Notice',
    category: 'Holidays',
    date: 'July 15, 2026',
    isUrgent: false,
    content:
      'The academy will organize a special cultural assembly at 8:30 AM. Parents and guardians of Nursery to Grade 6 students are cordially invited.',
    attachmentName: 'Cultural_Program_Details.pdf',
    postedBy: 'Principal Office',
  },
  {
    id: 'n-106',
    title: 'Parent-Teacher Meeting (PTM) for Nursery to Grade 6 on August 18',
    category: 'General',
    date: 'July 10, 2026',
    isUrgent: false,
    content:
      'PTM will be conducted from 9:00 AM to 1:00 PM to discuss individual student progress reports, character building, handwriting, and class performance.',
    attachmentName: 'PTM_Slot_Booking.pdf',
    postedBy: 'Academic Coordinator',
  },
];

export const INITIAL_EVENTS: EventItem[] = [
  {
    id: 'e-1',
    title: 'Annual Peace Academy Science & Robotics Expo 2026',
    category: 'Exhibition',
    date: 'August 25, 2026',
    time: '09:00 AM - 04:00 PM',
    location: 'Main Auditorium & STEM Innovation Hub',
    description:
      'Showcasing student-built autonomous robotics, AI environmental models, renewable energy prototypes, and interactive chemistry demonstrations.',
    image:
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80',
    featured: true,
  },
  {
    id: 'e-2',
    title: 'Peace Academy Inter-House Athletics & Football Tournament',
    category: 'Sports',
    date: 'September 05, 2026',
    time: '08:00 AM - 03:30 PM',
    location: 'Peace Academy Athletics Stadium',
    description:
      'Annual athletic meet featuring track races, high jump, relay, and the grand final of the Inter-House Championship Trophy.',
    image:
      'https://images.unsplash.com/photo-1526232761682-d26e03ac148e?auto=format&fit=crop&w=800&q=80',
    featured: true,
  },
  {
    id: 'e-3',
    title: 'Symphony of Harmony - Annual Music & Cultural Fest',
    category: 'Cultural',
    date: 'September 18, 2026',
    time: '05:00 PM - 08:30 PM',
    location: 'Open Air Amphitheater',
    description:
      'An evening of orchestral performances, traditional dance, drama productions, and choir choir ensembles featuring over 300 talented students.',
    image:
      'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80',
    featured: false,
  },
  {
    id: 'e-4',
    title: 'Global University Career & College Counseling Fair',
    category: 'Workshop',
    date: 'October 02, 2026',
    time: '10:00 AM - 02:00 PM',
    location: 'Library Conference Center',
    description:
      'Representatives from top domestic and international universities conduct one-on-one sessions, scholarship guidance, and application strategy workshops.',
    image:
      'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80',
    featured: false,
  },
];

export const INITIAL_EXAMS: ExamSchedule[] = [
  {
    id: 'ex-1',
    grade: 'Grade 6',
    subject: 'Mathematics & Practical Geometry',
    date: 'September 10, 2026',
    time: '09:00 AM - 11:30 AM',
    room: 'Hall 1 (Block B)',
    totalMarks: 100,
    syllabus: 'Integers, Fractions & Decimals, Unitary Method, Perimeter & Area, Angles and Basic Algebra.',
  },
  {
    id: 'ex-2',
    grade: 'Grade 6',
    subject: 'Science & Environment Studies',
    date: 'September 12, 2026',
    time: '09:00 AM - 11:30 AM',
    room: 'Science Lab A',
    totalMarks: 100,
    syllabus: 'Living Beings, Plants & Animals, Matter & Energy, Earth & Space, Solar System and Ecosystem.',
  },
  {
    id: 'ex-3',
    grade: 'Grade 6',
    subject: 'English Language & Creative Writing',
    date: 'September 14, 2026',
    time: '09:00 AM - 11:30 AM',
    room: 'Hall 2 (Block B)',
    totalMarks: 100,
    syllabus: 'Reading Comprehension, Essay & Letter Writing, Tenses, Parts of Speech, Vocabulary & Story Completion.',
  },
  {
    id: 'ex-4',
    grade: 'Grade 6',
    subject: 'Nepali Language & Grammar',
    date: 'September 16, 2026',
    time: '09:00 AM - 11:30 AM',
    room: 'Hall 1 (Block B)',
    totalMarks: 100,
    syllabus: 'Nepali Sahitya Katha, Byakaran (Shabda Barga, Padabali), Nibandha Rachana, Chithi Lekhan.',
  },
  {
    id: 'ex-5',
    grade: 'Grade 6',
    subject: 'Social Studies & Moral Education',
    date: 'September 18, 2026',
    time: '09:00 AM - 11:30 AM',
    room: 'Hall 2 (Block B)',
    totalMarks: 100,
    syllabus: 'Our Community & Heritage, Good Deeds, Geography of Nepal, Civics, Islamic Ethics and History.',
  },
  {
    id: 'ex-6',
    grade: 'Grade 6',
    subject: 'Computer Studies & IT Practice',
    date: 'September 20, 2026',
    time: '09:00 AM - 11:30 AM',
    room: 'Computer Lab (Ground Floor)',
    totalMarks: 100,
    syllabus: 'Fundamentals of Computers, MS Office / Typing, Internet Safety, Basic Coding Logic and Hardware Components.',
  },
];

export const INITIAL_CLASSES: ClassInfo[] = [
  {
    id: 'c-1',
    grade: 'Nursery & L.K.G (Playgroup & Pre-School)',
    level: 'Pre-Primary',
    sections: ['Nursery-A', 'Nursery-B', 'LKG-A', 'LKG-B'],
    classTeacher: 'Ms. Fatima Begum',
    roomNumber: 'Pre-Primary Wing - Room 101 & 102',
    subjects: ['Rhymes & Storytelling', 'Alphabet & Phonics', 'Arabic & Islamic Duas', 'Fun with Numbers', 'Drawing & Motor Skills', 'Play & Activity'],
    studentsCount: 95,
  },
  {
    id: 'c-2',
    grade: 'U.K.G & Grade 1 (Foundation)',
    level: 'Pre-Primary',
    sections: ['UKG-A', 'UKG-B', '1-A', '1-B'],
    classTeacher: 'Mrs. Sabina Khatun',
    roomNumber: 'Primary Block - Room 103 & 104',
    subjects: ['English Reading & Writing', 'Nepali', 'Basic Mathematics', 'Science & Nature', 'Noorani Qaida & Tajweed', 'Art & Craft', 'Physical Exercise'],
    studentsCount: 110,
  },
  {
    id: 'c-3',
    grade: 'Grades 2 & 3 (Lower Primary)',
    level: 'Primary',
    sections: ['2-A', '2-B', '3-A', '3-B'],
    classTeacher: 'Mr. Tariq Ansari',
    roomNumber: 'Primary Block - Room 201 & 202',
    subjects: ['English', 'Nepali', 'Mathematics', 'General Science', 'Social Studies', 'Quran Recitation & Hifz', 'Computer Basics', 'Moral Values'],
    studentsCount: 125,
  },
  {
    id: 'c-4',
    grade: 'Grades 4 & 5 (Intermediate Primary)',
    level: 'Primary',
    sections: ['4-A', '4-B', '5-A', '5-B'],
    classTeacher: 'Mr. Muhammad Haroon',
    roomNumber: 'Primary Block - Room 203 & 204',
    subjects: ['English Language & Lit', 'Nepali', 'Mathematics', 'Science & Health', 'Social Studies', 'Islamic Studies & Arabic', 'Computer Practical', 'Sports'],
    studentsCount: 130,
  },
  {
    id: 'c-5',
    grade: 'Grade 6 (Upper Primary / Basic Level)',
    level: 'Basic',
    sections: ['6-A', '6-B'],
    classTeacher: 'Mr. Rashid Alam',
    roomNumber: 'Main Block - Room 301 & 302',
    subjects: ['Advanced English', 'Nepali Sahitya', 'Mathematics & Geometry', 'General Science', 'Social & Civic Studies', 'Quran & Deenyat', 'Computer Science', 'Physical Education'],
    studentsCount: 70,
  },
];

export const LEADERSHIP_TEAM: LeadershipMember[] = [
  {
    id: 'lead-1',
    name: 'Moulana / Chairman',
    role: 'Founder & Chairman',
    qualification: 'Educational Leadership & Islamic Studies',
    image:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
    bio: 'Established Peace Academy in 2080 B.S. at Harinagar-2, Sunsari with the noble vision of offering holistic Islamic values and modern education from Nursery to Grade 6.',
    message:
      'Our aim is to build a strong foundation of knowledge, morality, and discipline in young learners. At Peace Academy, we blend academic excellence with authentic Islamic tarbiyah to nurture compassionate future leaders.',
  },
  {
    id: 'lead-2',
    name: 'Mrs. Margaret Sterling',
    role: 'Principal & Head Administrator',
    qualification: 'M.Ed. & 15+ Years in Child Education',
    image:
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80',
    bio: 'Oversees foundational curriculum execution, teacher mentoring, smart classroom methods, and student welfare across Nursery to Grade 6.',
    message:
      'Our school environment fosters joyful curiosity, character resilience, and high academic standards in every child.',
  },
  {
    id: 'lead-3',
    name: 'Prof. Jonathan Wright',
    role: 'Academic Coordinator & IT In-Charge',
    qualification: 'M.Sc. & IT Specialist',
    image:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80',
    bio: 'Leads our activity-based learning modules, audio-visual smart classes, and interactive STEM demonstrations for primary students.',
  },
  {
    id: 'lead-4',
    name: 'Dr. Sophia Williams',
    role: 'Head of Student Welfare & Tarbiyah',
    qualification: 'Child Psychology & Early Education Specialist',
    image:
      'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80',
    bio: 'Ensures a caring, positive, and inclusive learning atmosphere for all students from Nursery through Grade 6.',
  },
];

export const MOCK_STUDENT: StudentProfile = {
  id: 'st-1042',
  name: 'Ethan Vance',
  rollNo: '2083-PA-1042',
  grade: 'Grade 6',
  section: 'Section A',
  dob: '12 March 2014',
  bloodGroup: 'O+',
  guardianName: 'Arthur & Evelyn Vance',
  guardianPhone: '+977 981-0434490',
  avatar:
    'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=400&q=80',
  attendancePercentage: 96.4,
  gpa: 3.88,
  rank: '2nd in Class',
  feesPaid: true,
  pendingFeeAmount: 0,
};

export const MOCK_HOMEWORK: HomeworkAssignment[] = [
  {
    id: 'hw-1',
    subject: 'Mathematics',
    title: 'Quadratic Equations Exercise 4.2 & Word Problems',
    dueDate: 'August 12, 2026',
    status: 'Pending',
  },
  {
    id: 'hw-2',
    subject: 'Physics',
    title: 'Optics Lab Report & Ray Diagrams Submission',
    dueDate: 'August 10, 2026',
    status: 'Submitted',
  },
  {
    id: 'hw-3',
    subject: 'English Lit',
    title: 'Character Analysis Essay on Julius Caesar (800 words)',
    dueDate: 'August 08, 2026',
    status: 'Graded',
    marksObtained: '95/100 (A+)',
  },
  {
    id: 'hw-4',
    subject: 'Computer Science',
    title: 'Python Sorting Algorithm Implementation & SQLite queries',
    dueDate: 'August 14, 2026',
    status: 'Pending',
  },
];

export const MOCK_ATTENDANCE: AttendanceRecord[] = [
  { month: 'April 2026', presentDays: 22, totalDays: 22, percentage: 100 },
  { month: 'May 2026', presentDays: 20, totalDays: 21, percentage: 95.2 },
  { month: 'June 2026', presentDays: 24, totalDays: 25, percentage: 96.0 },
  { month: 'July 2026', presentDays: 21, totalDays: 22, percentage: 95.5 },
];

export const MOCK_GRADES: GradeSubject[] = [
  { subject: 'Mathematics & Calculus', midTermScore: 94, finalScore: 96, grade: 'A+', teacher: 'Mr. David Vance' },
  { subject: 'Physics & Optics', midTermScore: 91, finalScore: 93, grade: 'A', teacher: 'Prof. J. Wright' },
  { subject: 'Chemistry', midTermScore: 88, finalScore: 90, grade: 'A', teacher: 'Dr. S. Thorne' },
  { subject: 'English Language', midTermScore: 95, finalScore: 97, grade: 'A+', teacher: 'Mrs. R. Miller' },
  { subject: 'Computer Science', midTermScore: 98, finalScore: 99, grade: 'A+', teacher: 'Mr. A. Ray' },
  { subject: 'Social Studies & World History', midTermScore: 89, finalScore: 91, grade: 'A', teacher: 'Ms. C. Davis' },
];
