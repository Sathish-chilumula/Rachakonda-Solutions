import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Shield, GraduationCap, Globe, Check } from 'lucide-react';
import PageHeader from '@/components/PageHeader';

export const metadata: Metadata = {
  title: 'Career Options After Degree',
  description:
    'Guide for graduates in Telangana & Andhra Pradesh: TGPSC/APPSC government jobs, MBA/MCA, M.Tech, law, teaching, and higher education.',
};

const tracks = [
  {
    title: 'Government Jobs',
    icon: Shield,
    gradient: 'from-blue-600 to-indigo-700',
    items: [
      'TGPSC Groups 1, 2, 3 & 4 (Telangana state services)',
      'APPSC Groups 1 & 2 (Andhra Pradesh state services)',
      'SSC CGL, CHSL, Banking (IBPS / SBI) & Railways (RRB)',
      'Police SI / Constable & UPSC Civil Services',
    ],
    link: { label: 'Browse Govt Job Portals', href: '/government-jobs' },
  },
  {
    title: 'Postgraduate Degrees',
    icon: GraduationCap,
    gradient: 'from-purple-600 to-pink-600',
    items: [
      'MBA / MCA through TG ICET, AP ICET, or CAT',
      'M.Tech / M.Pharm through GATE, TG & AP PGECET',
      '3-Year LLB through TG LAWCET / AP LAWCET',
      'B.Ed & TET / DSC pathways for school teaching',
    ],
    link: { label: 'Explore Entrance Exams', href: '/exams' },
  },
  {
    title: 'Higher Studies & Research',
    icon: Globe,
    gradient: 'from-emerald-600 to-teal-700',
    items: [
      'MS / MBA abroad (GRE, IELTS / TOEFL preparation)',
      'UGC-NET / CSIR-NET for JRF fellowship & lectureship',
      'Overseas scholarship planning (Ambedkar Overseas Vidya Nidhi)',
    ],
    link: { label: 'Check Scholarships', href: '/scholarships' },
  },
];

export default function AfterDegreePage() {
  return (
    <div className="bg-white text-ink">
      <PageHeader
        sectionLabel="Student Pathway · After Graduation"
        title="Career Options After Degree"
        description="Structured next steps for B.Tech, B.Sc, B.Com, BBA, BA, and B.Pharm graduates across Telangana & Andhra Pradesh."
        breadcrumb={[{ label: 'Home', href: '/' }, { label: 'After Degree' }]}
      />

      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {tracks.map((track) => {
            const Icon = track.icon;
            return (
              <article key={track.title} className="rounded-3xl border border-slate-200 bg-white overflow-hidden shadow-sm hover:shadow-xl transition-all flex flex-col justify-between">
                <div>
                  <div className={`bg-gradient-to-r ${track.gradient} p-6 text-white flex items-center gap-3`}>
                    <div className="w-11 h-11 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
                      <Icon aria-hidden="true" className="w-6 h-6" />
                    </div>
                    <h2 className="font-display text-2xl font-extrabold">{track.title}</h2>
                  </div>
                  <ul className="p-6 space-y-3 text-sm text-slate-body leading-relaxed">
                    {track.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check aria-hidden="true" className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="px-6 pb-6">
                  <Link
                    href={track.link.href}
                    className="inline-flex items-center gap-1.5 text-sm font-extrabold text-purple-700 hover:text-pink-600 transition-colors"
                  >
                    {track.link.label}
                    <ArrowRight aria-hidden="true" className="w-4 h-4" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
