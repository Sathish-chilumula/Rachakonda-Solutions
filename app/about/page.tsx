import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { Check, MapPin, Phone, ArrowUpRight, MessageCircle } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import { SITE_CONFIG, getYearsSinceFounded } from '@/lib/site-config';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Rachakonda Solutions Private Limited (EST. 2012), Gajwel — guiding Telangana and Andhra Pradesh students through entrance exam coaching, guided college exposure visits, and free admission counselling.',
};

const milestones = [
  { year: '2012', title: 'Founded in Gajwel', desc: 'Started with one simple goal: give every TS & AP family honest, pressure-free education and admission advice.' },
  { year: 'Growth', title: 'Structured Entrance Coaching', desc: 'Expanded into disciplined full-day coaching for EAPCET, NEET, POLYCET & TSRJC in English & Telugu medium.' },
  { year: 'Today', title: 'Offline + Live Online Zoom', desc: 'Serving students across campus and online, paired with guided college exposure visits and free admission counselling.' },
];

const team = [
  {
    name: 'Prashanth',
    role: 'Founder & CEO',
    note: 'Chief Education Strategist & Academic Mentor',
    focus: 'University admissions, institutional direction & family counselling',
    image: '/images/founder-prashanth-square.webp',
  },
  {
    name: 'Entrance Coaching Faculty',
    role: 'Subject Specialists',
    note: 'English & Telugu Medium Trainers',
    focus: '45-day EAPCET, NEET, POLYCET & TSRJC syllabus, mocks & daily doubt clinics',
    image: null,
  },
  {
    name: 'Admission Counselling Desk',
    role: 'Student Advisors',
    note: 'Telangana & Andhra Pradesh Focus',
    focus: 'Guided college exposure visits, web options & scholarship guidance',
    image: null,
  },
];

