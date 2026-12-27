import { NextResponse } from 'next/server';
import { getAdminSession } from '@/lib/admin-auth';
import { insertContract, listContracts } from '@/lib/db';

export async function GET() {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const contracts = await listContracts();
  return NextResponse.json({ contracts });
}

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  try {
    const body = (await request.json()) as {
      client?: string;
      title?: string;
      status?: string;
      cadence?: string;
      deliverables?: string;
      notes?: string;
    };

    const client = (body.client ?? '').trim().slice(0, 120);
    const title = (body.title ?? '').trim().slice(0, 160);
    if (!client || !title) {
      return NextResponse.json({ error: 'Client and title are required.' }, { status: 400 });
    }

    const contract = await insertContract({
      client,
      title,
      status: (body.status ?? 'Active').trim().slice(0, 40),
      cadence: (body.cadence ?? '').trim().slice(0, 80),
      deliverables: (body.deliverables ?? '').trim().slice(0, 1000),
      notes: (body.notes ?? '').trim().slice(0, 1500),
    });

    return NextResponse.json({ contract });
  } catch {
    return NextResponse.json({ error: 'Invalid payload.' }, { status: 400 });
  }
}
