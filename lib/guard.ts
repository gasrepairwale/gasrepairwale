/** Same-site check: browsers send Origin on every POST, so a missing or foreign one is refused. */
export function isSameSite(req: Request): boolean {
  try {
    return new URL(req.headers.get("origin") ?? "").host === req.headers.get("host")
  } catch {
    return false
  }
}

export const clientIp = (req: Request) => req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown"

/**
 * Fixed-window limiter.
 * shortcut: kept in memory, so each server instance counts separately. Move to a shared store if spam gets through.
 */
export function createLimiter(limit: number, windowMs: number) {
  const hits = new Map<string, { n: number; reset: number }>()
  return (key: string, now = Date.now()): boolean => {
    if (hits.size > 5000) for (const [k, v] of hits) if (v.reset <= now) hits.delete(k)
    const h = hits.get(key)
    if (!h || h.reset <= now) {
      hits.set(key, { n: 1, reset: now + windowMs })
      return true
    }
    return ++h.n <= limit
  }
}
