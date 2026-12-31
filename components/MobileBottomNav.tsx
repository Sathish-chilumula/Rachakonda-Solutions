'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, BookOpen, GraduationCap, Compass, ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/site-config';

export default function MobileBottomNav() {
  const pathname = usePathname();
  if (pathname?.startsWith('/crm')) return null;

  const items = [
    { label: 'Home', href: '/', icon: Home, active: pathname === '/' },
    { label: 'Programs', href: '/education', icon: GraduationCap, active: pathname.startsWith('/education') },
    { label: 'Exams', href: '/exams', icon: BookOpen, active: pathname.startsWith('/exams') },
    {
      label: 'Guidance',
      href: '/career-guidance',
      icon: Compass,
      active: pathname.startsWith('/career-guidance') || pathname.startsWith('/after-'),
    },
  ];

  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-lg border-t border-slate-200 shadow-[0_-6px_24px_rgba(11,22,51,0.08)] md:hidden pb-[max(env(safe-area-inset-bottom),4px)]"
    >
      <div className="grid grid-cols-5 items-center h-16 px-1.5">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.label}
              href={item.href}
              className={`flex flex-col items-center justify-center gap-1 py-1.5 rounded-xl transition-colors ${
                item.active ? 'text-royal bg-blue-50/80 font-bold' : 'text-slate-muted font-medium'
              }`}
            >
              <Icon aria-hidden="true" className="w-5 h-5" />
              <span className="text-[11px] leading-none">{item.label}</span>
            </Link>
          );
        })}

        <a
          href={SITE_CONFIG.applyUrl}
          className="flex flex-col items-center justify-center gap-1 py-1.5 mx-0.5 rounded-xl bg-gradient-to-tr from-orange-600 to-amber-500 text-white font-bold shadow-md shadow-orange-500/25"
        >
          <ArrowUpRight aria-hidden="true" className="w-5 h-5" />
          <span className="text-[11px] leading-none">Apply</span>
        </a>
      </div>
    </nav>
  );
}
