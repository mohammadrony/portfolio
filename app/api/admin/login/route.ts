import { NextResponse } from 'next/server';
import {
  isAdminConfigured,
  verifyAdminCredentials,
  createAdminSessionToken,
  getSessionCookieOptions,
} from '@/lib/admin-auth';
import { getClientIp, hashIp, checkRateLimit } from '@/lib/security';

export async function POST(request: Request) {
  if (!isAdminConfigured()) {
    return NextResponse.json(
      { error: 'Admin login is not configured on this server.' },
      { status: 503 }
    );
  }

  const ipHash = hashIp(getClientIp(request));
  const rate = checkRateLimit(`admin-login:${ipHash}`, 5, 15 * 60 * 1000);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: 'Too many login attempts. Please wait and try again.' },
      {
        status: 429,
        headers: { 'Retry-After': String(rate.retryAfterSec) },
      }
    );
  }

  try {
    const body = (await request.json()) as { email?: string; password?: string };
    const email = (body.email ?? '').trim();
    const password = body.password ?? '';

    if (!verifyAdminCredentials(email, password)) {
      return NextResponse.json({ error: 'Invalid email or password.' }, { status: 401 });
    }

    const token = createAdminSessionToken(email);
    const response = NextResponse.json({ ok: true });
    response.cookies.set({
      ...getSessionCookieOptions(),
      value: token,
    });
    return response;
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 });
  }
}
