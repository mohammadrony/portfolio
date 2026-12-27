import { redirect } from 'next/navigation';
import { getAdminSession } from '@/lib/admin-auth';
import {
  isDatabaseConfigured,
  listInquiries,
  listSentEmails,
  listOutreach,
  listContracts,
  listTrackerItems,
  type InquiryRecord,
  type SentEmailRecord,
  type OutreachRecord,
  type ContractRecord,
  type TrackerRecord,
} from '@/lib/db';
import AdminInquiriesClient from './AdminInquiriesClient';

export const dynamic = 'force-dynamic';

export default async function AdminPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect('/admin/login');
  }

  let initialInquiries: InquiryRecord[] = [];
  let initialSentEmails: SentEmailRecord[] = [];
  let initialOutreach: OutreachRecord[] = [];
  let initialContracts: ContractRecord[] = [];
  let initialTracker: TrackerRecord[] = [];
  let dbWarning = '';

  if (!isDatabaseConfigured()) {
    dbWarning =
      'DATABASE_URL / POSTGRES_URL is not configured yet. Add a PostgreSQL connection string in Vercel.';
  } else {
    try {
      [
        initialInquiries,
        initialSentEmails,
        initialOutreach,
        initialContracts,
        initialTracker,
      ] = await Promise.all([
        listInquiries(),
        listSentEmails(),
        listOutreach(),
        listContracts(),
        listTrackerItems(),
      ]);
    } catch {
      dbWarning = 'Could not connect to PostgreSQL. Verify POSTGRES_URL and SSL settings.';
    }
  }

  return (
    <AdminInquiriesClient
      adminEmail={session.email}
      senderAddress={process.env.SMTP_FROM || 'contact@mohammadrony.com'}
      initialInquiries={initialInquiries}
      initialSentEmails={initialSentEmails}
      initialOutreach={initialOutreach}
      initialContracts={initialContracts}
      initialTracker={initialTracker}
      dbWarning={dbWarning}
    />
  );
}
