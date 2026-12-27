import { NextResponse } from 'next/server';
import { getAdminSession } from '@/lib/admin-auth';
import { insertOutreach, listOutreach } from '@/lib/db';

export async function GET() {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const leads = await listOutreach();
  return NextResponse.json({ leads });
}

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  try {
    const body = (await request.json()) as {
      name?: string;
      company?: string;
      channel?: string;
      contactInfo?: string;
      stage?: string;
      nextFollowup?: string;
      notes?: string;
    };

    const name = (body.name ?? '').trim().slice(0, 120);
    if (!name) return NextResponse.json({ error: 'Name is required.' }, { status: 400 });

    const lead = await insertOutreach({
      name,
      company: (body.company ?? '').trim().slice(0, 120),
      channel: (body.channel ?? 'LinkedIn').trim().slice(0, 40),
      contactInfo: (body.contactInfo ?? '').trim().slice(0, 160),
      stage: (body.stage ?? 'Sent').trim().slice(0, 40),
      nextFollowup: (body.nextFollowup ?? '').trim().slice(0, 40),
      notes: (body.notes ?? '').trim().slice(0, 1500),
    });

    return NextResponse.json({ lead });
  } catch {
    return NextResponse.json({ error: 'Invalid payload.' }, { status: 400 });
  }
}
