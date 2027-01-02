import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowUpRight,
  ArrowRight,
  Check,
  Clock,
  GraduationCap,
  Video,
  Languages,
  MessageCircle,
  Phone,
  Cpu,
  Stethoscope,
  Wrench,
  Landmark,
  Sun,
  BookOpen,
  Moon,
  Bus,
  Users,
} from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import { SITE_CONFIG } from '@/lib/site-config';

export const metadata: Metadata = {
  title: 'Coaching Programs — EAPCET, NEET, POLYCET, TSRJC, KGBV & MJP',
  description:
    '45-day coaching for EAPCET, NEET, POLYCET & TSRJC and 30-day coaching for KGBV & MJP at Gajwel Campus & Live Online Zoom (English & Telugu Medium, 9 AM – 5 PM).',
};

const cardMeta = {
  eapcet: { icon: Cpu, image: '/images/card-eapcet.jpg', accent: 'text-blue-700 bg-blue-50 border-blue-200' },
  neet: { icon: Stethoscope, image: '/images/card-neet.jpg', accent: 'text-emerald-700 bg-emerald-50 border-emerald-200' },
  polycet: { icon: Wrench, image: '/images/card-polycet-purple.jpg', accent: 'text-purple-700 bg-purple-50 border-purple-200' },
  tsrjc: { icon: Landmark, image: '/images/card-tsrjc-orange.jpg', accent: 'text-orange-700 bg-orange-50 border-orange-200' },
  kgbv: { icon: BookOpen, image: '/images/card-neet.jpg', accent: 'text-teal-700 bg-teal-50 border-teal-200' },
  mjp: { icon: GraduationCap, image: '/images/card-eapcet.jpg', accent: 'text-indigo-700 bg-indigo-50 border-indigo-200' },
} as const;

const scheduleMeta = [
  { icon: Sun, tint: 'bg-emerald-50 border-emerald-200', iconBg: 'bg-gradient-to-br from-emerald-500 to-teal-600 text-white' },
  { icon: BookOpen, tint: 'bg-blue-50 border-blue-200', iconBg: 'bg-gradient-to-br from-blue-600 to-indigo-700 text-white' },
  { icon: Moon, tint: 'bg-purple-50 border-purple-200', iconBg: 'bg-gradient-to-br from-purple-600 to-pink-500 text-white' },
];

