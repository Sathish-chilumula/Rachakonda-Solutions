import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import PageHeader from '@/components/PageHeader';

export const metadata: Metadata = {
  title: 'Guides & Articles',
  description:
    'Quick-access career and entrance exam guides for Telangana & Andhra Pradesh students.',
};

const guides = [
  { title: 'After 10th Class: Streams, POLYCET, TSRJC & ITI', category: 'After 10th', href: '/after-10th' },
  { title: 'After Intermediate: MPC, BiPC, CEC & HEC Options', category: 'After Inter', href: '/after-inter' },
  { title: 'After Degree: Govt Jobs, PG & Research', category: 'After Degree', href: '/after-degree' },
  { title: 'EAPCET 45-Day Preparation & Counselling Plan', category: 'EAPCET', href: '/education/eapcet' },
  { title: 'NEET UG 45-Day Preparation & Medical Admissions', category: 'NEET', href: '/education/neet' },
  { title: 'POLYCET & TSRJC Entrance Guide', category: 'After 10th Exams', href: '/education/polycet' },
  { title: 'Scholarships & Fee Reimbursement Directory', category: 'Scholarships', href: '/scholarships' },
  { title: 'Official Exam & Student Portals', category: 'Resources', href: '/resources' },
];

export default function ArticlesPage() {
  return (
    <div className="bg-paper text-ink">
      <PageHeader
        sectionLabel="Career guidance · Guides"
        title="Student Guides"
        description="Direct guides to pathways, entrance exams, coaching programs, and official scholarships."
        breadcrumb={[
          { label: 'Home', href: '/' },
          { label: 'Career Guidance', href: '/career-guidance' },
          { label: 'Guides' },
        ]}
      />

      <section className="py-12 sm:py-16 bg-[#f5f7ff]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden divide-y divide-slate-100">
          {guides.map((g) => (
            <Link
              key={g.href}
              href={g.href}
              className="group flex items-center justify-between gap-4 px-5 sm:px-6 py-4 hover:bg-ledger/50 transition-colors"
            >
              <div>
                <span className="text-[11px] font-semibold text-forest">{g.category}</span>
                <h2 className="font-semibold text-ink text-sm sm:text-base group-hover:text-saffron transition-colors">
                  {g.title}
                </h2>
              </div>
              <ArrowRight
                aria-hidden="true"
                className="w-4 h-4 text-slate-muted group-hover:text-saffron group-hover:translate-x-0.5 transition-transform shrink-0"
              />
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
