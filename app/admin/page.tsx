import { redirect } from 'next/navigation';
import { getAdminSession } from '@/lib/admin-auth';
import { isDatabaseConfigured, listInquiries, type InquiryRecord } from '@/lib/db';
import AdminInquiriesClient from './AdminInquiriesClient';

export const dynamic = 'force-dynamic';

export default async function AdminPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect('/admin/login');
  }

  let initialInquiries: InquiryRecord[] = [];
  let dbWarning = '';

  if (!isDatabaseConfigured()) {
    dbWarning = 'DATABASE_URL is not configured yet. Add a PostgreSQL connection string in your environment variables to persist inquiries.';
  } else {
    try {
      initialInquiries = await listInquiries();
    } catch {
      dbWarning = 'Could not connect to PostgreSQL. Verify DATABASE_URL and network access.';
    }
  }

  return (
    <AdminInquiriesClient
      adminEmail={session.email}
      initialInquiries={initialInquiries}
      dbWarning={dbWarning}
    />
  );
}
