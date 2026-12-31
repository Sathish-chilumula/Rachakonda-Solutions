'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ArrowUpRight, Search, ExternalLink, ChevronRight } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import { SITE_CONFIG } from '@/lib/site-config';

type ExamCategory = 'All' | 'Coaching Offered' | 'State Entrance' | 'National' | 'Government Jobs' | 'Teaching';

interface ExamRow {
  name: string;
  body: string;
  eligibility: string;
  typicalCycle: string;
  category: Exclude<ExamCategory, 'All'>;
  state: 'TS' | 'AP' | 'TS/AP' | 'National';
  slug?: string;
  coachingId?: string;
  officialUrl?: string;
}

const activeVisuals = [
  { id: 'eapcet', name: 'EAPCET', sub: 'Engineering / Pharmacy / Agri', image: '/images/card-eapcet.jpg' },
  { id: 'neet', name: 'NEET', sub: 'MBBS / BDS / AYUSH', image: '/images/card-neet.jpg' },
  { id: 'polycet', name: 'POLYCET', sub: '3-Yr Diploma', image: '/images/card-polycet-purple.jpg' },
  { id: 'tsrjc', name: 'TSRJC', sub: 'Residential Junior Colleges', image: '/images/card-tsrjc-orange.jpg' },
];

const allExams: ExamRow[] = [
  { name: 'TG EAPCET (formerly EAMCET)', body: 'JNTU Hyderabad / TGCHE', eligibility: 'Intermediate MPC / BiPC', typicalCycle: 'Annual (April–May)', category: 'Coaching Offered', state: 'TS', slug: 'tg-eapcet', coachingId: 'eapcet', officialUrl: 'https://eapcet.tgche.ac.in/' },
  { name: 'AP EAPCET', body: 'JNTU / APSCHE', eligibility: 'Intermediate MPC / BiPC', typicalCycle: 'Annual (May)', category: 'Coaching Offered', state: 'AP', slug: 'ap-eapcet', coachingId: 'eapcet', officialUrl: 'https://cets.apsche.ap.gov.in/EAPCET' },
  { name: 'NEET UG', body: 'NTA', eligibility: 'Intermediate BiPC', typicalCycle: 'Annual (May)', category: 'Coaching Offered', state: 'National', slug: 'neet-ug', coachingId: 'neet', officialUrl: 'https://neet.nta.nic.in/' },
  { name: 'POLYCET (TG & AP)', body: 'SBTET Telangana / AP', eligibility: '10th Class (SSC)', typicalCycle: 'Annual (April–May)', category: 'Coaching Offered', state: 'TS/AP', slug: 'polycet', coachingId: 'polycet', officialUrl: 'https://polycet.sbtet.telangana.gov.in/' },
  { name: 'TSRJC CET', body: 'TSREIS Telangana', eligibility: '10th Class (SSC)', typicalCycle: 'Annual (April–May)', category: 'Coaching Offered', state: 'TS', slug: 'tsrjc', coachingId: 'tsrjc', officialUrl: 'https://tgrjc.cgg.gov.in/' },
  { name: 'TS / AP ECET', body: 'TGCHE / APSCHE', eligibility: 'Diploma / B.Sc (Maths)', typicalCycle: 'Annual (May–June)', category: 'State Entrance', state: 'TS/AP' },
  { name: 'TS / AP ICET', body: 'Osmania Univ. / APSCHE', eligibility: 'Any Degree (MBA / MCA)', typicalCycle: 'Annual (May–June)', category: 'State Entrance', state: 'TS/AP' },
  { name: 'JEE Main', body: 'NTA', eligibility: 'Intermediate MPC', typicalCycle: 'Twice yearly (Jan & Apr)', category: 'National', state: 'National', officialUrl: 'https://jeemain.nta.nic.in/' },
  { name: 'GATE', body: 'IITs (rotating)', eligibility: 'B.Tech / B.Sc (Engg)', typicalCycle: 'Annual (February)', category: 'National', state: 'National' },
  { name: 'CAT', body: 'IIMs (rotating)', eligibility: 'Any Degree', typicalCycle: 'Annual (November)', category: 'National', state: 'National' },
  { name: 'CLAT', body: 'Consortium of NLUs', eligibility: 'Intermediate / Degree', typicalCycle: 'Annual (December)', category: 'National', state: 'National' },
  { name: 'UPSC Civil Services', body: 'UPSC', eligibility: 'Any Degree', typicalCycle: 'Annual (Prelims May–Jun)', category: 'National', state: 'National', officialUrl: 'https://upsc.gov.in/' },
  { name: 'TGPSC Groups 1, 2, 3 & 4', body: 'Telangana PSC', eligibility: 'Inter / Degree (by post)', typicalCycle: 'Per official notification', category: 'Government Jobs', state: 'TS', slug: 'tspsc-group-2', officialUrl: 'https://www.tgpsc.gov.in/' },
  { name: 'APPSC Groups 1 & 2', body: 'Andhra Pradesh PSC', eligibility: 'Any Degree', typicalCycle: 'Per official notification', category: 'Government Jobs', state: 'AP', officialUrl: 'https://psc.ap.gov.in/' },
  { name: 'SSC CGL / CHSL', body: 'Staff Selection Commission', eligibility: '12th / Any Degree', typicalCycle: 'Annual', category: 'Government Jobs', state: 'National', officialUrl: 'https://ssc.gov.in/' },
  { name: 'TS / AP TET & DSC', body: 'State Education Depts.', eligibility: 'Degree + B.Ed / D.El.Ed', typicalCycle: 'Per official notification', category: 'Teaching', state: 'TS/AP' },
];

