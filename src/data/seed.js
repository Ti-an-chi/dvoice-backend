// data/seed.js

const fixedId = (number) =>
  `00000000-0000-4000-8000-${String(number).padStart(12, '0')}`;

// Parent table: faculties
export const MOCK_FACULTIES = [
  { id: fixedId(1), name: 'Science' },
  { id: fixedId(2), name: 'Engineering' },
  { id: fixedId(3), name: 'Arts' },
  { id: fixedId(4), name: 'Social Sciences' },
  { id: fixedId(5), name: 'Health Sciences' },
  { id: fixedId(6), name: 'Law' }
];

const getFacultyId = (facultyName) => {
  const faculty = MOCK_FACULTIES.find((f) => f.name === facultyName);
  if (!faculty) throw new Error(`Unknown faculty: ${facultyName}`);
  return faculty.id;
};

// Raw data with all accidental spacing typos fixed (e.g., 'Scie nce' -> 'Science')
const RAW_MOCK_RESOURCES = [
  { title: 'Calculus II Past Questions 2024', code: 'MTH 201', courseTitle: 'Calculus II', type: 'Past question', format: 'PDF', faculty: 'Science', level: '200', contributor: 'Dr. Adebayo', date: '2024-10-15', downloads: 342, description: 'Comprehensive past questions from 2019-2024 with detailed solutions.', contributorNote: 'Compiled by the Mathematics Department.' },
  { title: 'Data Structures — Week 4 Notes', code: 'CSC 205', courseTitle: 'Data Structures', type: 'Lecture note', format: 'PDF', faculty: 'Science', level: '200', contributor: 'Prof. Okafor', date: '2024-10-14', downloads: 189 },
  { title: 'General Chemistry Summary', code: 'CHM 101', courseTitle: 'General Chemistry', type: 'Summary / study guide', format: 'PDF', faculty: 'Science', level: '100', contributor: 'Student Union', date: '2024-10-13', downloads: 567 },
  { title: 'Mechanics — Lecture 7 Slides', code: 'PHY 111', courseTitle: 'Mechanics', type: 'Slide / presentation', format: 'PPTX', faculty: 'Science', level: '100', contributor: 'Dr. Ibrahim', date: '2024-10-12', downloads: 98 },
  { title: 'Programming Fundamentals Past Questions', code: 'CSC 101', courseTitle: 'Intro to Programming', type: 'Past question', format: 'PDF', faculty: 'Science', level: '100', contributor: 'Dept. of CS', date: '2024-10-11', downloads: 723 },
  { title: 'Organic Chemistry Lecture Notes', code: 'CHM 201', courseTitle: 'Organic Chemistry', type: 'Lecture note', format: 'PDF', faculty: 'Science', level: '200', contributor: 'Dr. Adeyemi', date: '2024-10-10', downloads: 234 },
  { title: 'Linear Algebra Study Guide', code: 'MTH 102', courseTitle: 'Linear Algebra', type: 'Summary / study guide', format: 'PDF', faculty: 'Science', level: '100', contributor: 'Math Society', date: '2024-10-09', downloads: 412 },
  { title: 'Thermodynamics Past Questions 2023', code: 'PHY 201', courseTitle: 'Thermodynamics', type: 'Past question', format: 'PDF', faculty: 'Science', level: '200', contributor: 'Physics Dept', date: '2024-10-08', downloads: 287 },
  { title: 'Cell Biology Textbook Chapter 5', code: 'BIO 111', courseTitle: 'Cell Biology', type: 'Textbook / reference', format: 'PDF', faculty: 'Science', level: '100', contributor: 'Library', date: '2024-10-07', downloads: 156 },
  { title: 'Circuit Analysis Lecture Slides', code: 'ENG 201', courseTitle: 'Circuit Analysis', type: 'Slide / presentation', format: 'PPTX', faculty: 'Engineering', level: '200', contributor: 'Prof. Balogun', date: '2024-10-06', downloads: 134 },
  { title: 'Engineering Mathematics Past Questions', code: 'MTH 301', courseTitle: 'Engineering Mathematics', type: 'Past question', format: 'PDF', faculty: 'Engineering', level: '300', contributor: 'Eng. Society', date: '2024-10-05', downloads: 198 },
  { title: 'Fluid Mechanics Notes', code: 'ENG 205', courseTitle: 'Fluid Mechanics', type: 'Lecture note', format: 'PDF', faculty: 'Engineering', level: '200', contributor: 'Dr. Ogunleye', date: '2024-10-04', downloads: 167 },
  { title: 'Introduction to Philosophy Study Guide', code: 'PHI 101', courseTitle: 'Intro to Philosophy', type: 'Summary / study guide', format: 'PDF', faculty: 'Arts', level: '100', contributor: 'Philosophy Dept', date: '2024-10-03', downloads: 89 },
  { title: 'Nigerian History Past Questions', code: 'HIS 201', courseTitle: 'Nigerian History', type: 'Past question', format: 'PDF', faculty: 'Arts', level: '200', contributor: 'History Union', date: '2024-10-02', downloads: 234 },
  { title: 'English Literature Lecture Notes', code: 'ENG 102', courseTitle: 'English Literature', type: 'Lecture note', format: 'PDF', faculty: 'Arts', level: '100', contributor: 'Dr. Akinwale', date: '2024-10-01', downloads: 145 },
  { title: 'Principles of Economics Summary', code: 'ECO 101', courseTitle: 'Principles of Economics', type: 'Summary / study guide', format: 'PDF', faculty: 'Social Sciences', level: '100', contributor: 'Econ Society', date: '2024-09-30', downloads: 378 },
  { title: 'Microeconomics Past Questions 2024', code: 'ECO 201', courseTitle: 'Microeconomics', type: 'Past question', format: 'PDF', faculty: 'Social Sciences', level: '200', contributor: 'Dept. of Economics', date: '2024-09-29', downloads: 267 },
  { title: 'Introduction to Psychology Lecture Slides', code: 'PSY 101', courseTitle: 'Intro to Psychology', type: 'Slide / presentation', format: 'PPTX', faculty: 'Social Sciences', level: '100', contributor: 'Dr. Nwosu', date: '2024-09-28', downloads: 189 },
  { title: 'Anatomy Textbook Chapter 3', code: 'ANA 101', courseTitle: 'Human Anatomy', type: 'Textbook / reference', format: 'PDF', faculty: 'Health Sciences', level: '100', contributor: 'Medical Library', date: '2024-09-27', downloads: 456 },
  { title: 'Physiology Past Questions', code: 'PHY 102', courseTitle: 'Human Physiology', type: 'Past question', format: 'PDF', faculty: 'Health Sciences', level: '100', contributor: 'Med Society', date: '2024-09-26', downloads: 312 },
  { title: 'Constitutional Law Lecture Notes', code: 'LAW 201', courseTitle: 'Constitutional Law', type: 'Lecture note', format: 'PDF', faculty: 'Law', level: '200', contributor: 'Prof. Adekunle', date: '2024-09-25', downloads: 234 },
  { title: 'Criminal Law Past Questions 2023', code: 'LAW 301', courseTitle: 'Criminal Law', type: 'Past question', format: 'PDF', faculty: 'Law', level: '300', contributor: 'Law Union', date: '2024-09-24', downloads: 289 },
  { title: 'Legal Methods Study Guide', code: 'LAW 101', courseTitle: 'Legal Methods', type: 'Summary / study guide', format: 'PDF', faculty: 'Law', level: '100', contributor: 'Law Society', date: '2024-09-23', downloads: 178 },
  { title: 'Biochemistry Lecture Slides', code: 'BCH 201', courseTitle: 'Biochemistry', type: 'Slide / presentation', format: 'PPTX', faculty: 'Science', level: '200', contributor: 'Dr. Olayinka', date: '2024-09-22', downloads: 145 },
  { title: 'Computer Networks Past Questions', code: 'CSC 305', courseTitle: 'Computer Networks', type: 'Past question', format: 'PDF', faculty: 'Science', level: '300', contributor: 'CS Dept', date: '2024-09-21', downloads: 267 },
  { title: 'Database Systems Lecture Notes', code: 'CSC 301', courseTitle: 'Database Systems', type: 'Lecture note', format: 'PDF', faculty: 'Science', level: '300', contributor: 'Prof. Adeyemo', date: '2024-09-20', downloads: 198 },
  { title: 'Software Engineering Summary', code: 'CSC 401', courseTitle: 'Software Engineering', type: 'Summary / study guide', format: 'PDF', faculty: 'Science', level: '400', contributor: 'SE Society', date: '2024-09-19', downloads: 156 },
  { title: 'Digital Electronics Textbook', code: 'ENG 105', courseTitle: 'Digital Electronics', type: 'Textbook / reference', format: 'PDF', faculty: 'Engineering', level: '100', contributor: 'Eng Library', date: '2024-09-18', downloads: 234 },
  { title: 'Structural Analysis Past Questions', code: 'ENG 301', courseTitle: 'Structural Analysis', type: 'Past question', format: 'PDF', faculty: 'Engineering', level: '300', contributor: 'Civil Eng Dept', date: '2024-09-17', downloads: 189 },
  { title: 'Political Science Lecture Slides', code: 'POL 101', courseTitle: 'Intro to Political Science', type: 'Slide / presentation', format: 'PPTX', faculty: 'Social Sciences', level: '100', contributor: 'Dr. Bello', date: '2024-09-16', downloads: 123 }
];

