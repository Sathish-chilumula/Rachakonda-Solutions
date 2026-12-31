import type { Metadata } from 'next';
import Link from 'next/link';
import PageHeader from '@/components/PageHeader';
import { SITE_CONFIG } from '@/lib/site-config';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: `How ${SITE_CONFIG.legalName} collects, uses, and protects student and parent enquiry data.`,
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-paper text-ink">
      <PageHeader
        sectionLabel="Legal"
        title="Privacy Policy"
        description={`Effective date: January 2026 · ${SITE_CONFIG.legalName} (EST. ${SITE_CONFIG.established})`}
        breadcrumb={[{ label: 'Home', href: '/' }, { label: 'Privacy Policy' }]}
      />

      <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-18 space-y-8 text-sm sm:text-base text-slate-body leading-relaxed">
        <section className="space-y-3">
          <h2 className="font-display text-2xl font-semibold text-ink">1. Introduction</h2>
          <p>
            {SITE_CONFIG.legalName} (“we,” “us,” or “our”) respects the privacy of students, parents, and visitors who use our website, entrance coaching programs, and free admission counselling services.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-2xl font-semibold text-ink">2. Information we collect</h2>
          <p>When you submit an enquiry, callback request, or admission form, we may collect:</p>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>Student and parent name, phone number, email address, and state/district.</li>
            <li>Academic background, exam interest (EAPCET, NEET, POLYCET, or TSRJC), and preferred class mode (Offline Gajwel Campus or Live Online Zoom) and medium (English or Telugu).</li>
            <li>Basic technical information such as browser type and pages visited to improve site reliability.</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-2xl font-semibold text-ink">3. How we use your information</h2>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>To respond to admission enquiries, schedule counselling calls, and share batch timings.</li>
            <li>To coordinate guided college exposure visits and post-exam admission counselling.</li>
            <li>To send relevant updates when you choose to follow our official WhatsApp Channel.</li>
            <li>We do not sell student or parent contact information to third parties.</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-2xl font-semibold text-ink">4. Data protection &amp; your rights</h2>
          <p>
            We restrict access to enquiry records to authorized academic and admissions staff. You may request access to, correction of, or deletion of your personal details at any time by contacting our office.
          </p>
        </section>

        <section className="space-y-3 pt-4 border-t border-rule">
          <h2 className="font-display text-2xl font-semibold text-ink">5. Contact us</h2>
          <p>
            {SITE_CONFIG.legalName}<br />
            {SITE_CONFIG.campus.full}<br />
            Helplines: <span className="tabular-nums">{SITE_CONFIG.phones[0].display} / {SITE_CONFIG.phones[1].display}</span><br />
            Email:{' '}
            <a href={`mailto:${SITE_CONFIG.email}`} className="text-forest font-semibold hover:underline">
              {SITE_CONFIG.email}
            </a>{' '}
            ·{' '}
            <Link href="/contact" className="text-forest font-semibold hover:underline">
              Contact page
            </Link>
          </p>
        </section>
      </article>
    </div>
  );
}
