import { Pool } from 'pg';

export type InquiryStatus = 'new' | 'replied' | 'archived';

export interface InquiryRecord {
  id: number;
  name: string;
  email: string;
  company: string;
  subject: string;
  message: string;
  source: string;
  status: InquiryStatus;
  notes: string;
  created_at: string;
  updated_at: string;
}

export interface SentEmailRecord {
  id: number;
  inquiry_id: number | null;
  to_email: string;
  subject: string;
  body: string;
  created_at: string;
}

export interface OutreachRecord {
  id: number;
  name: string;
  company: string;
  channel: string;
  contact_info: string;
  stage: string;
  next_followup: string;
  notes: string;
  created_at: string;
  updated_at: string;
}

export interface ContractRecord {
  id: number;
  client: string;
  title: string;
  status: string;
  cadence: string;
  deliverables: string;
  notes: string;
  created_at: string;
  updated_at: string;
}

export interface TrackerRecord {
  id: number;
  kind: 'project' | 'book';
  title: string;
  status: string;
  link: string;
  notes: string;
  created_at: string;
  updated_at: string;
}

const globalForDb = globalThis as unknown as {
  pgPool?: Pool;
  schemaReady?: boolean;
};

function resolveConnectionString(): string | null {
  const candidates = [
    process.env.POSTGRES_URL,
    process.env.DATABASE_URL_POOLED,
    process.env.DATABASE_URL,
  ].filter((v): v is string => Boolean(v && v.trim()));

  const directPg = candidates.find(
    (url) => url.startsWith('postgres://') || url.startsWith('postgresql://')
  );
  return directPg ?? candidates[0] ?? null;
}

export function isDatabaseConfigured(): boolean {
  return Boolean(resolveConnectionString());
}

export function getPool(): Pool {
  const connectionString = resolveConnectionString();
  if (!connectionString) {
    throw new Error('POSTGRES_URL or DATABASE_URL is not configured.');
  }

  if (!globalForDb.pgPool) {
    const useSsl =
      connectionString.includes('sslmode=require') ||
      connectionString.includes('prisma.io') ||
      connectionString.includes('neon.tech') ||
      connectionString.includes('supabase.co') ||
      process.env.PGSSL === 'true';

    globalForDb.pgPool = new Pool({
      connectionString,
      max: 5,
      idleTimeoutMillis: 30_000,
      connectionTimeoutMillis: 10_000,
      ssl: useSsl ? { rejectUnauthorized: false } : undefined,
    });
  }

  return globalForDb.pgPool;
}

