export interface ExamDate {
  event: string;
  date: string;
}

export interface Exam {
  id: string;
  slug: string;
  name: string;
  fullName: string;
  conductingBody: string;
  level: 'State' | 'National';
  category: string;
  mode: string;
  frequency: string;
  description: string;
  eligibility: string;
  pattern: string[];
  dates: ExamDate[];
  officialWebsite: string;
  coachingCourseId?: string;
}

export const examsData: Exam[] = [
  {
    id: 'e1',
    slug: 'tg-eapcet',
    name: 'TG EAPCET',
    fullName: 'Telangana Engineering, Agriculture & Pharmacy Common Entrance Test',
    conductingBody: 'JNTU Hyderabad on behalf of TGCHE',
    level: 'State',
    category: 'Engineering, Agriculture & Pharmacy',
    mode: 'Computer Based Test (CBT)',
    frequency: 'Once a year',
    description:
      'TG EAPCET (formerly TS EAMCET) is the state-level entrance exam for B.Tech, B.Pharmacy, Pharm.D, B.Sc Agriculture, and allied courses across Telangana.',
    eligibility:
      'Passed or appearing for Intermediate (10+2) with MPC or BiPC from TGBIE or equivalent.',
    pattern: [
      'Total Questions: 160 (Objective Type)',
      'Duration: 180 Minutes',
      'Mathematics / Biology: 80 Marks',
      'Physics: 40 Marks',
      'Chemistry: 40 Marks',
      'No Negative Marking',
    ],
    dates: [
      { event: 'Notification & Applications', date: 'Check official portal' },
      { event: 'Examination Window', date: 'Annual (April–May)' },
      { event: 'Counselling & Web Options', date: 'Post results' },
    ],
    officialWebsite: 'https://eapcet.tgche.ac.in/',
    coachingCourseId: 'eapcet',
  },
  {
    id: 'e2',
    slug: 'ap-eapcet',
    name: 'AP EAPCET',
    fullName: 'Andhra Pradesh Engineering, Agriculture and Pharmacy Common Entrance Test',
    conductingBody: 'JNTU on behalf of APSCHE',
    level: 'State',
    category: 'Engineering, Agriculture & Pharmacy',
    mode: 'Computer Based Test (CBT)',
    frequency: 'Once a year',
    description:
      'AP EAPCET is conducted for admission into engineering, agriculture, and pharmacy programs in university and private colleges across Andhra Pradesh.',
    eligibility:
      'Passed or appearing in 10+2 with MPC or BiPC from Board of Intermediate Education, AP or equivalent.',
    pattern: [
      'Total Questions: 160 (Multiple Choice)',
      'Duration: 3 Hours',
      'Maths / Botany + Zoology: 80 Marks',
      'Physics: 40 Marks',
      'Chemistry: 40 Marks',
    ],
    dates: [
      { event: 'Notification & Applications', date: 'Check official portal' },
      { event: 'Examination Window', date: 'Annual (May)' },
    ],
    officialWebsite: 'https://cets.apsche.ap.gov.in/EAPCET',
    coachingCourseId: 'eapcet',
  },
  {
    id: 'e3',
    slug: 'neet-ug',
    name: 'NEET UG',
    fullName: 'National Eligibility cum Entrance Test (Undergraduate)',
    conductingBody: 'National Testing Agency (NTA)',
    level: 'National',
    category: 'Medical & Allied Health',
    mode: 'Pen & Paper (OMR)',
    frequency: 'Once a year',
    description:
      'National entrance exam for MBBS, BDS, BAMS, BHMS, BUMS, and allied healthcare seats across government and private medical colleges in India.',
    eligibility: 'Passed or appearing in 10+2 with Physics, Chemistry, Biology/Biotechnology & English.',
    pattern: [
      'Biology (Botany & Zoology), Physics & Chemistry',
      'NCERT Class 11 & 12 syllabus aligned',
      'Negative marking applies for incorrect responses',
    ],
    dates: [
      { event: 'Applications & Exam Date', date: 'Check NTA NEET portal' },
      { event: 'Counselling (AIQ & State)', date: 'Post results' },
    ],
    officialWebsite: 'https://neet.nta.nic.in/',
    coachingCourseId: 'neet',
  },
  {
    id: 'e4',
    slug: 'polycet',
    name: 'POLYCET (TG & AP)',
    fullName: 'Polytechnic Common Entrance Test',
    conductingBody: 'SBTET Telangana / SBTET Andhra Pradesh',
    level: 'State',
    category: 'Polytechnic Diploma',
    mode: 'Pen & Paper (OMR)',
    frequency: 'Once a year',
    description:
      'Entrance test for 10th-pass students seeking admission to 3-year engineering and non-engineering diploma programs with lateral entry into B.Tech 2nd year.',
    eligibility: 'Passed or appearing for Class 10 (SSC) or equivalent examination.',
    pattern: [
      'Mathematics, Physics & Chemistry (plus Biology where applicable)',
      'Objective multiple-choice format',
      'No negative marking',
    ],
    dates: [
      { event: 'Notification & Applications', date: 'Check SBTET portal' },
      { event: 'Exam & Web Options', date: 'Annual (April–June)' },
    ],
    officialWebsite: 'https://polycet.sbtet.telangana.gov.in/',
    coachingCourseId: 'polycet',
  },
  {
    id: 'e5',
    slug: 'tsrjc',
    name: 'TSRJC CET',
    fullName: 'Telangana State Residential Junior Colleges Common Entrance Test',
    conductingBody: 'Telangana State Residential Educational Institutions Society',
    level: 'State',
    category: 'After 10th Residential Inter',
    mode: 'Pen & Paper (OMR)',
    frequency: 'Once a year',
    description:
      'Entrance test for SSC students seeking admission into MPC, BiPC, and MEC groups at Telangana Residential Junior Colleges.',
    eligibility: 'Appearing or passed Class 10 (SSC) in Telangana.',
    pattern: [
      'English, Mathematics / Biological Science, Physical Science & Social Studies',
      'Multiple-choice questions based on SSC syllabus',
    ],
    dates: [
      { event: 'Notification & Exam Date', date: 'Check TGRJC portal' },
    ],
    officialWebsite: 'https://tgrjc.cgg.gov.in/',
    coachingCourseId: 'tsrjc',
  },
  {
    id: 'e6',
    slug: 'tspsc-group-2',
    name: 'TSPSC Group 2',
    fullName: 'Telangana State Public Service Commission Group-II Services',
    conductingBody: 'TGPSC / TSPSC',
    level: 'State',
    category: 'Government Jobs',
    mode: 'OMR / CBT',
    frequency: 'As per notification',
    description:
      'Competitive exam for executive and non-executive state service posts in Telangana such as Deputy Tahsildar, Sub-Registrar, and Municipal Commissioner.',
    eligibility: "Bachelor's degree from a recognized university in India.",
    pattern: [
      'Paper I: General Studies and General Abilities (150 Marks)',
      'Paper II: History, Polity and Society (150 Marks)',
      'Paper III: Economy and Development (150 Marks)',
      'Paper IV: Telangana Movement and State Formation (150 Marks)',
    ],
    dates: [{ event: 'Notification & Schedule', date: 'Check official TGPSC site' }],
    officialWebsite: 'https://www.tgpsc.gov.in/',
  },
];

export function getExamBySlug(slug: string): Exam | undefined {
  const normalized = slug === 'ts-eamcet' ? 'tg-eapcet' : slug === 'ap-eamcet' ? 'ap-eapcet' : slug;
  return examsData.find((e) => e.slug === normalized);
}
