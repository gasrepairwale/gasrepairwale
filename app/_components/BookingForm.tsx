"use client"

import Link from "next/link"
import { useEffect, useId, useRef, useState, type FormEvent } from "react"
import { usePathname } from "next/navigation"
import { AlertTriangle, ArrowRight, Building2, CheckCircle2, CircleHelp, Lock, MapPin, Moon, Phone, Sun, Sunrise, User, Zap } from "lucide-react"
import { AREAS } from "@/data/areas"
import { CATEGORIES, INSPECTION_FEE, LABOUR_CAP, SERVICES } from "@/data/catalog"
import { bookingRows, cleanPhone, parseBooking, SLOTS, type Booking, type FieldErrors, type Pick } from "@/lib/booking"
import { inr, optionsOf, priceLabel, servicesIn } from "@/lib/catalog"
import { CITIES, cityFromPath } from "@/lib/site"
import { track, visitInfo } from "@/lib/track"
import { ContactLink } from "./ContactLink"
import { DatePicker } from "./DatePicker"
import { Select, type Choice } from "./Select"
import { ServiceIcon } from "./icons"

interface Props {
  /** "category/service", when the customer has already chosen one */
  service?: string
  picks?: Pick[]
  /** Where the form is, for tracking: "Hero form", "Booking popup" */
  source: string
}

const ICON = "h-[1.15rem] w-[1.15rem]"
const CITY_CHOICES: Choice[] = CITIES.map((c) => ({ value: c.slug, label: c.name, sub: `${AREAS.filter((a) => a.city === c.slug).length} areas`, icon: <Building2 className={ICON} aria-hidden /> }))
const SERVICE_CHOICES: Choice[] = [
  { value: "", label: "Not sure, please advise", sub: "The technician finds the fault", icon: <CircleHelp className={ICON} aria-hidden /> },
  ...CATEGORIES.flatMap((c) => servicesIn(c.slug).map((s) => ({ value: `${s.category}/${s.id}`, label: s.name, sub: priceLabel(s), group: c.name, icon: <ServiceIcon id={s.id} className={ICON} /> }))),
]
const SLOT_ICONS = [Zap, Sunrise, Sun, Moon]
const SLOT_CHOICES: Choice[] = SLOTS.map((s, i) => {
  const Icon = SLOT_ICONS[i]
  const [label, hours] = s.split(", ")
  return { value: s, label, sub: hours ?? "We send the next free technician", icon: <Icon className={ICON} aria-hidden /> }
})
const areaChoices = (city: string): Choice[] => [
  ...AREAS.filter((a) => a.city === city).sort((a, b) => a.name.localeCompare(b.name)).map((a) => ({ value: a.slug, label: a.name, sub: `PIN ${a.pincode}`, keywords: a.landmarks.join(" ") })),
  { value: "", label: "My area is not in the list", sub: "We confirm it on the call" },
]

const areaFromPath = (path: string) => path.match(/^\/locations\/[^/]+\/([^/]+)/)?.[1] ?? ""

