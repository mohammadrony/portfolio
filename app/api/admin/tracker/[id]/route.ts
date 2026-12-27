import { NextResponse } from 'next/server';
import { getAdminSession } from '@/lib/admin-auth';
import { deleteTrackerItem, updateTrackerItem } from '@/lib/db';

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { id: rawId } = await context.params;
  const id = Number(rawId);
  if (!Number.isInteger(id) || id <= 0) {
    return NextResponse.json({ error: 'Invalid ID.' }, { status: 400 });
  }

  try {
    const body = (await request.json()) as { status?: string; notes?: string };
    const updated = await updateTrackerItem(id, {
      status: typeof body.status === 'string' ? body.status.slice(0, 40) : undefined,
      notes: typeof body.notes === 'string' ? body.notes.slice(0, 1500) : undefined,
    });
    if (!updated) return NextResponse.json({ error: 'Not found.' }, { status: 404 });
    return NextResponse.json({ item: updated });
  } catch {
    return NextResponse.json({ error: 'Invalid payload.' }, { status: 400 });
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { id: rawId } = await context.params;
  const id = Number(rawId);
  if (!Number.isInteger(id) || id <= 0) {
    return NextResponse.json({ error: 'Invalid ID.' }, { status: 400 });
  }

  const deleted = await deleteTrackerItem(id);
  if (!deleted) return NextResponse.json({ error: 'Not found.' }, { status: 404 });
  return NextResponse.json({ ok: true });
}
