import fs from 'fs/promises';
import path from 'path';
import { NextResponse } from 'next/server';
import { isAdminRequest } from '@/lib/auth';
import { getDb } from '@/lib/db';

const UPLOAD_DIR = path.join(process.cwd(), 'public', 'uploads');

const MIME_TYPES = {
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.pdf': 'application/pdf',
};

const RULES = {
  photo: {
    exts: new Set(['.png', '.jpg', '.jpeg', '.webp', '.gif']),
    maxBytes: 5 * 1024 * 1024,
    label: 'image (PNG, JPG, WebP, GIF, max 5MB)',
  },
  resume: {
    exts: new Set(['.pdf']),
    maxBytes: 10 * 1024 * 1024,
    label: 'PDF (max 10MB)',
  },
};

export async function POST(request) {
  if (!(await isAdminRequest())) {
    return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get('file');
    const kind = formData.get('kind');
    const rule = RULES[kind];

    if (!rule || !file || typeof file.arrayBuffer !== 'function') {
      return NextResponse.json({ error: 'Invalid upload request.' }, { status: 400 });
    }

    const ext = path.extname(file.name || '').toLowerCase();
    if (!rule.exts.has(ext)) {
      return NextResponse.json({ error: `Please upload a valid ${rule.label}.` }, { status: 400 });
    }
    if (file.size > rule.maxBytes) {
      return NextResponse.json({ error: `File exceeds limit (${rule.label}).` }, { status: 400 });
    }

    const filename = `${kind}-${Date.now()}${ext}`;
    const buffer = Buffer.from(await file.arrayBuffer());

    const db = await getDb();
    if (db) {
      await db.collection('uploads').insertOne({
        _id: filename,
        contentType: MIME_TYPES[ext] || 'application/octet-stream',
        data: buffer,
        createdAt: new Date(),
      });
      return NextResponse.json({ url: `/api/uploads/${filename}` });
    }

    await fs.mkdir(UPLOAD_DIR, { recursive: true });
    await fs.writeFile(path.join(UPLOAD_DIR, filename), buffer);

    return NextResponse.json({ url: `/uploads/${filename}` });
  } catch (err) {
    console.error('Upload error:', err);
    return NextResponse.json({ error: 'Upload failed.' }, { status: 500 });
  }
}
