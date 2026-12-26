// Best-effort rate limit for the contact form: at most LIMIT submissions per IP per
// WINDOW_MS. The counts live in the function instance's memory, so they reset when
// Vercel starts a new instance; it stops floods from one client, not a distributed
// attack. A Vercel Firewall rate-limit rule on /api/contact is the stronger layer.
const WINDOW_MS = 10 * 60 * 1000;
const LIMIT = 5;
const MAX_TRACKED = 5000;

const hits = new Map<string, number[]>();

export function clientIp(req: Request): string {
  const forwarded = req.headers.get("x-forwarded-for");
  return (
    forwarded?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip")?.trim() ||
    "unknown"
  );
}

/** Records a submission and returns false when the IP is over the limit. */
export function allowSubmission(ip: string, now = Date.now()): boolean {
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= LIMIT) {
    hits.set(ip, recent);
    return false;
  }
  recent.push(now);
  hits.set(ip, recent);

  if (hits.size > MAX_TRACKED) {
    hits.forEach((times, key) => {
      if (times.every((t) => now - t >= WINDOW_MS)) hits.delete(key);
    });
  }
  return true;
}
