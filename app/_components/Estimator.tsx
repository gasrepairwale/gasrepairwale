"use client"

import { useState } from "react"
import { ArrowRight, Calculator } from "lucide-react"
import { CATEGORIES, INSPECTION_FEE, LABOUR_CAP, SERVICES } from "@/data/catalog"
import { inr, servicesIn } from "@/lib/catalog"
import { track } from "@/lib/track"
import { useBooking } from "./BookingProvider"
import { OptionList, picksOf, type Quantities } from "./OptionList"
import { Heading } from "./ui"

/** Pick a service and options, see the bill range, then book with the same choice. */
export function Estimator({ category }: { category?: string }) {
  const priced = SERVICES.filter((s) => s.kind !== "quote" && s.kind !== "visit" && (!category || s.category === category))
  const [key, setKey] = useState(priced[0] ? `${priced[0].category}/${priced[0].id}` : "")
  const [qty, setQty] = useState<Quantities>({})
  const { book } = useBooking()
  const service = priced.find((s) => `${s.category}/${s.id}` === key)
  if (!service) return null
  const { picks, total } = picksOf(service, qty)
  const labour = service.kind === "parts" ? LABOUR_CAP : 0

  return (
    <section className="section border-t border-line" data-section="Bill estimator">
      <div className="wrap">
        <Heading icon={Calculator} eyebrow="Bill estimator" title="Work out your bill" accent="before you book">Add what you need. The total includes the most we charge for labour.</Heading>
        <div className="grid overflow-hidden rounded-3xl border border-line shadow-card lg:grid-cols-[1.6fr_1fr]">
          <div className="space-y-6 bg-white p-5 sm:p-8">
            <div>
              <label className="label" htmlFor="estimate-service">Service</label>
              <select id="estimate-service" className="field" value={key} onChange={(e) => { setKey(e.target.value); setQty({}); track("estimator_service", { label: e.target.selectedOptions[0].text, section: "Bill estimator" }) }}>
                {CATEGORIES.filter((c) => priced.some((s) => s.category === c.slug)).map((c) => (
                  <optgroup key={c.slug} label={c.name}>{servicesIn(c.slug).filter((s) => priced.includes(s)).map((s) => <option key={s.id} value={`${s.category}/${s.id}`}>{s.name}</option>)}</optgroup>
                ))}
              </select>
            </div>
            <OptionList service={service} qty={qty} onChange={setQty} name="estimate" />
          </div>
          <div className="flex flex-col bg-ink p-6 text-white sm:p-8">
            <p className="font-display text-xl font-bold">Your estimate</p>
            <dl className="mt-5 space-y-3 border-b border-ink-line pb-5 text-white/80">
              <div className="flex justify-between gap-4"><dt>{service.kind === "parts" ? "Parts and minor repair" : "Service"}</dt><dd className="font-semibold text-white tabular-nums">{inr(total)}</dd></div>
              <div className="flex justify-between gap-4"><dt>Labour</dt><dd className="font-semibold text-white">{labour ? `up to ${inr(labour)}` : "Included"}</dd></div>
              <div className="flex justify-between gap-4"><dt>Visit fee {inr(INSPECTION_FEE)}</dt><dd className="font-semibold text-white">Adjusted</dd></div>
            </dl>
            <p className="mt-5 text-white/80">Most you should pay</p>
            <p className="font-display text-4xl font-extrabold tabular-nums" aria-live="polite">{total ? inr(total + labour) : "₹0"}</p>
            <p className="mt-2 text-sm text-white/60">For the items you picked. If the technician finds another fault, you get a new price first.</p>
            <button type="button" className="btn-flame mt-6 w-full lg:mt-auto" data-ev="book_click" data-service={service.name} disabled={!picks.length} onClick={() => book(key, picks)}>Book this repair<ArrowRight className="h-4 w-4" aria-hidden /></button>
          </div>
        </div>
      </div>
    </section>
  )
}
