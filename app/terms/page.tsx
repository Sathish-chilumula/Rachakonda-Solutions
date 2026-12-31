import type { Metadata } from 'next';
import Link from 'next/link';
import PageHeader from '@/components/PageHeader';
import { SITE_CONFIG } from '@/lib/site-config';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: `Terms governing the use of ${SITE_CONFIG.legalName} website, coaching programs, and counselling services.`,
};

export default function TermsPage() {
  return (
    <div className="bg-paper text-ink">
      <PageHeader
        sectionLabel="Legal"
        title="Terms of Service"
        description={`Effective date: January 2026 · ${SITE_CONFIG.legalName} (EST. ${SITE_CONFIG.established})`}
        breadcrumb={[{ label: 'Home', href: '/' }, { label: 'Terms of Service' }]}
      />

      <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-18 space-y-8 text-sm sm:text-base text-slate-body leading-relaxed">
        <section className="space-y-3">
          <h2 className="font-display text-2xl font-semibold text-ink">1. Acceptance of terms</h2>
          <p>
            By accessing this website or registering for programs offered by {SITE_CONFIG.legalName} (“we,” “us,” or “our”), you agree to comply with these Terms of Service.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-2xl font-semibold text-ink">2. Coaching &amp; counselling services</h2>
          <p>
            We provide 45-day entrance exam coaching for EAPCET, NEET, POLYCET, and TSRJC (Offline Gajwel Campus and Live Online Zoom, English and Telugu medium), along with guided college exposure visits and free admission counselling.
          </p>
          <p>
            Current batches carry a {SITE_CONFIG.coaching.feeDisplay} one-time registration fee with no separate tuition fee. Final admission into any college or university depends on official entrance rank, eligibility criteria, and seat allotment by the respective examining or counselling authority.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-2xl font-semibold text-ink">3. Informational accuracy</h2>
          <p>
            Exam dates, scholarship limits, college fees, and government notifications listed in our guidance guides are compiled for convenience and may change. Always verify final schedules and rules on the official government or university portal before applying.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-2xl font-semibold text-ink">4. Student conduct &amp; materials</h2>
          <p>
            Students must provide accurate registration details and maintain respectful conduct during offline classes, live Zoom sessions, and college exposure visits. Study materials and site content remain the intellectual property of {SITE_CONFIG.legalName}.
          </p>
        </section>

        <section className="space-y-3 pt-4 border-t border-rule">
          <h2 className="font-display text-2xl font-semibold text-ink">5. Contact us</h2>
          <p>
            {SITE_CONFIG.legalName}<br />
            {SITE_CONFIG.campus.full}<br />
            Helplines: <span className="tabular-nums">{SITE_CONFIG.phones[0].display} / {SITE_CONFIG.phones[1].display}</span><br />
            <Link href="/contact" className="text-forest font-semibold hover:underline">
              Visit contact page
            </Link>
          </p>
        </section>
      </article>
    </div>
  );
}
