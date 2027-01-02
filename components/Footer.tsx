import Link from 'next/link';
import Image from 'next/image';
import { Phone, Mail, MapPin, MessageCircle, ArrowUpRight, Clock } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/site-config';

export default function Footer() {
  return (
    <footer className="relative bg-[#071436] text-blue-100/90 overflow-hidden pb-28 md:pb-0">
      {/* Top Curved Wave Transition */}
      <div className="bg-[#f5f7ff] -mb-px">
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 76"
          preserveAspectRatio="none"
          className="w-full h-11 sm:h-16 block pointer-events-none"
        >
          <defs>
            <linearGradient id="footerGlobalWave" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#3B82F6" />
              <stop offset="48%" stopColor="#8B5CF6" />
              <stop offset="100%" stopColor="#EC4899" />
            </linearGradient>
          </defs>
          <path d="M0,44 C340,4 720,76 1140,22 C1300,4 1390,20 1440,30 L1440,76 L0,76 Z" fill="url(#footerGlobalWave)" />
          <path d="M0,58 C380,22 760,84 1200,40 C1330,26 1405,40 1440,48 L1440,76 L0,76 Z" fill="#071436" />
        </svg>
      </div>

      {/* Main Gradient Footer Body */}
      <div className="bg-gradient-to-br from-[#071436] via-[#0f1c52] to-[#261156]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 space-y-12">
          {/* Campus Visit Highlight Card */}
          <div className="rounded-3xl bg-white/[0.06] border border-white/15 p-5 sm:p-7 backdrop-blur-xs grid grid-cols-1 lg:grid-cols-12 gap-6 items-center shadow-2xl">
            <div className="lg:col-span-4 relative aspect-[16/9] rounded-2xl overflow-hidden border border-white/20 shadow-lg">
              <Image
                src="/images/campus-visit.jpg"
                alt="Rachakonda Solutions academic campus"
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover"
                unoptimized
              />
            </div>

            <div className="lg:col-span-5 space-y-2">
              <p className="text-xs font-bold text-amber-300 uppercase tracking-wider">
                Visit In Person
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                Visit Our Campus &amp; Get{' '}
                <span className="text-amber-300">Expert Guidance</span>
              </h2>
              <p className="text-xs sm:text-sm text-blue-100/90 leading-relaxed flex items-start gap-2 pt-1">
                <MapPin aria-hidden="true" className="w-4 h-4 text-pink-400 shrink-0 mt-0.5" />
                <span>{SITE_CONFIG.campus.full}</span>
              </p>
            </div>

            <div className="lg:col-span-3 flex flex-col gap-2.5">
              <a
                href={SITE_CONFIG.applyUrl}
                className="w-full inline-flex items-center justify-center gap-1.5 bg-gradient-to-r from-orange-500 via-rose-500 to-pink-600 hover:from-orange-600 hover:to-pink-700 text-white text-sm font-bold px-5 py-3 rounded-full shadow-lg"
              >
                Take Admission Now
                <ArrowUpRight aria-hidden="true" className="w-4 h-4" />
              </a>
              <a
                href={SITE_CONFIG.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-1.5 bg-white/10 hover:bg-white/20 border border-white/25 text-white text-xs font-semibold px-4 py-2.5 rounded-full transition-colors"
              >
                Open Google Maps
                <ArrowUpRight aria-hidden="true" className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* 4-Column Rich Navigation */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">
            {/* Brand Column */}
            <div className="lg:col-span-4 space-y-4">
              <Link href="/" className="inline-flex items-center gap-3">
                <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-white p-1 shrink-0 shadow-md">
                  <Image
                    src="/images/logo.webp"
                    alt="Rachakonda Solutions Private Limited logo"
                    fill
                    sizes="48px"
                    className="object-contain"
                    unoptimized
                  />
                </div>
                <div>
                  <p className="font-display font-extrabold text-xl text-white leading-tight">
                    Rachakonda <span className="text-amber-300">Solutions</span>
                  </p>
                  <p className="text-xs text-blue-200/90 tabular-nums mt-0.5">
                    Private Limited · EST. {SITE_CONFIG.established}
                  </p>
                </div>
              </Link>
              <p className="text-sm text-blue-100/80 leading-relaxed max-w-sm">
                {SITE_CONFIG.tagline}. Entrance exam coaching for EAPCET, NEET, POLYCET &amp; TSRJC paired with free college exposure visits and free admission counselling.
              </p>
              <div className="flex flex-wrap gap-2.5">
                <a
                  href={SITE_CONFIG.whatsappChannelUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold px-4 py-2.5 rounded-full shadow-md transition-colors"
                >
                  <MessageCircle aria-hidden="true" className="w-4 h-4" />
                  WhatsApp Channel
                  <ArrowUpRight aria-hidden="true" className="w-3.5 h-3.5" />
                </a>
                <a
                  href={SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-500 via-pink-500 to-purple-600 hover:from-amber-400 hover:via-pink-400 hover:to-purple-500 text-white text-xs font-bold px-4 py-2.5 rounded-full shadow-md transition-all"
                >
                  <svg aria-hidden="true" viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                  </svg>
                  Instagram
                  <ArrowUpRight aria-hidden="true" className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Coaching Programs */}
            <div className="lg:col-span-2">
              <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-amber-300" aria-hidden="true" />
                Coaching
              </h3>
              <ul className="space-y-2.5 text-sm">
                {SITE_CONFIG.courses.map((course) => (
                  <li key={course.id}>
                    <Link href={`/education/${course.id}`} className="text-blue-100/80 hover:text-amber-300 transition-colors">
                      {course.name}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href="/education" className="text-amber-300 hover:text-amber-200 font-semibold transition-colors">
                    All Programs &amp; Fee
                  </Link>
                </li>
              </ul>
            </div>

            {/* Guidance & Links */}
            <div className="lg:col-span-3">
              <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-pink-400" aria-hidden="true" />
                Student Guidance
              </h3>
              <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
                {[
                  { name: 'After 10th', path: '/after-10th' },
                  { name: 'After Inter', path: '/after-inter' },
                  { name: 'After Degree', path: '/after-degree' },
                  { name: 'Colleges', path: '/colleges' },
                  { name: 'Exams', path: '/exams' },
                  { name: 'Scholarships', path: '/scholarships' },
                  { name: 'Govt Jobs', path: '/government-jobs' },
                  { name: 'Resources', path: '/resources' },
                  { name: 'About Us', path: '/about' },
                  { name: 'Careers', path: '/careers' },
                ].map((link) => (
                  <li key={link.name}>
                    <Link href={link.path} className="text-blue-100/80 hover:text-white transition-colors">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact & Timings */}
            <div className="lg:col-span-3 space-y-4">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400" aria-hidden="true" />
                Admissions Desk
              </h3>
              <div className="space-y-2.5 text-sm">
                <div className="flex items-start gap-2.5">
                  <Phone aria-hidden="true" className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <div className="flex flex-col gap-0.5 tabular-nums">
                    {SITE_CONFIG.phones.map((p) => (
                      <a key={p.href} href={p.href} className="font-bold text-white hover:text-amber-300 transition-colors">
                        {p.display}
                      </a>
                    ))}
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Mail aria-hidden="true" className="w-4 h-4 text-sky-300 shrink-0 mt-0.5" />
                  <a href={`mailto:${SITE_CONFIG.email}`} className="text-blue-100/90 hover:text-white break-all transition-colors">
                    {SITE_CONFIG.email}
                  </a>
                </div>
                <div className="flex items-start gap-2.5 text-xs text-blue-100/80 tabular-nums">
                  <Clock aria-hidden="true" className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
                  <span>
                    Morning Study 8:00–9:00 AM<br />
                    Classes 9:00 AM–5:00 PM<br />
                    Evening Study 5:00–8:30 PM
                  </span>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                <a
                  href="https://exam.rachakondasolutions.com"
                  className="inline-flex items-center gap-1.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold px-3.5 py-2 rounded-full transition-colors"
                >
                  CBT Exam Portal
                  <ArrowUpRight aria-hidden="true" className="w-3.5 h-3.5" />
                </a>
                <a
                  href="https://exam.rachakondasolutions.com/teacher"
                  className="inline-flex items-center gap-1.5 border border-white/25 hover:border-amber-300 text-white hover:text-amber-300 text-xs font-semibold px-3.5 py-2 rounded-full transition-colors"
                >
                  Faculty Login
                  <ArrowUpRight aria-hidden="true" className="w-3.5 h-3.5" />
                </a>
                <a
                  href="https://crm.rachakondasolutions.com/crm/login"
                  className="inline-flex items-center gap-1.5 border border-white/25 hover:border-amber-300 text-white hover:text-amber-300 text-xs font-semibold px-3.5 py-2 rounded-full transition-colors"
                >
                  Staff CRM Login
                  <ArrowUpRight aria-hidden="true" className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="bg-[#040d24] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 md:pr-20 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-blue-200/75">
          <p className="text-center sm:text-left tabular-nums">
            © {new Date().getFullYear()} {SITE_CONFIG.legalName} (EST. {SITE_CONFIG.established}). All rights reserved.
          </p>
          <div className="flex flex-wrap justify-center items-center gap-5">
            <Link href="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
            <Link href="/contact" className="hover:text-white transition-colors">
              Contact
            </Link>
            <div className="flex items-center gap-2 pl-2 border-l border-white/15">
              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Rachakonda Solutions on Instagram"
                className="w-7 h-7 rounded-full bg-gradient-to-tr from-amber-500 via-pink-500 to-purple-600 text-white flex items-center justify-center hover:scale-110 transition-transform shadow-sm"
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-none stroke-current" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a
                href={SITE_CONFIG.whatsappChannelUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Rachakonda Solutions on WhatsApp Channel"
                className="w-7 h-7 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white flex items-center justify-center hover:scale-110 transition-transform shadow-sm"
              >
                <MessageCircle aria-hidden="true" className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
