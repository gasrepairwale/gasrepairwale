"use client"

import { useId, useRef, useState, type FormEvent } from "react"
import { usePathname } from "next/navigation"
import { AlertTriangle, CheckCircle2 } from "lucide-react"
import { AREAS } from "@/data/areas"
import { CATEGORIES, INSPECTION_FEE, LABOUR_CAP, SERVICES } from "@/data/catalog"
import { bookingRows, DAYS, parseBooking, SLOTS, type Booking, type FieldErrors, type Pick } from "@/lib/booking"
import { inr, optionsOf, servicesIn } from "@/lib/catalog"
import { CITIES, cityFromPath } from "@/lib/site"
import { trackEvent } from "@/lib/track"
import { ContactLink } from "./ContactLink"

interface Props {
  /** "category/service", when the customer has already chosen one */
  service?: string
  picks?: Pick[]
}

const areaFromPath = (path: string) => path.match(/^\/locations\/[^/]+\/([^/]+)/)?.[1] ?? ""

/** The one booking form: used in the page hero and in the booking popup. */
export function BookingForm({ service: initialService = "", picks = [] }: Props) {
  const id = useId()
  const path = usePathname()
  const [city, setCity] = useState<string>(cityFromPath(path)?.slug ?? "")
  const [area, setArea] = useState(areaFromPath(path))
  const [service, setService] = useState(initialService)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [failed, setFailed] = useState("")
  const [sending, setSending] = useState(false)
  const [done, setDone] = useState<Booking | null>(null)
  const busy = useRef(false)

  const chosen = SERVICES.find((s) => `${s.category}/${s.id}` === service)
  const items = service === initialService && chosen ? picks.flatMap((p) => ({ ...optionsOf(chosen).find((o) => o.id === p.id)!, qty: p.qty })) : []
  const total = items.reduce((sum, i) => sum + (i.price ?? 0) * i.qty, 0)

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (busy.current) return
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>
    const payload = { ...data, city, area, category: chosen?.category ?? "", service: chosen?.id ?? "", picks: items.map((i) => ({ id: i.id, qty: i.qty })), page: path }
    const parsed = parseBooking(payload)
    setFailed("")
    setErrors(parsed.ok ? {} : parsed.errors)
    if (!parsed.ok) {
      const first = (["name", "phone", "city"] as const).find((k) => parsed.errors[k])
      if (first) (form.elements.namedItem(first) as HTMLElement | null)?.focus()
      return
    }
    busy.current = true
    setSending(true)
    try {
      const res = await fetch("/api/booking", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) })
      const out = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(out.error)
      trackEvent("service_booking", { service_type: parsed.booking.service, city, area })
      setDone(parsed.booking)
    } catch (err) {
      setFailed((err instanceof Error && !(err instanceof TypeError) && err.message) || "We could not send your booking. Please call or WhatsApp us.")
    } finally {
      busy.current = false
      setSending(false)
    }
  }

  if (done) {
    return (
      <div role="status" className="space-y-4 py-4 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-leaf" aria-hidden />
        <div>
          <p className="text-xl font-extrabold">Booking request sent</p>
          <p className="mt-1 text-sm text-body">We will call +91 {done.phone} to confirm the time.</p>
        </div>
        <dl className="space-y-1.5 rounded-xl bg-cream p-4 text-left text-sm">
          {bookingRows(done).slice(2).map(([k, v]) => (
            <div key={k} className="flex justify-between gap-4">
              <dt className="shrink-0 text-body">{k}</dt>
              <dd className="min-w-0 break-words text-right font-semibold">{v}</dd>
            </div>
          ))}
        </dl>
        <ContactLink type="whatsapp" city={done.city.slug} className="btn-wa w-full" message={`Hi, I just booked on your website.\n${bookingRows(done).map(([k, v]) => `${k}: ${v}`).join("\n")}`}>
          Send a photo on WhatsApp
        </ContactLink>
      </div>
    )
  }

  const error = (key: keyof FieldErrors) => errors[key] && <p id={`${id}-${key}-error`} className="mt-1 text-sm font-medium text-red-700">{errors[key]}</p>
  const invalid = (key: keyof FieldErrors) => ({ "aria-invalid": !!errors[key], "aria-describedby": errors[key] ? `${id}-${key}-error` : undefined })

  return (
    <form onSubmit={submit} noValidate className="space-y-3.5">
      <div className="absolute -left-[9999px]" aria-hidden>
        <label>Company<input name="company" tabIndex={-1} autoComplete="off" /></label>
      </div>

      {chosen?.category === "emergency-gas-repair" && (
        <div className="flex gap-3 rounded-xl bg-flame-tint p-3 text-sm">
          <AlertTriangle className="h-5 w-5 shrink-0 text-flame" aria-hidden />
          <p>If you smell gas now, close the valve, open the windows and <strong>call us instead of booking here</strong>.</p>
        </div>
      )}

      {items.length > 0 && chosen && (
        <div className="rounded-xl bg-cream p-4 text-sm">
          <p className="font-bold">{chosen.name}</p>
          <ul className="mt-1.5 space-y-1">
            {items.map((i) => (
              <li key={i.id} className="flex justify-between gap-3">
                <span>{i.name}{i.qty > 1 && ` x${i.qty}`}</span>
                <span className="font-semibold">{i.price === null ? "On quote" : inr(i.price * i.qty)}</span>
              </li>
            ))}
          </ul>
          {total > 0 && (
            <p className="mt-2 flex justify-between gap-3 border-t border-line pt-2 font-bold">
              <span>Total</span>
              <span>{inr(total)}</span>
            </p>
          )}
          {chosen.kind === "parts" && <p className="mt-1 text-body">Labour is extra, up to ₹{LABOUR_CAP} per appliance.</p>}
          {chosen.kind === "visit" && <p className="mt-1 text-body">Adjusted in your bill if you go ahead with the repair.</p>}
        </div>
      )}

      <div className="grid gap-3.5 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor={`${id}-name`}>Name</label>
          <input id={`${id}-name`} name="name" className="field" autoComplete="name" maxLength={60} {...invalid("name")} />
          {error("name")}
        </div>
        <div>
          <label className="label" htmlFor={`${id}-phone`}>Mobile number</label>
          <input id={`${id}-phone`} name="phone" type="tel" inputMode="tel" className="field" autoComplete="tel" maxLength={16} {...invalid("phone")} />
          {error("phone")}
        </div>
        <div>
          <label className="label" htmlFor={`${id}-city`}>City</label>
          <select id={`${id}-city`} name="city" className="field" value={city} onChange={(e) => { setCity(e.target.value); setArea("") }} {...invalid("city")}>
            <option value="">Select city</option>
            {CITIES.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
          </select>
          {error("city")}
        </div>
        <div>
          <label className="label" htmlFor={`${id}-area`}>Area <span className="font-normal text-body">(optional)</span></label>
          <select id={`${id}-area`} className="field" value={area} onChange={(e) => setArea(e.target.value)} disabled={!city}>
            <option value="">{city ? "Select area" : "Select city first"}</option>
            {AREAS.filter((a) => a.city === city).sort((a, b) => a.name.localeCompare(b.name)).map((a) => <option key={a.slug} value={a.slug}>{a.name}</option>)}
          </select>
        </div>
      </div>

      {!initialService && (
        <div>
          <label className="label" htmlFor={`${id}-service`}>Service</label>
          <select id={`${id}-service`} className="field" value={service} onChange={(e) => setService(e.target.value)}>
            <option value="">Not sure, please advise</option>
            {CATEGORIES.map((c) => (
              <optgroup key={c.slug} label={c.name}>
                {servicesIn(c.slug).map((s) => <option key={s.id} value={`${s.category}/${s.id}`}>{s.name}</option>)}
              </optgroup>
            ))}
          </select>
        </div>
      )}

      <div className="grid gap-3.5 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor={`${id}-day`}>Day</label>
          <select id={`${id}-day`} name="day" className="field">{DAYS.map((d) => <option key={d}>{d}</option>)}</select>
        </div>
        <div>
          <label className="label" htmlFor={`${id}-slot`}>Time</label>
          <select id={`${id}-slot`} name="slot" className="field">{SLOTS.map((s) => <option key={s}>{s}</option>)}</select>
        </div>
      </div>

      {initialService && (
        <div>
          <label className="label" htmlFor={`${id}-notes`}>Address or notes <span className="font-normal text-body">(optional)</span></label>
          <textarea id={`${id}-notes`} name="notes" rows={2} maxLength={500} className="field" placeholder="Society, flat number, stove brand" />
        </div>
      )}

      {failed && (
        <div role="alert" className="space-y-2 rounded-xl border border-red-300 bg-red-50 p-3 text-sm text-red-800">
          <p>{failed}</p>
          <ContactLink type="call" city={city} className="btn-ink w-full">Call us</ContactLink>
        </div>
      )}

      <button type="submit" className="btn-flame w-full" disabled={sending}>{sending ? "Sending…" : "Book a visit"}</button>
      <p className="text-center text-xs text-body">No advance payment. ₹{INSPECTION_FEE} visit fee is adjusted in the repair bill.</p>
    </form>
  )
}
