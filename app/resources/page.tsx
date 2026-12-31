import type { Metadata } from 'next';
import Link from 'next/link';
import { ExternalLink, ArrowUpRight, Globe, Smartphone, Target } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import { SITE_CONFIG } from '@/lib/site-config';

export const metadata: Metadata = {
  title: 'Study Resources & Official Portals',
  description:
    'Verified official portals, exam websites, and preparation strategies for Telangana & Andhra Pradesh students.',
};

const groups = [
  {
    title: 'Entrance Exam Portals',
    icon: Globe,
    tint: 'bg-blue-50 border-blue-200',
    accent: 'from-blue-600 to-indigo-600',
    links: [
      { name: 'TG EAPCET (Telangana)', note: 'Notifications, syllabus & web options', url: 'https://eapcet.tgche.ac.in/' },
      { name: 'AP EAPCET (Andhra Pradesh)', note: 'Notifications, syllabus & counselling', url: 'https://cets.apsche.ap.gov.in/EAPCET' },
      { name: 'NTA NEET UG', note: 'Information bulletin, admit cards & results', url: 'https://neet.nta.nic.in/' },
      { name: 'TS POLYCET (SBTET)', note: 'Polytechnic admissions & seat allotment', url: 'https://polycet.sbtet.telangana.gov.in/' },
      { name: 'TSRJC CET', note: 'Telangana Residential Junior Colleges portal', url: 'https://tgrjc.cgg.gov.in/' },
      { name: 'NTA JEE Main', note: 'Official exam schedule & updates', url: 'https://jeemain.nta.nic.in/' },
    ],
  },
  {
    title: 'Boards, Scholarships & Apps',
    icon: Smartphone,
    tint: 'bg-purple-50 border-purple-200',
    accent: 'from-purple-600 to-pink-500',
    links: [
      { name: 'Telangana Board of Intermediate (TGBIE)', note: 'Inter hall tickets & results', url: 'https://tgbie.cgg.gov.in/' },
      { name: 'AP Board of Intermediate (BIEAP)', note: 'Inter hall tickets & results', url: 'https://bieap.gov.in/' },
      { name: 'TG ePASS Scholarships', note: 'Fee reimbursement & post-matric aid', url: 'https://telanganaepass.cgg.gov.in/' },
      { name: 'National Scholarship Portal (NSP)', note: 'Central government scholarship schemes', url: 'https://scholarships.gov.in/' },
      { name: 'DigiLocker', note: 'Verified digital mark sheets & certificates', url: 'https://digilocker.gov.in/' },
      { name: 'UMANG', note: 'Unified mobile app for government services', url: 'https://web.umang.gov.in/' },
    ],
  },
];

const tips = [
  { title: 'Practice previous papers weekly', desc: 'Timed mock tests build speed, accuracy, and exam-hall calm for both CBT and OMR exams.' },
  { title: 'Clear weak topics the same evening', desc: 'Our 5:00–8:30 PM evening study block helps students fix doubts before the next morning.' },
  { title: 'Save official documents in DigiLocker', desc: 'Keep Aadhaar, caste, income, study memos & photos ready before web options open.' },
];

export default function ResourcesPage() {
  return (
    <div className="bg-white text-ink">
      <PageHeader
        sectionLabel="Student Toolkit"
        title="Official Portals & Study Resources"
        description="Verified government and examination links every Telangana & Andhra Pradesh student should bookmark."
        breadcrumb={[{ label: 'Home', href: '/' }, { label: 'Resources' }]}
      />

      <section className="py-12 sm:py-16 bg-[#f5f7ff]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {groups.map((group) => (
            <div key={group.title} className="space-y-5">
              <div className="flex items-center gap-2.5">
                <span className={`w-7 h-1 rounded-full bg-gradient-to-r ${group.accent}`} aria-hidden="true" />
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-ink">{group.title}</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {group.links.map((item) => (
                  <a
                    key={item.name}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group bg-white rounded-2xl border border-slate-200 p-5 flex items-start justify-between gap-4 shadow-xs hover:shadow-lg hover:border-purple-300 transition-all hover:-translate-y-0.5"
                  >
                    <div>
                      <p className="font-bold text-ink text-sm group-hover:text-purple-700 transition-colors">{item.name}</p>
                      <p className="text-xs text-slate-muted mt-1">{item.note}</p>
                    </div>
                    <ExternalLink aria-hidden="true" className="w-4 h-4 text-slate-400 group-hover:text-purple-600 shrink-0 mt-0.5" />
                  </a>
                ))}
              </div>
            </div>
          ))}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {tips.map((tip) => (
              <div key={tip.title} className="bg-white rounded-2xl border border-emerald-200 p-5 shadow-xs space-y-2">
                <Target aria-hidden="true" className="w-5 h-5 text-emerald-600" />
                <h3 className="font-bold text-ink text-sm">{tip.title}</h3>
                <p className="text-xs text-slate-body leading-relaxed">{tip.desc}</p>
              </div>
            ))}
          </div>

          <div className="rounded-3xl bg-gradient-to-r from-[#071436] via-[#122668] to-[#2e1065] text-white p-7 sm:p-9 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-xl">
            <div>
              <h3 className="font-display text-2xl font-extrabold">Want Structured Coaching &amp; Daily Mock Tests?</h3>
              <p className="text-sm text-blue-100 mt-1">EAPCET, NEET, POLYCET &amp; TSRJC · 45 days · Offline Gajwel &amp; Live Online Zoom.</p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link href="/education" className="border border-white/35 hover:bg-white/15 text-white font-semibold text-sm px-5 py-2.5 rounded-full">View Programs</Link>
              <a href={SITE_CONFIG.applyUrl} className="inline-flex items-center gap-1.5 bg-gradient-to-r from-orange-500 via-rose-500 to-pink-600 text-white font-bold text-sm px-5 py-2.5 rounded-full">
                Take Admission Now <ArrowUpRight aria-hidden="true" className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
