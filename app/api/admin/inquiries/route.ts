import { NextResponse } from 'next/server';
import { getAdminSession } from '@/lib/admin-auth';
import { isDatabaseConfigured, listInquiries } from '@/lib/db';

export async function GET(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  if (!isDatabaseConfigured()) {
    return NextResponse.json({ error: 'DATABASE_URL is not configured.' }, { status: 503 });
  }

  const { searchParams } = new URL(request.url);
  const status = searchParams.get('status') ?? undefined;

  const inquiries = await listInquiries(status);
  return NextResponse.json({ inquiries });
}
