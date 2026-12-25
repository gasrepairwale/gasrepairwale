declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
  }
}

/** GA event. Never pass names or phone numbers here. */
export function trackEvent(name: string, params: Record<string, string> = {}) {
  window.gtag?.("event", name, { page_path: window.location.pathname, ...params })
}

/** Call and WhatsApp taps: GA event plus a short Telegram alert for the team. */
export function trackContact(type: "call" | "whatsapp", city: string) {
  trackEvent(type === "call" ? "phone_call" : "whatsapp_contact", { city })
  if (["localhost", "127.0.0.1"].includes(window.location.hostname)) return
  navigator.sendBeacon?.("/api/track", new Blob([JSON.stringify({ type, city, page: window.location.pathname })], { type: "application/json" }))
}
