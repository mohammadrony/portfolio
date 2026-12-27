import { NextResponse } from 'next/server';
import { getAdminSession } from '@/lib/admin-auth';
import { insertTrackerItem, listTrackerItems } from '@/lib/db';

export async function GET() {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const items = await listTrackerItems();
  return NextResponse.json({ items });
}

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  try {
    const body = (await request.json()) as {
      kind?: string;
      title?: string;
      status?: string;
      link?: string;
      notes?: string;
    };

    const title = (body.title ?? '').trim().slice(0, 160);
    if (!title) return NextResponse.json({ error: 'Title is required.' }, { status: 400 });

    const kind = body.kind === 'book' ? 'book' : 'project';
    const item = await insertTrackerItem({
      kind,
      title,
      status: (body.status ?? 'In Progress').trim().slice(0, 40),
      link: (body.link ?? '').trim().slice(0, 300),
      notes: (body.notes ?? '').trim().slice(0, 1500),
    });

    return NextResponse.json({ item });
  } catch {
    return NextResponse.json({ error: 'Invalid payload.' }, { status: 400 });
  }
}
