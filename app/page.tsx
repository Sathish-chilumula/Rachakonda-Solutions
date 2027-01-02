'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Bus,
  Users,
  Check,
  ChevronRight,
  ChevronLeft,
  Cpu,
  Stethoscope,
  Wrench,
  Landmark,
  GraduationCap,
  Briefcase,
  Building2,
  ClipboardList,
  Trophy,
  BookMarked,
  Compass,
  MessageCircle,
  Sun,
  Moon,
  Sparkles,
  Pause,
  Play,
} from 'lucide-react';
import ContinuousGallery from '@/components/ContinuousGallery';
import { SITE_CONFIG } from '@/lib/site-config';

interface HeroSlide {
  id: string;
  image: string;
  imagePos: string;
  badge: string;
  headlineStart: string;
  headlineHighlight: string;
  highlightClass: string;
  subtext: string;
  primaryLabel: string;
  primaryHref: string;
  primaryExternal?: boolean;
  secondaryLabel: string;
  secondaryHref: string;
  showExamStrip?: boolean;
}

const heroSlides: HeroSlide[] = [
  {
    id: 'admissions',
    image: '/images/hero-modern-v2.jpg',
    imagePos: 'object-[80%_20%]',
    badge: SITE_CONFIG.tagline,
    headlineStart: 'Crack Entrance Exams & Get Into Your',
    headlineHighlight: 'Dream College!',
    highlightClass: 'from-amber-300 via-yellow-200 to-orange-300',
    subtext:
      'Coaching for EAPCET, NEET, POLYCET, TSRJC (45 Days) & KGBV, MJP (30 Days) — English & Telugu Medium, Offline Gajwel & Live Online Zoom.',
    primaryLabel: 'Take Admission Now',
    primaryHref: SITE_CONFIG.applyUrl,
    primaryExternal: true,
    secondaryLabel: 'Take Free Entrance Exam',
    secondaryHref: SITE_CONFIG.entranceExamUrl,
    showExamStrip: true,
  },
  {
    id: 'modes',
    image: '/images/hero-students-banner.jpg',
    imagePos: 'object-[82%_18%]',
    badge: 'Admissions Open · 45-Day Batch',
    headlineStart: 'Offline at Gajwel or Live Online on',
    headlineHighlight: 'Zoom!',
    highlightClass: 'from-cyan-200 via-sky-200 to-emerald-300',
    subtext:
      'Daily disciplined learning: Morning Study 8:00–9:00 AM, Classes 9:00 AM–5:00 PM & Evening Study 5:00–8:30 PM in English & Telugu.',
    primaryLabel: 'Take Admission Now',
    primaryHref: SITE_CONFIG.applyUrl,
    primaryExternal: true,
    secondaryLabel: 'Daily Routine',
    secondaryHref: '#routine',
    showExamStrip: true,
  },
  {
    id: 'bonuses',
    image: '/images/campus-visit.jpg',
    imagePos: 'object-center',
    badge: 'Free With Every Registration',
    headlineStart: 'Guided College Visits & Admission',
    headlineHighlight: 'Counselling!',
    highlightClass: 'from-amber-300 via-orange-300 to-pink-300',
    subtext:
      'Walk campuses with mentors, inspect labs & hostels firsthand, and get rank analysis, web options & scholarship guidance.',
    primaryLabel: 'Join WhatsApp Channel',
    primaryHref: SITE_CONFIG.whatsappChannelUrl,
    primaryExternal: true,
    secondaryLabel: 'Explore Colleges',
    secondaryHref: '/colleges',
  },
];

