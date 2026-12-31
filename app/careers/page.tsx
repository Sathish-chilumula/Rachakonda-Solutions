import type { Metadata } from 'next';
import Link from 'next/link';
import { CheckCircle2, Mail, MapPin, Phone, ArrowUpRight } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import { SITE_CONFIG } from '@/lib/site-config';
import { JOB_ROLES } from '@/lib/data/careers';

export const metadata: Metadata = {
  title: 'Careers',
  description:
    'Careers at Rachakonda Solutions Private Limited, Gajwel. Our recent staff recruitment drive has concluded — share your resume for future openings.',
};

export default function CareersPage() {
  return (
    <div className="bg-white text-ink">
      <PageHeader
        sectionLabel="Careers · Gajwel Campus"
        title={`Work at ${SITE_CONFIG.shortName}`}
        description="Our recent campus staff hiring drive is now complete. We thank every applicant who participated and welcome resumes for future openings."
        breadcrumb={[{ label: 'Home', href: '/' }, { label: 'Careers' }]}
      />

      <section className="py-12 sm:py-16 bg-[#f5f7ff]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="rounded-3xl border border-emerald-200 bg-white p-6 sm:p-8 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                <CheckCircle2 aria-hidden="true" className="w-6 h-6" />
              </div>
              <div>
                <h2 className="font-display text-2xl font-extrabold text-ink">Recruitment Drive Completed</h2>
                <p className="text-sm text-slate-body mt-1.5 leading-relaxed max-w-xl">
                  We have filled our current batch of campus roles. Passionate educators, counsellors, and operations professionals may send their CV for future openings.
                </p>
              </div>
            </div>
            <a
              href={`mailto:${SITE_CONFIG.hrEmail}?subject=${encodeURIComponent('Resume for Future Openings — Rachakonda Solutions')}`}
              className="inline-flex items-center justify-center gap-2 bg-[#071436] hover:bg-[#142754] text-white text-sm font-bold px-5 py-3 rounded-full shrink-0"
            >
              <Mail aria-hidden="true" className="w-4 h-4" /> Email Resume
            </a>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="w-7 h-1 rounded-full bg-gradient-to-r from-pink-500 to-purple-500" aria-hidden="true" />
              <h2 className="font-display text-2xl font-extrabold text-ink">Teams We Hire For</h2>
            </div>
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
              <table className="w-full text-left border-collapse">
                <thead className="bg-gradient-to-r from-[#071436] to-[#1e1b5e] text-white text-xs font-bold">
                  <tr>
                    <th className="py-3.5 px-5">Role</th>
                    <th className="py-3.5 px-5 hidden sm:table-cell">Department</th>
                    <th className="py-3.5 px-5 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {JOB_ROLES.map((role) => (
                    <tr key={role.id} className="hover:bg-[#f5f7ff]">
                      <td className="py-3.5 px-5 font-bold text-ink">
                        {role.title}
                        <span className="block sm:hidden text-xs font-normal text-slate-muted mt-0.5">{role.department}</span>
                      </td>
                      <td className="py-3.5 px-5 text-slate-body hidden sm:table-cell">{role.department}</td>
                      <td className="py-3.5 px-5 text-right">
                        <span className="inline-block text-xs font-bold text-slate-muted bg-slate-100 px-3 py-0.5 rounded-full">Closed</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-xs">
            <div className="space-y-2 text-sm">
              <p className="font-extrabold text-ink">{SITE_CONFIG.legalName}</p>
              <p className="text-slate-body flex items-start gap-2"><MapPin aria-hidden="true" className="w-4 h-4 text-orange-600 shrink-0 mt-0.5" /><span>{SITE_CONFIG.campus.full}</span></p>
              <p className="text-slate-body flex items-center gap-2 flex-wrap tabular-nums">
                <Phone aria-hidden="true" className="w-4 h-4 text-emerald-700 shrink-0" />
                {SITE_CONFIG.phones.map((p, idx) => (
                  <span key={p.href}>{idx > 0 && ' / '}<a href={p.href} className="font-bold text-ink hover:text-purple-700">{p.display}</a></span>
                ))}
              </p>
              <p className="text-slate-body flex items-center gap-2"><Mail aria-hidden="true" className="w-4 h-4 text-blue-700 shrink-0" /><a href={`mailto:${SITE_CONFIG.hrEmail}`} className="font-bold text-ink hover:text-purple-700">{SITE_CONFIG.hrEmail}</a></p>
            </div>
            <Link href="/education" className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-orange-500 via-rose-500 to-pink-600 text-white text-sm font-bold px-6 py-3 rounded-full shrink-0 shadow-md">
              Explore Student Coaching <ArrowUpRight aria-hidden="true" className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
