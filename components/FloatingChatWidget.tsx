'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Bell, ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/site-config';

export default function FloatingChatWidget() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  const message =
    'Hi Rachakonda Solutions, I would like details about the 45-day coaching for EAPCET, NEET, POLYCET or TSRJC (₹2,500 registration fee) and free admission counselling.';
  const whatsappUrl = `${SITE_CONFIG.whatsappDirectUrl}?text=${encodeURIComponent(message)}`;

  return (
    <aside
      aria-label="WhatsApp support and updates"
      className="fixed bottom-20 md:bottom-6 right-4 md:right-6 z-40 flex flex-col items-end"
    >
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.16 }}
            className="bg-white rounded-xl shadow-2xl border border-rule p-5 mb-3 w-[calc(100vw-2rem)] max-w-xs overscroll-contain"
          >
            <div className="flex items-start justify-between gap-3 mb-4">
              <div>
                <h2 className="font-semibold text-ink text-sm">Admissions Desk on WhatsApp</h2>
                <p className="text-xs text-slate-muted mt-0.5 tabular-nums">
                  {SITE_CONFIG.phones[0].display} · {SITE_CONFIG.phones[1].display}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close WhatsApp menu"
                className="p-1 rounded-md text-slate-muted hover:text-ink hover:bg-ledger transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2.5">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                className="w-full inline-flex items-center justify-center gap-2 bg-forest hover:bg-ink text-white text-sm font-semibold py-2.5 px-4 rounded-lg transition-colors"
              >
                <MessageCircle aria-hidden="true" className="w-4 h-4" />
                Chat on WhatsApp
              </a>
              <a
                href={SITE_CONFIG.whatsappChannelUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                className="w-full inline-flex items-center justify-center gap-2 bg-forest-soft hover:bg-forest/15 text-forest border border-forest/20 text-sm font-semibold py-2.5 px-4 rounded-lg transition-colors"
              >
                <Bell aria-hidden="true" className="w-4 h-4" />
                Join WhatsApp Channel
                <ArrowUpRight aria-hidden="true" className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? 'Close WhatsApp options' : 'Open WhatsApp options'}
        aria-expanded={isOpen}
        className="w-13 h-13 rounded-full bg-forest hover:bg-ink text-white shadow-lg flex items-center justify-center transition-colors"
      >
        {isOpen ? (
          <X aria-hidden="true" className="w-6 h-6" />
        ) : (
          <MessageCircle aria-hidden="true" className="w-6 h-6" />
        )}
      </button>
    </aside>
  );
}
