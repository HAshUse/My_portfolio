/**
 * Contact form API route.
 *
 * Environment variables (set in .env.local or Vercel dashboard):
 *   RESEND_API_KEY  — Resend API key (get one free at https://resend.com)
 *   CONTACT_EMAIL   — The inbox that receives messages (e.g. you@example.com)
 *
 * If RESEND_API_KEY is not set, messages are logged to the console only.
 */

import { NextResponse } from 'next/server';
import { getClientIp, isRateLimited } from '@/lib/rateLimit';

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export async function POST(request) {
  try {
    const ip = getClientIp(request);
    if (isRateLimited(`contact:${ip}`, 5, 60 * 60 * 1000)) {
      return NextResponse.json(
        { error: 'Too many messages. Please try again later.' },
        { status: 429 }
      );
    }

    const body = await request.json();
    const name = String(body?.name ?? '').trim();
    const email = String(body?.email ?? '').trim();
    const subject = String(body?.subject ?? '').trim();
    const message = String(body?.message ?? '').trim();

    // ── Server-side validation ───────────────────────────────────────────────
    if (!name || !email || !message) {
      return NextResponse.json({ error: 'Missing required fields.' }, { status: 400 });
    }
    if (name.length > 200 || email.length > 254 || subject.length > 200 || message.length > 5000) {
      return NextResponse.json({ error: 'Input exceeds maximum allowed length.' }, { status: 400 });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: 'Invalid email address.' }, { status: 400 });
    }

    const emailSubject = subject || `New contact from ${name}`;
    const htmlBody = `
      <h2>New message from your portfolio</h2>
      <p><strong>Name:</strong> ${escapeHtml(name)}</p>
      <p><strong>Email:</strong> ${escapeHtml(email)}</p>
      <p><strong>Subject:</strong> ${escapeHtml(emailSubject)}</p>
      <hr />
      <p>${escapeHtml(message).replace(/\n/g, '<br />')}</p>
    `;

    // ── Send via Resend (if key is present) ─────────────────────────────────
    if (process.env.RESEND_API_KEY) {
      const { Resend } = await import('resend');
      const resend = new Resend(process.env.RESEND_API_KEY);

      const { error } = await resend.emails.send({
        from: 'Portfolio Contact <onboarding@resend.dev>', // replace with your verified domain
        to: process.env.CONTACT_EMAIL || 'you@example.com',
        replyTo: email,
        subject: emailSubject,
        html: htmlBody,
      });

      if (error) {
        console.error('Resend error:', error);
        return NextResponse.json({ error: 'Failed to send email.' }, { status: 500 });
      }
    } else {
      // Fallback: log to console (useful during development)
      console.log('📩 New contact form submission (no RESEND_API_KEY set):');
      console.log({ name, email, subject: emailSubject, message });
    }

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (err) {
    console.error('Contact API error:', err);
    return NextResponse.json({ error: 'Internal server error.' }, { status: 500 });
  }
}
