'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, X, ChevronDown, Phone, ArrowUpRight, MessageCircle, LogIn, MonitorCheck, BookOpenCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { SITE_CONFIG } from '@/lib/site-config';

const CRM_LOGIN_URL = 'https://crm.rachakondasolutions.com/crm/login';
const CBT_STUDENT_URL = 'https://exam.rachakondasolutions.com';
const CBT_TEACHER_URL = 'https://exam.rachakondasolutions.com/teacher';

const loginOptions = [
  {
    name: 'Student CBT Exam Portal',
    desc: 'Mock tests, results & printable scorecard',
    href: CBT_STUDENT_URL,
    icon: MonitorCheck,
    badge: 'Exams',
  },
  {
    name: 'Faculty / Teacher Desk',
    desc: 'Question bank, CSV import & insights',
    href: CBT_TEACHER_URL,
    icon: BookOpenCheck,
    badge: 'Faculty',
  },
  {
    name: 'Staff & CRM Login',
    desc: 'Admissions, telecallers & admin desk',
    href: CRM_LOGIN_URL,
    icon: LogIn,
    badge: 'CRM',
  },
];

const navGroups = [
  {
    label: 'Pathways',
    items: [
      { name: 'After 10th', href: '/after-10th', desc: 'Intermediate, POLYCET, TSRJC & ITI options' },
      { name: 'After Intermediate', href: '/after-inter', desc: 'Engineering, Medical, Commerce & Law' },
      { name: 'After Degree', href: '/after-degree', desc: 'Govt jobs, PG & higher education' },
    ],
  },
  {
    label: 'Explore',
    items: [
      { name: 'Colleges', href: '/colleges', desc: 'Universities & colleges in TS & AP' },
      { name: 'Entrance Exams', href: '/exams', desc: 'EAPCET, NEET, POLYCET, TSRJC & more' },
      { name: 'Scholarships', href: '/scholarships', desc: 'State & national financial aid guides' },
      { name: 'Govt Jobs', href: '/government-jobs', desc: 'TGPSC, APPSC, Police & central exams' },
      { name: 'Study Resources', href: '/resources', desc: 'Official portals & exam prep tips' },
      { name: 'Career Guidance', href: '/career-guidance', desc: 'Structured roadmaps by stream' },
    ],
  },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const [openLogin, setOpenLogin] = useState(false);
  const [openMobileGroup, setOpenMobileGroup] = useState<string | null>('Pathways');
  const pathname = usePathname();
  const dropdownRef = useRef<HTMLDivElement>(null);
  const loginRef = useRef<HTMLDivElement>(null);
  const mobileLoginRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 16);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setOpenGroup(null);
      }
      const inDesktopLogin = loginRef.current && loginRef.current.contains(e.target as Node);
      const inMobileLogin = mobileLoginRef.current && mobileLoginRef.current.contains(e.target as Node);
      if (!inDesktopLogin && !inMobileLogin) {
        setOpenLogin(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenGroup(null);
        setOpenLogin(false);
        setIsMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setOpenGroup(null);
    setOpenLogin(false);
  }, [pathname]);

  const linkClass = (active: boolean) =>
    `px-3 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap ${
      active
        ? 'text-royal bg-blue-50 font-semibold'
        : 'text-slate-body hover:text-ink hover:bg-slate-100'
    }`;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-[box-shadow,background-color] duration-200 border-b border-slate-200/80 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-lg shadow-sm'
          : 'bg-white/98 backdrop-blur-md'
      }`}
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-[72px] gap-1.5 sm:gap-4">
          {/* Brand — NO location name in header */}
          <Link href="/" className="flex items-center gap-1.5 sm:gap-2.5 shrink-0 group">
            <div className="relative w-8 h-8 min-[390px]:w-9 min-[390px]:h-9 sm:w-11 sm:h-11 rounded-xl overflow-hidden bg-white border border-slate-200 shadow-xs p-0.5 shrink-0">
              <Image
                src="/images/logo.webp"
                alt="Rachakonda Solutions Private Limited logo"
                fill
                sizes="44px"
                className="object-contain"
                priority
                unoptimized
              />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-display font-bold text-[13px] min-[390px]:text-[14px] sm:text-lg text-ink tracking-tight whitespace-nowrap">
                Rachakonda <span className="text-saffron">Solutions</span>
              </span>
              <span className="text-[10px] sm:text-[11px] font-semibold text-forest mt-0.5 tabular-nums tracking-wide">
                EST. {SITE_CONFIG.established}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav ref={dropdownRef} aria-label="Main navigation" className="hidden lg:flex items-center gap-1">
            <Link href="/education" className={linkClass(pathname.startsWith('/education'))}>
              Programs
            </Link>

            <a
              href={SITE_CONFIG.entranceExamUrl}
              className="px-3 py-1.5 text-sm font-bold rounded-full bg-amber-100 text-amber-900 hover:bg-amber-200 border border-amber-300/80 transition-colors whitespace-nowrap inline-flex items-center gap-1.5"
            >
              <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" aria-hidden="true" />
              Entrance Test
            </a>

            {navGroups.map((group) => {
              const isGroupActive = group.items.some((item) => pathname.startsWith(item.href));
              const isOpen = openGroup === group.label;
              return (
                <div key={group.label} className="relative">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-haspopup="menu"
                    onClick={() => setOpenGroup(isOpen ? null : group.label)}
                    className={`flex items-center gap-1 px-3 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap ${
                      isGroupActive || isOpen
                        ? 'text-royal bg-blue-50 font-semibold'
                        : 'text-slate-body hover:text-ink hover:bg-slate-100'
                    }`}
                  >
                    {group.label}
                    <ChevronDown
                      aria-hidden="true"
                      className={`w-3.5 h-3.5 text-slate-muted transition-transform duration-150 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        role="menu"
                        initial={{ opacity: 0, y: 8, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 6, scale: 0.98 }}
                        transition={{ duration: 0.14 }}
                        className="absolute top-full left-0 mt-2 w-72 bg-white rounded-2xl border border-slate-200 shadow-xl py-2 z-50"
                      >
                        {group.items.map((item) => {
                          const active = pathname.startsWith(item.href);
                          return (
                            <Link
                              key={item.href}
                              href={item.href}
                              role="menuitem"
                              className={`block px-4 py-2.5 mx-1.5 rounded-xl transition-colors ${
                                active ? 'bg-blue-50' : 'hover:bg-slate-50'
                              }`}
                            >
                              <span
                                className={`block text-sm font-semibold ${
                                  active ? 'text-royal' : 'text-ink'
                                }`}
                              >
                                {item.name}
                              </span>
                              <span className="block text-xs text-slate-muted mt-0.5">
                                {item.desc}
                              </span>
                            </Link>
                          );
                        })}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}

            <Link href="/about" className={linkClass(pathname === '/about')}>
              About
            </Link>
            <Link href="/contact" className={linkClass(pathname === '/contact')}>
              Contact
            </Link>
          </nav>

          {/* Desktop Right Actions — Login Dropdown + Apply Now */}
          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
            <div ref={loginRef} className="relative">
              <button
                type="button"
                aria-expanded={openLogin}
                aria-haspopup="menu"
                onClick={() => {
                  setOpenGroup(null);
                  setOpenLogin(!openLogin);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-slate-300 bg-white hover:bg-slate-50 text-ink text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <LogIn aria-hidden="true" className="w-4 h-4 text-royal" />
                Login
                <ChevronDown
                  aria-hidden="true"
                  className={`w-3.5 h-3.5 text-slate-muted transition-transform duration-150 ${
                    openLogin ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <AnimatePresence>
                {openLogin && (
                  <motion.div
                    role="menu"
                    initial={{ opacity: 0, y: 8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.98 }}
                    transition={{ duration: 0.14 }}
                    className="absolute top-full right-0 mt-2 w-80 bg-white rounded-2xl border border-slate-200 shadow-xl py-2 z-50"
                  >
                    {loginOptions.map((opt) => {
                      const Icon = opt.icon;
                      return (
                        <a
                          key={opt.href}
                          href={opt.href}
                          role="menuitem"
                          className="flex items-start gap-3 px-4 py-2.5 mx-1.5 rounded-xl hover:bg-blue-50/70 transition-colors"
                        >
                          <span className="mt-0.5 p-2 rounded-lg bg-blue-50 text-royal shrink-0">
                            <Icon aria-hidden="true" className="w-4 h-4" />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="flex items-center justify-between gap-2">
                              <span className="text-sm font-semibold text-ink">{opt.name}</span>
                              <span className="text-[10px] font-bold uppercase tracking-wide px-1.5 py-0.5 rounded-full bg-slate-100 text-slate-body">
                                {opt.badge}
                              </span>
                            </span>
                            <span className="block text-xs text-slate-muted mt-0.5">{opt.desc}</span>
                          </span>
                        </a>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            <a
              href={SITE_CONFIG.applyUrl}
              className="inline-flex items-center gap-1.5 bg-gradient-to-r from-orange-500 via-rose-500 to-pink-600 hover:from-orange-600 hover:via-rose-600 hover:to-pink-700 text-white text-sm font-bold px-5 py-2.5 rounded-full transition-shadow shadow-md shadow-pink-500/25 hover:shadow-lg whitespace-nowrap"
            >
              Apply Now
              <ArrowUpRight aria-hidden="true" className="w-4 h-4" />
            </a>
          </div>

          {/* Mobile Controls — Login dropdown + Call + Menu inside 360px+ */}
          <div className="flex lg:hidden items-center gap-1 sm:gap-1.5 shrink-0">
            <div ref={mobileLoginRef} className="relative">
              <button
                type="button"
                aria-label="Login portals"
                aria-expanded={openLogin}
                aria-haspopup="menu"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  setOpenLogin(!openLogin);
                }}
                className="inline-flex items-center gap-1 px-2 sm:px-2.5 py-2 rounded-lg border border-blue-200 bg-blue-50 text-royal text-[11px] sm:text-xs font-bold transition-colors whitespace-nowrap"
              >
                <LogIn aria-hidden="true" className="w-3.5 h-3.5" />
                <span>Login</span>
                <ChevronDown
                  aria-hidden="true"
                  className={`w-3 h-3 transition-transform duration-150 ${openLogin ? 'rotate-180' : ''}`}
                />
              </button>
              <AnimatePresence>
                {openLogin && (
                  <motion.div
                    role="menu"
                    initial={{ opacity: 0, y: 6, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 4, scale: 0.98 }}
                    transition={{ duration: 0.14 }}
                    className="absolute top-full right-0 mt-2 w-72 max-w-[calc(100vw-24px)] bg-white rounded-2xl border border-slate-200 shadow-xl py-2 z-50"
                  >
                    {loginOptions.map((opt) => {
                      const Icon = opt.icon;
                      return (
                        <a
                          key={opt.href}
                          href={opt.href}
                          role="menuitem"
                          className="flex items-start gap-2.5 px-3.5 py-2.5 mx-1.5 rounded-xl hover:bg-blue-50/70 transition-colors"
                        >
                          <span className="mt-0.5 p-1.5 rounded-lg bg-blue-50 text-royal shrink-0">
                            <Icon aria-hidden="true" className="w-4 h-4" />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block text-xs font-bold text-ink">{opt.name}</span>
                            <span className="block text-[11px] text-slate-muted mt-0.5">{opt.desc}</span>
                          </span>
                        </a>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            <a
              href={SITE_CONFIG.phones[0].href}
              aria-label={`Call ${SITE_CONFIG.phones[0].display}`}
              className="inline-flex items-center justify-center gap-1 p-2 sm:px-2.5 rounded-lg border border-emerald-200 bg-emerald-50 text-forest text-xs font-bold transition-colors"
            >
              <Phone aria-hidden="true" className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
              <span className="hidden sm:inline">Call</span>
            </a>
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isMobileMenuOpen}
              className="p-2 rounded-lg border border-slate-200 text-ink hover:bg-slate-100 transition-colors"
            >
              {isMobileMenuOpen ? <X className="w-4 h-4 sm:w-5 sm:h-5" /> : <Menu className="w-4 h-4 sm:w-5 sm:h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Sheet */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden bg-white border-t border-slate-200 overflow-hidden max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain shadow-2xl"
          >
            <div className="px-4 py-5 space-y-4">
              {/* Energetic Admissions Card (NO fee tag) */}
              <div className="hero-canvas text-white rounded-2xl p-4 space-y-3">
                <div>
                  <p className="text-xs font-semibold text-amber-300">Admissions Open · 45-Day &amp; 30-Day Batches</p>
                  <p className="font-display text-lg font-bold mt-0.5">
                    EAPCET, NEET, POLYCET, TSRJC, KGBV &amp; MJP
                  </p>
                  <p className="text-xs text-blue-100 mt-1">
                    Offline &amp; Live Online Zoom · English &amp; Telugu Medium
                  </p>
                </div>
                <a
                  href={SITE_CONFIG.applyUrl}
                  className="w-full inline-flex items-center justify-center gap-1.5 bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold text-sm py-2.5 px-4 rounded-xl shadow-md"
                >
                  Take Admission Now
                  <ArrowUpRight aria-hidden="true" className="w-4 h-4" />
                </a>
              </div>

              <div className="space-y-1 border-b border-slate-100 pb-3">
                <Link
                  href="/"
                  className={`block px-3 py-2.5 rounded-xl text-sm font-semibold ${
                    pathname === '/' ? 'bg-blue-50 text-royal' : 'text-ink hover:bg-slate-50'
                  }`}
                >
                  Home
                </Link>
                <a
                  href={SITE_CONFIG.entranceExamUrl}
                  className="flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-extrabold bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 shadow-sm mb-1"
                >
                  <span>Free Admission Entrance Exam</span>
                  <span className="px-2 py-0.5 rounded-full bg-white/80 text-[10px] font-black uppercase">Live</span>
                </a>
                <Link
                  href="/education"
                  className={`block px-3 py-2.5 rounded-xl text-sm font-semibold ${
                    pathname.startsWith('/education') ? 'bg-blue-50 text-royal' : 'text-ink hover:bg-slate-50'
                  }`}
                >
                  Coaching Programs
                </Link>

                {navGroups.map((group) => {
                  const isOpen = openMobileGroup === group.label;
                  return (
                    <div key={group.label}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenMobileGroup(isOpen ? null : group.label)}
                        className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-semibold text-ink hover:bg-slate-50"
                      >
                        <span>{group.label}</span>
                        <ChevronDown
                          aria-hidden="true"
                          className={`w-4 h-4 text-slate-muted transition-transform ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="overflow-hidden pl-4 ml-3 border-l-2 border-blue-100 space-y-0.5 py-1"
                          >
                            {group.items.map((item) => (
                              <Link
                                key={item.href}
                                href={item.href}
                                className={`block px-3 py-2 rounded-lg text-sm ${
                                  pathname.startsWith(item.href)
                                    ? 'bg-blue-50 text-royal font-semibold'
                                    : 'text-slate-body hover:bg-slate-50'
                                }`}
                              >
                                {item.name}
                              </Link>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}

                <Link
                  href="/about"
                  className={`block px-3 py-2.5 rounded-xl text-sm font-semibold ${
                    pathname === '/about' ? 'bg-blue-50 text-royal' : 'text-ink hover:bg-slate-50'
                  }`}
                >
                  About Us
                </Link>
                <Link
                  href="/contact"
                  className={`block px-3 py-2.5 rounded-xl text-sm font-semibold ${
                    pathname === '/contact' ? 'bg-blue-50 text-royal' : 'text-ink hover:bg-slate-50'
                  }`}
                >
                  Contact &amp; Campus
                </Link>
              </div>

              <div className="space-y-2.5">
                <div className="grid grid-cols-2 gap-2">
                  {SITE_CONFIG.phones.map((p) => (
                    <a
                      key={p.href}
                      href={p.href}
                      className="flex flex-col items-center justify-center py-2.5 px-2 rounded-xl border border-slate-200 bg-slate-50 text-ink"
                    >
                      <span className="text-[11px] text-slate-muted">{p.label}</span>
                      <span className="text-xs font-bold tabular-nums mt-0.5">{p.display}</span>
                    </a>
                  ))}
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <a
                    href={SITE_CONFIG.whatsappChannelUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-forest-soft border border-emerald-200 text-forest text-xs font-bold"
                  >
                    <MessageCircle aria-hidden="true" className="w-4 h-4 shrink-0" />
                    WhatsApp
                  </a>
                  <a
                    href={SITE_CONFIG.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-gradient-to-r from-amber-50 via-pink-50 to-purple-50 border border-pink-200 text-pink-700 text-xs font-bold"
                  >
                    <svg aria-hidden="true" viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-current shrink-0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                      <circle cx="12" cy="12" r="4" />
                      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                    </svg>
                    Instagram
                  </a>
                </div>
                <a
                  href={CBT_STUDENT_URL}
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-royal text-white text-sm font-bold shadow-sm"
                >
                  <MonitorCheck aria-hidden="true" className="w-4 h-4" />
                  CBT Exam Portal (Students)
                </a>
                <a
                  href={CBT_TEACHER_URL}
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-slate-50 border border-slate-200 text-ink text-sm font-semibold"
                >
                  <BookOpenCheck aria-hidden="true" className="w-4 h-4 text-royal" />
                  Faculty / Teacher Login
                </a>
                <a
                  href={CRM_LOGIN_URL}
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-blue-50 border border-blue-200 text-royal text-sm font-bold"
                >
                  <LogIn aria-hidden="true" className="w-4 h-4" />
                  Staff &amp; CRM Login
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