const scrollBannerItems = [
  { text: 'Free Entrance Test — EAPCET & NEET Only (Mobile Login)', badge: 'FREE' },
  { text: 'Admissions Open Now', badge: 'LIVE' },
  { text: 'EAPCET · Engineering, Pharmacy & Agri (45 Days)', badge: null },
  { text: 'NEET · MBBS, BDS & AYUSH (45 Days)', badge: null },
  { text: 'POLYCET · 3-Year Polytechnic Diploma (45 Days)', badge: null },
  { text: 'TSRJC · Residential Junior Colleges (45 Days)', badge: null },
  { text: 'KGBV · Residential Girls Schools & Inter (30 Days · 9–5 PM)', badge: 'NEW' },
  { text: 'MJP · BC Welfare Residential Coaching (30 Days · 9–5 PM)', badge: 'NEW' },
  { text: 'Offline Gajwel Campus & Live Online Zoom', badge: null },
  { text: 'Free Guided College Exposure Visits', badge: 'FREE' },
  { text: 'Free Post-Exam Admission Counselling', badge: 'FREE' },
];

const programCards = [
  {
    id: 'eapcet',
    name: 'EAPCET',
    subtitle: 'Engineering / Pharmacy / Agri',
    durationLabel: '45-Day Batch',
    image: '/images/card-eapcet.jpg',
    icon: Cpu,
    accentPill: 'bg-amber-300 text-slate-950',
    arrowColor: 'text-blue-700',
  },
  {
    id: 'neet',
    name: 'NEET',
    subtitle: 'MBBS / BDS / AYUSH',
    durationLabel: '45-Day Batch',
    image: '/images/card-neet.jpg',
    icon: Stethoscope,
    accentPill: 'bg-amber-300 text-slate-950',
    arrowColor: 'text-emerald-700',
  },
  {
    id: 'polycet',
    name: 'POLYCET',
    subtitle: '3-Yr Diploma',
    durationLabel: '45-Day Batch',
    image: '/images/card-polycet-purple.jpg',
    icon: Wrench,
    accentPill: 'bg-amber-300 text-slate-950',
    arrowColor: 'text-purple-700',
  },
  {
    id: 'tsrjc',
    name: 'TSRJC',
    subtitle: 'Residential Junior Colleges',
    durationLabel: '45-Day Batch',
    image: '/images/card-tsrjc-orange.jpg',
    icon: Landmark,
    accentPill: 'bg-white text-orange-700',
    arrowColor: 'text-orange-600',
  },
  {
    id: 'kgbv',
    name: 'KGBV',
    subtitle: 'Girls Residential Schools & Inter',
    durationLabel: '30-Day · 9 AM–5 PM',
    image: '/images/card-neet.jpg',
    icon: BookOpen,
    accentPill: 'bg-amber-300 text-slate-950',
    arrowColor: 'text-teal-700',
  },
  {
    id: 'mjp',
    name: 'MJP',
    subtitle: 'BC Welfare Residential Entrance',
    durationLabel: '30-Day · 9 AM–5 PM',
    image: '/images/card-eapcet.jpg',
    icon: GraduationCap,
    accentPill: 'bg-white text-indigo-800',
    arrowColor: 'text-indigo-700',
  },
] as const;

const journeySteps = [
  { num: '1', title: '45-Day Exam Coaching', icon: BookOpen, iconColor: 'text-blue-200' },
  { num: '2', title: 'Free Guided College Exposure Visits', icon: Bus, iconColor: 'text-amber-300' },
  { num: '3', title: 'Free Admission Counselling', icon: Users, iconColor: 'text-purple-200' },
];

const scheduleMeta = [
  { icon: Sun, bar: 'bg-gradient-to-r from-emerald-500 to-teal-400', tint: 'bg-emerald-50 border-emerald-200', iconBg: 'bg-gradient-to-br from-emerald-500 to-teal-600 text-white' },
  { icon: BookOpen, bar: 'bg-gradient-to-r from-blue-600 to-indigo-600', tint: 'bg-blue-50 border-blue-200', iconBg: 'bg-gradient-to-br from-blue-600 to-indigo-700 text-white' },
  { icon: Moon, bar: 'bg-gradient-to-r from-purple-600 to-pink-500', tint: 'bg-purple-50 border-purple-200', iconBg: 'bg-gradient-to-br from-purple-600 to-pink-500 text-white' },
];

