import { LABOUR_CAP } from "@/data/catalog"
import { AREAS } from "@/data/areas"
import { getCity, type City } from "@/lib/site"
import { getService, inr, optionsOf } from "@/lib/catalog"

/** Shared by the form (client) and /api/booking (server). The server never trusts names or prices sent by the browser. */
export const SLOTS = ["As soon as possible", "Morning, 8 am to 12 pm", "Afternoon, 12 pm to 4 pm", "Evening, 4 pm to 8 pm"] as const
/** Visits can be booked from today up to this many days ahead. */
export const MAX_DAYS_AHEAD = 30
export const MAX_QTY = 10

export interface Pick {
  id: string
  qty: number
}

export interface BookingInput {
  name: string
  phone: string
  city: string
  area: string
  category: string
  service: string
  picks: Pick[]
  day: string
  slot: string
  notes: string
  page: string
  /** Honeypot. People never see it. */
  company: string
}

export interface Booking {
  name: string
  phone: string
  city: City
  area: string
  service: string
  lines: { name: string; qty: number; price: number | null }[]
  /** Sum of listed prices, null when nothing priced was picked. */
  total: number | null
  labourExtra: boolean
  day: string
  slot: string
  notes: string
  page: string
}

export type FieldErrors = Partial<Record<"name" | "phone" | "city" | "service", string>>

/** Returns the 10 digits of an Indian mobile number, or null. */
export function cleanPhone(value: unknown): string | null {
  const digits = String(value ?? "").replace(/\D/g, "").replace(/^(?:0091|91|0)(?=\d{10}$)/, "")
  return /^[6-9]\d{9}$/.test(digits) ? digits : null
}

/** Dates are plain yyyy-mm-dd text in Indian time, so the server's own time zone does not matter. */
export const todayInIndia = () => new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date())

export function addDays(iso: string, n: number): string {
  const d = new Date(`${iso}T00:00:00Z`)
  d.setUTCDate(d.getUTCDate() + n)
  return d.toISOString().slice(0, 10)
}

/** "Today, 25 Dec", "Tomorrow, 26 Dec" or "Mon, 28 Dec" */
export function dayLabel(iso: string, today: string): string {
  const format = (o: Intl.DateTimeFormatOptions) => new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-IN", { ...o, timeZone: "UTC" })
  const name = iso === today ? "Today" : iso === addDays(today, 1) ? "Tomorrow" : format({ weekday: "short" })
  return `${name}, ${format({ day: "numeric", month: "short" })}`
}

/** A missing, past or too distant day becomes today. The team confirms the time by phone anyway. */
function visitDay(v: unknown): string {
  const today = todayInIndia()
  const days = Array.from({ length: MAX_DAYS_AHEAD + 1 }, (_, i) => addDays(today, i))
  return dayLabel(oneOf(v, days), today)
}

const text = (v: unknown, max: number) => (typeof v === "string" ? v.replace(/[\u0000-\u001f\u007f]+/g, " ").trim().slice(0, max) : "")
const oneOf = (v: unknown, list: readonly string[]) => (typeof v === "string" && list.includes(v) ? v : list[0])

export function parseBooking(raw: unknown): { ok: true; booking: Booking } | { ok: false; errors: FieldErrors } {
  const r = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>
  const errors: FieldErrors = {}

  const name = text(r.name, 60)
  if (name.length < 2) errors.name = "Enter your name."
  const phone = cleanPhone(r.phone)
  if (!phone) errors.phone = "Enter a 10-digit mobile number."
  const city = getCity(text(r.city, 20))
  if (!city) errors.city = "Select your city."

  const service = getService(text(r.category, 60), text(r.service, 60))
  if (r.service && !service) errors.service = "Select a service from the list."

  if (!phone || !city || Object.keys(errors).length) return { ok: false, errors }

  const known = service ? optionsOf(service) : []
  const picks = Array.isArray(r.picks) ? r.picks.slice(0, 20) : []
  const lines = picks.flatMap((p: { id?: unknown; qty?: unknown } | null) => {
    const group = service?.groups.find((g) => g.options.some((o) => o.id === p?.id))
    const option = known.find((o) => o.id === p?.id)
    if (!option || !group) return []
    const qty = group.pick === "one" ? 1 : Math.min(MAX_QTY, Math.max(1, Math.floor(Number(p?.qty)) || 1))
    return [{ name: option.name, qty, price: option.price }]
  })
  const priced = lines.filter((l) => l.price !== null)

  return {
    ok: true,
    booking: {
      name,
      phone,
      city,
      area: AREAS.find((a) => a.city === city.slug && a.slug === r.area)?.name ?? "",
      service: service?.name ?? "Not sure, needs advice",
      lines,
      total: priced.length ? priced.reduce((sum, l) => sum + (l.price ?? 0) * l.qty, 0) : null,
      labourExtra: service?.kind === "parts",
      day: visitDay(r.day),
      slot: oneOf(r.slot, SLOTS),
      notes: text(r.notes, 500),
      page: text(r.page, 200),
    },
  }
}

export const lineText = (l: Booking["lines"][number]) => `${l.name}${l.qty > 1 ? ` x${l.qty}` : ""}: ${l.price === null ? "quote after visit" : inr(l.price * l.qty)}`

/** Plain label and value rows used for Telegram, email and WhatsApp. */
export function bookingRows(b: Booking): [string, string][] {
  const rows: [string, string][] = [
    ["Name", b.name],
    ["Phone", `+91 ${b.phone}`],
    ["City", b.city.name],
    ["Area", b.area || "Not selected"],
    ["Service", b.service],
    ...b.lines.map((l, i): [string, string] => [`Item ${i + 1}`, lineText(l)]),
  ]
  if (b.total !== null) rows.push(["Total", `${inr(b.total)}${b.labourExtra ? ` + labour up to ₹${LABOUR_CAP}` : ""}`])
  rows.push(["When", `${b.day}, ${b.slot}`])
  if (b.notes) rows.push(["Notes", b.notes])
  return rows
}
