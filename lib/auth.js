import crypto from 'crypto';
import { cookies } from 'next/headers.js';

export const ADMIN_COOKIE_NAME = 'portfolio_admin';
const SESSION_TTL_MS = 1000 * 60 * 60 * 24 * 7; // 7 days

function getSecret() {
  return process.env.ADMIN_PASSWORD || '';
}

function sha256(value) {
  return crypto.createHash('sha256').update(String(value)).digest();
}

export function verifyPassword(input) {
  const expected = getSecret();
  if (!expected || !input) return false;
  return crypto.timingSafeEqual(sha256(input), sha256(expected));
}

export function createSessionToken() {
  const secret = getSecret();
  if (!secret) return null;
  const exp = Date.now() + SESSION_TTL_MS;
  const payload = String(exp);
  const sig = crypto.createHmac('sha256', secret).update(payload).digest('hex');
  return `${payload}.${sig}`;
}

export function verifySessionToken(token) {
  const secret = getSecret();
  if (!secret || !token || typeof token !== 'string') return false;
  const [payload, sig] = token.split('.');
  if (!payload || !sig) return false;
  const exp = Number(payload);
  if (!Number.isFinite(exp) || Date.now() > exp) return false;
  const expectedSig = crypto.createHmac('sha256', secret).update(payload).digest('hex');
  const a = Buffer.from(sig);
  const b = Buffer.from(expectedSig);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

export async function isAdminRequest() {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}