// These IDs are deterministic, so the seeded resource-to-faculty links remain stable.
export const MOCK_RESOURCES = RAW_MOCK_RESOURCES.map((item, index) => ({
  id: fixedId(index + 7),
  facultyId: getFacultyId(item.faculty),
  ...item
}));

export const MOCK_GROUPS = [
  { id: fixedId(37), name: 'Igbo Students Association', description: 'General body for Igbo students across all faculties.', whatsapp: 'https://chat.whatsapp.com/xxxx', external: null },
  { id: fixedId(38), name: 'Yoruba Students Union', description: 'Cultural, academic, and welfare support to Yoruba students.', whatsapp: null, external: 'https://ysu.example.edu.ng' },
  { id: fixedId(39), name: 'Hausa Students Society', description: null, whatsapp: 'https://chat.whatsapp.com/yyyy', external: null },
  { id: fixedId(40), name: 'NAOSS', description: 'National Association of Ondo Student Society', whatsapp: 'https://chat.whatsapp.com/zzz', external: null }
];

export const FILTER_OPTIONS = {
  faculty: ['Science', 'Engineering', 'Arts', 'Social Sciences', 'Health Sciences', 'Law'],
  level: ['100', '200', '300', '400'],
  type: ['Past question', 'Lecture note', 'Summary / study guide', 'Textbook / reference', 'Slide / presentation'],
  format: ['PDF', 'PPTX', 'DOCX']
};

