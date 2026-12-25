"use client"

import Image from "next/image"
import Link from "next/link"
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { usePathname } from "next/navigation"
import { ArrowRight, CalendarCheck, Clock, ShieldCheck, X } from "lucide-react"
import { PRICE_NOTES, SERVICES, WARRANTY_MONTHS, type Service } from "@/data/catalog"
import type { Pick } from "@/lib/booking"
import { getCategory, imageSrc, inr, optionsOf, priceLabel, servicePath } from "@/lib/catalog"
import { track } from "@/lib/track"
import { BookingForm } from "./BookingForm"
import { OptionList, picksOf, type Quantities } from "./OptionList"
import { ServiceIcon } from "./icons"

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
    if (view) track("popup_open", { label: view.step === "form" ? "Booking form" : "Service details", service: view.service?.name })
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
        data-section={view?.step === "form" ? "Booking popup" : "Details popup"}
        className="fixed inset-x-0 bottom-0 top-auto m-0 max-h-[92dvh] w-full max-w-none overflow-hidden rounded-t-3xl bg-white p-0 text-ink shadow-menu backdrop:bg-ink/60 backdrop:backdrop-blur-[3px] open:animate-sheet sm:inset-0 sm:m-auto sm:h-fit sm:max-w-2xl sm:rounded-3xl"
      >
        {view && (
          <div className="flex max-h-[92dvh] flex-col">
            <button type="button" onClick={close} aria-label="Close" className="absolute right-3 top-3 z-10 grid h-11 w-11 place-items-center rounded-full border border-line bg-white hover:border-ink">
              <X className="h-5 w-5" aria-hidden />
            </button>
            {view.step === "options" && view.service ? (
              <Options key={view.service.id} service={view.service} initial={view.picks} onClose={close} onBook={(picks) => setView({ step: "form", service: view.service, picks })} />
            ) : (
              <>
                <div className="flex items-center gap-3 border-b border-line bg-cream py-4 pl-5 pr-16 sm:pl-7">
                  <span className="tile !bg-flame !text-white">{view.service ? <ServiceIcon id={view.service.id} /> : <CalendarCheck className="h-5 w-5" aria-hidden />}</span>
                  <div>
                    <h2 className="h3">{view.service?.name ?? "Book a visit"}</h2>
                    <p className="text-sm text-body">We call you to confirm the time</p>
                  </div>
                </div>
                <div className="relative overflow-y-auto p-5 sm:p-7">
                  <BookingForm service={view.service && `${view.service.category}/${view.service.id}`} picks={view.picks} source="Booking popup" />
                </div>
              </>
            )}
          </div>
        )}
      </dialog>
    </Ctx.Provider>
  )
}

function Options({ service, initial, onBook, onClose }: { service: Service; initial: Pick[]; onBook: (p: Pick[]) => void; onClose: () => void }) {
  const [qty, setQty] = useState<Quantities>(() => Object.fromEntries(initial.map((p) => [p.id, p.qty])))
  const { picks, total } = picksOf(service, qty)
  const summary = optionsOf(service).filter((o) => qty[o.id]).map((o) => `${o.name}${qty[o.id] > 1 ? ` x${qty[o.id]}` : ""}`).join(", ")

  // Tell the team when someone picks options and then closes the popup.
  const last = useRef({ summary: "", continued: false })
  last.current.summary = summary
  useEffect(() => {
    const state = last.current
    return () => {
      if (!state.continued) track(state.summary ? "options_left" : "details_closed", { label: state.summary || "Nothing picked", service: service.name, section: "Details popup" })
    }
  }, [service.name])

  return (
    <>
      <div className="relative overflow-y-auto">
        <div className="relative h-40 bg-cream sm:h-56">
          <Image src={imageSrc(service.image)} alt="" fill sizes="(max-width: 640px) 100vw, 672px" className="object-cover" />
        </div>
        <div className="space-y-6 p-5 sm:p-7">
          <div>
            <p className="flex items-center gap-2 text-sm font-semibold text-flame"><ServiceIcon id={service.category} className="h-4 w-4" />{getCategory(service.category)?.name}</p>
            <h2 className="mt-1 font-display text-2xl font-extrabold leading-tight sm:text-3xl">{service.name}</h2>
            <p className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1 text-sm text-body">
              <strong className="text-base text-ink">{priceLabel(service)}</strong>
              <span className="inline-flex items-center gap-1"><Clock className="h-4 w-4" aria-hidden />{service.time}</span>
              <span className="inline-flex items-center gap-1"><ShieldCheck className="h-4 w-4" aria-hidden />{WARRANTY_MONTHS}-month repair warranty</span>
            </p>
            <p className="mt-4 rounded-xl border border-line bg-cream p-3.5 text-sm">{PRICE_NOTES[service.kind]}</p>
          </div>
          <OptionList service={service} qty={qty} onChange={setQty} name="details" />
          <Link href={servicePath(service)} onClick={onClose} className="link inline-block text-sm">See what is included and FAQs</Link>
        </div>
      </div>
      <div className="flex items-center justify-between gap-4 border-t border-line bg-white px-5 pb-[max(0.875rem,env(safe-area-inset-bottom))] pt-3.5 shadow-[0_-8px_20px_-12px_rgba(19,35,58,0.2)] sm:px-7">
        <p aria-live="polite" className="leading-tight">
          <span className="block text-sm text-body">{picks.length ? `${picks.length} selected` : "Nothing selected yet"}</span>
          <strong className="text-xl tabular-nums">{total ? inr(total) : service.kind === "quote" ? "Quote after visit" : inr(0)}</strong>
          {total > 0 && service.kind === "parts" && <span className="text-sm text-body"> + labour</span>}
        </p>
        <button
          type="button"
          className="btn-flame"
          data-ev="none"
          disabled={!picks.length}
          onClick={() => {
            last.current.continued = true
            track("options_continue", { label: summary, service: service.name, section: "Details popup", detail: total ? `Total ${inr(total)}` : "Quote after visit" })
            onBook(picks)
          }}
        >
          Continue<ArrowRight className="h-4 w-4" aria-hidden />
        </button>
      </div>
    </>
  )
}
