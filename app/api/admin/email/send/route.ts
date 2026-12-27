import { NextResponse } from 'next/server';
import { getAdminSession } from '@/lib/admin-auth';
import { insertSentEmail, updateInquiry, isDatabaseConfigured } from '@/lib/db';
import { sendOutboundEmail, isMailerConfigured } from '@/lib/mailer';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  if (!isMailerConfigured()) {
    return NextResponse.json(
      { error: 'SMTP is not configured. Add SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, and SMTP_FROM in Vercel.' },
      { status: 503 }
    );
  }

  try {
    const body = (await request.json()) as {
      toEmail?: string;
      subject?: string;
      message?: string;
      inquiryId?: number;
    };

    const toEmail = (body.toEmail ?? '').trim().slice(0, 160);
    const subject = (body.subject ?? '').trim().slice(0, 200);
    const message = (body.message ?? '').trim().slice(0, 5000);
    const inquiryId =
      typeof body.inquiryId === 'number' && Number.isInteger(body.inquiryId) && body.inquiryId > 0
        ? body.inquiryId
        : null;

    if (!EMAIL_RE.test(toEmail) || !subject || !message) {
      return NextResponse.json(
        { error: 'Valid recipient email, subject, and message are required.' },
        { status: 400 }
      );
    }

    await sendOutboundEmail({ toEmail, subject, body: message });

    let record = null;
    if (isDatabaseConfigured()) {
      record = await insertSentEmail({
        inquiryId,
        toEmail,
        subject,
        body: message,
      });
      if (inquiryId) {
        await updateInquiry(inquiryId, { status: 'replied' });
      }
    }

    return NextResponse.json({ ok: true, sent: record });
  } catch (err) {
    console.error('Outbound email error:', err);
    return NextResponse.json(
      { error: 'Failed to send email. Verify SMTP credentials and sender domain.' },
      { status: 502 }
    );
  }
}
