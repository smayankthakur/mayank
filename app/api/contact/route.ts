import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export const runtime = 'nodejs';

const MAX_BODY_BYTES = 10_000;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT = 5;
const attempts = new Map<string, { count: number; resetAt: number }>();

const clean = (value: unknown, max: number) =>
  typeof value === 'string' ? value.trim().slice(0, max) : '';

function isRateLimited(key: string) {
  const now = Date.now();
  for (const [entry, value] of Array.from(attempts.entries())) {
    if (value.resetAt <= now) attempts.delete(entry);
  }
  const current = attempts.get(key);
  if (!current || current.resetAt <= now) {
    attempts.set(key, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return false;
  }
  if (current.count >= RATE_LIMIT) return true;
  current.count += 1;
  return false;
}

export async function POST(request: Request) {
  try {
    const declaredLength = Number(request.headers.get('content-length') || 0);
    if (declaredLength > MAX_BODY_BYTES) {
      return NextResponse.json({ error: 'Your message is too large.' }, { status: 413 });
    }

    const rawBody = await request.text();
    if (new TextEncoder().encode(rawBody).byteLength > MAX_BODY_BYTES) {
      return NextResponse.json({ error: 'Your message is too large.' }, { status: 413 });
    }

    let body: Record<string, unknown>;
    try {
      const parsed: unknown = JSON.parse(rawBody);
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error('Invalid body');
      body = parsed as Record<string, unknown>;
    } catch {
      return NextResponse.json({ error: 'Please submit a valid contact form.' }, { status: 400 });
    }

    if (clean(body.website, 200)) return NextResponse.json({ ok: true });

    const forwardedFor = request.headers.get('x-forwarded-for');
    const ip = (forwardedFor?.split(',')[0] || request.headers.get('x-real-ip') || 'unknown').trim();
    if (isRateLimited(ip)) {
      return NextResponse.json({ error: 'Too many messages. Please try again later.' }, {
        status: 429,
        headers: { 'Retry-After': String(Math.ceil(RATE_WINDOW_MS / 1000)) },
      });
    }

    const kind = clean(body.kind, 20);
    const name = clean(body.name, 100);
    const email = clean(body.email, 254);
    const phone = clean(body.phone, 30);
    const company = clean(body.company, 120);
    const role = clean(body.role, 120);
    const projectType = clean(body.projectType, 120);
    const budget = clean(body.budget, 80);
    const timeline = clean(body.timeline, 80);
    const message = clean(body.message, 5000);
    const consent = clean(body.consent, 10);

    if (!['career', 'client'].includes(kind) || consent !== 'on' || name.length < 2 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.length < 10) {
      return NextResponse.json({ error: 'Please provide a valid name, email and message.' }, { status: 400 });
    }

    const host = process.env.SMTP_HOST;
    const port = Number(process.env.SMTP_PORT || 587);
    const user = process.env.SMTP_USER;
    const pass = process.env.SMTP_PASS;
    const from = process.env.MAIL_FROM || user;
    const to = process.env.CONTACT_TO || process.env.MAIL_TO || 'smayankthakur25@gmail.com';

    if (!host || !Number.isInteger(port) || port < 1 || port > 65535 || !user || !pass || !from) {
      return NextResponse.json({ error: 'Email delivery is not configured yet. Please use the email or WhatsApp contact links.' }, { status: 503 });
    }

    const transporter = nodemailer.createTransport({
      host,
      port,
      secure: process.env.SMTP_SECURE === 'true' || port === 465,
      auth: { user, pass },
    });

    const subject = kind === 'career' ? 'New hiring enquiry — Mayank Thakur portfolio' : 'New project enquiry — Mayank Thakur portfolio';
    const text = [
      'New portfolio enquiry',
      '',
      'Enquiry type: ' + kind,
      'Name: ' + name,
      'Email: ' + email,
      'Phone: ' + (phone || 'Not provided'),
      'Company: ' + (company || 'Not provided'),
      'Role: ' + (role || 'Not provided'),
      'Project type: ' + (projectType || 'Not provided'),
      'Budget: ' + (budget || 'Not provided'),
      'Timeline: ' + (timeline || 'Not provided'),
      '',
      'Message:',
      message,
    ].join('\n');

    await transporter.sendMail({
      from,
      to,
      replyTo: { name, address: email },
      subject,
      text,
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('[portfolio-contact] Delivery failed:', error instanceof Error ? error.name : 'unknown error');
    return NextResponse.json({ error: 'Unable to send your message right now. Please try again later.' }, { status: 500 });
  }
}
