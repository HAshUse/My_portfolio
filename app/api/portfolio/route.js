import fs from 'fs/promises';
import path from 'path';
import { NextResponse } from 'next/server';
import { getPortfolio, getPublicPortfolio, sanitizePortfolio, savePortfolio } from '@/lib/portfolio';
import { isAdminRequest, verifyPassword } from '@/lib/auth';
import { getDb } from '@/lib/db';

export const dynamic = 'force-dynamic';

async function removeReplacedUpload(oldUrl, newUrl) {
  if (!oldUrl || oldUrl === newUrl) return;
  if (oldUrl.startsWith('/api/uploads/')) {
    const db = await getDb();
    if (db) {
      const filename = oldUrl.slice('/api/uploads/'.length);
      await db.collection('uploads').deleteOne({ _id: filename }).catch(() => {});
    }
    return;
  }
  if (!oldUrl.startsWith('/uploads/')) return;
  const target = path.join(process.cwd(), 'public', oldUrl.slice(1));
  await fs.unlink(target).catch(() => {});
}

export async function GET() {
  const data = await getPortfolio();
  if (await isAdminRequest()) {
    return NextResponse.json(data);
  }
  return NextResponse.json(getPublicPortfolio(data));
}

export async function PUT(request) {
  try {
    const authed =
      (await isAdminRequest()) || verifyPassword(request.headers.get('x-admin-password') || '');
    if (!authed) {
      return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });
    }

    const body = await request.json();
    if (
      !body ||
      typeof body !== 'object' ||
      !body.profile ||
      !Array.isArray(body.skillCategories) ||
      !Array.isArray(body.projects) ||
      !Array.isArray(body.timeline)
    ) {
      return NextResponse.json({ error: 'Invalid portfolio payload.' }, { status: 400 });
    }

    const previous = await getPortfolio();
    const sanitized = sanitizePortfolio(body);

    await savePortfolio(sanitized);
    await removeReplacedUpload(previous.profile?.photoUrl, sanitized.profile?.photoUrl);
    await removeReplacedUpload(previous.profile?.resumeUrl, sanitized.profile?.resumeUrl);

    return NextResponse.json({ success: true, data: sanitized });
  } catch (err) {
    console.error('Portfolio save error:', err);
    return NextResponse.json({ error: 'Failed to save portfolio.' }, { status: 500 });
  }
}
