'use client';

import { use } from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Calendar, Check, ExternalLink, ArrowUpRight, Phone } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import { getExamBySlug } from '@/lib/data/exams';
import { SITE_CONFIG } from '@/lib/site-config';

export default function ExamDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const exam = getExamBySlug(slug);

  if (!exam) {
    notFound();
  }

  return (
    <div className="bg-paper text-ink">
      <PageHeader
        sectionLabel={`${exam.level} · ${exam.category}`}
        title={exam.name}
        description={exam.fullName}
        breadcrumb={[
          { label: 'Home', href: '/' },
          { label: 'Exams', href: '/exams' },
          { label: exam.name },
        ]}
      >
        <div className="flex flex-wrap gap-3 text-xs font-medium text-slate-200">
          <span className="bg-white/10 border border-white/15 px-3 py-1.5 rounded-lg">
            Conducted by: {exam.conductingBody}
          </span>
          <span className="bg-white/10 border border-white/15 px-3 py-1.5 rounded-lg">
            Mode: {exam.mode}
          </span>
        </div>
      </PageHeader>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-8 space-y-8">
          <section className="space-y-2.5 pb-6 border-b border-rule">
            <h2 className="font-display text-2xl font-semibold text-ink">Overview</h2>
            <p className="text-sm sm:text-base text-slate-body leading-relaxed">{exam.description}</p>
          </section>

          <section className="space-y-2.5 pb-6 border-b border-rule">
            <h2 className="font-display text-2xl font-semibold text-ink">Eligibility</h2>
            <p className="text-sm sm:text-base text-slate-body leading-relaxed bg-ledger border border-rule rounded-xl p-4">
              {exam.eligibility}
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-2xl font-semibold text-ink">Exam pattern</h2>
            <ul className="space-y-2.5">
              {exam.pattern.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm sm:text-base text-slate-body">
                  <Check aria-hidden="true" className="w-4 h-4 text-forest shrink-0 mt-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <aside className="lg:col-span-4 space-y-5">
          <div className="rounded-2xl border border-rule bg-ledger p-6 space-y-4">
            <h3 className="font-semibold text-ink flex items-center gap-2 text-sm">
              <Calendar aria-hidden="true" className="w-4 h-4 text-forest" /> Typical schedule
            </h3>
            <ul className="space-y-3 text-sm">
              {exam.dates.map((d) => (
                <li key={d.event} className="border-l-2 border-forest pl-3">
                  <p className="font-semibold text-ink">{d.event}</p>
                  <p className="text-xs text-slate-muted mt-0.5">{d.date}</p>
                </li>
              ))}
            </ul>
            <a
              href={exam.officialWebsite}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-1.5 border border-rule bg-white hover:bg-ink hover:text-white text-ink text-xs font-semibold py-2.5 px-4 rounded-lg transition-colors"
            >
              Visit Official Website
              <ExternalLink aria-hidden="true" className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="rounded-3xl bg-gradient-to-br from-[#071436] via-[#122668] to-[#2e1065] text-white p-6 space-y-3 shadow-xl">
            <h3 className="font-display text-xl font-semibold">
              {exam.coachingCourseId ? '45-day coaching open' : 'Free admission counselling'}
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed tabular-nums">
              {exam.coachingCourseId
                ? `Offline Gajwel Campus & Live Online Zoom (English & Telugu Medium) for ${SITE_CONFIG.coaching.feeDisplay} one-time registration fee.`
                : 'Speak with our Gajwel counselling desk for exam roadmaps and college guidance.'}
            </p>
            <a
              href={exam.coachingCourseId ? SITE_CONFIG.applyUrl : '/contact'}
              className="w-full inline-flex items-center justify-center gap-1.5 bg-gradient-to-r from-orange-500 via-rose-500 to-pink-600 hover:from-orange-600 hover:to-pink-700 text-white text-sm font-bold py-3 px-4 rounded-full shadow-lg"
            >
              {exam.coachingCourseId ? 'Apply for Admission' : 'Talk to Counsellors'}
              <ArrowUpRight aria-hidden="true" className="w-4 h-4" />
            </a>
            <p className="text-xs text-slate-300 flex items-center justify-center gap-1.5 pt-1 tabular-nums">
              <Phone aria-hidden="true" className="w-3.5 h-3.5 text-emerald-400" />
              {SITE_CONFIG.phones[0].display}
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