/** The one booking form: used in the page hero and in the booking popup. */
export function BookingForm({ service: initialService = "", picks = [], source }: Props) {
  const id = useId()
  const path = usePathname()
  const [city, setCity] = useState<string>(cityFromPath(path)?.slug ?? "")
  const [area, setArea] = useState(areaFromPath(path))
  const [service, setService] = useState(initialService)
  const [day, setDay] = useState("")
  const [slot, setSlot] = useState<string>(SLOTS[0])
  const [phoneOk, setPhoneOk] = useState(false)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [failed, setFailed] = useState("")
  const [sending, setSending] = useState(false)
  const [done, setDone] = useState<Booking | null>(null)
  const busy = useRef(false)

  // Which fields were filled (names only, never what was typed), so the team can see where people stop.
  const progress = useRef({ filled: [] as string[], open: false, info: {} })
  progress.current.info = { section: source, service: SERVICES.find((s) => `${s.category}/${s.id}` === service)?.name, city }
  useEffect(() => {
    const p = progress.current
    const left = () => {
      if (!p.open) return
      p.open = false
      track("form_left", { ...p.info, label: source, detail: p.filled.length ? `Filled: ${p.filled.join(", ")}` : "Nothing filled" })
    }
    window.addEventListener("pagehide", left)
    return () => {
      window.removeEventListener("pagehide", left)
      left()
    }
  }, [source])

  function onProgress(field: string, value: string) {
    const p = progress.current
    if (!field || field === "company") return
    if (!p.open) {
      p.open = true
      p.filled = []
      track("form_start", { ...p.info, label: source, detail: `First field: ${field}` })
    }
    if (value && !p.filled.includes(field)) {
      p.filled.push(field)
      track("form_field", { ...p.info, label: field })
    }
  }

  /** Every field change comes here: records progress and clears that field's error. */
  function changed(field: string, value: string) {
    onProgress(field, value)
    if (field === "phone") setPhoneOk(!!cleanPhone(value))
    if (field in errors) setErrors((e) => ({ ...e, [field]: undefined }))
  }

  const chosen = SERVICES.find((s) => `${s.category}/${s.id}` === service)
  const items = service === initialService && chosen ? picks.flatMap((p) => ({ ...optionsOf(chosen).find((o) => o.id === p.id)!, qty: p.qty })) : []
  const total = items.reduce((sum, i) => sum + (i.price ?? 0) * i.qty, 0)

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (busy.current) return
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>
    const payload = { ...data, city, area, day, slot, category: chosen?.category ?? "", service: chosen?.id ?? "", picks: items.map((i) => ({ id: i.id, qty: i.qty })), page: path, visit: visitInfo() }
    const parsed = parseBooking(payload)
    setFailed("")
    setErrors(parsed.ok ? {} : parsed.errors)
    if (!parsed.ok) {
      track("form_error", { ...progress.current.info, label: source, detail: Object.values(parsed.errors).join(" ") })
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
      progress.current.open = false
      // generate_lead is Google's standard event. service_booking keeps older reports working.
      track("generate_lead", { ...progress.current.info, label: source, service: parsed.booking.service })
      track("service_booking", { ...progress.current.info, label: source, service: parsed.booking.service })
      setDone(parsed.booking)
    } catch (err) {
      track("form_failed", { ...progress.current.info, label: source })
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
    <form
      onSubmit={submit}
      onChange={(e) => {
        const el = e.target as unknown as HTMLInputElement
        changed(el.name, el.value)
      }}
      noValidate
      className="space-y-4"
    >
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

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor={`${id}-name`}>Name</label>
          <div className="relative">
            <User className="field-icon" aria-hidden />
            <input id={`${id}-name`} name="name" className="field !pl-11" autoComplete="name" placeholder="Your name" maxLength={60} {...invalid("name")} />
          </div>
          {error("name")}
        </div>
        <div>
          <label className="label" htmlFor={`${id}-phone`}>Mobile number</label>
          <div className="relative">
            <Phone className="field-icon" aria-hidden />
            <span className="pointer-events-none absolute inset-y-0 left-11 flex items-center font-semibold sm:text-[0.95rem]" aria-hidden>+91</span>
            <input id={`${id}-phone`} name="phone" type="tel" inputMode="tel" className="field !pl-[5.25rem] !pr-10" autoComplete="tel" placeholder="10-digit number" maxLength={16} {...invalid("phone")} />
            {phoneOk && <CheckCircle2 className="pointer-events-none absolute right-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-leaf" aria-hidden />}
          </div>
          {error("phone")}
        </div>
        <div>
          <label className="label" htmlFor={`${id}-city`}>City</label>
          <Select id={`${id}-city`} name="city" label="City" value={city} onChange={(v) => { setCity(v); setArea(""); changed("city", v) }} choices={CITY_CHOICES} placeholder="Select city" icon={<Building2 className={ICON} aria-hidden />} invalid={!!errors.city} describedBy={errors.city ? `${id}-city-error` : undefined} />
          {error("city")}
        </div>
        <div>
          <label className="label" htmlFor={`${id}-area`}>Area <span className="font-normal text-body">(optional)</span></label>
          <Select id={`${id}-area`} name="area" label="Area" value={area} onChange={(v) => { setArea(v); changed("area", v) }} choices={areaChoices(city)} placeholder={city ? "Select area" : "Select city first"} icon={<MapPin className={ICON} aria-hidden />} search="Search area or PIN code" disabled={!city} />
        </div>
      </div>

      {!initialService && (
        <div>
          <label className="label" htmlFor={`${id}-service`}>Service</label>
          <Select id={`${id}-service`} name="service" label="Service" value={service} onChange={(v) => { setService(v); changed("service", v) }} choices={SERVICE_CHOICES} search="Search, for example burner or leak" />
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor={`${id}-day`}>Day</label>
          <DatePicker id={`${id}-day`} value={day} onChange={(v) => { setDay(v); changed("day", v) }} />
        </div>
        <div>
          <label className="label" htmlFor={`${id}-slot`}>Time</label>
          <Select id={`${id}-slot`} name="slot" label="Time" value={slot} onChange={(v) => { setSlot(v); changed("slot", v) }} choices={SLOT_CHOICES} />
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

      <button type="submit" className="btn-flame w-full" data-ev="form_submit" data-service={chosen?.name} disabled={sending}>{sending ? "Sending…" : <>Confirm booking<ArrowRight className="h-4 w-4" aria-hidden /></>}</button>
      <div className="flex gap-2.5 rounded-xl bg-cream p-3 text-xs leading-relaxed text-body">
        <Lock className="mt-0.5 h-4 w-4 shrink-0 text-leaf" aria-hidden />
        <p>No advance payment. ₹{INSPECTION_FEE} visit fee is adjusted in the repair bill. Your details go to our team over a secure connection and are never sold. <Link href="/privacy-policy" className="font-semibold text-ink underline">Privacy policy</Link></p>
      </div>
      <div className="absolute -left-[9999px] !mt-0" aria-hidden>
        <label>Company<input name="company" tabIndex={-1} autoComplete="off" /></label>
      </div>
    </form>
  )
}
