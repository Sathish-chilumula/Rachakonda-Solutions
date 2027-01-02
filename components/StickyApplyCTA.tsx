'use client';

import { useState, useEffect } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/site-config';

export default function StickyApplyCTA() {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (dismissed) return;
      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 360;
      setVisible(window.scrollY > 560 && !nearBottom);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [dismissed]);

  if (!visible || dismissed) return null;

  return (
    <aside
      aria-label="Admissions bar"
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-30 hidden md:block"
    >
      <div className="bg-ink/95 backdrop-blur-lg text-white pl-5 pr-2 py-2 rounded-full shadow-2xl border border-white/15 flex items-center gap-4">
        <div className="flex items-center gap-2.5 text-sm whitespace-nowrap">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse shrink-0" aria-hidden="true" />
          <span className="font-bold">Admissions open</span>
          <span className="text-blue-200">
            EAPCET · NEET · POLYCET · TSRJC · KGBV · MJP
          </span>
        </div>
        <a
          href={SITE_CONFIG.applyUrl}
          className="inline-flex items-center gap-1 bg-gradient-to-r from-orange-500 via-rose-500 to-pink-600 hover:from-orange-600 hover:to-pink-700 text-white text-xs font-bold px-4 py-2 rounded-full transition-shadow shadow-md whitespace-nowrap"
        >
          Take Admission Now
          <ArrowUpRight aria-hidden="true" className="w-3.5 h-3.5" />
        </a>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Dismiss admissions bar"
          className="p-1.5 rounded-full text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </aside>
  );
}
