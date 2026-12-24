const buckets = new Map();

/**
 * Simple in-memory sliding-window rate limiter per IP and route key.
 * Note: In multi-instance serverless deployments, each warm instance tracks its own window.
 */
export function checkRateLimit(req, key, { limit = 5, windowMs = 10 * 60 * 1000 } = {}) {
  const forwarded = req.headers["x-forwarded-for"];
  const ip = (Array.isArray(forwarded) ? forwarded[0] : forwarded?.split(",")[0])?.trim()
    || req.socket?.remoteAddress
    || "unknown";
  const bucketKey = `${key}:${ip}`;
  const now = Date.now();
  const timestamps = (buckets.get(bucketKey) || []).filter((ts) => now - ts < windowMs);

  if (timestamps.length >= limit) {
    buckets.set(bucketKey, timestamps);
    return { allowed: false, retryAfterSec: Math.ceil((timestamps[0] + windowMs - now) / 1000) };
  }

  timestamps.push(now);
  buckets.set(bucketKey, timestamps);
  return { allowed: true };
}
