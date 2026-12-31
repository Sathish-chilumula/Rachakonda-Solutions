'use client';

import { use } from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { MapPin, Check, GraduationCap, ArrowUpRight, Phone } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import { getCollegeBySlug } from '@/lib/data/colleges';
import { SITE_CONFIG } from '@/lib/site-config';

export default function CollegeDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const college = getCollegeBySlug(slug);

  if (!college) {
    notFound();
  }

  return (
    <div className="bg-paper text-ink">
      <PageHeader
        sectionLabel={`${college.category} · EST. ${college.established}`}
        title={college.name}
        description={college.description}
        breadcrumb={[
          { label: 'Home', href: '/' },
          { label: 'Colleges', href: '/colleges' },
          { label: college.name },
        ]}
      >
        <div className="flex flex-wrap gap-3 text-xs font-medium text-slate-200">
          <span className="inline-flex items-center gap-1.5 bg-white/10 border border-white/15 px-3 py-1.5 rounded-lg">
            <MapPin aria-hidden="true" className="w-3.5 h-3.5 text-amber-300" />
            {college.location}, {college.state}
          </span>
          <span className="inline-flex items-center gap-1.5 bg-white/10 border border-white/15 px-3 py-1.5 rounded-lg">
            <GraduationCap aria-hidden="true" className="w-3.5 h-3.5 text-emerald-400" />
            {college.accreditation.join(' · ')}
          </span>
        </div>
      </PageHeader>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-8 space-y-10">
          <section className="space-y-4">
            <h2 className="font-display text-2xl font-semibold text-ink">Courses &amp; indicative fees</h2>
            <div className="space-y-3">
              {college.courses.map((course) => (
                <div key={course.name} className="bg-white rounded-xl border border-rule p-5">
                  <h3 className="font-semibold text-ink text-base">{course.name}</h3>
                  <dl className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-3 pt-3 border-t border-rule text-xs">
                    <div>
                      <dt className="text-slate-muted">Duration</dt>
                      <dd className="font-semibold text-ink mt-0.5">{course.duration}</dd>
                    </div>
                    <div>
                      <dt className="text-slate-muted">Eligibility</dt>
                      <dd className="font-semibold text-ink mt-0.5">{course.eligibility}</dd>
                    </div>
                    <div>
                      <dt className="text-slate-muted">Indicative fee</dt>
                      <dd className="font-semibold text-ink mt-0.5 tabular-nums">{course.fees}</dd>
                    </div>
                  </dl>
                </div>
              ))}
            </div>
          </section>

          <section className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="bg-ledger rounded-2xl border border-rule p-6 space-y-3">
              <h2 className="font-semibold text-ink text-sm">Placement highlights</h2>
              <ul className="space-y-2 text-sm text-slate-body">
                {college.placementHighlights.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check aria-hidden="true" className="w-4 h-4 text-forest shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-ledger rounded-2xl border border-rule p-6 space-y-3">
              <h2 className="font-semibold text-ink text-sm">Notable recruiters</h2>
              <div className="flex flex-wrap gap-2">
                {college.topRecruiters.map((r) => (
                  <span key={r} className="px-2.5 py-1 bg-white border border-rule rounded-md text-xs font-semibold text-ink">
                    {r}
                  </span>
                ))}
              </div>
            </div>
          </section>
        </div>

        <aside className="lg:col-span-4">
          <div className="lg:sticky lg:top-24 bg-gradient-to-br from-[#071436] via-[#122668] to-[#2e1065] text-white rounded-3xl p-6 space-y-4 shadow-xl">
            <h3 className="font-display text-xl font-semibold">
              Targeting {college.name}?
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Get free admission counselling, web-options guidance, and information on guided college exposure visits.
            </p>
            <Link
              href="/contact"
              className="w-full inline-flex items-center justify-center gap-1.5 bg-gradient-to-r from-orange-500 via-rose-500 to-pink-600 hover:from-orange-600 hover:to-pink-700 text-white text-sm font-bold py-3 px-4 rounded-full shadow-lg"
            >
              Book Free Counselling
              <ArrowUpRight aria-hidden="true" className="w-4 h-4" />
            </Link>
            <p className="text-xs text-slate-300 text-center tabular-nums">
              <Phone aria-hidden="true" className="w-3.5 h-3.5 inline mr-1 text-emerald-400" />
              {SITE_CONFIG.phones[0].display} / {SITE_CONFIG.phones[1].display}
            </p>
            <p className="text-[11px] text-slate-400 pt-3 border-t border-white/10 leading-relaxed">
              Always verify current tuition fees and seat rules directly on official counselling portals.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
