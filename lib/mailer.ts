import nodemailer from 'nodemailer';
import { SITE_CONFIG } from './portfolio-data';

function sanitizeHeader(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

function getTransporter() {
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  if (!user || !pass) return null;

  const host = process.env.SMTP_HOST || 'smtp.gmail.com';
  const port = Number(process.env.SMTP_PORT || '465');

  return {
    user,
    transporter: nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: { user, pass },
    }),
  };
}

export function isMailerConfigured(): boolean {
  return Boolean(process.env.SMTP_USER && process.env.SMTP_PASS);
}

export async function sendInquiryNotification(input: {
  id?: number;
  name: string;
  email: string;
  company: string;
  message: string;
}): Promise<boolean> {
  const conn = getTransporter();
  if (!conn) return false;

  const fromAddr = process.env.SMTP_FROM || conn.user;
  const to = process.env.CONTACT_TO_EMAIL || conn.user;

  const safeName = sanitizeHeader(input.name);
  const safeEmail = sanitizeHeader(input.email);
  const safeCompany = sanitizeHeader(input.company);

  const lines = [
    `New contact message on ${SITE_CONFIG.domain}`,
    input.id ? `Request ID: #${input.id}` : '',
    `Name: ${safeName}`,
    `Email: ${safeEmail}`,
    `Company: ${safeCompany || 'Not provided'}`,
    '',
    'Message:',
    input.message,
    '',
    `Manage requests: https://${SITE_CONFIG.domain}/admin`,
  ].filter(Boolean);

  await conn.transporter.sendMail({
    from: `"${SITE_CONFIG.name}" <${sanitizeHeader(fromAddr)}>`,
    to,
    replyTo: safeEmail,
    subject: `[${SITE_CONFIG.domain}] New message from ${safeName}`,
    text: lines.join('\n'),
  });

  return true;
}

export async function sendOutboundEmail(input: {
  toEmail: string;
  subject: string;
  body: string;
}): Promise<void> {
  const conn = getTransporter();
  if (!conn) {
    throw new Error('SMTP is not configured on this server.');
  }

  // Uses SMTP_FROM (e.g. contact@mohammadrony.com with Brevo) or falls back to SMTP_USER
  const fromAddr = sanitizeHeader(process.env.SMTP_FROM || SITE_CONFIG.email);
  const safeTo = sanitizeHeader(input.toEmail);
  const safeSubject = sanitizeHeader(input.subject);

  await conn.transporter.sendMail({
    from: `"${SITE_CONFIG.name}" <${fromAddr}>`,
    to: safeTo,
    replyTo: fromAddr,
    subject: safeSubject,
    text: input.body,
  });
}
