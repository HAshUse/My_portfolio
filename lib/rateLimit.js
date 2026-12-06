const buckets = new Map();

/**
 * Simple in-memory sliding-window rate limiter per key.
 * shortcut: in-memory Map resets on restart and is per-process; upgrade to Redis if running multiple server instances.
 */
export function isRateLimited(key, maxHits, windowMs) {
  const now = Date.now();
  const hits = (buckets.get(key) || []).filter((t) => now - t < windowMs);
  if (hits.length >= maxHits) {
    buckets.set(key, hits);
    return true;
  }
  hits.push(now);
  buckets.set(key, hits);
  return false;
}

export function getClientIp(request) {
  return request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'local';
}
