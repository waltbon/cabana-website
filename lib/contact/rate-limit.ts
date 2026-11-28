import { RATE_LIMIT } from "./constants";

// In-memory, per serverless instance. On Vercel each instance keeps its own
// counter, so this only slows a bot that hits one warm instance; it is not a
// real limit. The honeypot and the minimum fill time carry the protection. If
// spam appears, add a Vercel Firewall rate-limit rule on /api/contact.
const hits = new Map<string, number[]>();

export function clientIp(headers: Headers) {
  return (
    headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    headers.get("x-real-ip") ||
    "unknown"
  );
}

export function isRateLimited(key: string) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter(
    (t) => now - t < RATE_LIMIT.windowMs,
  );
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) {
    for (const [k, v] of hits) {
      if (v.every((t) => now - t >= RATE_LIMIT.windowMs)) hits.delete(k);
    }
  }
  return recent.length > RATE_LIMIT.max;
}
