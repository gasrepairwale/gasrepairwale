/** What the browser tells us about a visit. Shared by /api/track and /api/booking. */
export const clip = (v: unknown, max: number) => (typeof v === "string" ? v.replace(/[\u0000-\u001f\u007f]+/g, " ").trim().slice(0, max) : "")

export function visitRows(raw: unknown): [string, string][] {
  const v = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>
  const time = new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "medium", timeStyle: "short" }).format(new Date())
  const rows: [string, string][] = [
    ["Came from", clip(v.referrer, 200)],
    ["Device", clip(v.device, 40)],
    ["Steps so far", clip(v.trail, 700)],
    ["Time", time],
  ]
  return rows.filter(([, value]) => value)
}
