'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Search, MapPin, Award, ArrowUpRight, ArrowRight, Bus } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import { SITE_CONFIG } from '@/lib/site-config';

type StateFilter = 'All' | 'TS' | 'AP';
type CategoryFilter = 'All' | 'Engineering' | 'Medical' | 'University';

interface CollegeRow {
  name: string;
  location: string;
  state: 'TS' | 'AP';
  category: Exclude<CategoryFilter, 'All'>;
  accreditation: string;
  courses: string[];
  established: number;
  type: 'Government' | 'Private';
  slug?: string;
}

const colleges: CollegeRow[] = [
  { name: 'JNTU Hyderabad (JNTUH)', location: 'Kukatpally, Hyderabad', state: 'TS', category: 'Engineering', accreditation: 'NAAC A', courses: ['B.Tech', 'M.Tech', 'MBA', 'MCA'], established: 1972, type: 'Government', slug: 'jntuh-hyderabad' },
  { name: 'Osmania University', location: 'Tarnaka, Hyderabad', state: 'TS', category: 'University', accreditation: 'NAAC A+', courses: ['B.E.', 'B.Sc', 'B.Com', 'MBA', 'Law'], established: 1918, type: 'Government', slug: 'osmania-university' },
  { name: 'Andhra University', location: 'Visakhapatnam', state: 'AP', category: 'University', accreditation: 'NAAC A', courses: ['B.Tech', 'B.Pharmacy', 'BA LLB', 'MBA'], established: 1926, type: 'Government', slug: 'andhra-university' },
  { name: 'Gandhi Medical College', location: 'Secunderabad', state: 'TS', category: 'Medical', accreditation: 'NMC / KNRUHS', courses: ['MBBS', 'MD', 'MS'], established: 1954, type: 'Government', slug: 'gandhi-medical-college' },
  { name: 'NIT Warangal', location: 'Warangal', state: 'TS', category: 'Engineering', accreditation: 'Institute of National Importance', courses: ['B.Tech', 'M.Tech', 'MBA', 'PhD'], established: 1959, type: 'Government' },
  { name: 'Osmania Medical College', location: 'Koti, Hyderabad', state: 'TS', category: 'Medical', accreditation: 'NMC / KNRUHS', courses: ['MBBS', 'MD', 'MS'], established: 1846, type: 'Government' },
  { name: 'CBIT Hyderabad', location: 'Gandipet, Hyderabad', state: 'TS', category: 'Engineering', accreditation: 'NAAC A++', courses: ['B.E.', 'M.E.', 'MBA', 'MCA'], established: 1979, type: 'Private' },
  { name: 'VNR VJIET', location: 'Bachupally, Hyderabad', state: 'TS', category: 'Engineering', accreditation: 'NAAC A++', courses: ['B.Tech', 'M.Tech'], established: 1995, type: 'Private' },
  { name: 'RGUKT Basar (IIIT)', location: 'Basar, Nirmal', state: 'TS', category: 'Engineering', accreditation: 'UGC / State Univ.', courses: ['6-Yr Integrated B.Tech'], established: 2008, type: 'Government' },
  { name: 'Sri Venkateswara University', location: 'Tirupati', state: 'AP', category: 'University', accreditation: 'NAAC A', courses: ['BA', 'B.Sc', 'B.Com', 'MBA', 'M.Sc'], established: 1954, type: 'Government' },
  { name: 'Sri Venkateswara Medical College', location: 'Tirupati', state: 'AP', category: 'Medical', accreditation: 'NMC / Dr. YSRUHS', courses: ['MBBS', 'MD', 'MS'], established: 1960, type: 'Government' },
  { name: 'BITS Pilani Hyderabad', location: 'Shamirpet, Hyderabad', state: 'TS', category: 'Engineering', accreditation: 'NAAC A', courses: ['B.E.', 'M.E.', 'B.Pharm', 'MBA'], established: 2008, type: 'Private' },
  { name: 'JNTUK Kakinada', location: 'Kakinada', state: 'AP', category: 'Engineering', accreditation: 'NAAC A', courses: ['B.Tech', 'M.Tech', 'MBA'], established: 2008, type: 'Government' },
  { name: 'Acharya Nagarjuna University', location: 'Guntur', state: 'AP', category: 'University', accreditation: 'NAAC A+', courses: ['BA', 'B.Sc', 'B.Com', 'MBA', 'Law'], established: 1976, type: 'Government' },
  { name: 'Kakatiya University', location: 'Warangal', state: 'TS', category: 'University', accreditation: 'UGC / NAAC', courses: ['BA', 'B.Sc', 'B.Com', 'B.Pharm', 'MBA'], established: 1976, type: 'Government' },
  { name: 'VIT-AP University', location: 'Amaravati', state: 'AP', category: 'Engineering', accreditation: 'UGC', courses: ['B.Tech', 'M.Tech', 'MBA'], established: 2017, type: 'Private' },
  { name: 'JNTUA Anantapur', location: 'Anantapur', state: 'AP', category: 'Engineering', accreditation: 'NAAC A', courses: ['B.Tech', 'M.Tech', 'MBA', 'MCA'], established: 2008, type: 'Government' },
];

