import type { Metadata } from 'next';
import Link from 'next/link';
import { Check, ArrowUpRight, ArrowRight, GraduationCap, Wrench, Landmark, Award } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import { SITE_CONFIG } from '@/lib/site-config';

export const metadata: Metadata = {
  title: 'What to Do After 10th Class',
  description:
    'Complete guide after 10th (SSC) for Telangana & Andhra Pradesh students: Intermediate streams, POLYCET diploma, TSRJC residential junior colleges, ITI trades & scholarships.',
};

const pathways = [
  {
    title: 'Intermediate (11th & 12th)',
    duration: '2 Years',
    icon: GraduationCap,
    gradient: 'from-blue-600 to-indigo-700',
    note: 'Opens Engineering, Medicine, Pharmacy, Degree, CA, Law & Civil Services. Pick MPC, BiPC, CEC/MEC, or HEC.',
    bestFor: 'Students aiming for B.Tech, MBBS, Degree, or professional courses',
    linkLabel: 'Explore After Inter',
    href: '/after-inter',
  },
  {
    title: 'Polytechnic Diploma (POLYCET)',
    duration: '3 Years',
    icon: Wrench,
    gradient: 'from-purple-600 to-violet-700',
    note: 'Practical technical engineering diploma with direct lateral entry into B.Tech 2nd year via ECET.',
    bestFor: 'Hands-on learners targeting early technical jobs or diploma-to-degree',
    linkLabel: 'Join POLYCET Coaching',
    href: '/education/polycet',
  },
  {
    title: 'TSRJC Residential Inter',
    duration: '2 Years',
    icon: Landmark,
    gradient: 'from-orange-500 to-amber-600',
    note: 'Prestigious Telangana Residential Junior Colleges offering MPC, BiPC & MEC with residential campus life.',
    bestFor: 'SSC students targeting free quality residential Intermediate',
    linkLabel: 'Join TSRJC Coaching',
    href: '/education/tsrjc',
  },
  {
    title: 'ITI Vocational Trades',
    duration: '1–2 Years',
    icon: Award,
    gradient: 'from-emerald-600 to-teal-700',
    note: 'Job-oriented skill trades such as Electrician, Fitter, Welder, COPA & Mechanic with apprenticeship pathways.',
    bestFor: 'Students seeking quick practical employment after SSC',
    linkLabel: 'Free Counselling',
    href: '/contact',
  },
];

const streams = [
  {
    name: 'MPC',
    full: 'Mathematics, Physics & Chemistry',
    accent: 'from-blue-600 to-indigo-600',
    soft: 'bg-blue-50 border-blue-200',
    careers: ['Engineering (B.Tech via TG/AP EAPCET & JEE)', 'B.Sc Maths, Physics & Computer Science', 'Architecture (B.Arch via NATA) & Defence (NDA)'],
    bestFor: 'Analytical students who enjoy maths, coding, machines, and problem solving.',
  },
  {
    name: 'BiPC',
    full: 'Biology, Physics & Chemistry',
    accent: 'from-emerald-600 to-teal-600',
    soft: 'bg-emerald-50 border-emerald-200',
    careers: ['MBBS / BDS / AYUSH (NEET UG)', 'B.Pharmacy, Pharm.D & Nursing', 'B.Sc Agriculture, Horticulture & Biotechnology'],
    bestFor: 'Students passionate about medicine, healthcare, and life sciences.',
  },
  {
    name: 'CEC / MEC',
    full: 'Commerce / Maths, Economics & Civics',
    accent: 'from-purple-600 to-pink-600',
    soft: 'bg-purple-50 border-purple-200',
    careers: ['B.Com & BBA (Management & Finance)', 'CA, CS & CMA Foundation', 'Integrated Law, Banking & Civil Services'],
    bestFor: 'Students interested in business, accounting, banking, and corporate careers.',
  },
  {
    name: 'HEC',
    full: 'History, Economics & Civics',
    accent: 'from-orange-500 to-amber-500',
    soft: 'bg-orange-50 border-orange-200',
    careers: ['BA (History, Polity, Economics & Sociology)', '5-Year Integrated Law (CLAT / LAWCET)', 'Journalism, Social Work & Teaching (TET / DSC)'],
    bestFor: 'Students drawn to governance, law, media, and public service.',
  },
];

