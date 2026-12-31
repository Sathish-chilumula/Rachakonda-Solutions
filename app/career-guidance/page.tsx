import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Check, GraduationCap, Compass, Briefcase, Building2, ClipboardList, BookMarked } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import { SITE_CONFIG } from '@/lib/site-config';

export const metadata: Metadata = {
  title: 'Career Guidance Hub',
  description:
    'Free career roadmaps after 10th, Intermediate, and Degree for Telangana & Andhra Pradesh students — backed by live entrance coaching and free admission counselling.',
};

const stageCards = [
  { title: 'After 10th Class', desc: 'MPC, BiPC, CEC/MEC, HEC, POLYCET diploma, TSRJC & ITI options.', href: '/after-10th', icon: GraduationCap, gradient: 'from-purple-600 to-indigo-600' },
  { title: 'After Intermediate', desc: 'Engineering, Medical, Pharmacy, Agriculture, Commerce, Arts & Law.', href: '/after-inter', icon: Compass, gradient: 'from-emerald-600 to-teal-600' },
  { title: 'After Graduation', desc: 'TGPSC/APPSC, banking, MBA/MCA, M.Tech & research fellowships.', href: '/after-degree', icon: Briefcase, gradient: 'from-blue-600 to-indigo-600' },
  { title: 'Undergraduate Programs', desc: 'Degree comparison across duration, entry exams & scope.', href: '/career-guidance/undergraduate', icon: Building2, gradient: 'from-orange-500 to-amber-500' },
  { title: 'Postgraduate Paths', desc: 'Masters in India & abroad, GATE, ICET, NET & fellowships.', href: '/career-guidance/postgraduate', icon: BookMarked, gradient: 'from-pink-600 to-rose-500' },
  { title: 'Entrance Exam Directory', desc: 'Eligibility, conducting authorities & official portals.', href: '/exams', icon: ClipboardList, gradient: 'from-sky-600 to-blue-700' },
];

export default function CareerGuidancePage() {
  return (
    <div className="bg-white text-ink">
      <PageHeader
        sectionLabel="Free Guidance for TS & AP Families"
        title="Career Guidance Hub"
        description="Honest roadmaps from Class 10 through postgraduate admissions — paired with 45-day coaching for EAPCET, NEET, POLYCET & TSRJC and free admission counselling."
        breadcrumb={[{ label: 'Home', href: '/' }, { label: 'Career Guidance' }]}
      >
        <div className="flex flex-wrap gap-3">
          <a href={SITE_CONFIG.applyUrl} className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-500 via-rose-500 to-pink-600 text-white text-sm font-bold px-6 py-3 rounded-full shadow-lg">
            Take Admission Now <ArrowUpRight aria-hidden="true" className="w-4 h-4" />
          </a>
          <Link href="/contact" className="inline-flex items-center gap-2 bg-white/12 hover:bg-white/20 border border-white/35 text-white text-sm font-semibold px-5 py-3 rounded-full">
            Book Free Counselling
          </Link>
        </div>
      </PageHeader>

      <section className="py-12 sm:py-16 bg-[#f5f7ff]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div>
            <div className="flex items-center gap-2.5 mb-6">
              <span className="w-7 h-1 rounded-full bg-gradient-to-r from-pink-500 to-purple-500" aria-hidden="true" />
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-ink">Choose Your Current Stage</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {stageCards.map((card) => {
                const Icon = card.icon;
                return (
                  <Link
                    key={card.href}
                    href={card.href}
                    className="group bg-white rounded-3xl border border-slate-200 p-6 shadow-xs hover:shadow-xl hover:-translate-y-0.5 transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${card.gradient} text-white flex items-center justify-center shadow-md mb-4`}>
                        <Icon aria-hidden="true" className="w-6 h-6" />
                      </div>
                      <h3 className="font-display text-xl font-extrabold text-ink group-hover:text-purple-700 transition-colors">
                        {card.title}
                      </h3>
                      <p className="text-sm text-slate-body mt-2 leading-relaxed">{card.desc}</p>
                    </div>
                    <span className="mt-5 inline-flex items-center gap-1 text-sm font-bold text-ink group-hover:text-purple-700">
                      Open guide <ArrowRight aria-hidden="true" className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SITE_CONFIG.coaching.bonuses.map((bonus) => (
              <div key={bonus.title} className="rounded-3xl border border-emerald-200 bg-white p-6 sm:p-7 shadow-xs space-y-2">
                <p className="font-display font-bold text-ink flex items-center gap-2 text-lg">
                  <Check aria-hidden="true" className="w-5 h-5 text-emerald-600 shrink-0" />
                  {bonus.title}
                </p>
                <p className="text-sm text-slate-body leading-relaxed">{bonus.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