export async function ensureSchema(): Promise<void> {
  if (globalForDb.schemaReady) return;
  const pool = getPool();
  await pool.query(`
    CREATE TABLE IF NOT EXISTS inquiries (
      id SERIAL PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      company TEXT NOT NULL DEFAULT '',
      subject TEXT NOT NULL DEFAULT '',
      message TEXT NOT NULL,
      source TEXT NOT NULL DEFAULT 'form',
      status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'replied', 'archived')),
      notes TEXT NOT NULL DEFAULT '',
      ip_hash TEXT NOT NULL DEFAULT '',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
    ALTER TABLE inquiries ADD COLUMN IF NOT EXISTS subject TEXT NOT NULL DEFAULT '';
    ALTER TABLE inquiries ADD COLUMN IF NOT EXISTS source TEXT NOT NULL DEFAULT 'form';
    CREATE INDEX IF NOT EXISTS idx_inquiries_status_created
      ON inquiries (status, created_at DESC);

    CREATE TABLE IF NOT EXISTS sent_emails (
      id SERIAL PRIMARY KEY,
      inquiry_id INTEGER REFERENCES inquiries(id) ON DELETE SET NULL,
      to_email TEXT NOT NULL,
      subject TEXT NOT NULL,
      body TEXT NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS outreach_leads (
      id SERIAL PRIMARY KEY,
      name TEXT NOT NULL,
      company TEXT NOT NULL DEFAULT '',
      channel TEXT NOT NULL DEFAULT 'LinkedIn',
      contact_info TEXT NOT NULL DEFAULT '',
      stage TEXT NOT NULL DEFAULT 'Sent',
      next_followup TEXT NOT NULL DEFAULT '',
      notes TEXT NOT NULL DEFAULT '',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS contracts (
      id SERIAL PRIMARY KEY,
      client TEXT NOT NULL,
      title TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'Active',
      cadence TEXT NOT NULL DEFAULT '',
      deliverables TEXT NOT NULL DEFAULT '',
      notes TEXT NOT NULL DEFAULT '',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS tracker_items (
      id SERIAL PRIMARY KEY,
      kind TEXT NOT NULL DEFAULT 'project' CHECK (kind IN ('project', 'book')),
      title TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'In Progress',
      link TEXT NOT NULL DEFAULT '',
      notes TEXT NOT NULL DEFAULT '',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);
  globalForDb.schemaReady = true;
}

/* ==================== INQUIRIES ==================== */

export async function insertInquiry(input: {
  name: string;
  email: string;
  company: string;
  subject?: string;
  message: string;
  source?: string;
  ipHash: string;
}): Promise<InquiryRecord> {
  await ensureSchema();
  const pool = getPool();
  const result = await pool.query<InquiryRecord>(
    `INSERT INTO inquiries (name, email, company, subject, message, source, ip_hash)
     VALUES ($1, $2, $3, $4, $5, $6, $7)
     RETURNING id, name, email, company, subject, message, source, status, notes, created_at, updated_at`,
    [
      input.name,
      input.email,
      input.company,
      input.subject ?? '',
      input.message,
      input.source ?? 'form',
      input.ipHash,
    ]
  );
  return result.rows[0];
}

export async function listInquiries(status?: string): Promise<InquiryRecord[]> {
  await ensureSchema();
  const pool = getPool();
  if (status && ['new', 'replied', 'archived'].includes(status)) {
    const result = await pool.query<InquiryRecord>(
      `SELECT id, name, email, company, subject, message, source, status, notes, created_at, updated_at
       FROM inquiries
       WHERE status = $1
       ORDER BY created_at DESC
       LIMIT 200`,
      [status]
    );
    return result.rows;
  }

  const result = await pool.query<InquiryRecord>(
    `SELECT id, name, email, company, subject, message, source, status, notes, created_at, updated_at
     FROM inquiries
     ORDER BY created_at DESC
     LIMIT 200`
  );
  return result.rows;
}

export async function updateInquiry(
  id: number,
  updates: { status?: InquiryStatus; notes?: string }
): Promise<InquiryRecord | null> {
  await ensureSchema();
  const pool = getPool();
  const result = await pool.query<InquiryRecord>(
    `UPDATE inquiries
     SET
       status = COALESCE($2, status),
       notes = COALESCE($3, notes),
       updated_at = NOW()
     WHERE id = $1
     RETURNING id, name, email, company, subject, message, source, status, notes, created_at, updated_at`,
    [id, updates.status ?? null, updates.notes ?? null]
  );
  return result.rows[0] ?? null;
}

export async function deleteInquiry(id: number): Promise<boolean> {
  await ensureSchema();
  const pool = getPool();
  const result = await pool.query('DELETE FROM inquiries WHERE id = $1', [id]);
  return (result.rowCount ?? 0) > 0;
}

/* ==================== SENT EMAILS ==================== */

export async function insertSentEmail(input: {
  inquiryId?: number | null;
  toEmail: string;
  subject: string;
  body: string;
}): Promise<SentEmailRecord> {
  await ensureSchema();
  const pool = getPool();
  const result = await pool.query<SentEmailRecord>(
    `INSERT INTO sent_emails (inquiry_id, to_email, subject, body)
     VALUES ($1, $2, $3, $4)
     RETURNING id, inquiry_id, to_email, subject, body, created_at`,
    [input.inquiryId ?? null, input.toEmail, input.subject, input.body]
  );
  return result.rows[0];
}

export async function listSentEmails(): Promise<SentEmailRecord[]> {
  await ensureSchema();
  const pool = getPool();
  const result = await pool.query<SentEmailRecord>(
    `SELECT id, inquiry_id, to_email, subject, body, created_at
     FROM sent_emails
     ORDER BY created_at DESC
     LIMIT 100`
  );
  return result.rows;
}

/* ==================== OUTREACH LEADS ==================== */

export async function listOutreach(): Promise<OutreachRecord[]> {
  await ensureSchema();
  const pool = getPool();
  const result = await pool.query<OutreachRecord>(
    `SELECT id, name, company, channel, contact_info, stage, next_followup, notes, created_at, updated_at
     FROM outreach_leads
     ORDER BY updated_at DESC
     LIMIT 200`
  );
  return result.rows;
}

export async function insertOutreach(input: {
  name: string;
  company: string;
  channel: string;
  contactInfo: string;
  stage: string;
  nextFollowup: string;
  notes: string;
}): Promise<OutreachRecord> {
  await ensureSchema();
  const pool = getPool();
  const result = await pool.query<OutreachRecord>(
    `INSERT INTO outreach_leads (name, company, channel, contact_info, stage, next_followup, notes)
     VALUES ($1, $2, $3, $4, $5, $6, $7)
     RETURNING id, name, company, channel, contact_info, stage, next_followup, notes, created_at, updated_at`,
    [
      input.name,
      input.company,
      input.channel,
      input.contactInfo,
      input.stage,
      input.nextFollowup,
      input.notes,
    ]
  );
  return result.rows[0];
}

export async function updateOutreach(
  id: number,
  updates: { stage?: string; nextFollowup?: string; notes?: string }
): Promise<OutreachRecord | null> {
  await ensureSchema();
  const pool = getPool();
  const result = await pool.query<OutreachRecord>(
    `UPDATE outreach_leads
     SET
       stage = COALESCE($2, stage),
       next_followup = COALESCE($3, next_followup),
       notes = COALESCE($4, notes),
       updated_at = NOW()
     WHERE id = $1
     RETURNING id, name, company, channel, contact_info, stage, next_followup, notes, created_at, updated_at`,
    [id, updates.stage ?? null, updates.nextFollowup ?? null, updates.notes ?? null]
  );
  return result.rows[0] ?? null;
}

export async function deleteOutreach(id: number): Promise<boolean> {
  await ensureSchema();
  const pool = getPool();
  const result = await pool.query('DELETE FROM outreach_leads WHERE id = $1', [id]);
  return (result.rowCount ?? 0) > 0;
}

/* ==================== CONTRACTS ==================== */

export async function listContracts(): Promise<ContractRecord[]> {
  await ensureSchema();
  const pool = getPool();
  const result = await pool.query<ContractRecord>(
    `SELECT id, client, title, status, cadence, deliverables, notes, created_at, updated_at
     FROM contracts
     ORDER BY updated_at DESC
     LIMIT 100`
  );
  return result.rows;
}

export async function insertContract(input: {
  client: string;
  title: string;
  status: string;
  cadence: string;
  deliverables: string;
  notes: string;
}): Promise<ContractRecord> {
  await ensureSchema();
  const pool = getPool();
  const result = await pool.query<ContractRecord>(
    `INSERT INTO contracts (client, title, status, cadence, deliverables, notes)
     VALUES ($1, $2, $3, $4, $5, $6)
     RETURNING id, client, title, status, cadence, deliverables, notes, created_at, updated_at`,
    [
      input.client,
      input.title,
      input.status,
      input.cadence,
      input.deliverables,
      input.notes,
    ]
  );
  return result.rows[0];
}

export async function updateContract(
  id: number,
  updates: { status?: string; deliverables?: string; notes?: string }
): Promise<ContractRecord | null> {
  await ensureSchema();
  const pool = getPool();
  const result = await pool.query<ContractRecord>(
    `UPDATE contracts
     SET
       status = COALESCE($2, status),
       deliverables = COALESCE($3, deliverables),
       notes = COALESCE($4, notes),
       updated_at = NOW()
     WHERE id = $1
     RETURNING id, client, title, status, cadence, deliverables, notes, created_at, updated_at`,
    [id, updates.status ?? null, updates.deliverables ?? null, updates.notes ?? null]
  );
  return result.rows[0] ?? null;
}

export async function deleteContract(id: number): Promise<boolean> {
  await ensureSchema();
  const pool = getPool();
  const result = await pool.query('DELETE FROM contracts WHERE id = $1', [id]);
  return (result.rowCount ?? 0) > 0;
}

/* ==================== PROJECTS & BOOKS TRACKER ==================== */

export async function listTrackerItems(): Promise<TrackerRecord[]> {
  await ensureSchema();
  const pool = getPool();
  const result = await pool.query<TrackerRecord>(
    `SELECT id, kind, title, status, link, notes, created_at, updated_at
     FROM tracker_items
     ORDER BY updated_at DESC
     LIMIT 200`
  );
  return result.rows;
}

export async function insertTrackerItem(input: {
  kind: 'project' | 'book';
  title: string;
  status: string;
  link: string;
  notes: string;
}): Promise<TrackerRecord> {
  await ensureSchema();
  const pool = getPool();
  const result = await pool.query<TrackerRecord>(
    `INSERT INTO tracker_items (kind, title, status, link, notes)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING id, kind, title, status, link, notes, created_at, updated_at`,
    [input.kind, input.title, input.status, input.link, input.notes]
  );
  return result.rows[0];
}

export async function updateTrackerItem(
  id: number,
  updates: { status?: string; notes?: string }
): Promise<TrackerRecord | null> {
  await ensureSchema();
  const pool = getPool();
  const result = await pool.query<TrackerRecord>(
    `UPDATE tracker_items
     SET
       status = COALESCE($2, status),
       notes = COALESCE($3, notes),
       updated_at = NOW()
     WHERE id = $1
     RETURNING id, kind, title, status, link, notes, created_at, updated_at`,
    [id, updates.status ?? null, updates.notes ?? null]
  );
  return result.rows[0] ?? null;
}

export async function deleteTrackerItem(id: number): Promise<boolean> {
  await ensureSchema();
  const pool = getPool();
  const result = await pool.query('DELETE FROM tracker_items WHERE id = $1', [id]);
  return (result.rowCount ?? 0) > 0;
}
