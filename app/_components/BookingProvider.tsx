"use client"

import Image from "next/image"
import Link from "next/link"
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { usePathname } from "next/navigation"
import { Clock, Minus, Plus, ShieldCheck, X } from "lucide-react"
import { PRICE_NOTES, SERVICES, WARRANTY_DAYS, type OptionGroup, type Service } from "@/data/catalog"
import { MAX_QTY, type Pick } from "@/lib/booking"
import { getCategory, imageSrc, inr, optionsOf, priceLabel, servicePath } from "@/lib/catalog"
import { BookingForm } from "./BookingForm"

type View = { step: "options" | "form"; service?: Service; picks: Pick[] }

interface BookingApi {
  /** Opens "View details": pick options, then book. */
  showOptions: (key: string, preselect?: string) => void
  /** Opens the form directly. */
  book: (key?: string, picks?: Pick[]) => void
}

const Ctx = createContext<BookingApi | null>(null)

export function useBooking() {
  const api = useContext(Ctx)
  if (!api) throw new Error("useBooking must be used inside BookingProvider")
  return api
}

const find = (key?: string) => SERVICES.find((s) => `${s.category}/${s.id}` === key)

export function BookingProvider({ children }: { children: ReactNode }) {
  const [view, setView] = useState<View | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const path = usePathname()

  const api = useMemo<BookingApi>(
    () => ({
      showOptions: (key, preselect) => setView({ step: "options", service: find(key), picks: preselect ? [{ id: preselect, qty: 1 }] : [] }),
      book: (key, picks = []) => setView({ step: "form", service: find(key), picks }),
    }),
    [],
  )
  const close = useCallback(() => setView(null), [])

  useEffect(() => {
    const d = dialog.current
    if (!d) return
    if (view && !d.open) d.showModal()
    if (!view && d.open) d.close()
  }, [view])

  useEffect(close, [path, close])

  return (
    <Ctx.Provider value={api}>
      {children}
      <dialog
        ref={dialog}
        aria-label={view?.service?.name ?? "Book a visit"}
        onClose={close}
        onMouseDown={(e) => e.target === e.currentTarget && close()}
        className="fixed inset-x-0 bottom-0 top-auto m-0 max-h-[92dvh] w-full max-w-none overflow-hidden rounded-t-3xl bg-white p-0 text-ink shadow-card backdrop:bg-ink/50 backdrop:backdrop-blur-[2px] sm:inset-0 sm:m-auto sm:h-fit sm:max-w-xl sm:rounded-3xl"
      >
        {view && (
          <div className="flex max-h-[92dvh] flex-col">
            <button type="button" onClick={close} aria-label="Close" className="absolute right-3 top-3 z-10 grid h-11 w-11 place-items-center rounded-full border border-line bg-white hover:border-ink">
              <X className="h-5 w-5" aria-hidden />
            </button>
            {view.step === "options" && view.service ? (
              <Options key={view.service.id} service={view.service} initial={view.picks} onClose={close} onBook={(picks) => setView({ step: "form", service: view.service, picks })} />
            ) : (
              <div className="relative overflow-y-auto p-5 sm:p-7">
                <h2 className="mb-5 pr-12 text-xl font-extrabold">{view.service ? `Book ${view.service.name.toLowerCase().replace("lpg to png", "LPG to PNG")}` : "Book a visit"}</h2>
                <BookingForm service={view.service && `${view.service.category}/${view.service.id}`} picks={view.picks} />
              </div>
            )}
          </div>
        )}
      </dialog>
    </Ctx.Provider>
  )
}

