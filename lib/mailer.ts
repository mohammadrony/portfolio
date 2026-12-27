import nodemailer from 'nodemailer';
import { SITE_CONFIG } from './portfolio-data';

function sanitizeHeader(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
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
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  if (!user || !pass) return false;

  const host = process.env.SMTP_HOST || 'smtp.gmail.com';
  const port = Number(process.env.SMTP_PORT || '465');
  const to = process.env.CONTACT_TO_EMAIL || user;

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });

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

  await transporter.sendMail({
    from: `"${SITE_CONFIG.domain}" <${user}>`,
    to,
    replyTo: safeEmail,
    subject: `[${SITE_CONFIG.domain}] New message from ${safeName}`,
    text: lines.join('\n'),
  });

  return true;
}