export default function EducationProgramsPage() {
  return (
    <div className="bg-white text-ink">
      <PageHeader
        sectionLabel="Admissions Open · Online & Offline"
        title="EAPCET, NEET, POLYCET, TSRJC, KGBV & MJP Coaching"
        description="45-day intensive coaching for EAPCET, NEET, POLYCET & TSRJC, plus 30-day focused coaching (9 AM – 5 PM) for KGBV & MJP residential entrances — English & Telugu medium, Offline Gajwel Campus & Live Online Zoom."
        breadcrumb={[{ label: 'Home', href: '/' }, { label: 'Programs' }]}
      >
        <div className="flex flex-wrap items-center gap-3">
          <a
            href={SITE_CONFIG.applyUrl}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-500 via-rose-500 to-pink-600 hover:from-orange-600 hover:to-pink-700 text-white font-bold text-sm px-6 py-3 rounded-full shadow-lg shadow-pink-600/30 transition-transform hover:-translate-y-0.5"
          >
            Take Admission Now
            <ArrowUpRight aria-hidden="true" className="w-4 h-4" />
          </a>
          <a
            href={SITE_CONFIG.whatsappChannelUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-white/12 hover:bg-white/20 border border-white/35 text-white font-semibold text-sm px-5 py-3 rounded-full transition-colors"
          >
            <MessageCircle aria-hidden="true" className="w-4 h-4 text-emerald-300" />
            WhatsApp Channel
          </a>
        </div>
      </PageHeader>

      {/* Core Highlights Strip */}
      <section className="py-6 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
          <div className="flex items-start gap-3 rounded-2xl bg-[#f5f7ff] border border-indigo-100 p-4">
            <Video aria-hidden="true" className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-medium text-slate-muted">Class mode</p>
              <p className="font-bold text-ink mt-0.5">{SITE_CONFIG.coaching.modesSummary}</p>
            </div>
          </div>
          <div className="flex items-start gap-3 rounded-2xl bg-emerald-50 border border-emerald-100 p-4">
            <Languages aria-hidden="true" className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-medium text-slate-muted">Medium</p>
              <p className="font-bold text-ink mt-0.5">{SITE_CONFIG.coaching.mediumsSummary}</p>
            </div>
          </div>
          <div className="flex items-start gap-3 rounded-2xl bg-purple-50 border border-purple-100 p-4">
            <Clock aria-hidden="true" className="w-5 h-5 text-purple-600 shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-medium text-slate-muted">Schedule</p>
              <p className="font-bold text-ink mt-0.5 tabular-nums">45 days · 8:00 AM – 8:30 PM</p>
            </div>
          </div>
          <div className="flex items-start gap-3 rounded-2xl bg-orange-50 border border-orange-100 p-4">
            <Users aria-hidden="true" className="w-5 h-5 text-orange-600 shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-medium text-slate-muted">One-time fee</p>
              <p className="font-bold text-ink mt-0.5 tabular-nums">{SITE_CONFIG.coaching.feeDisplay} (no tuition fee)</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Vibrant Course Artwork Cards */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <div className="flex items-center gap-2.5 mb-1">
              <span className="w-7 h-1 rounded-full bg-gradient-to-r from-pink-500 to-purple-500" aria-hidden="true" />
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-ink tracking-tight">
                Choose Your Coaching Program
              </h2>
            </div>
            <p className="text-sm text-slate-muted">Every batch includes free college exposure visits &amp; admission counselling.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SITE_CONFIG.courses.map((course) => {
              const meta = cardMeta[course.id as keyof typeof cardMeta];
              const Icon = meta.icon;
              return (
                <article
                  key={course.id}
                  className="rounded-3xl border border-slate-200 bg-white overflow-hidden shadow-sm hover:shadow-xl transition-all hover:-translate-y-0.5 flex flex-col justify-between"
                >
                  <div>
                    <div className="relative h-44 overflow-hidden text-white flex flex-col justify-end p-6">
                      <Image
                        src={meta.image}
                        alt={`${course.name} coaching`}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover"
                        unoptimized
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/20 to-transparent" />
                      <div className="relative z-10 flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                          <div className="w-11 h-11 rounded-xl bg-white/20 backdrop-blur-xs flex items-center justify-center shrink-0">
                            <Icon aria-hidden="true" className="w-6 h-6" />
                          </div>
                          <div>
                            <h3 className="font-display text-2xl font-extrabold leading-none">{course.name}</h3>
                            <p className="text-xs text-white/90 mt-1">{course.fullName}</p>
                          </div>
                        </div>
                        <span className="text-xs font-extrabold bg-amber-300 text-slate-950 px-3 py-1 rounded-full shrink-0 tabular-nums">
                          {course.shortDuration}
                        </span>
                      </div>
                    </div>

                    <div className="p-6 space-y-3">
                      <p className="text-sm text-slate-body">
                        <strong className="font-semibold text-ink">Eligibility:</strong> {course.audience}
                      </p>
                      <p className="text-sm text-slate-body">
                        <strong className="font-semibold text-ink">Target seats:</strong> {course.outcome}
                      </p>
                      <p className="text-sm text-slate-body">
                        <strong className="font-semibold text-ink">Subjects:</strong> {course.subjects}
                      </p>
                      <ul className="space-y-2 pt-2">
                        {course.highlights.map((h) => (
                          <li key={h} className="flex items-start gap-2.5 text-sm text-slate-body">
                            <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5">
                              <Check aria-hidden="true" className="w-3.5 h-3.5" />
                            </span>
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-2 flex flex-col sm:flex-row gap-2.5">
                    <a
                      href={SITE_CONFIG.applyUrl}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 bg-gradient-to-r from-orange-500 via-rose-500 to-pink-600 hover:from-orange-600 hover:to-pink-700 text-white font-bold text-sm py-3 px-4 rounded-full shadow-md"
                    >
                      Take Admission Now
                      <ArrowUpRight aria-hidden="true" className="w-4 h-4" />
                    </a>
                    <Link
                      href={`/education/${course.id}`}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 border border-slate-300 hover:bg-slate-50 text-ink font-semibold text-sm py-3 px-4 rounded-full"
                    >
                      Full Syllabus &amp; FAQ
                      <ArrowRight aria-hidden="true" className="w-4 h-4" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Side-by-side comparison */}
      <section className="py-12 sm:py-16 bg-[#f5f7ff]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div>
            <div className="flex items-center gap-2.5 mb-1">
              <span className="w-7 h-1 rounded-full bg-gradient-to-r from-pink-500 to-purple-500" aria-hidden="true" />
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-ink tracking-tight">
                Quick Comparison
              </h2>
            </div>
            <p className="text-sm text-slate-muted mb-6">Compare all 4 active entrance coaching batches at a glance.</p>

            <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
              <table className="w-full text-left border-collapse min-w-[680px]">
                <thead className="bg-gradient-to-r from-[#071436] to-[#1e1b5e] text-white text-xs font-bold">
                  <tr>
                    <th className="py-4 px-5">Course</th>
                    <th className="py-4 px-5">Who Should Join</th>
                    <th className="py-4 px-5">Subjects</th>
                    <th className="py-4 px-5">Duration</th>
                    <th className="py-4 px-5">Fee</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {SITE_CONFIG.courses.map((c) => (
                    <tr key={c.id} className="hover:bg-[#f5f7ff] transition-colors">
                      <td className="py-4 px-5 font-extrabold text-ink">{c.name}</td>
                      <td className="py-4 px-5 text-slate-body">{c.audience}</td>
                      <td className="py-4 px-5 text-slate-body">{c.subjects}</td>
                      <td className="py-4 px-5 font-semibold text-ink tabular-nums">45 Days</td>
                      <td className="py-4 px-5 font-bold text-emerald-700 tabular-nums">{SITE_CONFIG.coaching.feeDisplay} one-time</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Daily Timings & Bonuses */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 space-y-4">
              <h3 className="font-display text-2xl font-extrabold text-ink">Daily Coaching Timings</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {SITE_CONFIG.coaching.schedule.map((slot, idx) => {
                  const meta = scheduleMeta[idx];
                  const Icon = meta.icon;
                  return (
                    <div key={slot.label} className={`rounded-2xl border p-4 space-y-2 ${meta.tint}`}>
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${meta.iconBg}`}>
                        <Icon aria-hidden="true" className="w-5 h-5" />
                      </div>
                      <p className="text-xs font-bold text-slate-muted">{slot.label}</p>
                      <p className="font-display text-lg font-extrabold text-ink tabular-nums">{slot.time}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-5 rounded-3xl bg-gradient-to-br from-[#071436] to-[#2e1065] text-white p-6 space-y-4 shadow-xl">
              <h3 className="font-display text-xl font-extrabold flex items-center gap-2">
                <Bus aria-hidden="true" className="w-5 h-5 text-amber-300" />
                Free Bonuses Included
              </h3>
              <ul className="space-y-3 text-sm text-blue-50">
                {SITE_CONFIG.coaching.bonuses.map((b) => (
                  <li key={b.title} className="flex items-start gap-2.5">
                    <Check aria-hidden="true" className="w-4 h-4 text-emerald-300 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-white">{b.title}</p>
                      <p className="text-xs text-blue-100/85 mt-0.5">{b.description}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <p className="text-xs text-amber-300 font-semibold pt-2 border-t border-white/15 flex items-center gap-2 tabular-nums">
                <Phone aria-hidden="true" className="w-3.5 h-3.5" />
                {SITE_CONFIG.phones[0].display} / {SITE_CONFIG.phones[1].display}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
