import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

interface PageHeaderProps {
  sectionLabel: string;
  title: string;
  description: string;
  breadcrumb?: { label: string; href?: string }[];
  children?: React.ReactNode;
}

export default function PageHeader({
  sectionLabel,
  title,
  description,
  breadcrumb,
  children,
}: PageHeaderProps) {
  return (
    <section className="relative bg-gradient-to-br from-[#071436] via-[#132568] to-[#3b1578] text-white overflow-hidden">
      {/* Subtle ambient glow matching homepage */}
      <div className="absolute -top-20 right-0 w-96 h-96 rounded-full bg-pink-500/20 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-80 h-80 rounded-full bg-blue-500/20 blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-9 pb-16 sm:pt-11 sm:pb-20">
        {breadcrumb && breadcrumb.length > 0 && (
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-blue-200 mb-4">
            {breadcrumb.map((item, idx) => (
              <span key={item.label} className="inline-flex items-center gap-1.5">
                {idx > 0 && <ChevronRight aria-hidden="true" className="w-3.5 h-3.5 text-blue-300/60" />}
                {item.href ? (
                  <Link href={item.href} className="hover:text-white transition-colors">
                    {item.label}
                  </Link>
                ) : (
                  <span className="text-amber-300 font-semibold">{item.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}

        <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/12 border border-sky-300/35 text-[11px] sm:text-xs font-semibold text-amber-300 mb-3">
          {sectionLabel}
        </span>

        <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.85rem] font-extrabold tracking-tight leading-[1.1] max-w-3xl">
          {title}
        </h1>

        <p className="mt-3 text-sm sm:text-base text-blue-50/90 leading-relaxed max-w-2xl">
          {description}
        </p>

        {children && <div className="mt-6">{children}</div>}
      </div>

      {/* Matching electric blue -> violet -> pink bottom SVG wave */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 72"
        preserveAspectRatio="none"
        className="absolute bottom-0 left-0 right-0 w-full h-9 sm:h-12 pointer-events-none"
      >
        <defs>
          <linearGradient id="subHeroWave" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#3B82F6" />
            <stop offset="50%" stopColor="#A855F7" />
            <stop offset="100%" stopColor="#EC4899" />
          </linearGradient>
        </defs>
        <path
          d="M0,34 C300,72 680,4 1080,40 C1260,56 1370,30 1440,18 L1440,72 L0,72 Z"
          fill="url(#subHeroWave)"
          opacity="0.9"
        />
        <path
          d="M0,46 C340,80 720,18 1120,50 C1290,64 1385,42 1440,30 L1440,72 L0,72 Z"
          fill="#FFFFFF"
        />
      </svg>
    </section>
  );
}
