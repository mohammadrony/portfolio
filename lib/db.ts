import { Pool } from 'pg';

export type InquiryStatus = 'new' | 'replied' | 'archived';

export interface InquiryRecord {
  id: number;
  name: string;
  email: string;
  company: string;
  message: string;
  status: InquiryStatus;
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

  // Prefer a standard postgres:// or postgresql:// URL (Prisma Postgres may put prisma+postgres:// in DATABASE_URL)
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
      message TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'replied', 'archived')),
      notes TEXT NOT NULL DEFAULT '',
      ip_hash TEXT NOT NULL DEFAULT '',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
    CREATE INDEX IF NOT EXISTS idx_inquiries_status_created
      ON inquiries (status, created_at DESC);
  `);
  globalForDb.schemaReady = true;
}

export async function insertInquiry(input: {
  name: string;
  email: string;
  company: string;
  message: string;
  ipHash: string;
}): Promise<InquiryRecord> {
  await ensureSchema();
  const pool = getPool();
  const result = await pool.query<InquiryRecord>(
    `INSERT INTO inquiries (name, email, company, message, ip_hash)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING id, name, email, company, message, status, notes, created_at, updated_at`,
    [input.name, input.email, input.company, input.message, input.ipHash]
  );
  return result.rows[0];
}

export async function listInquiries(status?: string): Promise<InquiryRecord[]> {
  await ensureSchema();
  const pool = getPool();
  if (status && ['new', 'replied', 'archived'].includes(status)) {
    const result = await pool.query<InquiryRecord>(
      `SELECT id, name, email, company, message, status, notes, created_at, updated_at
       FROM inquiries
       WHERE status = $1
       ORDER BY created_at DESC
       LIMIT 200`,
      [status]
    );
    return result.rows;
  }

  const result = await pool.query<InquiryRecord>(
    `SELECT id, name, email, company, message, status, notes, created_at, updated_at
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
     RETURNING id, name, email, company, message, status, notes, created_at, updated_at`,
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
