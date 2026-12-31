import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/site-config';

export default function NotFound() {
  return (
    <div className="min-h-[70vh] bg-ledger flex items-center justify-center px-4 py-16">
      <div className="max-w-lg w-full text-center space-y-5">
        <p className="text-sm font-semibold text-saffron tabular-nums">404</p>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-ink">
          Page not found
        </h1>
        <p className="text-sm sm:text-base text-slate-body">
          The page you tried to open may have moved. You can return home or explore our active entrance coaching programs.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            href="/"
            className="bg-ink hover:bg-ink-soft text-white font-semibold text-sm px-5 py-2.5 rounded-lg transition-colors"
          >
            Back to Home
          </Link>
          <a
            href={SITE_CONFIG.applyUrl}
            className="inline-flex items-center gap-1.5 bg-saffron hover:bg-saffron-hover text-white font-semibold text-sm px-5 py-2.5 rounded-lg transition-colors"
          >
            Apply for Admission
            <ArrowUpRight aria-hidden="true" className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
