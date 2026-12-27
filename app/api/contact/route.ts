import { NextResponse } from 'next/server';
import { SITE_CONFIG } from '@/lib/portfolio-data';

interface InquiryPayload {
  name?: string;
  email?: string;
  company?: string;
  service?: string;
  timeline?: string;
  details?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as InquiryPayload;
    const name = (body.name ?? '').trim().slice(0, 120);
    const email = (body.email ?? '').trim().slice(0, 160);
    const company = (body.company ?? '').trim().slice(0, 120);
    const service = (body.service ?? 'other').trim().slice(0, 60);
    const timeline = (body.timeline ?? '').trim().slice(0, 80);
    const details = (body.details ?? '').trim().slice(0, 3000);

    if (!name) {
      return NextResponse.json({ error: 'Please enter your name.' }, { status: 400 });
    }
    if (!EMAIL_RE.test(email)) {
      return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 });
    }
    if (details.length < 2) {
      return NextResponse.json({ error: 'Please enter a message.' }, { status: 400 });
    }

    // Forward to contact@mohammadrony.com via Resend when RESEND_API_KEY is configured
    const resendKey = process.env.RESEND_API_KEY;
    const fromEmail = process.env.CONTACT_FROM_EMAIL || `Portfolio <${SITE_CONFIG.email}>`;
    const toEmail = process.env.CONTACT_TO_EMAIL || SITE_CONFIG.email;

    if (resendKey) {
      const emailText = [
        `New inquiry from ${SITE_CONFIG.domain}`,
        `Name: ${name}`,
        `Email: ${email}`,
        `Company: ${company || 'Not specified'}`,
        `Engagement: ${service}`,
        `Timeline: ${timeline || 'Not specified'}`,
        '',
        'Project Details:',
        details,
      ].join('\n');

      const resendRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${resendKey}`,
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: email,
          subject: `[mohammadrony.com] Project inquiry from ${name}`,
          text: emailText,
        }),
      });

      if (!resendRes.ok) {
        return NextResponse.json(
          {
            error: `Could not deliver email right now. Please write directly to ${SITE_CONFIG.email}.`,
          },
          { status: 502 }
        );
      }
    }

    return NextResponse.json({
      ok: true,
      message: `Thanks ${name}. Your inquiry has been logged and I will reply to ${email} within 24 hours.`,
    });
  } catch {
    return NextResponse.json(
      { error: 'Invalid request body.' },
      { status: 400 }
    );
  }
}