const pathwayTiles = [
  { label: 'After 10th', href: '/after-10th', icon: GraduationCap, cardBg: 'bg-purple-100/75 hover:bg-purple-100 border-purple-200', iconColor: 'text-purple-600' },
  { label: 'After Inter', href: '/after-inter', icon: Compass, cardBg: 'bg-emerald-100/70 hover:bg-emerald-100 border-emerald-200', iconColor: 'text-emerald-600' },
  { label: 'After Degree', href: '/after-degree', icon: GraduationCap, cardBg: 'bg-sky-100/80 hover:bg-sky-100 border-sky-200', iconColor: 'text-blue-600' },
  { label: 'Colleges', href: '/colleges', icon: Building2, cardBg: 'bg-orange-100/70 hover:bg-orange-100 border-orange-200', iconColor: 'text-orange-500' },
  { label: 'Entrance Exams', href: '/exams', icon: ClipboardList, cardBg: 'bg-violet-100/75 hover:bg-violet-100 border-violet-200', iconColor: 'text-violet-600' },
  { label: 'Scholarships', href: '/scholarships', icon: Trophy, cardBg: 'bg-green-100/75 hover:bg-green-100 border-green-200', iconColor: 'text-green-600' },
  { label: 'Govt Jobs', href: '/government-jobs', icon: Briefcase, cardBg: 'bg-blue-100/75 hover:bg-blue-100 border-blue-200', iconColor: 'text-blue-600' },
  { label: 'Resources', href: '/resources', icon: BookMarked, cardBg: 'bg-amber-100/75 hover:bg-amber-100 border-amber-200', iconColor: 'text-orange-600' },
];