export default function After10thPage() {
  return (
    <div className="bg-white text-ink">
      <PageHeader
        sectionLabel="Student Pathway · After 10th (SSC)"
        title="What to Do After 10th Class?"
        description="Compare Intermediate groups, POLYCET diploma engineering, TSRJC residential junior colleges, and ITI trades across Telangana & Andhra Pradesh."
        breadcrumb={[{ label: 'Home', href: '/' }, { label: 'After 10th' }]}
      >
        <div className="flex flex-wrap gap-3">
          <Link
            href="/education/polycet"
            className="bg-gradient-to-r from-orange-500 via-rose-500 to-pink-600 text-white text-sm font-bold px-5 py-2.5 rounded-full shadow-lg"
          >
            POLYCET Coaching
          </Link>
          <Link
            href="/education/tsrjc"
            className="bg-white/12 hover:bg-white/20 border border-white/35 text-white text-sm font-semibold px-5 py-2.5 rounded-full"
          >
            TSRJC Coaching
          </Link>
        </div>
      </PageHeader>

      {/* 4 Vibrant Pathway Cards */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <div className="flex items-center gap-2.5 mb-1">
              <span className="w-7 h-1 rounded-full bg-gradient-to-r from-pink-500 to-purple-500" aria-hidden="true" />
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-ink tracking-tight">
                Four Main Pathways After SSC
              </h2>
            </div>
            <p className="text-sm text-slate-muted">Pick a track that matches your strengths, goals, and preferred pace.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {pathways.map((p) => {
              const Icon = p.icon;
              return (
                <article
                  key={p.title}
                  className="rounded-3xl border border-slate-200 bg-white overflow-hidden shadow-sm hover:shadow-xl transition-all hover:-translate-y-0.5 flex flex-col justify-between"
                >
                  <div>
                    <div className={`bg-gradient-to-r ${p.gradient} p-5 text-white flex items-center justify-between gap-3`}>
                      <Icon aria-hidden="true" className="w-7 h-7" />
                      <span className="text-xs font-extrabold bg-white/20 px-2.5 py-0.5 rounded-full tabular-nums">
                        {p.duration}
                      </span>
                    </div>
                    <div className="p-5 space-y-3">
                      <h3 className="font-display text-lg font-extrabold text-ink leading-snug">{p.title}</h3>
                      <p className="text-xs text-slate-body leading-relaxed">{p.note}</p>
                      <p className="text-[11px] font-medium text-slate-muted bg-[#f5f7ff] rounded-xl p-2.5">
                        <strong className="text-ink">Best for:</strong> {p.bestFor}
                      </p>
                    </div>
                  </div>
                  <div className="px-5 pb-5">
                    <Link
                      href={p.href}
                      className="inline-flex items-center gap-1.5 text-xs font-extrabold text-purple-700 hover:text-pink-600 transition-colors"
                    >
                      {p.linkLabel}
                      <ArrowRight aria-hidden="true" className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Intermediate Streams */}
      <section className="py-12 sm:py-16 bg-[#f5f7ff]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div>
            <div className="flex items-center gap-2.5 mb-1">
              <span className="w-7 h-1 rounded-full bg-gradient-to-r from-blue-600 to-emerald-500" aria-hidden="true" />
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-ink tracking-tight">
                Intermediate Stream Guide
              </h2>
            </div>
            <p className="text-sm text-slate-muted">Understand what each stream unlocks after Class 12.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {streams.map((s) => (
              <div key={s.name} className={`rounded-3xl border p-6 space-y-4 shadow-xs ${s.soft}`}>
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <h3 className="font-display text-2xl font-extrabold text-ink">{s.name}</h3>
                    <p className="text-xs font-semibold text-slate-muted mt-0.5">{s.full}</p>
                  </div>
                  <span className={`w-10 h-10 rounded-xl bg-gradient-to-br ${s.accent} text-white font-display font-bold text-xs flex items-center justify-center shrink-0`}>
                    {s.name.split(' ')[0]}
                  </span>
                </div>
                <ul className="space-y-2 text-sm text-slate-body">
                  {s.careers.map((c) => (
                    <li key={c} className="flex items-start gap-2">
                      <Check aria-hidden="true" className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-xs text-slate-body bg-white rounded-xl p-3 border border-slate-200/70">
                  <strong className="text-ink">Who should choose:</strong> {s.bestFor}
                </p>
              </div>
            ))}
          </div>

          {/* CTA Banner */}
          <div className="rounded-3xl bg-gradient-to-r from-[#071436] via-[#122668] to-[#2e1065] text-white p-7 sm:p-9 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-xl">
            <div>
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold">
                Preparing for POLYCET or TSRJC?
              </h3>
              <p className="text-sm text-blue-100 mt-1.5">
                45-day coaching in English &amp; Telugu (Offline Gajwel &amp; Live Online Zoom) + free college visits &amp; admission counselling.
              </p>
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
