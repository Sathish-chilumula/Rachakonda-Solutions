'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, ArrowRight, Calculator, Stethoscope, Briefcase, BookOpen, Lightbulb } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import { SITE_CONFIG } from '@/lib/site-config';

type StreamKey = 'MPC' | 'BiPC' | 'CEC' | 'HEC';

const streamOptions: Record<
  StreamKey,
  {
    icon: React.ElementType;
    gradient: string;
    pill: string;
    summary: string;
    coachingId?: string;
    options: { title: string; exam: string; desc: string }[];
  }
> = {
  MPC: {
    icon: Calculator,
    gradient: 'from-blue-600 to-indigo-700',
    pill: 'bg-blue-50 text-blue-700 border-blue-200',
    summary: 'Engineering, technology, architecture, pure sciences, and defence careers.',
    coachingId: 'eapcet',
    options: [
      { title: 'Engineering (B.Tech / B.E.)', exam: 'TG & AP EAPCET / JEE Main', desc: '4-year degrees in CSE, AI/ML, Data Science, ECE, EEE, Mechanical & Civil.' },
      { title: 'B.Sc (Maths / Physics / CS)', exam: 'DOST / Direct Merit', desc: '3-year degree leading to IT, research, teaching, MCA or M.Sc.' },
      { title: 'BCA (Computer Applications)', exam: 'DOST / Merit', desc: 'Software-focused undergraduate track for IT industry entry.' },
      { title: 'Architecture (B.Arch)', exam: 'NATA / JEE Paper 2', desc: '5-year architectural design and construction degree.' },
      { title: 'Defence Services (NDA)', exam: 'UPSC NDA', desc: 'Direct entry pathway to Indian Army, Navy & Air Force academies.' },
      { title: 'Commercial Pilot / Merchant Navy', exam: 'DGCA / IMU-CET', desc: 'Specialized aviation and maritime engineering careers.' },
    ],
  },
  BiPC: {
    icon: Stethoscope,
    gradient: 'from-emerald-600 to-teal-700',
    pill: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    summary: 'Medicine, dentistry, pharmacy, agriculture, nursing, and life sciences.',
    coachingId: 'neet',
    options: [
      { title: 'MBBS / BDS / AYUSH', exam: 'NEET UG', desc: 'Medical, dental, and AYUSH degrees across government & private colleges.' },
      { title: 'B.Pharmacy / Pharm.D', exam: 'TG & AP EAPCET', desc: 'Pharmaceutical industry, hospital pharmacy & clinical research careers.' },
      { title: 'B.Sc Agriculture / Horticulture', exam: 'TG & AP EAPCET', desc: 'Strong public-sector, research & agri-business opportunities.' },
      { title: 'B.Sc Nursing & Allied Health', exam: 'EAPCET / State Counselling', desc: 'High domestic and international healthcare demand.' },
      { title: 'B.Sc Biotechnology / Microbiology', exam: 'DOST / Merit', desc: 'Lab research, genetics & pharmaceutical careers.' },
      { title: 'Physiotherapy (BPT) & Nutrition', exam: 'State Merit / University', desc: 'Sports medicine, hospitals & clinical wellness careers.' },
    ],
  },
  CEC: {
    icon: Briefcase,
    gradient: 'from-purple-600 to-pink-600',
    pill: 'bg-purple-50 text-purple-700 border-purple-200',
    summary: 'Commerce, chartered accountancy, management, finance, and law.',
    options: [
      { title: 'B.Com / B.Com (Computers)', exam: 'DOST / Merit', desc: 'Strong base for accounting, fintech, banking & MBA.' },
      { title: 'BBA (Business Administration)', exam: 'DOST / Entrance', desc: 'Management, HR, marketing & corporate operations.' },
      { title: 'CA / CS / CMA Foundation', exam: 'ICAI / ICSI / ICMAI', desc: 'Top-tier professional finance & governance qualifications.' },
      { title: '5-Year Integrated Law', exam: 'CLAT / TG & AP LAWCET', desc: 'BA LLB or BBA LLB legal career track.' },
    ],
  },
  HEC: {
    icon: BookOpen,
    gradient: 'from-orange-500 to-amber-600',
    pill: 'bg-orange-50 text-orange-700 border-orange-200',
    summary: 'Arts, law, journalism, psychology, social work, and civil services foundations.',
    options: [
      { title: 'BA (History / Polity / Economics)', exam: 'DOST / Merit', desc: 'Classic undergraduate foundation for UPSC, TGPSC & APPSC.' },
      { title: '5-Year Integrated Law', exam: 'CLAT / TG & AP LAWCET', desc: 'Litigation, judiciary, corporate & constitutional law.' },
      { title: 'Journalism & Mass Comm.', exam: 'University / Merit', desc: 'Media, digital content, PR & broadcasting.' },
      { title: 'Psychology & Social Work', exam: 'DOST / Merit', desc: 'Counselling, HR, NGOs & public health careers.' },
    ],
  },
};