export const MOCK_USER = {
  id: fixedId(41),
  name: 'Imtiaz',
  email: 'imtiaz@student.edu.ng',
  faculty: 'Science',
  level: '200',
  joinedAt: '2024-09-01'
};

export const MOCK_NEWS = [
  {
    id: fixedId(42),
    headline: 'Faculty of Science opens new computer lab',
    excerpt: 'The new lab adds 60 workstations and will be available to 200- and 300-level students from next week.',
    date: '2026-10-16',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80',
    imageAlt: 'Computer circuit board and electronic components',
    source: null,
    body: [
      'The Faculty of Science has opened a new computer laboratory in its main building, adding 60 workstations for student use.',
      'Access will initially be restricted to 200- and 300-level students for the first two weeks, after which the facility will open to students across all levels. Students should contact their department for access arrangements.',
      'The laboratory is expected to support practical classes, research, and independent learning throughout the academic session.'
    ]
  },
  {
    id: fixedId(43),
    headline: 'First semester examination timetable released',
    excerpt: 'Students are advised to check their departmental schedules and resolve registration issues before examinations begin.',
    date: '2026-10-14',
    image: null,
    imageAlt: '',
    source: null,
    body: [
      'The first semester examination timetable has been released, giving students an opportunity to plan their revision and prepare for the examination period.',
      'Students should confirm their course registrations and verify the dates, times, and venues of their examinations with their respective departments.',
      'Anyone who notices a discrepancy in their registration or examination details should contact the appropriate departmental office as soon as possible.'
    ]
  },
  {
    id: fixedId(44),
    headline: 'A note on the new student support fund',
    excerpt: 'Applications for the proposed student support fund are expected to open next month. Here is what students should know.',
    date: '2026-10-12',
    image: null,
    imageAlt: '',
    source: 'Office of the Founder',
    body: [
      'Access to educational opportunities should not be limited by a student’s inability to afford essential academic needs. The proposed student support fund is intended to help address some of these challenges.',
      'The initiative is being developed to support eligible students who need assistance with essential educational expenses. Further details about eligibility, application requirements, and the selection process will be communicated when available.',
      'Students are encouraged to follow official D’voice updates for announcements concerning the initiative.'
    ]
  },
  {
    id: fixedId(45),
    headline: 'Students encouraged to explore available learning resources',
    excerpt: 'From lecture materials to presentations and study guides, students can make better use of available academic resources.',
    date: '2026-10-10',
    image: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=800&q=80',
    imageAlt: 'Shelves of books in a library',
    source: null,
    body: [
      'Finding useful academic materials can make a significant difference when preparing for tests, assignments, and examinations.',
      'Students are encouraged to organise their lecture notes, consult recommended textbooks, and share relevant study resources with coursemates. Materials should be checked for accuracy and relevance before they are used for academic work.',
      'D’voice aims to make useful educational resources easier to discover by bringing relevant materials and student-focused updates together in one place.'
    ]
  },
  {
    id: fixedId(46),
    headline: 'Campus associations: a guide for new students',
    excerpt: 'Discover how indigenous and student associations can help you build connections and find a sense of belonging on campus.',
    date: '2026-10-08',
    image: null,
    imageAlt: '',
    source: null,
    body: [
      'University life extends beyond lectures and examinations. Student associations provide opportunities to meet people, learn about different communities, and participate in social and cultural activities.',
      'New students should take time to understand the associations available to them, including their membership requirements, activities, and leadership structures.',
      'Before joining an organisation, confirm its details through recognised members or official communication channels. Participation should complement, rather than interfere with, academic responsibilities.'
    ]
  },
  {
    id: fixedId(47),
    headline: 'Five practical ways to prepare for examination season',
    excerpt: 'A realistic revision timetable, consistent practice, and adequate rest can help you approach examinations with greater confidence.',
    date: '2026-10-06',
    image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&q=80',
    imageAlt: 'Study notes and writing materials on a desk',
    source: null,
    body: [
      'Examination preparation becomes easier when students start early and break large topics into manageable tasks.',
      'Begin by listing your courses and identifying the topics that require the most attention. Set realistic daily study targets, practise past questions where available, and ask lecturers or coursemates for clarification when necessary.',
      'Avoid relying entirely on last-minute reading. Short breaks, adequate sleep, and a consistent routine can help you maintain concentration throughout the examination period.',
      'Most importantly, adjust your plan as you progress. A useful study timetable is one you can actually follow.'
    ]
  },
  {
    id: fixedId(48),
    headline: 'D’voice expands its student information initiative',
    excerpt: 'The platform is working towards making campus information, educational materials, and student opportunities easier to find.',
    date: '2026-10-04',
    image: null,
    imageAlt: '',
    source: 'Office of the Founder',
    body: [
      'Students often have to search through multiple groups and channels to find useful academic information and campus updates. D’voice is being developed to make that experience more organised.',
      'The initiative brings together student-focused news, educational resources, campus information, and opportunities for students to connect with relevant communities.',
      'As the platform develops, student feedback will help identify the resources and features that deserve priority. Students are encouraged to share constructive suggestions through the available official channels.'
    ]
  },
  {
    id: fixedId(49),
    headline: 'New week, new opportunities to learn and connect',
    excerpt: 'Explore useful resources, keep up with campus updates, and take one practical step towards your academic goals this week.',
    date: '2026-10-01',
    image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&q=80',
    imageAlt: 'University students studying together',
    source: null,
    body: [
      'A productive academic session is built through consistent effort, useful connections, and a willingness to learn beyond the classroom.',
      'This week, consider reviewing a difficult topic, organising your notes, checking for upcoming academic opportunities, or reaching out to a coursemate to discuss a challenging subject.',
      'Small, consistent actions can make academic responsibilities easier to manage over time. Stay informed, make use of available resources, and look for opportunities to grow both academically and personally.'
    ]
  }
];

