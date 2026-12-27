import { NextResponse } from 'next/server';
import { getAdminSession } from '@/lib/admin-auth';
import { deleteInquiry, updateInquiry, type InquiryStatus } from '@/lib/db';

const VALID_STATUSES: InquiryStatus[] = ['new', 'replied', 'archived'];

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { id: rawId } = await context.params;
  const id = Number(rawId);
  if (!Number.isInteger(id) || id <= 0) {
    return NextResponse.json({ error: 'Invalid inquiry ID.' }, { status: 400 });
  }

  try {
    const body = (await request.json()) as { status?: string; notes?: string };
    const status =
      body.status && VALID_STATUSES.includes(body.status as InquiryStatus)
        ? (body.status as InquiryStatus)
        : undefined;
    const notes = typeof body.notes === 'string' ? body.notes.slice(0, 2000) : undefined;

    const updated = await updateInquiry(id, { status, notes });
    if (!updated) {
      return NextResponse.json({ error: 'Inquiry not found.' }, { status: 404 });
    }

    return NextResponse.json({ inquiry: updated });
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 });
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { id: rawId } = await context.params;
  const id = Number(rawId);
  if (!Number.isInteger(id) || id <= 0) {
    return NextResponse.json({ error: 'Invalid inquiry ID.' }, { status: 400 });
  }

  const deleted = await deleteInquiry(id);
  if (!deleted) {
    return NextResponse.json({ error: 'Inquiry not found.' }, { status: 404 });
  }

  return NextResponse.json({ ok: true });
}