const skillOptions = [
  { title: 'Web & Software Design', duration: '6 Months', desc: 'UI/UX, frontend, and app development foundations.' },
  { title: 'Digital Marketing & Media', duration: '3–6 Months', desc: 'SEO, social media, video editing & content production.' },
  { title: 'Hotel Management & Hospitality', duration: '1–3 Years', desc: 'Travel, tourism, aviation & hospitality careers.' },
  { title: 'Healthcare & Lab Technician', duration: '6–12 Months', desc: 'Fast entry into hospitals and diagnostic centres.' },
];

export default function AfterInterPage() {
  const [stream, setStream] = useState<StreamKey>('MPC');
  const current = streamOptions[stream];

  return (
    <div className="bg-white text-ink">
      <PageHeader
        sectionLabel="Student Pathway · After Intermediate"
        title="Career Options After Intermediate"
        description="Switch between MPC, BiPC, CEC & HEC streams to compare degrees, entrance exams, and active 45-day coaching programs."
        breadcrumb={[{ label: 'Home', href: '/' }, { label: 'After Intermediate' }]}
      >
        <div className="flex flex-wrap gap-3">
          <Link
            href="/education/eapcet"
            className="bg-gradient-to-r from-orange-500 via-rose-500 to-pink-600 text-white text-sm font-bold px-5 py-2.5 rounded-full shadow-lg"
          >
            EAPCET Coaching
          </Link>
          <Link
            href="/education/neet"
            className="bg-white/12 hover:bg-white/20 border border-white/35 text-white text-sm font-semibold px-5 py-2.5 rounded-full"
          >
            NEET Coaching
          </Link>
        </div>
      </PageHeader>

      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div role="tablist" aria-label="Select intermediate stream" className="flex flex-wrap gap-2.5">
            {(Object.keys(streamOptions) as StreamKey[]).map((key) => {
              const Icon = streamOptions[key].icon;
              const active = stream === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setStream(key)}
                  className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold transition-all ${
                    active
                      ? `bg-gradient-to-r ${streamOptions[key].gradient} text-white shadow-md`
                      : 'bg-[#f5f7ff] text-slate-body border border-slate-200 hover:border-purple-300'
                  }`}
                >
                  <Icon aria-hidden="true" className="w-4 h-4" />
                  {key}
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={stream}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.16 }}
              className="rounded-3xl border border-slate-200 bg-[#f5f7ff] p-6 sm:p-8 space-y-6"
            >
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-indigo-100">
                <div>
                  <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-ink">
                    {stream} Stream Pathways
                  </h2>
                  <p className="text-sm text-slate-body mt-1">{current.summary}</p>
                </div>
                {current.coachingId && (
                  <Link
                    href={`/education/${current.coachingId}`}
                    className="inline-flex items-center gap-1.5 text-sm font-extrabold text-purple-700 hover:text-pink-600 shrink-0"
                  >
                    Join {current.coachingId.toUpperCase()} coaching
                    <ArrowRight aria-hidden="true" className="w-4 h-4" />
                  </Link>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {current.options.map((opt) => (
                  <div key={opt.title} className="rounded-2xl bg-white border border-slate-200 p-5 shadow-xs space-y-2.5">
                    <span className={`inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${current.pill}`}>
                      {opt.exam}
                    </span>
                    <h3 className="font-display font-bold text-ink text-lg leading-snug">{opt.title}</h3>
                    <p className="text-xs text-slate-body leading-relaxed">{opt.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Skill Alternatives */}
      <section className="py-12 sm:py-16 bg-[#f5f7ff]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div>
            <div className="flex items-center gap-2.5 mb-1">
              <span className="w-7 h-1 rounded-full bg-gradient-to-r from-pink-500 to-purple-500" aria-hidden="true" />
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-ink tracking-tight">
                Skill &amp; Vocational Alternatives
              </h2>
            </div>
            <p className="text-sm text-slate-muted">Practical short-term courses alongside or instead of a traditional degree.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {skillOptions.map((s) => (
              <div key={s.title} className="bg-white rounded-2xl border border-slate-200 p-5 space-y-2 shadow-xs">
                <Lightbulb aria-hidden="true" className="w-5 h-5 text-amber-500" />
                <h3 className="font-bold text-ink text-sm">{s.title}</h3>
                <p className="text-[11px] font-semibold text-purple-700">{s.duration}</p>
                <p className="text-xs text-slate-body leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>

          <div className="rounded-3xl bg-gradient-to-r from-[#071436] via-[#122668] to-[#2e1065] text-white p-7 sm:p-9 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-xl">
            <div>
              <h3 className="font-display text-2xl font-extrabold">Confused Between Rank, Branch &amp; College?</h3>
              <p className="text-sm text-blue-100 mt-1">Free college exposure visits &amp; admission counselling included with every batch.</p>
            </div>
            <a
              href={SITE_CONFIG.applyUrl}
              className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-orange-500 via-rose-500 to-pink-600 text-white font-bold text-sm px-6 py-3 rounded-full shadow-lg shrink-0"
            >
              Take Admission Now
              <ArrowUpRight aria-hidden="true" className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
