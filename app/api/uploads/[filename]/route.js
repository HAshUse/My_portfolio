import { NextResponse } from 'next/server';
import { getDb } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET(_request, { params }) {
  const { filename } = await params;
  const db = await getDb();
  if (!db) {
    return NextResponse.json({ error: 'Not found.' }, { status: 404 });
  }

  const doc = await db.collection('uploads').findOne({ _id: filename });
  if (!doc || !doc.data) {
    return NextResponse.json({ error: 'Not found.' }, { status: 404 });
  }

  const bytes = doc.data.buffer ? Buffer.from(doc.data.buffer) : Buffer.from(doc.data);
  return new NextResponse(bytes, {
    status: 200,
    headers: {
      'Content-Type': doc.contentType || 'application/octet-stream',
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  });
}