function Options({ service, initial, onBook, onClose }: { service: Service; initial: Pick[]; onBook: (p: Pick[]) => void; onClose: () => void }) {
  const [qty, setQty] = useState<Record<string, number>>(() => Object.fromEntries(initial.map((p) => [p.id, p.qty])))
  const options = optionsOf(service)
  const picks = options.filter((o) => qty[o.id]).map((o) => ({ id: o.id, qty: qty[o.id] }))
  const total = options.reduce((sum, o) => sum + (o.price ?? 0) * (qty[o.id] ?? 0), 0)

  const set = (group: OptionGroup, id: string, n: number) =>
    setQty((prev) => ({
      ...prev,
      ...(group.pick === "one" ? Object.fromEntries(group.options.map((o) => [o.id, 0])) : {}),
      [id]: Math.min(MAX_QTY, Math.max(0, n)),
    }))

  return (
    <>
      <div className="relative overflow-y-auto">
        <div className="relative h-36 bg-cream sm:h-48">
          <Image src={imageSrc(service.image)} alt="" fill sizes="(max-width: 640px) 100vw, 576px" className="object-cover" />
        </div>
        <div className="space-y-5 p-5 sm:p-7">
          <div>
            <p className="text-sm font-semibold text-flame">{getCategory(service.category)?.name}</p>
            <h2 className="mt-0.5 text-2xl font-extrabold leading-tight">{service.name}</h2>
            <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-body">
              <strong className="text-ink">{priceLabel(service)}</strong>
              <span className="inline-flex items-center gap-1"><Clock className="h-4 w-4" aria-hidden />{service.time}</span>
              <span className="inline-flex items-center gap-1"><ShieldCheck className="h-4 w-4" aria-hidden />{WARRANTY_DAYS}-day repair warranty</span>
            </p>
            <p className="mt-3 rounded-xl bg-cream p-3 text-sm">{PRICE_NOTES[service.kind]}</p>
          </div>

          {service.groups.map((g) => (
            <fieldset key={g.name}>
              <legend className="font-bold">{g.name}</legend>
              <ul className="mt-2 divide-y divide-line overflow-hidden rounded-2xl border border-line">
                {g.options.map((o) => {
                  const n = qty[o.id] ?? 0
                  const text = (
                    <span className="min-w-0 flex-1">
                      <span className="block font-semibold">{o.name}</span>
                      {(o.note || o.unit) && <span className="block text-sm text-body">{[o.note, o.unit].filter(Boolean).join(", ")}</span>}
                    </span>
                  )
                  const price = <span className="shrink-0 font-bold">{o.price === null ? <span className="text-sm">On quote</span> : inr(o.price)}</span>
                  return (
                    <li key={o.id} className={n ? "bg-flame-tint" : ""}>
                      {g.pick === "one" ? (
                        <label className="flex min-h-14 cursor-pointer items-center gap-3 px-4 py-3">
                          <input type="radio" name={g.name} checked={n > 0} onChange={() => set(g, o.id, 1)} className="h-5 w-5 shrink-0 accent-flame" />
                          {text}
                          {price}
                        </label>
                      ) : (
                        <div className="flex min-h-14 items-center gap-3 px-4 py-2.5">
                          {text}
                          {price}
                          {n === 0 ? (
                            <button type="button" onClick={() => set(g, o.id, 1)} aria-label={`Add ${o.name}`} className="h-10 w-[6.75rem] shrink-0 rounded-lg border border-flame bg-white text-sm font-bold text-flame hover:bg-flame-tint">Add</button>
                          ) : (
                            <div className="flex h-10 w-[6.75rem] shrink-0 items-center justify-between rounded-lg bg-flame text-white">
                              <button type="button" onClick={() => set(g, o.id, n - 1)} aria-label={`Remove one ${o.name}`} className="grid h-10 w-10 place-items-center"><Minus className="h-4 w-4" aria-hidden /></button>
                              <span className="text-sm font-bold" aria-live="polite">{n}</span>
                              <button type="button" onClick={() => set(g, o.id, n + 1)} disabled={n >= MAX_QTY} aria-label={`Add one more ${o.name}`} className="grid h-10 w-10 place-items-center disabled:opacity-40"><Plus className="h-4 w-4" aria-hidden /></button>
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
          <Link href={servicePath(service)} onClick={onClose} className="link inline-block text-sm">See what is included and FAQs</Link>
        </div>
      </div>
      <div className="flex items-center justify-between gap-4 border-t border-line bg-white px-5 pb-[max(0.875rem,env(safe-area-inset-bottom))] pt-3.5 sm:px-7">
        <p aria-live="polite" className="leading-tight">
          <span className="block text-sm text-body">{picks.length ? `${picks.length} selected` : "Nothing selected yet"}</span>
          <strong className="text-lg">{total ? inr(total) : service.kind === "quote" ? "Quote after visit" : inr(0)}</strong>
          {total > 0 && service.kind === "parts" && <span className="text-sm text-body"> + labour</span>}
        </p>
        <button type="button" className="btn-flame" disabled={!picks.length} onClick={() => onBook(picks)}>Continue</button>
      </div>
    </>
  )
}
