'use client';

import { useState, use } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
  Check,
  ChevronDown,
  ArrowUpRight,
  Phone,
  Clock,
  Video,
  Languages,
  CheckCircle2,
  MapPin,
  MessageCircle,
} from 'lucide-react';
import Link from 'next/link';
import PageHeader from '@/components/PageHeader';
import { SITE_CONFIG } from '@/lib/site-config';

const formSchema = z.object({
  name: z.string().min(2, 'Please enter your name'),
  phone: z.string().min(10, 'Please enter a valid 10-digit phone number'),
  email: z.string().email('Please enter a valid email address'),
  state: z.enum(['Telangana', 'Andhra Pradesh', 'Other']),
  course: z.string().min(1),
});

type FormValues = z.infer<typeof formSchema>;

function FaqRow({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-slate-100 last:border-b-0">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-4 py-4 text-left text-sm sm:text-base font-bold text-ink hover:text-purple-700 transition-colors"
      >
        <span>{q}</span>
        <ChevronDown
          aria-hidden="true"
          className={`w-4 h-4 text-slate-muted shrink-0 transition-transform ${open ? 'rotate-180' : ''}`}
        />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.16 }}
            className="overflow-hidden"
          >
            <p className="pb-4 text-sm text-slate-body leading-relaxed">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function CourseDetailPage({ params }: { params: Promise<{ courseId: string }> }) {
  const { courseId } = use(params);
  const course =
    SITE_CONFIG.courses.find((c) => c.id === courseId.toLowerCase()) ?? SITE_CONFIG.courses[0];

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { state: 'Telangana', course: course.name },
  });

  const onSubmit = async (data: FormValues) => {
    setIsSubmitting(true);
    setSubmitError(null);
    try {
      const res = await fetch('/api/enroll', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, category: 'Entrance Exam Coaching' }),
      });
      if (!res.ok) throw new Error('Request failed');
      setSubmitSuccess(true);
    } catch {
      setSubmitError(
        `Could not submit right now. Please apply directly or call ${SITE_CONFIG.phones[0].display}.`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const faqs = [
    {
      q: `What is the fee for ${course.name} coaching?`,
      a: `There is a single ${SITE_CONFIG.coaching.feeDisplay} one-time registration fee with no separate tuition fee. It covers the full ${SITE_CONFIG.coaching.duration}, daily study hours, guided college exposure visits, and free admission counselling.`,
    },
    {
      q: 'Can I attend classes online or in Telugu medium?',
      a: `Yes. Every batch is offered in both modes (${SITE_CONFIG.coaching.modesSummary}) and both mediums (${SITE_CONFIG.coaching.mediumsSummary}).`,
    },
    {
      q: 'What are the daily batch timings?',
      a: 'Morning Study: 8:00 – 9:00 AM | Classes: 9:00 AM – 5:00 PM | Evening Study: 5:00 – 8:30 PM.',
    },
    {
      q: 'Do you help with college selection after the exam?',
      a: 'Yes. Guided college exposure visits and post-exam admission counselling (rank analysis, web options, and scholarship guidance) are included free.',
    },
  ];

  return (
    <div className="bg-white text-ink">
      <PageHeader
        sectionLabel="45-Day Intensive Coaching · Admissions Open"
        title={`${course.name} Coaching`}
        description={`${course.fullName}. Available offline at Gajwel Campus & live online on Zoom in English & Telugu medium — with guided college exposure visits and free admission counselling.`}
        breadcrumb={[
          { label: 'Home', href: '/' },
          { label: 'Programs', href: '/education' },
          { label: course.name },
        ]}
      >
        <div className="flex flex-wrap items-center gap-3">
          <a
            href={SITE_CONFIG.applyUrl}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-500 via-rose-500 to-pink-600 hover:from-orange-600 hover:to-pink-700 text-white font-bold text-sm px-6 py-3 rounded-full shadow-lg"
          >
            Take Admission Now
            <ArrowUpRight aria-hidden="true" className="w-4 h-4" />
          </a>
          <a
            href={SITE_CONFIG.whatsappChannelUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-white/12 hover:bg-white/20 border border-white/35 text-white font-semibold text-sm px-5 py-3 rounded-full"
          >
            <MessageCircle aria-hidden="true" className="w-4 h-4 text-emerald-300" />
            WhatsApp Channel
          </a>
        </div>
      </PageHeader>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Main Content */}
          <div className="lg:col-span-7 space-y-10">
            <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-purple-50 rounded-2xl border border-purple-200/70 p-4">
                <dt className="flex items-center gap-1.5 text-xs font-bold text-purple-700">
                  <Clock aria-hidden="true" className="w-3.5 h-3.5" /> Duration
                </dt>
                <dd className="text-sm font-bold text-ink mt-1 tabular-nums">45 Days · 8 AM – 8:30 PM</dd>
              </div>
              <div className="bg-blue-50 rounded-2xl border border-blue-200/70 p-4">
                <dt className="flex items-center gap-1.5 text-xs font-bold text-blue-700">
                  <Video aria-hidden="true" className="w-3.5 h-3.5" /> Mode
                </dt>
                <dd className="text-sm font-bold text-ink mt-1">{course.mode}</dd>
              </div>
              <div className="bg-emerald-50 rounded-2xl border border-emerald-200/70 p-4">
                <dt className="flex items-center gap-1.5 text-xs font-bold text-emerald-700">
                  <Languages aria-hidden="true" className="w-3.5 h-3.5" /> Medium
                </dt>
                <dd className="text-sm font-bold text-ink mt-1">{course.mediums}</dd>
              </div>
            </dl>

            <section className="space-y-2">
              <div className="flex items-center gap-2.5">
                <span className="w-7 h-1 rounded-full bg-gradient-to-r from-pink-500 to-purple-500" aria-hidden="true" />
                <h2 className="font-display text-2xl font-extrabold text-ink">Course Overview</h2>
              </div>
              <p className="text-sm sm:text-base text-slate-body leading-relaxed pt-1">
                Designed for <strong className="text-ink">{course.audience}</strong> aiming for{' '}
                <strong className="text-ink">{course.outcome}</strong>. Core subjects covered: {course.subjects}.
              </p>
            </section>

            <section className="space-y-4">
              <div className="flex items-center gap-2.5">
                <span className="w-7 h-1 rounded-full bg-gradient-to-r from-blue-600 to-emerald-500" aria-hidden="true" />
                <h2 className="font-display text-2xl font-extrabold text-ink">45-Day Preparation Roadmap</h2>
              </div>
              <ol className="space-y-3">
                {course.curriculum.map((step, i) => (
                  <li key={step} className="flex items-start gap-3.5 p-4 rounded-2xl bg-[#f5f7ff] border border-indigo-100">
                    <span className="w-7 h-7 rounded-full bg-gradient-to-br from-indigo-600 to-purple-600 text-white text-xs font-extrabold flex items-center justify-center shrink-0 tabular-nums mt-0.5">
                      {i + 1}
                    </span>
                    <span className="text-sm sm:text-base text-ink font-semibold">{step}</span>
                  </li>
                ))}
              </ol>
            </section>

            <section className="space-y-4">
              <div className="flex items-center gap-2.5">
                <span className="w-7 h-1 rounded-full bg-emerald-500" aria-hidden="true" />
                <h2 className="font-display text-2xl font-extrabold text-ink">Free Bonuses Included</h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {SITE_CONFIG.coaching.bonuses.map((b) => (
                  <div key={b.title} className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5">
                    <p className="font-bold text-ink text-sm flex items-center gap-2">
                      <Check aria-hidden="true" className="w-4 h-4 text-emerald-700 shrink-0" />
                      {b.title}
                    </p>
                    <p className="text-xs text-slate-body mt-1.5 leading-relaxed">{b.description}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="space-y-3">
              <div className="flex items-center gap-2.5">
                <span className="w-7 h-1 rounded-full bg-gradient-to-r from-orange-500 to-pink-500" aria-hidden="true" />
                <h2 className="font-display text-2xl font-extrabold text-ink">Frequently Asked Questions</h2>
              </div>
              <div className="bg-white rounded-2xl border border-slate-200 px-5 shadow-xs">
                {faqs.map((faq) => (
                  <FaqRow key={faq.q} q={faq.q} a={faq.a} />
                ))}
              </div>
            </section>
          </div>

          {/* Right Sidebar */}
          <aside className="lg:col-span-5">
            <div className="lg:sticky lg:top-24 space-y-5">
              <div className="rounded-3xl bg-gradient-to-br from-[#071436] via-[#122668] to-[#2e1065] text-white p-6 space-y-4 shadow-xl">
                <div className="pb-4 border-b border-white/15">
                  <p className="text-xs font-bold text-amber-300">Transparent Registration Fee</p>
                  <p className="font-display text-4xl font-extrabold mt-1 tabular-nums">
                    {SITE_CONFIG.coaching.feeDisplay}
                  </p>
                  <p className="text-xs text-blue-100 mt-1">{SITE_CONFIG.coaching.feeNote}</p>
                </div>
                <a
                  href={SITE_CONFIG.applyUrl}
                  className="w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-orange-500 via-rose-500 to-pink-600 hover:from-orange-600 hover:to-pink-700 text-white font-bold text-sm py-3.5 px-4 rounded-full shadow-lg"
                >
                  Apply on Official Form
                  <ArrowUpRight aria-hidden="true" className="w-4 h-4" />
                </a>
                <p className="text-xs text-blue-100 flex items-center justify-center gap-2 tabular-nums">
                  <Phone aria-hidden="true" className="w-3.5 h-3.5 text-emerald-300" />
                  {SITE_CONFIG.phones[0].display} / {SITE_CONFIG.phones[1].display}
                </p>
                <p className="text-xs text-blue-200/90 flex items-start gap-2 pt-2 border-t border-white/15">
                  <MapPin aria-hidden="true" className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
                  <span>{SITE_CONFIG.campus.full}</span>
                </p>
              </div>

              <div className="bg-[#f5f7ff] rounded-3xl border border-indigo-100 p-6">
                <h3 className="font-display text-xl font-extrabold text-ink">Request a Free Callback</h3>
                <p className="text-xs text-slate-muted mt-1 mb-5">
                  Have questions before joining? Leave your details for our counselling desk.
                </p>

                {submitSuccess ? (
                  <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-5 text-center space-y-2">
                    <CheckCircle2 aria-hidden="true" className="w-8 h-8 text-emerald-600 mx-auto" />
                    <p className="font-bold text-ink text-sm">Callback request received</p>
                    <p className="text-xs text-slate-body">Our team will reach out shortly regarding {course.name}.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-3.5" noValidate>
                    <input type="hidden" {...register('course')} />
                    <div>
                      <label htmlFor="enroll-name" className="block text-xs font-bold text-ink mb-1">Student / Parent name</label>
                      <input id="enroll-name" autoComplete="name" {...register('name')} placeholder="Full name…" className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-sm" />
                      {errors.name && <p className="text-xs text-red-700 mt-1">{errors.name.message}</p>}
                    </div>
                    <div>
                      <label htmlFor="enroll-phone" className="block text-xs font-bold text-ink mb-1">Phone number</label>
                      <input id="enroll-phone" type="tel" inputMode="tel" autoComplete="tel" {...register('phone')} placeholder="+91 98765 43210…" className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-sm tabular-nums" />
                      {errors.phone && <p className="text-xs text-red-700 mt-1">{errors.phone.message}</p>}
                    </div>
                    <div>
                      <label htmlFor="enroll-email" className="block text-xs font-bold text-ink mb-1">Email address</label>
                      <input id="enroll-email" type="email" spellCheck={false} autoComplete="email" {...register('email')} placeholder="student@example.com…" className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-sm" />
                      {errors.email && <p className="text-xs text-red-700 mt-1">{errors.email.message}</p>}
                    </div>
                    <div>
                      <label htmlFor="enroll-state" className="block text-xs font-bold text-ink mb-1">State</label>
                      <select id="enroll-state" {...register('state')} className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-sm">
                        <option value="Telangana">Telangana</option>
                        <option value="Andhra Pradesh">Andhra Pradesh</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                    {submitError && (
                      <p role="alert" className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-xl p-2.5">{submitError}</p>
                    )}
                    <button type="submit" disabled={isSubmitting} className="w-full bg-[#071436] hover:bg-[#142754] text-white font-bold text-sm py-3 rounded-full transition-colors disabled:opacity-60">
                      {isSubmitting ? 'Submitting…' : 'Request Free Callback'}
                    </button>
                  </form>
                )}
              </div>

              <p className="text-center text-xs text-slate-muted">
                Other programs:{' '}
                {SITE_CONFIG.courses
                  .filter((c) => c.id !== course.id)
                  .map((c, idx) => (
                    <span key={c.id}>
                      {idx > 0 && ' · '}
                      <Link href={`/education/${c.id}`} className="font-bold text-purple-700 hover:underline">
                        {c.name}
                      </Link>
                    </span>
                  ))}
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
