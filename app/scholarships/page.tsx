'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ExternalLink, ArrowUpRight, Check, FileCheck2 } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import { SITE_CONFIG } from '@/lib/site-config';

type StateFilter = 'All' | 'TS' | 'AP' | 'National';

const scholarships = [
  { name: 'TG ePASS Post-Matric Scholarship', provider: 'Telangana Welfare Depts.', state: 'TS' as const, qualification: 'Inter / Degree / PG', summary: 'Fee reimbursement and maintenance aid for eligible SC, ST, BC, EBC, Minority & PwD students studying in Telangana.', url: 'https://telanganaepass.cgg.gov.in' },
  { name: 'Ambedkar Overseas Vidya Nidhi', provider: 'Telangana Welfare Depts.', state: 'TS' as const, qualification: 'Graduation (Masters abroad)', summary: 'Financial support for eligible Telangana students pursuing higher education overseas.', url: 'https://telanganaepass.cgg.gov.in' },
  { name: 'AP Fee Reimbursement & Post-Matric', provider: 'AP Social / BC / Tribal Welfare', state: 'AP' as const, qualification: 'Inter / Degree / PG', summary: 'State tuition and maintenance support for eligible students in Andhra Pradesh. Verify latest norms on Jnanabhumi.', url: 'https://jnanabhumi.ap.gov.in' },
  { name: 'National Scholarship Portal (NSP)', provider: 'Government of India', state: 'National' as const, qualification: 'School / Inter / Degree / PG', summary: 'Central portal for Pre-Matric, Post-Matric, Merit-cum-Means & sector scholarships across ministries.', url: 'https://scholarships.gov.in' },
  { name: 'DST INSPIRE Scholarship (SHE)', provider: 'Dept. of Science & Tech.', state: 'National' as const, qualification: 'B.Sc / BS / Int. M.Sc', summary: 'Merit scholarship for top-performing Class 12 science students pursuing natural & basic sciences.', url: 'https://online-inspire.gov.in' },
  { name: 'UGC / CSIR JRF Fellowship', provider: 'UGC / CSIR / NTA', state: 'National' as const, qualification: 'Postgraduate', summary: 'Monthly research fellowship for qualified doctoral candidates at recognized universities.', url: 'https://ugcnet.nta.ac.in' },
];

const documents = [
  'Student Aadhaar Card & SSC Memo',
  'Valid Caste & Income Certificates (latest)',
  'Study / Bonafide Certificates (last 7 years)',
  'College Allotment Order & Joining Report',
  'Student Bank Passbook (active account)',
  'Recent passport photos & DigiLocker copies',
];

export default function ScholarshipsPage() {
  const [stateFilter, setStateFilter] = useState<StateFilter>('All');
  const filtered = stateFilter === 'All' ? scholarships : scholarships.filter((s) => s.state === stateFilter);

  return (
    <div className="bg-white text-ink">
      <PageHeader
        sectionLabel="Financial Aid & Fee Reimbursement"
        title="Scholarships for TS & AP Students"
        description="Official scholarship portals for Telangana, Andhra Pradesh, and Central Government schemes. Verify current income limits and dates directly on each portal."
        breadcrumb={[{ label: 'Home', href: '/' }, { label: 'Scholarships' }]}
      />

      <section className="sticky top-16 sm:top-[72px] z-30 bg-white/95 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center gap-2">
          {(['All', 'TS', 'AP', 'National'] as StateFilter[]).map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStateFilter(st)}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition-colors ${
                stateFilter === st
                  ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white'
                  : 'bg-[#f5f7ff] text-slate-body border border-slate-200 hover:border-purple-300'
              }`}
            >
              {st === 'All' ? 'All Schemes' : st}
            </button>
          ))}
          <span className="ml-auto text-xs font-semibold text-slate-muted tabular-nums">{filtered.length} schemes</span>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-[#f5f7ff]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((s) => (
              <article key={s.name} className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs hover:shadow-lg transition-all flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">{s.state}</span>
                    <span className="text-[11px] font-medium text-slate-muted">{s.qualification}</span>
                  </div>
                  <h2 className="font-display text-xl font-extrabold text-ink leading-snug">{s.name}</h2>
                  <p className="text-xs font-semibold text-slate-muted">{s.provider}</p>
                  <p className="text-sm text-slate-body leading-relaxed">{s.summary}</p>
                </div>
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="mt-5 pt-4 border-t border-slate-100 inline-flex items-center gap-1.5 text-sm font-bold text-purple-700 hover:text-pink-600 transition-colors">
                  Open official portal <ExternalLink aria-hidden="true" className="w-3.5 h-3.5" />
                </a>
              </article>
            ))}
          </div>

          {/* Document Checklist */}
          <div className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-5 space-y-2">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white flex items-center justify-center shadow-sm">
                <FileCheck2 aria-hidden="true" className="w-6 h-6" />
              </div>
              <h3 className="font-display text-2xl font-extrabold text-ink">Keep These Documents Ready</h3>
              <p className="text-sm text-slate-body">Prepare digital scans early so counselling and fee reimbursement applications go smoothly.</p>
            </div>
            <ul className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-ink font-medium">
              {documents.map((doc) => (
                <li key={doc} className="flex items-start gap-2.5 bg-emerald-50/70 border border-emerald-100 rounded-xl p-3">
                  <Check aria-hidden="true" className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{doc}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-gradient-to-r from-[#071436] via-[#122668] to-[#2e1065] text-white p-7 sm:p-9 shadow-xl">
            <div>
              <h3 className="font-display text-2xl font-extrabold">Need Help Checking Eligibility?</h3>
              <p className="text-sm text-blue-100 mt-1">Our free admission counselling covers scholarship &amp; fee reimbursement checks.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/contact" className="border border-white/35 hover:bg-white/15 text-white font-semibold text-sm px-5 py-2.5 rounded-full">Ask a Counsellor</Link>
              <a href={SITE_CONFIG.applyUrl} className="inline-flex items-center gap-1.5 bg-gradient-to-r from-orange-500 via-rose-500 to-pink-600 text-white font-bold text-sm px-5 py-2.5 rounded-full">
                Take Admission Now <ArrowUpRight aria-hidden="true" className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
