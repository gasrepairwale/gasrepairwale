/**
 * Click and form tracking. Every event goes to Google Analytics.
 * Events in ALERTS also send a Telegram message to the team.
 *
 * Clicks need no code in components: <Tracker /> listens to the whole page.
 *   data-ev="add"            sets the event name (default: "link_click" or "button_click")
 *   data-service, data-city  extra details
 *   data-section="Footer"    on any parent, says where on the page the click was
 *
 * Never pass a name, phone number or address to track().
 */
export const ALERTS = {
  phone_call: "📞 Call button tapped",
  whatsapp_contact: "💬 WhatsApp button tapped",
  book_click: "🗓 Book button tapped",
  view_details: "👀 View details opened",
  add: "➕ Add tapped",
  options_continue: "✅ Options picked, went to form",
  options_left: "↩️ Picked options, then closed",
  form_start: "✍️ Started filling the form",
  form_error: "⚠️ Form had mistakes",
  form_failed: "🚫 Booking could not be sent",
  form_left: "🚪 Left the form without sending",
} as const

export type AlertName = keyof typeof ALERTS

export interface Details {
  label?: string
  section?: string
  service?: string
  city?: string
  detail?: string
}

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
  }
}

const TRAIL = "grw_trail"

const readTrail = (): string[] => {
  try {
    return JSON.parse(sessionStorage.getItem(TRAIL) ?? "[]")
  } catch {
    return []
  }
}

/** Remembers the last 15 steps of this visit, so an alert shows what the person did before it. */
export function addStep(step: string) {
  try {
    sessionStorage.setItem(TRAIL, JSON.stringify([...readTrail(), step.slice(0, 60)].slice(-15)))
  } catch {
    // Storage can be blocked. Tracking still works without the trail.
  }
}

export function visitInfo() {
  const ua = navigator.userAgent
  const device = /iPhone|iPad/.test(ua) ? "iPhone or iPad" : /Android/.test(ua) ? "Android" : "Computer"
  let referrer = ""
  try {
    const url = new URL(document.referrer)
    referrer = url.host === window.location.host ? "" : url.host
  } catch {
    // No referrer.
  }
  return { device, referrer: referrer || "Direct or same site", trail: readTrail().join(" → ").slice(-650) }
}

export function track(name: string, details: Details = {}) {
  const page = window.location.pathname
  window.gtag?.("event", name, { page_path: page, ...details })
  if (name in ALERTS) {
    const body = JSON.stringify({ name, page, ...details, visit: visitInfo() })
    if (!navigator.sendBeacon?.("/api/track", new Blob([body], { type: "text/plain" }))) {
      fetch("/api/track", { method: "POST", body, keepalive: true }).catch(() => {})
    }
  }
  addStep([ALERTS[name as AlertName]?.replace(/^\S+ /, "") ?? "", details.label ?? "", details.service && details.service !== details.label ? details.service : ""].filter(Boolean).join(": ") || name)
}
