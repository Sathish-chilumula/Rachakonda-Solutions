'use client';

import { usePathname } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingChatWidget from '@/components/FloatingChatWidget';
import StickyApplyCTA from '@/components/StickyApplyCTA';
import MobileBottomNav from '@/components/MobileBottomNav';

export default function LayoutWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isCRM = pathname?.startsWith('/crm');

  if (isCRM) {
    return (
      <main id="main-content" className="w-full min-h-screen">
        {children}
      </main>
    );
  }

  return (
    <>
      <Header />
      <main id="main-content" className="flex-grow pt-16 sm:pt-[72px] pb-16 md:pb-0">
        {children}
      </main>
      <Footer />
      <FloatingChatWidget />
      <StickyApplyCTA />
      <MobileBottomNav />
    </>
  );
}
