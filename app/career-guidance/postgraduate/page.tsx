import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import PageHeader from '@/components/PageHeader';

export const metadata: Metadata = {
  title: 'Postgraduate & Higher Studies Guide',
  description:
    'Higher education options after graduation: MBA, MCA, M.Tech, M.Pharm, Law, B.Ed, MS Abroad, and doctoral fellowships.',
};

const options = [
  { name: 'MBA / MCA', entry: 'TG / AP ICET, CAT, MAT', note: 'Management and software master’s programs across state universities and B-schools.' },
  { name: 'M.Tech / M.Pharm', entry: 'GATE, TG / AP PGECET', note: 'Specialized engineering and pharmacy research plus PSU opportunities.' },
  { name: 'MS / MBA Abroad', entry: 'GRE, IELTS / TOEFL', note: 'International master’s programs with scholarship planning including overseas aid schemes.' },
  { name: '3-Year LLB / LLM', entry: 'TG / AP LAWCET, CLAT PG', note: 'Graduate law degrees leading to practice, judiciary, and corporate legal roles.' },
  { name: 'B.Ed / M.Ed & Teaching', entry: 'EdCET, TET / DSC', note: 'Qualified pathway into government and private school teaching.' },
  { name: 'PhD & Fellowships', entry: 'UGC-NET / CSIR-NET', note: 'Research fellowships and university lectureship opportunities.' },
];

export default function PostgraduatePage() {
  return (
    <div className="bg-paper text-ink">
      <PageHeader
        sectionLabel="Career guidance · Postgraduate"
        title="Postgraduate & Research Pathways"
        description="Plan your master’s degree, teaching qualification, law program, or fellowship track after graduation."
        breadcrumb={[
          { label: 'Home', href: '/' },
          { label: 'Career Guidance', href: '/career-guidance' },
          { label: 'Postgraduate' },
        ]}
      />

      <section className="py-14 bg-ledger">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {options.map((o) => (
            <article key={o.name} className="bg-white rounded-2xl border border-rule p-6 space-y-2.5">
              <span className="inline-block text-[11px] font-semibold text-forest bg-forest-soft border border-forest/20 px-2 py-0.5 rounded-md">
                {o.entry}
              </span>
              <h2 className="font-display text-xl font-semibold text-ink">{o.name}</h2>
              <p className="text-sm text-slate-body leading-relaxed">{o.note}</p>
            </article>
          ))}
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 flex flex-wrap gap-3">
          <Link
            href="/after-degree"
            className="inline-flex items-center gap-1.5 bg-ink hover:bg-ink-soft text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors"
          >
            After Degree Guide
            <ArrowRight aria-hidden="true" className="w-4 h-4" />
          </Link>
          <Link
            href="/scholarships"
            className="inline-flex items-center gap-1.5 border border-rule bg-white hover:bg-ink hover:text-white text-ink text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors"
          >
            Scholarships Portal
          </Link>
        </div>
      </section>
    </div>
  );
}