export default function AboutPage() {
  const years = getYearsSinceFounded();

  return (
    <div className="bg-white text-ink">
      <PageHeader
        sectionLabel={`EST. ${SITE_CONFIG.established} · ${years}+ Years Serving TS & AP`}
        title={`About ${SITE_CONFIG.legalName}`}
        description="Founded in 2012, we combine disciplined entrance exam coaching with honest, practical college admission counselling for students and parents."
        breadcrumb={[{ label: 'Home', href: '/' }, { label: 'About Us' }]}
      >
        <div className="flex flex-wrap gap-3">
          <a href={SITE_CONFIG.applyUrl} className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-500 via-rose-500 to-pink-600 text-white font-bold text-sm px-6 py-3 rounded-full shadow-lg">
            Take Admission Now <ArrowUpRight aria-hidden="true" className="w-4 h-4" />
          </a>
          <Link href="/contact" className="inline-flex items-center gap-2 bg-white/12 hover:bg-white/20 border border-white/35 text-white font-semibold text-sm px-5 py-3 rounded-full">
            Visit Gajwel Campus
          </Link>
        </div>
      </PageHeader>

      {/* Founder Spotlight */}
      <section className="py-14 sm:py-18 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-4">
            <div className="relative aspect-[4/5] max-w-sm mx-auto rounded-3xl overflow-hidden border-2 border-indigo-100 shadow-xl bg-[#071436]">
              <Image
                src="/images/founder-prashanth.webp"
                alt="Prashanth, Founder and CEO of Rachakonda Solutions Private Limited"
                fill
                sizes="(max-width: 1024px) 90vw, 380px"
                className="object-cover object-top"
                priority
                unoptimized
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#071436]/95 via-[#071436]/40 to-transparent p-5 text-white">
                <p className="font-display text-2xl font-extrabold">Prashanth</p>
                <p className="text-xs text-amber-300 font-semibold mt-0.5">
                  Founder &amp; CEO · {SITE_CONFIG.legalName}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 space-y-6">
            <div className="flex items-center gap-2.5">
              <span className="w-7 h-1 rounded-full bg-gradient-to-r from-pink-500 to-purple-500" aria-hidden="true" />
              <p className="text-sm font-extrabold text-purple-700">Leadership Note</p>
            </div>
            <blockquote className="font-display text-2xl sm:text-3xl font-bold text-ink leading-snug">
              “When I started Rachakonda Solutions in {SITE_CONFIG.established}, our goal was straightforward: make sure no student in Telangana or Andhra Pradesh misses out on the right college simply because they lacked honest guidance.”
            </blockquote>
            <p className="text-base text-slate-body leading-relaxed max-w-2xl">
              Over the last {years}+ years, we have stayed committed to helping families navigate entrance exams, compare colleges directly through exposure visits, and make confident admission decisions without guesswork.
            </p>

            <dl className="grid grid-cols-3 gap-4 pt-3 max-w-lg">
              <div className="rounded-2xl bg-[#f5f7ff] border border-indigo-100 p-4 text-center">
                <dt className="text-[11px] font-semibold text-slate-muted">Founded</dt>
                <dd className="font-display text-2xl font-extrabold text-ink tabular-nums mt-0.5">{SITE_CONFIG.established}</dd>
              </div>
              <div className="rounded-2xl bg-emerald-50 border border-emerald-100 p-4 text-center">
                <dt className="text-[11px] font-semibold text-slate-muted">Coaching</dt>
                <dd className="font-display text-2xl font-extrabold text-emerald-700 tabular-nums mt-0.5">45 Days</dd>
              </div>
              <div className="rounded-2xl bg-purple-50 border border-purple-100 p-4 text-center">
                <dt className="text-[11px] font-semibold text-slate-muted">Counselling</dt>
                <dd className="font-display text-2xl font-extrabold text-purple-700 mt-0.5">Free</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="py-12 sm:py-16 bg-[#f5f7ff]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex items-center gap-2.5">
            <span className="w-7 h-1 rounded-full bg-gradient-to-r from-blue-600 to-emerald-500" aria-hidden="true" />
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-ink">Our Journey Since {SITE_CONFIG.established}</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {milestones.map((m) => (
              <div key={m.year} className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs space-y-2.5">
                <span className="inline-block px-3 py-1 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-xs font-extrabold tabular-nums">
                  {m.year}
                </span>
                <h3 className="font-display text-xl font-bold text-ink">{m.title}</h3>
                <p className="text-sm text-slate-body leading-relaxed">{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex items-center gap-2.5">
            <span className="w-7 h-1 rounded-full bg-gradient-to-r from-orange-500 to-pink-500" aria-hidden="true" />
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-ink">Our Mentorship Team</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {team.map((member) => (
              <div key={member.name} className="rounded-3xl border border-slate-200 bg-[#f5f7ff]/70 p-6 flex flex-col">
                <div className="flex items-center gap-3.5 mb-4">
                  {member.image ? (
                    <div className="relative w-14 h-14 rounded-2xl overflow-hidden border border-slate-200 shrink-0 bg-white">
                      <Image src={member.image} alt={member.name} fill sizes="56px" className="object-cover object-top" unoptimized />
                    </div>
                  ) : (
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#071436] to-purple-700 text-white flex items-center justify-center font-display text-lg font-extrabold shrink-0">
                      {member.name.split(' ').slice(0, 2).map((w) => w[0]).join('')}
                    </div>
                  )}
                  <div>
                    <h3 className="font-bold text-ink text-base">{member.name}</h3>
                    <p className="text-xs font-bold text-purple-700">{member.role}</p>
                  </div>
                </div>
                <p className="text-xs font-semibold text-slate-muted mb-2">{member.note}</p>
                <p className="text-sm text-slate-body leading-relaxed mt-auto flex items-start gap-2">
                  <Check aria-hidden="true" className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{member.focus}</span>
                </p>
              </div>
            ))}
          </div>

          <div className="rounded-3xl bg-emerald-50 border border-emerald-200 p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 text-sm">
            <div className="space-y-1">
              <p className="font-bold text-ink flex items-start gap-2">
                <MapPin aria-hidden="true" className="w-4 h-4 text-orange-600 shrink-0 mt-0.5" />
                <span>{SITE_CONFIG.campus.full}</span>
              </p>
              <p className="text-slate-body flex items-center gap-2 flex-wrap tabular-nums pl-6">
                <Phone aria-hidden="true" className="w-3.5 h-3.5 text-emerald-700" />
                {SITE_CONFIG.phones.map((p, idx) => (
                  <span key={p.href}>{idx > 0 && ' / '}<a href={p.href} className="font-bold text-ink hover:text-purple-700">{p.display}</a></span>
                ))}
              </p>
            </div>
            <a href={SITE_CONFIG.whatsappChannelUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-5 py-2.5 rounded-full shrink-0">
              <MessageCircle aria-hidden="true" className="w-4 h-4" /> WhatsApp Channel
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
