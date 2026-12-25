"use client"

import { Minus, Plus } from "lucide-react"
import type { OptionGroup, Service } from "@/data/catalog"
import { MAX_QTY, type Pick } from "@/lib/booking"
import { inr, optionsOf } from "@/lib/catalog"

export type Quantities = Record<string, number>

export function picksOf(service: Service, qty: Quantities): { picks: Pick[]; total: number } {
  const chosen = optionsOf(service).filter((o) => qty[o.id])
  return { picks: chosen.map((o) => ({ id: o.id, qty: qty[o.id] })), total: chosen.reduce((sum, o) => sum + (o.price ?? 0) * qty[o.id], 0) }
}

/** Radio list or quantity list, used in the "View details" popup and the bill estimator. */
export function OptionList({ service, qty, onChange, name }: { service: Service; qty: Quantities; onChange: (q: Quantities) => void; name: string }) {
  const set = (group: OptionGroup, id: string, n: number) =>
    onChange({
      ...qty,
      ...(group.pick === "one" ? Object.fromEntries(group.options.map((o) => [o.id, 0])) : {}),
      [id]: Math.min(MAX_QTY, Math.max(0, n)),
    })

  return (
    <>
      {service.groups.map((g) => (
        <fieldset key={g.name} className="min-w-0">
          <legend className="font-bold">{g.name}</legend>
          <ul className="mt-2.5 divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white">
            {g.options.map((o) => {
              const n = qty[o.id] ?? 0
              const cost = o.price === null ? "On quote" : inr(o.price)
              const text = (
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold leading-snug">{o.name}</span>
                  {(o.note || o.unit) && <span className="block text-sm text-body">{[o.note, o.unit].filter(Boolean).join(", ")}</span>}
                  {g.pick !== "one" && <span className="block font-bold tabular-nums sm:hidden">{cost}</span>}
                </span>
              )
              const price = <span className={`shrink-0 font-bold tabular-nums ${g.pick === "one" ? "" : "max-sm:hidden"} ${o.price === null ? "text-sm" : ""}`}>{cost}</span>
              return (
                <li key={o.id} className={`transition-colors ${n ? "bg-flame-tint" : ""}`}>
                  {g.pick === "one" ? (
                    <label className="flex min-h-[3.75rem] cursor-pointer items-center gap-3 px-4 py-3" data-ev="option_pick" aria-label={o.name} data-service={service.name}>
                      <input type="radio" name={`${name}-${g.name}`} checked={n > 0} onChange={() => set(g, o.id, 1)} data-ev="none" className="h-5 w-5 shrink-0 accent-flame" />
                      {text}
                      {price}
                    </label>
                  ) : (
                    <div className="flex min-h-[3.75rem] items-center gap-3 px-4 py-2.5">
                      {text}
                      {price}
                      {n === 0 ? (
                        <button type="button" onClick={() => set(g, o.id, 1)} aria-label={`Add ${o.name}`} data-ev="option_pick" data-service={service.name} className="h-10 w-[6.75rem] shrink-0 rounded-lg border border-flame bg-white text-sm font-bold text-flame transition-colors hover:bg-flame hover:text-white">Add</button>
                      ) : (
                        <div className="flex h-10 w-[6.75rem] shrink-0 items-center justify-between rounded-lg bg-flame text-white">
                          <button type="button" onClick={() => set(g, o.id, n - 1)} aria-label={`Remove one ${o.name}`} data-ev="option_remove" data-service={service.name} className="grid h-10 w-10 place-items-center"><Minus className="h-4 w-4" aria-hidden /></button>
                          <span className="text-sm font-bold tabular-nums" aria-live="polite">{n}</span>
                          <button type="button" onClick={() => set(g, o.id, n + 1)} disabled={n >= MAX_QTY} aria-label={`Add one more ${o.name}`} data-ev="option_pick" data-service={service.name} className="grid h-10 w-10 place-items-center disabled:opacity-40"><Plus className="h-4 w-4" aria-hidden /></button>
                        </div>
                      )}
                    </div>
                  )}
                </li>
              )
            })}
          </ul>
        </fieldset>
      ))}
    </>
  )
}