const categories: ExamCategory[] = ['All', 'Coaching Offered', 'State Entrance', 'National', 'Government Jobs', 'Teaching'];

export default function ExamsPage() {
  const [activeCategory, setActiveCategory] = useState<ExamCategory>('All');
  const [query, setQuery] = useState('');

  const filtered = allExams.filter((exam) => {
    const matchCat = activeCategory === 'All' || exam.category === activeCategory;
    const q = query.trim().toLowerCase();
    return matchCat && (!q || exam.name.toLowerCase().includes(q) || exam.body.toLowerCase().includes(q) || exam.eligibility.toLowerCase().includes(q));
  });

  return (
    <div className="bg-white text-ink">
      <PageHeader
        sectionLabel="Entrance & Competitive Exams"
        title="Exam Directory for TS & AP Students"
        description="Explore eligibility, conducting authorities, and official websites. 45-day coaching is open now for EAPCET, NEET, POLYCET, and TSRJC."
        breadcrumb={[{ label: 'Home', href: '/' }, { label: 'Exams' }]}
      >
        <div className="max-w-lg relative">
          <label htmlFor="exam-search" className="sr-only">Search exams</label>
          <Search aria-hidden="true" className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            id="exam-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search EAPCET, NEET, POLYCET, TSRJC, TGPSC…"
            className="w-full pl-11 pr-4 py-3 rounded-full bg-white text-ink text-sm placeholder:text-slate-400 shadow-lg"
          />
        </div>
      </PageHeader>

      {/* Active Coaching Artwork Strip */}
      <section className="pt-10 pb-6 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5 mb-4">
            <span className="w-7 h-1 rounded-full bg-gradient-to-r from-pink-500 to-purple-500" aria-hidden="true" />
            <h2 className="font-display text-xl sm:text-2xl font-extrabold text-ink">Active Coaching Open Now</h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {activeVisuals.map((v) => (
              <Link key={v.id} href={`/education/${v.id}`} className="group relative h-28 sm:h-32 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all hover:-translate-y-0.5">
                <Image src={v.image} alt={`${v.name} coaching`} fill sizes="(max-width: 1024px) 50vw, 25vw" className="object-cover transition-transform duration-500 group-hover:scale-105" unoptimized />
                <div className="absolute inset-0 bg-gradient-to-r from-black/45 via-black/15 to-transparent" />
                <div className="relative z-10 h-full p-4 flex items-center justify-between text-white">
                  <div>
                    <p className="font-display text-xl font-extrabold">{v.name}</p>
                    <p className="text-[11px] text-white/90">{v.sub}</p>
                  </div>
                  <span className="w-7 h-7 rounded-full bg-white/90 text-ink flex items-center justify-center shrink-0">
                    <ChevronRight aria-hidden="true" className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="sticky top-16 sm:top-[72px] z-30 bg-white/95 backdrop-blur-md border-y border-slate-200 mt-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex overflow-x-auto hide-scrollbar items-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-colors shrink-0 ${
                activeCategory === cat
                  ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white'
                  : 'bg-[#f5f7ff] text-slate-body border border-slate-200 hover:border-purple-300'
              }`}
            >
              {cat}
            </button>
          ))}
          <span className="ml-auto text-xs font-semibold text-slate-muted tabular-nums shrink-0 pl-2">
            {filtered.length} exams
          </span>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-[#f5f7ff] min-h-[45vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((exam) => (
              <article key={exam.name} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs hover:shadow-lg transition-all flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${
                      exam.coachingId ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-[#f5f7ff] text-slate-muted border-slate-200'
                    }`}>
                      {exam.coachingId ? 'Active Coaching' : exam.category}
                    </span>
                    <span className="text-[11px] font-bold text-ink bg-slate-100 px-2 py-0.5 rounded-full">{exam.state}</span>
                  </div>
                  <h3 className="font-display text-lg font-extrabold text-ink">{exam.name}</h3>
                  <p className="text-xs text-slate-muted mt-0.5">{exam.body}</p>
                  <dl className="mt-4 pt-3 border-t border-slate-100 space-y-1.5 text-xs">
                    <div className="flex justify-between gap-2"><dt className="text-slate-muted">Eligibility</dt><dd className="text-ink font-semibold text-right">{exam.eligibility}</dd></div>
                    <div className="flex justify-between gap-2"><dt className="text-slate-muted">Cycle</dt><dd className="text-ink font-semibold text-right">{exam.typicalCycle}</dd></div>
                  </dl>
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-4 mt-4 border-t border-slate-100">
                  {exam.coachingId && (
                    <Link href={`/education/${exam.coachingId}`} className="inline-flex items-center bg-gradient-to-r from-orange-500 via-rose-500 to-pink-600 text-white text-xs font-bold px-3.5 py-1.5 rounded-full">
                      Join Coaching
                    </Link>
                  )}
                  {exam.slug && (
                    <Link href={`/exams/${exam.slug}`} className="inline-flex items-center gap-1 text-xs font-bold text-ink hover:text-purple-700 px-2 py-1">
                      Details <ArrowRight aria-hidden="true" className="w-3.5 h-3.5" />
                    </Link>
                  )}
                  {exam.officialUrl && (
                    <a href={exam.officialUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs font-medium text-slate-muted hover:text-ink ml-auto">
                      Official <ExternalLink aria-hidden="true" className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
          <p className="mt-8 text-xs text-slate-muted text-center">
            Always verify exact application dates and rules on the official conducting authority website.
          </p>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-gradient-to-r from-[#071436] via-[#122668] to-[#2e1065] text-white p-7 sm:p-9 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-xl">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold">Preparing for EAPCET, NEET, POLYCET, or TSRJC?</h2>
              <p className="text-sm text-blue-100 mt-1">45-day coaching · Offline Gajwel &amp; Live Zoom · Free college exposure visits &amp; admission counselling.</p>
            </div>
            <a href={SITE_CONFIG.applyUrl} className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-orange-500 via-rose-500 to-pink-600 text-white font-bold text-sm px-6 py-3 rounded-full shadow-lg shrink-0">
              Take Admission Now <ArrowUpRight aria-hidden="true" className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
