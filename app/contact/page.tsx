'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Phone, Mail, MapPin, Send, CheckCircle2, Clock, ArrowUpRight, MessageCircle } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import { SITE_CONFIG } from '@/lib/site-config';

const formSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().min(10, 'Please enter a valid 10-digit phone number'),
  state: z.enum(['Telangana', 'Andhra Pradesh', 'Other'], { message: 'Please select your state' }),
  subject: z.string().min(3, 'Please enter a topic or course'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

type FormData = z.infer<typeof formSchema>;

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: { state: 'Telangana' },
  });

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    setSubmitError(null);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error('Failed to submit form');
      setSubmitSuccess(true);
      reset();
    } catch {
      setSubmitError(
        `We could not send your enquiry right now. Please call ${SITE_CONFIG.phones[0].display} or ${SITE_CONFIG.phones[1].display}.`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white text-ink">
      <PageHeader
        sectionLabel="Admissions & Counselling Desk"
        title="Contact & Visit Gajwel Campus"
        description="Speak with our counsellors about EAPCET, NEET, POLYCET, or TSRJC coaching, guided college exposure visits, and free admission counselling."
        breadcrumb={[{ label: 'Home', href: '/' }, { label: 'Contact' }]}
      >
        <div className="flex flex-wrap gap-3">
          <a href={SITE_CONFIG.applyUrl} className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-500 via-rose-500 to-pink-600 text-white font-bold text-sm px-6 py-3 rounded-full shadow-lg">
            Take Admission Now <ArrowUpRight aria-hidden="true" className="w-4 h-4" />
          </a>
          <a href={SITE_CONFIG.whatsappChannelUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-white/12 hover:bg-white/20 border border-white/35 text-white font-semibold text-sm px-5 py-3 rounded-full">
            <MessageCircle aria-hidden="true" className="w-4 h-4 text-emerald-300" /> WhatsApp Channel
          </a>
          <a href={SITE_CONFIG.instagramUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-500 via-pink-500 to-purple-600 hover:brightness-110 text-white font-semibold text-sm px-5 py-3 rounded-full shadow-md">
            <svg aria-hidden="true" viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
            </svg>
            Instagram
          </a>
        </div>
      </PageHeader>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <aside className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl border border-slate-200 bg-[#f5f7ff] p-6 space-y-5">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center shrink-0">
                  <MapPin aria-hidden="true" className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-bold text-ink text-sm">{SITE_CONFIG.legalName}</h2>
                  <p className="text-sm text-slate-body mt-1 leading-relaxed">
                    {SITE_CONFIG.campus.line1},<br />
                    {SITE_CONFIG.campus.line2},<br />
                    {SITE_CONFIG.campus.line3}
                  </p>
                  <a href={SITE_CONFIG.mapsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs font-bold text-purple-700 hover:underline mt-2">
                    Open Google Maps <ArrowUpRight aria-hidden="true" className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5 pt-4 border-t border-indigo-100">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                  <Phone aria-hidden="true" className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-bold text-ink text-sm">Helplines</h2>
                  <div className="flex flex-col gap-1 mt-1 tabular-nums">
                    {SITE_CONFIG.phones.map((p) => (
                      <a key={p.href} href={p.href} className="text-sm font-bold text-ink hover:text-purple-700">
                        {p.display} <span className="text-xs font-normal text-slate-muted">({p.label})</span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5 pt-4 border-t border-indigo-100">
                <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center shrink-0">
                  <Mail aria-hidden="true" className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-bold text-ink text-sm">Email</h2>
                  <a href={`mailto:${SITE_CONFIG.email}`} className="text-sm font-medium text-slate-body hover:text-ink break-all mt-1 inline-block">
                    {SITE_CONFIG.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5 pt-4 border-t border-indigo-100">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-100 via-pink-100 to-purple-100 text-pink-600 flex items-center justify-center shrink-0">
                  <svg aria-hidden="true" viewBox="0 0 24 24" className="w-5 h-5 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                  </svg>
                </div>
                <div>
                  <h2 className="font-bold text-ink text-sm">Social Updates</h2>
                  <div className="flex flex-wrap gap-3 mt-1.5 text-xs font-bold">
                    <a href={SITE_CONFIG.instagramUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-pink-600 hover:underline">
                      {SITE_CONFIG.instagramHandle} <ArrowUpRight aria-hidden="true" className="w-3.5 h-3.5" />
                    </a>
                    <a href={SITE_CONFIG.whatsappChannelUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-emerald-700 hover:underline">
                      WhatsApp Channel <ArrowUpRight aria-hidden="true" className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-3xl bg-gradient-to-br from-[#071436] via-[#122668] to-[#2e1065] text-white p-6 space-y-4 shadow-xl">
              <div className="flex items-center gap-2">
                <Clock aria-hidden="true" className="w-4 h-4 text-amber-300" />
                <h2 className="font-bold text-sm">Daily Coaching Schedule</h2>
              </div>
              <ul className="divide-y divide-white/10 text-sm">
                {SITE_CONFIG.coaching.schedule.map((slot) => (
                  <li key={slot.label} className="py-2.5 flex items-center justify-between gap-3">
                    <span className="text-blue-100">{slot.label}</span>
                    <span className="font-bold text-white tabular-nums">{slot.time}</span>
                  </li>
                ))}
              </ul>
              <p className="text-xs text-amber-200">Offline at Gajwel Campus &amp; Live Online Zoom · English &amp; Telugu Medium</p>
            </div>
          </aside>

          <div className="lg:col-span-7 space-y-8">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
              <div className="flex items-center gap-2.5 mb-1">
                <span className="w-7 h-1 rounded-full bg-gradient-to-r from-pink-500 to-purple-500" aria-hidden="true" />
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-ink">Send an Enquiry</h2>
              </div>
              <p className="text-sm text-slate-muted mb-6">Ask about batches, Zoom classes, college exposure visits, or free admission counselling.</p>

              {submitSuccess ? (
                <div role="status" aria-live="polite" className="bg-emerald-50 border border-emerald-200 rounded-2xl p-8 text-center space-y-3">
                  <CheckCircle2 aria-hidden="true" className="w-10 h-10 text-emerald-600 mx-auto" />
                  <h3 className="font-display text-2xl font-bold text-ink">Enquiry received</h3>
                  <p className="text-sm text-slate-body max-w-md mx-auto">Thank you for contacting {SITE_CONFIG.shortName}. A counsellor will reach out shortly.</p>
                  <button type="button" onClick={() => setSubmitSuccess(false)} className="mt-2 inline-flex px-5 py-2 rounded-full border border-emerald-300 text-emerald-700 text-sm font-bold hover:bg-white">
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-bold text-ink mb-1.5">Student / Parent name *</label>
                      <input id="contact-name" autoComplete="name" {...register('name')} placeholder="e.g. Ramesh Kumar…" className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-[#f5f7ff]/60 focus:bg-white text-sm" />
                      {errors.name && <p className="text-red-700 text-xs mt-1">{errors.name.message}</p>}
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-bold text-ink mb-1.5">Email address *</label>
                      <input id="contact-email" type="email" spellCheck={false} autoComplete="email" {...register('email')} placeholder="you@example.com…" className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-[#f5f7ff]/60 focus:bg-white text-sm" />
                      {errors.email && <p className="text-red-700 text-xs mt-1">{errors.email.message}</p>}
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-phone" className="block text-xs font-bold text-ink mb-1.5">Mobile / WhatsApp number *</label>
                      <input id="contact-phone" type="tel" inputMode="tel" autoComplete="tel" {...register('phone')} placeholder="+91 98765 43210…" className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-[#f5f7ff]/60 focus:bg-white text-sm tabular-nums" />
                      {errors.phone && <p className="text-red-700 text-xs mt-1">{errors.phone.message}</p>}
                    </div>
                    <div>
                      <label htmlFor="contact-state" className="block text-xs font-bold text-ink mb-1.5">State *</label>
                      <select id="contact-state" {...register('state')} className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-[#f5f7ff]/60 focus:bg-white text-sm">
                        <option value="Telangana">Telangana</option>
                        <option value="Andhra Pradesh">Andhra Pradesh</option>
                        <option value="Other">Other State</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label htmlFor="contact-subject" className="block text-xs font-bold text-ink mb-1.5">Course or enquiry topic *</label>
                    <input id="contact-subject" autoComplete="off" {...register('subject')} placeholder="e.g. EAPCET coaching / Free admission counselling…" className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-[#f5f7ff]/60 focus:bg-white text-sm" />
                    {errors.subject && <p className="text-red-700 text-xs mt-1">{errors.subject.message}</p>}
                  </div>
                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-bold text-ink mb-1.5">Message *</label>
                    <textarea id="contact-message" rows={4} {...register('message')} placeholder="Share your class, exam interest, and preferred mode (Offline Gajwel or Live Online Zoom)…" className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-[#f5f7ff]/60 focus:bg-white text-sm resize-y" />
                    {errors.message && <p className="text-red-700 text-xs mt-1">{errors.message.message}</p>}
                  </div>
                  {submitError && <p role="alert" aria-live="polite" className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-xl p-3">{submitError}</p>}
                  <button type="submit" disabled={isSubmitting} className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-orange-500 via-rose-500 to-pink-600 hover:from-orange-600 hover:to-pink-700 text-white font-bold text-sm px-7 py-3 rounded-full shadow-lg disabled:opacity-60">
                    <Send aria-hidden="true" className="w-4 h-4" />
                    {isSubmitting ? 'Sending…' : 'Send Enquiry'}
                  </button>
                </form>
              )}
            </div>

            <div className="rounded-3xl overflow-hidden border border-slate-200 bg-[#f5f7ff] h-72 sm:h-80 shadow-sm">
              <iframe
                title="Rachakonda Solutions Private Limited — Gajwel Campus location"
                src={SITE_CONFIG.mapsEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
