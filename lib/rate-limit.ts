/**
 * Sliding window limiter held in memory. On serverless hosts each instance keeps its own window,
 * so this slows down casual abuse and is not a global guarantee.
 */
export function createRateLimiter({ limit, windowMs, maxKeys = 5000 }: { limit: number; windowMs: number; maxKeys?: number }) {
  const hits = new Map<string, number[]>();

  return function check(key: string, now = Date.now()): { allowed: boolean; retryAfterSeconds: number } {
    const recent = (hits.get(key) ?? []).filter((time) => now - time < windowMs);
    const oldest = recent[0];

    if (recent.length >= limit && oldest !== undefined) {
      hits.set(key, recent);
      return { allowed: false, retryAfterSeconds: Math.ceil((oldest + windowMs - now) / 1000) };
    }

    // Re-insert so the Map stays ordered by last use, then drop the oldest keys.
    hits.delete(key);
    hits.set(key, [...recent, now]);
    while (hits.size > maxKeys) {
      const first = hits.keys().next().value;
      if (first === undefined) break;
      hits.delete(first);
    }
    return { allowed: true, retryAfterSeconds: 0 };
  };
}
