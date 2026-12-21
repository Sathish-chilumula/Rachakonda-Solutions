import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';
import {
  sendCounselingInquiryEmail,
  sendEnrollmentAdminNotificationEmail,
} from '@/lib/email';
import { syncLeadToOracleCRM } from '@/lib/oracle-crm';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, phone, email, course, category, state } = body;

    if (!name || !phone || !course) {
      return NextResponse.json(
        { error: 'Name, Phone, and Course are required.' },
        { status: 400 }
      );
    }

    // 1. Insert into enrollments
    const { error: enrollError } = await supabaseAdmin
      .from('enrollments')
      .insert([
        {
          name: name.trim(),
          phone: phone.trim(),
          email: email || null,
          course_name: course,
          category: category || 'Education',
          status: 'new',
          source: 'education_website',
          remarks: state ? `State: ${state}` : null,
        },
      ]);

    if (enrollError) {
      console.warn('Enrollment table insert warning:', enrollError);
    }

    // 2. Also insert into leads table so admin sees it in all leads
    const { data: leadData, error: leadError } = await supabaseAdmin
      .from('leads')
      .insert([
        {
          name: name.trim(),
          phone: phone.trim(),
          city: state || 'Telangana',
          address: state || 'Telangana',
          designation: `Student: ${course}`,
          remarks: `[STUDENT ENROLLMENT] Course: ${course} | Category: ${category || 'General'} | Email: ${email || 'N/A'}${state ? ` | State: ${state}` : ''}`,
          status: 'new',
          priority: 'hot',
          source: 'education_website',
        },
      ])
      .select()
      .single();

    // Dual-write sync to Oracle Cloud Admissions CRM (non-blocking)
    const oracleSyncPromise = syncLeadToOracleCRM({
      studentName: name.trim(),
      primaryPhone: phone.trim(),
      email: email?.trim() || null,
      courseOrSubject: course,
      stateOrCity: state || 'Telangana',
      sourceCode: 'WEBSITE_ENQUIRY',
      campaignName: 'rachakondasolutions_enroll',
      notes: `Website Enrollment Form | Category: ${category || 'Education Guidance'}`,
    }).catch((e) => {
      console.warn('Non-blocking Oracle CRM enrollment sync error:', e);
      return { synced: false };
    });

    // 3. Automated dual-provider email notifications (Resend primary, Brevo fallback)
    try {
      const emailTasks: Promise<any>[] = [];

      // A. Acknowledgment to student (if email provided)
      if (email && email.includes('@')) {
        emailTasks.push(
          sendCounselingInquiryEmail({
            to: email.trim(),
            name: name.trim(),
            course,
            category: category || 'Education Guidance',
          })
        );
      }

      // B. Alert to internal management
      emailTasks.push(
        sendEnrollmentAdminNotificationEmail({
          name: name.trim(),
          phone: phone.trim(),
          email: email?.trim(),
          course,
          category: category || 'Education Guidance',
          state: state || 'Telangana',
        })
      );

      const results = await Promise.allSettled([...emailTasks, oracleSyncPromise]);
      const studentAckSent = results[0]?.status === 'fulfilled' && (results[0] as any).value?.success;
      if (studentAckSent && leadData?.id) {
        await supabaseAdmin
          .from('leads')
          .update({
            internal_notes: `[EMAIL: enrollment_ack | ${new Date().toISOString()}]`,
          })
          .eq('id', leadData.id);
      }
    } catch (e) {
      console.error('Counseling email dispatch error:', e);
      await oracleSyncPromise;
    }

    return NextResponse.json({
      success: true,
      leadId: leadData?.id,
    });
  } catch (err: any) {
    console.error('API enroll error:', err);
    return NextResponse.json(
      { error: err?.message || 'Internal server error' },
      { status: 500 }
    );
  }
}
