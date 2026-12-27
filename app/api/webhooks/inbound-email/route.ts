import crypto from 'node:crypto';
import { NextResponse } from 'next/server';
import { insertInquiry, isDatabaseConfigured } from '@/lib/db';

function sha256(value: string): Buffer {
  return crypto.createHash('sha256').update(value).digest();
}

export async function POST(request: Request) {
  const expectedSecret = process.env.INBOUND_EMAIL_SECRET;
  if (!expectedSecret) {
    return NextResponse.json(
      { error: 'INBOUND_EMAIL_SECRET is not configured.' },
      { status: 503 }
    );
  }

  const providedSecret = request.headers.get('x-inbound-secret') || '';
  if (!providedSecret || !crypto.timingSafeEqual(sha256(providedSecret), sha256(expectedSecret))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  if (!isDatabaseConfigured()) {
    return NextResponse.json({ error: 'Database not configured.' }, { status: 503 });
  }

  try {
    const body = (await request.json()) as {
      fromName?: string;
      fromEmail?: string;
      subject?: string;
      text?: string;
    };

    const email = (body.fromEmail ?? '').trim().slice(0, 160);
    const name = (body.fromName ?? email.split('@')[0] ?? 'Email Sender').trim().slice(0, 120);
    const subject = (body.subject ?? '(No subject)').trim().slice(0, 200);
    const message = (body.text ?? '').trim().slice(0, 5000);

    if (!email) {
      return NextResponse.json({ error: 'fromEmail is required.' }, { status: 400 });
    }

    const saved = await insertInquiry({
      name,
      email,
      company: '',
      subject,
      message: message || '(Empty body)',
      source: 'email',
      ipHash: 'cloudflare-worker',
    });

    return NextResponse.json({ ok: true, id: saved.id });
  } catch {
    return NextResponse.json({ error: 'Invalid payload.' }, { status: 400 });
  }
}
