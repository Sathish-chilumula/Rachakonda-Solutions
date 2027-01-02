/**
 * Non-blocking dual-write sync helper from Rachakonda-Solutions (Cloudflare Pages)
 * to the Oracle Cloud Admissions CRM public intake API (`POST /api/v1/public/enquiries`).
 *
 * Supabase remains untouched as the primary backup/legacy store for website forms.
 */

const ORACLE_CRM_URL = (process.env.ORACLE_CRM_URL || 'https://crm.rachakondasolutions.com').replace(/\/+$/, '');

function mapCourseCode(raw?: string): string | null {
  if (!raw) return null;
  const upper = raw.toUpperCase();
  if (upper.includes('EAPCET') || upper.includes('EAMCET')) return 'EAPCET';
  if (upper.includes('NEET')) return 'NEET';
  if (upper.includes('POLYCET')) return 'POLYCET';
  if (upper.includes('TSRJC')) return 'TSRJC';
  if (upper.includes('KGBV')) return 'KGBV';
  if (upper.includes('MJP')) return 'MJP';
  return null;
}

export interface OracleEnquiryPayload {
  studentName: string;
  primaryPhone: string;
  email?: string | null;
  courseOrSubject?: string | null;
  stateOrCity?: string | null;
  sourceCode?: 'WEBSITE_ENQUIRY' | 'COUNSELLING_BOOKING' | 'MOCK_TEST' | 'WALKIN_REFERRAL';
  campaignName?: string | null;
  notes?: string | null;
}

export async function syncLeadToOracleCRM(
  payload: OracleEnquiryPayload
): Promise<{ synced: boolean; status?: number; referenceCode?: string; reason?: string }> {
  const apiKey = process.env.ORACLE_CRM_INTAKE_API_KEY;
  if (!apiKey) {
    return { synced: false, reason: 'ORACLE_CRM_INTAKE_API_KEY not configured' };
  }

  const digits = String(payload.primaryPhone || '').replace(/\D/g, '');
  if (digits.length < 10) {
    return { synced: false, reason: 'Invalid phone number length' };
  }

  const studentName = String(payload.studentName || '').trim().slice(0, 160);
  if (studentName.length < 2) {
    return { synced: false, reason: 'Student name too short' };
  }

  const emailTrim = payload.email?.trim() || '';
  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrim) ? emailTrim : '';

  const courseCode = mapCourseCode(payload.courseOrSubject || undefined);
  const noteParts = [
    payload.courseOrSubject ? `Course/Topic: ${payload.courseOrSubject}` : null,
    payload.notes ? payload.notes : null,
  ].filter(Boolean);

  try {
    const res = await fetch(`${ORACLE_CRM_URL}/api/v1/public/enquiries`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-public-api-key': apiKey,
      },
      body: JSON.stringify({
        studentName,
        primaryPhone: digits.slice(-10),
        email: validEmail,
        courseCode,
        city: payload.stateOrCity?.trim().slice(0, 100) || null,
        sourceCode: payload.sourceCode || 'WEBSITE_ENQUIRY',
        campaignName: payload.campaignName?.trim().slice(0, 120) || null,
        allowCall: true,
        allowWhatsapp: false,
        allowEmail: Boolean(validEmail),
        privacyAccepted: true,
        notes: noteParts.join(' | ').slice(0, 1000) || null,
      }),
      signal: AbortSignal.timeout(5000),
    });

    if (!res.ok) {
      const errText = await res.text().catch(() => '');
      console.warn('[OracleCRM] Sync failed:', res.status, errText.slice(0, 200));
      return { synced: false, status: res.status, reason: `HTTP ${res.status}` };
    }

    const data = await res.json().catch(() => ({}));
    return { synced: true, status: res.status, referenceCode: data?.referenceCode };
  } catch (err: any) {
    console.warn('[OracleCRM] Sync exception:', err?.message || err);
    return { synced: false, reason: err?.message || 'Network error' };
  }
}
