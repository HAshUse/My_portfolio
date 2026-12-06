import { NextResponse } from 'next/server';
import {
  ADMIN_COOKIE_NAME,
  createSessionToken,
  verifyPassword,
} from '@/lib/auth';
import { getClientIp, isRateLimited } from '@/lib/rateLimit';

export async function POST(request) {
  try {
    if (!process.env.ADMIN_PASSWORD) {
      return NextResponse.json(
        { error: 'ADMIN_PASSWORD is not configured on the server.' },
        { status: 500 }
      );
    }

    const ip = getClientIp(request);
    const { password } = await request.json();
    if (!verifyPassword(password)) {
      if (isRateLimited(`auth:${ip}`, 5, 15 * 60 * 1000)) {
        return NextResponse.json(
          { error: 'Too many failed attempts. Try again later.' },
          { status: 429 }
        );
      }
      return NextResponse.json({ error: 'Invalid password.' }, { status: 401 });
    }

    const isHttps =
      request.headers.get('x-forwarded-proto') === 'https' ||
      request.url.startsWith('https://');
    const token = createSessionToken();
    const res = NextResponse.json({ success: true });
    res.cookies.set(ADMIN_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: 'lax',
      secure: isHttps,
      path: '/',
      maxAge: 60 * 60 * 24 * 7,
    });
    return res;
  } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 });
  }
}

export async function DELETE() {
  const res = NextResponse.json({ success: true });
  res.cookies.delete(ADMIN_COOKIE_NAME);
  return res;
}
