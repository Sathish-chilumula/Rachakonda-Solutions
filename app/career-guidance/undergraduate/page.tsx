import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import { SITE_CONFIG } from '@/lib/site-config';

export const metadata: Metadata = {
  title: 'Undergraduate Programs Guide',
  description:
    'Undergraduate degree guide for Telangana & Andhra Pradesh students: B.Tech, MBBS, B.Pharm, B.Sc, B.Com, BBA, BA & Integrated Law.',
};

const degrees = [
  { name: 'B.Tech / B.E.', duration: '4 Years', entry: 'TG / AP EAPCET, JEE Main', note: 'CSE, AI/ML, Data Science, ECE, EEE, Mechanical, and Civil.' },
  { name: 'MBBS / BDS / AYUSH', duration: '5–5.5 Years', entry: 'NEET UG', note: 'Medicine, dentistry, and allied clinical sciences.' },
  { name: 'B.Pharmacy / Pharm.D', duration: '4–6 Years', entry: 'TG / AP EAPCET', note: 'Pharma R&D, hospital pharmacy, and regulatory roles.' },
  { name: 'B.Sc Agriculture / Allied', duration: '4 Years', entry: 'TG / AP EAPCET', note: 'Agriculture, horticulture, dairy, and fisheries.' },
  { name: 'B.Sc / B.Com / BBA / BA', duration: '3 Years', entry: 'DOST / University Merit', note: 'Strong foundations for IT, CA, MBA, law & govt exams.' },
  { name: '5-Year Integrated Law', duration: '5 Years', entry: 'CLAT, TG / AP LAWCET', note: 'BA LLB or BBA LLB legal profession track.' },
];

export default function UndergraduatePage() {
  return (
    <div className="bg-paper text-ink">
      <PageHeader
        sectionLabel="Career guidance · Undergraduate"
        title="Undergraduate Programs in TS & AP"
        description="Compare duration, entrance exams, and career scope across major degree programs before locking in your college choices."
        breadcrumb={[
          { label: 'Home', href: '/' },
          { label: 'Career Guidance', href: '/career-guidance' },
          { label: 'Undergraduate' },
        ]}
      />

      <section className="py-14 bg-ledger">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {degrees.map((d) => (
            <article key={d.name} className="bg-white rounded-2xl border border-rule p-6 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold text-forest bg-forest-soft border border-forest/20 px-2 py-0.5 rounded-md tabular-nums">
                  {d.duration}
                </span>
                <span className="text-[11px] font-medium text-slate-muted">{d.entry}</span>
              </div>
              <h2 className="font-display text-xl font-semibold text-ink">{d.name}</h2>
              <p className="text-sm text-slate-body leading-relaxed">{d.note}</p>
            </article>
          ))}
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 flex flex-wrap gap-3">
          <Link
            href="/colleges"
            className="inline-flex items-center gap-1.5 bg-ink hover:bg-ink-soft text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors"
          >
            Browse TS &amp; AP Colleges
            <ArrowRight aria-hidden="true" className="w-4 h-4" />
          </Link>
          <a
            href={SITE_CONFIG.applyUrl}
            className="inline-flex items-center gap-1.5 bg-gradient-to-r from-orange-500 via-rose-500 to-pink-600 text-white text-sm font-bold px-5 py-2.5 rounded-full shadow-md"
          >
            Apply for Coaching
            <ArrowUpRight aria-hidden="true" className="w-4 h-4" />
          </a>
        </div>
      </section>
    </div>
  );
}