export default function HomePage() {
  const [slideIndex, setSlideIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [selectedCourseId, setSelectedCourseId] = useState<string>('eapcet');

  const nextSlide = useCallback(() => {
    setSlideIndex((prev) => (prev + 1) % heroSlides.length);
  }, []);

  const prevSlide = useCallback(() => {
    setSlideIndex((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  }, []);

  useEffect(() => {
    if (paused) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const timer = setInterval(nextSlide, 5500);
    return () => clearInterval(timer);
  }, [paused, nextSlide]);

  const currentSlide = heroSlides[slideIndex];
  const selectedCourse =
    SITE_CONFIG.courses.find((c) => c.id === selectedCourseId) ?? SITE_CONFIG.courses[0];

  return (
    <div className="bg-white text-ink">
      {/* ═══ 1. COMPACT, BRIGHT HERO BANNER WITH UN-DIMMED PHOTO ═══ */}
      <section
        aria-roledescription="carousel"
        aria-label="Featured announcements"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        className="relative bg-[#071436] text-white overflow-hidden"
      >
        {/* Full-Bleed Vivid Desktop Photo (right half completely bright & natural!) */}
        <div className="hidden lg:block absolute inset-0">
          <AnimatePresence mode="sync">
            <motion.div
              key={currentSlide.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="absolute inset-0"
            >
              <Image
                src={currentSlide.image}
                alt=""
                aria-hidden="true"
                fill
                sizes="100vw"
                className={`object-cover ${currentSlide.imagePos}`}
                priority={currentSlide.id === 'admissions'}
                unoptimized
              />
            </motion.div>
          </AnimatePresence>
          {/* Tight left-only gradient so white text reads sharply while students stay vivid & sunlit */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'linear-gradient(90deg, rgba(6,16,44,0.92) 0%, rgba(10,24,62,0.82) 34%, rgba(10,24,62,0.28) 50%, rgba(10,24,62,0) 64%)',
            }}
          />
        </div>

        {/* Mobile Rich Gradient */}
        <div className="lg:hidden absolute inset-0 bg-gradient-to-br from-[#071436] via-[#1b2b7a] to-[#4c1d95]" />

        {/* Compact Height Hero Content */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-8 sm:pt-10 sm:pb-9 lg:pt-10 lg:pb-10 lg:min-h-[410px] flex flex-col justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28 }}
              className="max-w-xl space-y-3.5 sm:space-y-4"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 border border-white/25 backdrop-blur-xs text-[11px] sm:text-xs font-semibold text-amber-200">
                <Sparkles aria-hidden="true" className="w-3.5 h-3.5 text-amber-300" />
                {currentSlide.badge}
              </div>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.85rem] font-extrabold tracking-tight leading-[1.09] drop-shadow-sm">
                {currentSlide.headlineStart}{' '}
                <span className={`text-transparent bg-clip-text bg-gradient-to-r ${currentSlide.highlightClass}`}>
                  {currentSlide.headlineHighlight}
                </span>
              </h1>

              <p className="text-sm sm:text-[15px] text-white/95 leading-relaxed max-w-lg drop-shadow-xs">
                {currentSlide.subtext}
              </p>

              {/* Action Buttons (NO fee in hero) */}
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <a
                  href={currentSlide.primaryHref}
                  target={currentSlide.primaryHref.startsWith('https://whatsapp') ? '_blank' : undefined}
                  rel={currentSlide.primaryHref.startsWith('https://whatsapp') ? 'noopener noreferrer' : undefined}
                  className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-orange-500 via-rose-500 to-pink-600 hover:from-orange-600 hover:via-rose-600 hover:to-pink-700 text-white font-bold text-sm px-6 py-3 rounded-full shadow-lg shadow-pink-600/30 transition-transform hover:-translate-y-0.5"
                >
                  {currentSlide.primaryLabel}
                  <ArrowRight aria-hidden="true" className="w-4 h-4" />
                </a>
                <a
                  href={currentSlide.secondaryHref}
                  className="inline-flex items-center justify-center gap-2 bg-black/25 hover:bg-black/40 border border-white/60 text-white font-semibold text-sm px-5 py-3 rounded-full backdrop-blur-xs transition-colors"
                >
                  {currentSlide.secondaryLabel}
                  <ArrowRight aria-hidden="true" className="w-4 h-4" />
                </a>
              </div>

              {currentSlide.showExamStrip && (
                <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1.5 pt-1 text-xs font-bold text-white drop-shadow-xs">
                  {programCards.map((item, idx) => {
                    const Icon = item.icon;
                    return (
                      <span key={item.id} className="inline-flex items-center gap-3.5">
                        {idx > 0 && <span className="text-white/40 hidden sm:inline" aria-hidden="true">|</span>}
                        <Link
                          href={`/education/${item.id}`}
                          className="inline-flex items-center gap-1 hover:text-amber-300 transition-colors"
                        >
                          <Icon aria-hidden="true" className="w-3.5 h-3.5 text-amber-300" />
                          {item.name}
                        </Link>
                      </span>
                    );
                  })}
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Compact Carousel Controls */}
          <div className="mt-5 flex items-center gap-2.5 z-10">
            <div className="flex items-center gap-1.5" role="tablist" aria-label="Hero slides">
              {heroSlides.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === slideIndex}
                  aria-label={`Slide ${idx + 1}`}
                  onClick={() => setSlideIndex(idx)}
                  className={`h-1.5 rounded-full transition-all ${
                    idx === slideIndex
                      ? 'w-7 bg-gradient-to-r from-amber-300 via-orange-400 to-pink-500'
                      : 'w-2 bg-white/50 hover:bg-white/80'
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous slide"
              className="w-6 h-6 rounded-full bg-black/30 hover:bg-black/50 text-white flex items-center justify-center ml-1"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next slide"
              className="w-6 h-6 rounded-full bg-black/30 hover:bg-black/50 text-white flex items-center justify-center"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? 'Resume banner rotation' : 'Pause banner rotation'}
              className="w-6 h-6 rounded-full bg-black/30 hover:bg-black/50 text-white flex items-center justify-center"
            >
              {paused ? <Play className="w-3 h-3" /> : <Pause className="w-3 h-3" />}
            </button>
          </div>
        </div>

        {/* ═══ LIVE CONTINUOUS HORIZONTAL SCROLLING BANNER (RIGHT AT HERO BASE!) ═══ */}
        <a
          href={SITE_CONFIG.applyUrl}
          aria-label="Admissions open — click to apply now"
          className="relative z-10 block bg-gradient-to-r from-orange-600 via-rose-600 to-purple-700 text-white py-2.5 overflow-hidden border-t border-white/20 hover:brightness-110 transition-[filter]"
        >
          <div className="ribbon-track flex items-center gap-8 text-xs sm:text-[13px] font-bold whitespace-nowrap">
            {[...scrollBannerItems, ...scrollBannerItems].map((item, idx) => (
              <span key={`${item.text}-${idx}`} className="inline-flex items-center gap-2.5">
                {item.badge ? (
                  <span className="px-2 py-0.5 rounded-full bg-amber-300 text-slate-950 text-[10px] font-extrabold tracking-wide">
                    {item.badge}
                  </span>
                ) : (
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-300 shrink-0" aria-hidden="true" />
                )}
                <span>{item.text}</span>
              </span>
            ))}
          </div>
        </a>
      </section>

      {/* ═══ 2. OUR COACHING PROGRAMS (VISIBLE RIGHT ABOVE THE FOLD!) ═══ */}
      <section id="programs" className="pt-10 pb-12 sm:pt-12 sm:pb-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <div className="flex items-center gap-2.5 mb-1">
                <span className="w-7 h-1 rounded-full bg-gradient-to-r from-pink-500 to-purple-500" aria-hidden="true" />
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-ink tracking-tight">
                  Our Coaching Programs
                </h2>
              </div>
              <p className="text-sm text-slate-muted">Targeted coaching. Proven results.</p>
            </div>
            <Link
              href="/education"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-slate-300 hover:bg-slate-50 text-ink text-xs font-bold transition-colors self-start sm:self-auto shrink-0"
            >
              Explore All Programs
              <ArrowRight aria-hidden="true" className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {programCards.map((card) => {
              const Icon = card.icon;
              const isSelected = selectedCourseId === card.id;
              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => setSelectedCourseId(card.id)}
                  className={`group relative h-52 sm:h-56 rounded-2xl overflow-hidden text-left shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 ${
                    isSelected ? 'ring-3 ring-offset-2 ring-purple-600' : ''
                  }`}
                >
                  <Image
                    src={card.image}
                    alt={`${card.name} coaching`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    unoptimized
                  />
                  <div className="absolute inset-0 bg-gradient-to-br from-black/30 via-black/10 to-transparent" />

                  <div className="relative z-10 h-full p-5 flex flex-col justify-between text-white">
                    <div>
                      <div className="flex items-center gap-2">
                        <Icon aria-hidden="true" className="w-6 h-6 shrink-0" />
                        <h3 className="font-display text-2xl font-extrabold tracking-tight">
                          {card.name}
                        </h3>
                      </div>
                      <p className="text-xs font-semibold text-white/95 mt-1">{card.subtitle}</p>
                      <span className={`inline-block mt-2.5 px-3 py-1 rounded-full text-xs font-extrabold shadow-xs ${card.accentPill}`}>
                        {card.durationLabel}
                      </span>
                    </div>

                    <div className="flex items-end justify-between gap-2">
                      <div className="text-xs font-semibold leading-snug text-white">
                        <p>English &amp; Telugu</p>
                        <p>Offline &amp; Live Zoom</p>
                      </div>
                      <span className={`w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-md transition-transform group-hover:translate-x-0.5 ${card.arrowColor}`}>
                        <ChevronRight aria-hidden="true" className="w-4 h-4 stroke-[3]" />
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={selectedCourse.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.16 }}
              className="mt-5 rounded-2xl bg-[#f5f7ff] border border-indigo-100 p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5"
            >
              <div className="space-y-1.5 max-w-3xl">
                <p className="text-xs font-extrabold text-purple-700 uppercase tracking-wide">
                  Selected: {selectedCourse.name} · {selectedCourse.audience}
                </p>
                <p className="text-sm sm:text-base font-bold text-ink">
                  {selectedCourse.fullName} — {selectedCourse.outcome}
                </p>
                <div className="flex flex-wrap gap-x-5 gap-y-1 pt-1 text-xs text-slate-body">
                  {selectedCourse.highlights.map((h) => (
                    <span key={h} className="inline-flex items-center gap-1.5">
                      <Check aria-hidden="true" className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      {h}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex flex-wrap gap-2.5 shrink-0">
                <a
                  href={SITE_CONFIG.applyUrl}
                  className="inline-flex items-center gap-1.5 bg-gradient-to-r from-orange-500 via-rose-500 to-pink-600 hover:from-orange-600 hover:to-pink-700 text-white text-xs sm:text-sm font-bold px-5 py-2.5 rounded-full shadow-md"
                >
                  Apply for {selectedCourse.name}
                  <ArrowUpRight aria-hidden="true" className="w-4 h-4" />
                </a>
                <Link
                  href={`/education/${selectedCourse.id}`}
                  className="inline-flex items-center gap-1 bg-white border border-slate-300 hover:bg-slate-50 text-ink text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-full"
                >
                  Syllabus &amp; FAQ
                </Link>
                {['eapcet', 'neet'].includes(selectedCourse.id) ? (
                  <a
                    href={`${SITE_CONFIG.entranceExamUrl}?track=${selectedCourse.id.toUpperCase()}`}
                    className="inline-flex items-center gap-1.5 bg-amber-50 border border-amber-300 hover:bg-amber-100 text-amber-900 text-xs sm:text-sm font-bold px-4 py-2.5 rounded-full"
                  >
                    Free {selectedCourse.name} Test
                    <ArrowRight aria-hidden="true" className="w-3.5 h-3.5" />
                  </a>
                ) : (
                  <span className="inline-flex items-center px-3.5 py-2 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold">
                    Direct Admission — No Entrance Test
                  </span>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* ═══ 2B. ADMISSION ENTRANCE EXAM BANNER (DIRECT ENTRY, NOT UNDER LOGIN) ═══ */}
      <section id="entrance-exam" className="py-5 sm:py-6 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-gradient-to-br from-[#0f2942] via-[#173f7a] to-[#0f766e] text-white p-6 sm:p-8 lg:p-10 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 space-y-3">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/20 border border-amber-300/40 text-amber-200 text-xs font-extrabold tracking-wide uppercase">
                <Sparkles aria-hidden="true" className="w-3.5 h-3.5" />
                Free Screening Test · No OTP · 1 Attempt
              </span>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold leading-tight">
                Take Your Free EAPCET / NEET Entrance Exam!
              </h2>
              <p className="text-sm sm:text-base text-slate-200 max-w-2xl">
                For <strong>EAPCET &amp; NEET</strong> students: attempt 60 randomized bilingual questions in English or Telugu on our official CBT platform. See your score right away — final rank &amp; official scorecard follow on WhatsApp. <em>(POLYCET, TSRJC, KGBV &amp; MJP students can go directly to the admission form — no test required.)</em>
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                {['EAPCET', 'NEET'].map((track) => (
                  <a
                    key={track}
                    href={`${SITE_CONFIG.entranceExamUrl}?track=${track}`}
                    className="px-3 py-1 rounded-full bg-white/15 hover:bg-white/25 border border-white/25 text-xs font-bold text-white transition-colors"
                  >
                    {track} Entrance Test →
                  </a>
                ))}
                <a
                  href={SITE_CONFIG.applyUrl}
                  className="px-3 py-1 rounded-full bg-emerald-500/25 hover:bg-emerald-500/40 border border-emerald-300/40 text-xs font-bold text-emerald-100 transition-colors"
                >
                  POLYCET / TSRJC / KGBV / MJP · Apply Directly →
                </a>
              </div>
            </div>
            <div className="lg:col-span-5 bg-white/10 border border-white/20 rounded-2xl p-5 space-y-4 backdrop-blur-xs">
              <ol className="space-y-2.5 text-sm text-white/95">
                <li className="flex items-start gap-2.5">
                  <span className="w-6 h-6 rounded-full bg-amber-400 text-slate-950 font-extrabold text-xs flex items-center justify-center shrink-0">1</span>
                  <span>Enter your 10-digit mobile number &amp; pick your track (no password needed).</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-6 h-6 rounded-full bg-amber-400 text-slate-950 font-extrabold text-xs flex items-center justify-center shrink-0">2</span>
                  <span>Write the easy 60-minute randomized CBT test in English or తెలుగు.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-6 h-6 rounded-full bg-amber-400 text-slate-950 font-extrabold text-xs flex items-center justify-center shrink-0">3</span>
                  <span>Get your official score, rank &amp; printable scorecard on WhatsApp.</span>
                </li>
              </ol>
              <div className="flex flex-wrap gap-2.5">
                <a
                  href={SITE_CONFIG.entranceExamUrl}
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-300 hover:to-orange-400 text-slate-950 font-extrabold text-sm px-5 py-3 rounded-full shadow-lg transition-all whitespace-nowrap"
                >
                  Start Free Entrance Exam
                  <ArrowRight aria-hidden="true" className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ 3. END-TO-END STUDENT JOURNEY ═══ */}
      <section className="py-4 sm:py-5 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-gradient-to-r from-[#061233] via-[#122668] to-[#1e1b5e] text-white px-6 py-8 sm:px-10 sm:py-10 shadow-xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-3 space-y-1.5 text-center lg:text-left">
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold leading-tight">
                  End-to-End<br className="hidden lg:inline" /> Student Journey
                </h2>
                <p className="text-sm font-medium text-amber-300">Your Success, Our Mission</p>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-3 items-center">
                {journeySteps.map((step, idx) => {
                  const Icon = step.icon;
                  return (
                    <div key={step.num} className="relative flex flex-col items-center text-center">
                      <span className="w-8 h-8 rounded-full border-2 border-white/60 bg-white/10 text-white text-sm font-bold flex items-center justify-center mb-2.5 tabular-nums">
                        {step.num}
                      </span>
                      <Icon aria-hidden="true" className={`w-8 h-8 mb-3 ${step.iconColor}`} />
                      <div className="w-full bg-white text-ink font-bold text-xs sm:text-sm px-3.5 py-2.5 rounded-xl shadow-md leading-snug min-h-[54px] flex items-center justify-center">
                        {step.title}
                      </div>
                      {idx < journeySteps.length - 1 && (
                        <ArrowRight
                          aria-hidden="true"
                          className="hidden sm:block w-5 h-5 text-amber-300 absolute -right-4 top-[48%] -translate-y-1/2 z-10"
                        />
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="lg:col-span-2 text-center lg:text-right">
                <p className="font-display text-lg font-bold text-amber-300 italic leading-snug">
                  Your Dream,<br />Our Support
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ 4. CAMPUS LIFE GALLERY ═══ */}
      <div className="mt-8">
        <ContinuousGallery />
      </div>

      {/* ═══ 5. STUDENT PATHWAYS & FREE RESOURCES (8-TILE ROW) ═══ */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6">
            <div className="flex items-center gap-2.5 mb-1">
              <span className="w-7 h-1 rounded-full bg-gradient-to-r from-pink-500 to-purple-500" aria-hidden="true" />
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-ink tracking-tight">
                Student Pathways &amp; Free Resources
              </h2>
            </div>
            <p className="text-sm text-slate-muted">Plan. Prepare. Prosper.</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
            {pathwayTiles.map((tile) => {
              const Icon = tile.icon;
              return (
                <Link
                  key={tile.href}
                  href={tile.href}
                  className={`group rounded-2xl border p-4 flex flex-col items-center justify-center text-center gap-2.5 transition-all duration-200 hover:-translate-y-1 hover:shadow-md ${tile.cardBg}`}
                >
                  <Icon aria-hidden="true" className={`w-7 h-7 transition-transform group-hover:scale-110 ${tile.iconColor}`} />
                  <span className="text-xs font-bold text-ink leading-tight">{tile.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══ 6. DAILY ROUTINE + TRANSPARENT FEE & WHATSAPP CHANNEL ═══ */}
      <section id="routine" className="py-12 sm:py-14 bg-[#f5f7ff] border-t border-indigo-100/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div>
            <div className="flex items-center gap-2.5 mb-1.5">
              <span className="w-7 h-1 rounded-full bg-gradient-to-r from-blue-600 to-emerald-500" aria-hidden="true" />
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-ink tracking-tight">
                Daily Routine · 8:00 AM – 8:30 PM
              </h2>
            </div>
            <p className="text-sm text-slate-muted mb-5">
              Twelve and a half guided hours every day across our 45-day coaching program.
            </p>

            <div className="flex w-full h-3.5 rounded-full overflow-hidden gap-1.5 bg-white p-0.5 mb-5 border border-slate-200" aria-hidden="true">
              {SITE_CONFIG.coaching.schedule.map((slot, idx) => (
                <div key={slot.label} style={{ flexGrow: slot.hours }} className={`${scheduleMeta[idx].bar} rounded-full`} />
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {SITE_CONFIG.coaching.schedule.map((slot, idx) => {
                const meta = scheduleMeta[idx];
                const Icon = meta.icon;
                return (
                  <div key={slot.label} className={`rounded-2xl border p-5 flex items-start gap-4 ${meta.tint}`}>
                    <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 shadow-sm ${meta.iconBg}`}>
                      <Icon aria-hidden="true" className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-muted">
                        {slot.label} · <span className="tabular-nums">{slot.hours} {slot.hours === 1 ? 'hr' : 'hrs'}</span>
                      </p>
                      <p className="font-display text-xl font-extrabold text-ink mt-0.5 tabular-nums">{slot.time}</p>
                      <p className="text-xs text-slate-body mt-1 leading-relaxed">{slot.detail}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-3xl bg-white border border-purple-200/80 p-6 sm:p-8 shadow-md grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 space-y-2">
              <span className="inline-block text-xs font-extrabold text-purple-700 bg-purple-100 px-3 py-1 rounded-full">
                Transparent Registration Fee
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-ink tabular-nums">
                {SITE_CONFIG.coaching.feeDisplay} one-time registration fee — no separate tuition fee.
              </h3>
              <p className="text-sm text-slate-body leading-relaxed">
                Covers the full 45-day batch (Offline Gajwel Campus &amp; Live Online Zoom, English &amp; Telugu Medium), daily study hours, free guided college exposure visits, and free admission counselling.
              </p>
            </div>
            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3 lg:justify-end">
              <a
                href={SITE_CONFIG.applyUrl}
                className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-orange-500 via-rose-500 to-pink-600 hover:from-orange-600 hover:to-pink-700 text-white font-bold text-sm px-5 py-3 rounded-full shadow-md whitespace-nowrap"
              >
                Take Admission Now
                <ArrowUpRight aria-hidden="true" className="w-4 h-4" />
              </a>
              <a
                href={SITE_CONFIG.whatsappChannelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm px-5 py-3 rounded-full shadow-md whitespace-nowrap"
              >
                <MessageCircle aria-hidden="true" className="w-4 h-4" />
                WhatsApp Channel
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