const catStyles: Record<Exclude<CategoryFilter, 'All'>, { bar: string; badge: string }> = {
  Engineering: { bar: 'from-blue-600 to-indigo-600', badge: 'bg-blue-50 text-blue-700 border-blue-200' },
  Medical: { bar: 'from-emerald-600 to-teal-600', badge: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
  University: { bar: 'from-purple-600 to-pink-600', badge: 'bg-purple-50 text-purple-700 border-purple-200' },
};

const categories: CategoryFilter[] = ['All', 'Engineering', 'Medical', 'University'];

export default function CollegesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [stateFilter, setStateFilter] = useState<StateFilter>('All');
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('All');

  const filtered = colleges.filter((c) => {
    const matchState = stateFilter === 'All' || c.state === stateFilter;
    const matchCat = categoryFilter === 'All' || c.category === categoryFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchSearch =
      !q ||
      c.name.toLowerCase().includes(q) ||
      c.location.toLowerCase().includes(q) ||
      c.courses.some((cr) => cr.toLowerCase().includes(q));
    return matchState && matchCat && matchSearch;
  });

  return (
    <div className="bg-white text-ink">
      <PageHeader
        sectionLabel="Colleges & Universities"
        title="Colleges in Telangana & Andhra Pradesh"
        description="Explore top universities, engineering colleges, and medical institutes. Registered students also receive free guided college exposure visits and admission counselling."
        breadcrumb={[{ label: 'Home', href: '/' }, { label: 'Colleges' }]}
      >
        <div className="max-w-lg relative">
          <label htmlFor="college-search" className="sr-only">Search colleges by name, city, or course</label>
          <Search aria-hidden="true" className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            id="college-search"
            type="search"
            placeholder="Search college, city, or course…"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-4 py-3 rounded-full bg-white text-ink text-sm placeholder:text-slate-400 shadow-lg"
          />
        </div>
      </PageHeader>

      <section className="sticky top-16 sm:top-[72px] z-30 bg-white/95 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center gap-2">
          {(['All', 'TS', 'AP'] as StateFilter[]).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setStateFilter(s)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors ${
                stateFilter === s
                  ? 'bg-[#071436] text-white'
                  : 'bg-[#f5f7ff] text-slate-body border border-slate-200 hover:border-indigo-300'
              }`}
            >
              {s === 'All' ? 'All States' : s}
            </button>
          ))}
          <span className="h-4 w-px bg-slate-200 mx-1 hidden sm:inline-block" aria-hidden="true" />
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryFilter(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors ${
                categoryFilter === cat
                  ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white'
                  : 'bg-[#f5f7ff] text-slate-body border border-slate-200 hover:border-purple-300'
              }`}
            >
              {cat}
            </button>
          ))}
          <span className="ml-auto text-xs text-slate-muted font-semibold tabular-nums">
            {filtered.length} colleges
          </span>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-[#f5f7ff] min-h-[50vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {filtered.length === 0 ? (
            <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center space-y-3">
              <p className="font-bold text-ink">No matching colleges found</p>
              <button
                type="button"
                onClick={() => { setSearchQuery(''); setStateFilter('All'); setCategoryFilter('All'); }}
                className="text-sm font-bold text-purple-700 hover:underline"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filtered.map((col) => {
                const st = catStyles[col.category];
                return (
                  <article
                    key={col.name}
                    className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-xl hover:-translate-y-0.5 transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className={`h-1.5 bg-gradient-to-r ${st.bar}`} />
                      <div className="p-5">
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${st.badge}`}>
                            {col.category}
                          </span>
                          <div className="flex items-center gap-1.5">
                            <span className="text-[11px] font-bold text-ink bg-slate-100 px-2 py-0.5 rounded-full">{col.state}</span>
                            <span className="text-[11px] font-medium text-slate-muted bg-slate-100 px-2 py-0.5 rounded-full">{col.type}</span>
                          </div>
                        </div>
                        <h2 className="font-display text-lg font-extrabold text-ink leading-snug">{col.name}</h2>
                        <p className="text-xs text-slate-muted flex items-center gap-1 mt-1.5 tabular-nums">
                          <MapPin aria-hidden="true" className="w-3.5 h-3.5 shrink-0" />
                          {col.location} · EST. {col.established}
                        </p>
                        <p className="text-xs font-semibold text-ink flex items-center gap-1.5 mt-2">
                          <Award aria-hidden="true" className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                          {col.accreditation}
                        </p>
                        <div className="flex flex-wrap gap-1.5 mt-3.5">
                          {col.courses.map((cr) => (
                            <span key={cr} className="text-[11px] font-medium bg-[#f5f7ff] text-slate-body px-2 py-0.5 rounded-md border border-indigo-100">
                              {cr}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="px-5 py-3.5 border-t border-slate-100 flex items-center justify-between text-xs font-bold">
                      {col.slug ? (
                        <Link href={`/colleges/${col.slug}`} className="inline-flex items-center gap-1 text-ink hover:text-purple-700">
                          View profile <ArrowRight aria-hidden="true" className="w-3.5 h-3.5" />
                        </Link>
                      ) : (
                        <span className="text-slate-muted font-medium">Counselling available</span>
                      )}
                      <Link href="/contact" className="text-emerald-700 hover:underline">Ask advisor</Link>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {/* Free Exposure Visits Banner */}
          <div className="rounded-3xl bg-gradient-to-r from-[#071436] via-[#122668] to-[#2e1065] text-white p-7 sm:p-9 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-xl">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-400 text-slate-950 flex items-center justify-center shrink-0">
                <Bus aria-hidden="true" className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-display text-2xl font-extrabold">Free Guided College Exposure Visits</h3>
                <p className="text-sm text-blue-100 mt-1">
                  Inspect labs, hostels, and campuses firsthand before choosing a college. Always verify live fees &amp; seat rules on official counselling portals.
                </p>
              </div>
            </div>
            <a
              href={SITE_CONFIG.applyUrl}
              className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-orange-500 via-rose-500 to-pink-600 text-white font-bold text-sm px-6 py-3 rounded-full shadow-lg shrink-0"
            >
              Take Admission Now
              <ArrowUpRight aria-hidden="true" className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
