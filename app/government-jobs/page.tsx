'use client';

import { useState } from 'react';
import { ExternalLink, MessageCircle, Shield, GraduationCap, Briefcase } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import { SITE_CONFIG } from '@/lib/site-config';

type StateFilter = 'All' | 'TS' | 'AP' | 'National';

const boards = [
  { name: 'TGPSC (Telangana PSC)', state: 'TS' as const, posts: 'Group 1, Group 2, Group 3, Group 4 & departmental exams', qualification: 'Inter / Any Degree', url: 'https://www.tgpsc.gov.in/' },
  { name: 'APPSC (Andhra Pradesh PSC)', state: 'AP' as const, posts: 'Group 1, Group 2, Group 3 & technical state services', qualification: 'Degree / Engineering', url: 'https://psc.ap.gov.in/' },
  { name: 'TSLPRB (Telangana Police)', state: 'TS' as const, posts: 'Sub-Inspector (SI), Constable & allied uniformed posts', qualification: 'Intermediate / Degree', url: 'https://www.tslprb.in/' },
  { name: 'SLPRB AP (Andhra Pradesh Police)', state: 'AP' as const, posts: 'Sub-Inspector (SI), Constable & communications posts', qualification: 'Intermediate / Degree', url: 'https://slprb.ap.gov.in/' },
  { name: 'SSC (Staff Selection Commission)', state: 'National' as const, posts: 'CGL, CHSL, MTS, GD Constable & CPO', qualification: '10th / 12th / Degree', url: 'https://ssc.gov.in/' },
  { name: 'IBPS & SBI Banking', state: 'National' as const, posts: 'Probationary Officer (PO), Clerk & Specialist Officer', qualification: 'Any Degree', url: 'https://www.ibps.in/' },
  { name: 'Railway Recruitment Boards (RRB)', state: 'National' as const, posts: 'NTPC, ALP, Junior Engineer & Group D', qualification: '10th / ITI / Diploma / Degree', url: 'https://indianrailways.gov.in/' },
  { name: 'UPSC Civil Services', state: 'National' as const, posts: 'IAS, IPS, IFS & Central Group A services', qualification: 'Any Degree', url: 'https://upsc.gov.in/' },
];

const byQual = [
  { label: 'After 10th', icon: Shield, desc: 'SSC MTS, GD Constable, RRB Group D & Defence trades', bg: 'bg-purple-50 border-purple-200', iconBg: 'bg-purple-600 text-white' },
  { label: 'After Inter', icon: GraduationCap, desc: 'SSC CHSL, Police Constable, Defence (NDA / Agniveer)', bg: 'bg-blue-50 border-blue-200', iconBg: 'bg-blue-600 text-white' },
  { label: 'After Degree', icon: Briefcase, desc: 'TGPSC / APPSC Groups, SSC CGL, Banking PO/Clerk & UPSC', bg: 'bg-emerald-50 border-emerald-200', iconBg: 'bg-emerald-600 text-white' },
];

export default function GovernmentJobsPage() {
  const [filter, setFilter] = useState<StateFilter>('All');
  const visible = filter === 'All' ? boards : boards.filter((b) => b.state === filter);

  return (
    <div className="bg-white text-ink">
      <PageHeader
        sectionLabel="Public Sector Recruitment"
        title="Government Job Portals & Exams"
        description="Track official state and central government recruitment boards directly. Always verify live vacancies and deadlines on each official website."
        breadcrumb={[{ label: 'Home', href: '/' }, { label: 'Government Jobs' }]}
      >
        <a
          href={SITE_CONFIG.whatsappChannelUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold px-5 py-2.5 rounded-full shadow-lg"
        >
          <MessageCircle aria-hidden="true" className="w-4 h-4" />
          Get Updates on WhatsApp Channel
        </a>
      </PageHeader>

      <section className="py-10 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-5">
          {byQual.map((q) => {
            const Icon = q.icon;
            return (
              <div key={q.label} className={`rounded-2xl border p-5 flex items-start gap-4 ${q.bg}`}>
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${q.iconBg}`}>
                  <Icon aria-hidden="true" className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-display font-bold text-ink text-lg">{q.label}</h2>
                  <p className="text-xs text-slate-body mt-1 leading-relaxed">{q.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="sticky top-16 sm:top-[72px] z-30 bg-white/95 backdrop-blur-md border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center gap-2">
          {(['All', 'TS', 'AP', 'National'] as StateFilter[]).map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setFilter(st)}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition-colors ${
                filter === st
                  ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white'
                  : 'bg-[#f5f7ff] text-slate-body border border-slate-200 hover:border-purple-300'
              }`}
            >
              {st === 'All' ? 'All Boards' : st}
            </button>
          ))}
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-[#f5f7ff]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {visible.map((board) => (
            <article key={board.name} className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs hover:shadow-lg transition-all flex flex-col justify-between">
              <div className="space-y-2.5">
                <span className="inline-block text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">{board.state}</span>
                <h3 className="font-display text-xl font-extrabold text-ink">{board.name}</h3>
                <p className="text-sm text-slate-body leading-relaxed">{board.posts}</p>
                <p className="text-xs text-slate-muted pt-1">
                  <strong className="text-ink">Typical eligibility:</strong> {board.qualification}
                </p>
              </div>
              <a href={board.url} target="_blank" rel="noopener noreferrer" className="mt-5 pt-4 border-t border-slate-100 inline-flex items-center gap-1.5 text-sm font-bold text-purple-700 hover:text-pink-600 transition-colors">
                Official recruitment portal <ExternalLink aria-hidden="true" className="w-3.5 h-3.5" />
              </a>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