// --- Async Mock Fetch Functions (Unchanged, but now returning UUID strings) ---

export async function fetchResources() {
  return new Promise(resolve => {
    setTimeout(() => resolve([...MOCK_RESOURCES]), 300);
  });
}

export async function fetchResourceById(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const resource = MOCK_RESOURCES.find(r => r.id === id);
      if (resource) {
        resolve({ ...resource });
      } else {
        reject(new Error('Resource not found'));
      }
    }, 300);
  });
}

export async function fetchUser(savedResources = []) {
  return new Promise(resolve => {
    setTimeout(() => resolve({
      ...MOCK_USER,
      savedCount: savedResources.length
    }), 200);
  });
}

export async function updateUser(updates) {
  return new Promise(resolve => {
    setTimeout(() => {
      Object.assign(MOCK_USER, updates);
      resolve({ ...MOCK_USER });
    }, 300);
  });
}

export async function fetchGroups() {
  return new Promise(resolve => {
    setTimeout(() => resolve([...MOCK_GROUPS]), 300);
  });
}

export async function fetchNews() {
  return new Promise(resolve => setTimeout(() => resolve([...MOCK_NEWS]), 300));
}

export async function fetchNewsById(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const item = MOCK_NEWS.find(n => n.id === id);
      item ? resolve({ ...item }) : reject(new Error('Not found'));
    }, 300);
  });
}