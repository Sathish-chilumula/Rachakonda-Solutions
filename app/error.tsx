'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { AlertCircle } from 'lucide-react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-[70vh] bg-ledger flex items-center justify-center p-6">
      <div className="bg-white p-8 rounded-2xl border border-rule max-w-md w-full text-center space-y-5">
        <div className="w-12 h-12 rounded-full bg-saffron-soft text-saffron flex items-center justify-center mx-auto">
          <AlertCircle aria-hidden="true" className="w-6 h-6" />
        </div>
        <div>
          <h1 className="font-display text-2xl font-semibold text-ink">Something went wrong</h1>
          <p className="text-sm text-slate-body mt-2">
            This page could not finish loading. Please try again or return to the homepage.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-2.5 justify-center">
          <button
            type="button"
            onClick={() => reset()}
            className="bg-saffron hover:bg-saffron-hover text-white font-semibold text-sm py-2.5 px-5 rounded-lg transition-colors"
          >
            Try again
          </button>
          <Link
            href="/"
            className="border border-rule hover:bg-ledger text-ink font-semibold text-sm py-2.5 px-5 rounded-lg transition-colors"
          >
            Return home
          </Link>
        </div>
      </div>
    </div>
  );
}
