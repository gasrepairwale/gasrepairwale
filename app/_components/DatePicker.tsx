"use client"

import { useEffect, useRef, useState, type KeyboardEvent } from "react"
import { CalendarDays, ChevronDown, ChevronLeft, ChevronRight } from "lucide-react"
import { addDays, dayLabel, MAX_DAYS_AHEAD, todayInIndia } from "@/lib/booking"

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
const utc = (iso: string) => new Date(`${iso}T00:00:00Z`)
const spoken = (iso: string) => utc(iso).toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" })

/** Calendar for the visit day. `value` is yyyy-mm-dd, or "" for today (pages are built ahead of time, so today is only known in the browser). */
export function DatePicker({ id, value, onChange }: { id: string; value: string; onChange: (iso: string) => void }) {
  const [open, setOpen] = useState(false)
  const [today, setToday] = useState("")
  const [focus, setFocus] = useState("")
  const root = useRef<HTMLDivElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)

  useEffect(() => setToday(todayInIndia()), [])

  const last = today && addDays(today, MAX_DAYS_AHEAD)
  const picked = value || today
  const month = focus.slice(0, 7)

  function show() {
    const now = todayInIndia()
    setToday(now)
    setFocus(value > now ? value : now)
    setOpen(true)
  }
  function hide() {
    setOpen(false)
    trigger.current?.focus()
  }
  const move = (iso: string) => setFocus(iso < today ? today : iso > last ? last : iso)

  useEffect(() => {
    if (!open) return
    panel.current?.scrollIntoView({ block: "nearest" })
    const onDown = (e: PointerEvent) => !root.current?.contains(e.target as Node) && setOpen(false)
    document.addEventListener("pointerdown", onDown)
    return () => document.removeEventListener("pointerdown", onDown)
  }, [open])
  useEffect(() => {
    if (open) panel.current?.querySelector<HTMLElement>('[data-day][tabindex="0"]')?.focus({ preventScroll: true })
  }, [open, focus])

  function onKey(e: KeyboardEvent) {
    const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key]
    if (step && (e.target as HTMLElement).dataset.day) move(addDays(focus, step))
    // Without preventDefault, Escape would also close the booking popup around this field.
    else if (e.key === "Escape") hide()
    else return
    e.preventDefault()
    e.stopPropagation()
  }

  // Six weeks starting on the Monday on or before the 1st, cut to the weeks that touch this month.
  const first = `${month}-01`
  const start = month && addDays(first, -((utc(first).getUTCDay() + 6) % 7))
  const days = month ? Array.from({ length: 42 }, (_, i) => addDays(start, i)).filter((_, i, all) => all.slice(i - (i % 7), i - (i % 7) + 7).some((d) => d.startsWith(month))) : []
  const arrow = "grid h-10 w-10 place-items-center rounded-full border border-line hover:border-ink disabled:opacity-30 disabled:hover:border-line"

  return (
    <div ref={root} className="relative">
      <button ref={trigger} id={id} type="button" aria-haspopup="dialog" aria-expanded={open} data-ev="calendar_open" onClick={() => (open ? hide() : show())} className={`field flex items-center gap-3 text-left ${open ? "field-on" : ""}`}>
        <CalendarDays className="h-[1.15rem] w-[1.15rem] shrink-0 text-flame" aria-hidden />
        <span className="min-w-0 flex-1 truncate font-semibold">{picked ? dayLabel(picked, today) : "Today"}</span>
        <ChevronDown className={`h-4 w-4 shrink-0 text-body transition-transform ${open ? "rotate-180 !text-flame" : ""}`} aria-hidden />
      </button>

      {open && (
        <div ref={panel} role="dialog" aria-label="Choose the visit day" onKeyDown={onKey} className="absolute left-0 top-full z-20 mt-1.5 w-full animate-drop scroll-mb-28 rounded-2xl border border-line bg-white p-3 shadow-menu sm:w-80 lg:scroll-mb-4">
          <div className="mb-2 flex items-center justify-between">
            <button type="button" aria-label="Previous month" data-ev="none" disabled={month <= today.slice(0, 7)} onClick={() => move(addDays(first, -1))} className={arrow}><ChevronLeft className="h-4 w-4" aria-hidden /></button>
            <p className="font-display text-base font-bold" aria-live="polite">{utc(first).toLocaleDateString("en-IN", { month: "long", year: "numeric", timeZone: "UTC" })}</p>
            <button type="button" aria-label="Next month" data-ev="none" disabled={month >= last.slice(0, 7)} onClick={() => move(addDays(first, 32).slice(0, 8) + "01")} className={arrow}><ChevronRight className="h-4 w-4" aria-hidden /></button>
          </div>
          <div className="grid grid-cols-7 gap-0.5 text-center">
            {WEEKDAYS.map((d) => <span key={d} className="py-1.5 text-xs font-semibold text-body" aria-hidden>{d}</span>)}
            {days.map((d) =>
              d.startsWith(month) ? (
                <button
                  key={d}
                  type="button"
                  data-day={d}
                  data-ev="none"
                  tabIndex={d === focus ? 0 : -1}
                  disabled={d < today || d > last}
                  aria-label={spoken(d)}
                  aria-pressed={d === picked}
                  aria-current={d === today ? "date" : undefined}
                  onClick={() => { onChange(d); hide() }}
                  className={`h-10 rounded-xl text-sm font-semibold tabular-nums transition-colors disabled:font-normal disabled:text-line-dark ${d === picked ? "bg-flame text-white" : `enabled:hover:bg-flame-tint ${d === today ? "border border-flame text-flame" : ""}`}`}
                >
                  {+d.slice(8)}
                </button>
              ) : <span key={d} />,
            )}
          </div>
          <div className="mt-2 grid grid-cols-2 gap-2 border-t border-line pt-3">
            {[["Today", today], ["Tomorrow", addDays(today, 1)]].map(([label, d]) => (
              <button key={label} type="button" data-ev="none" onClick={() => { onChange(d); hide() }} className={`h-10 rounded-xl border text-sm font-bold transition-colors ${d === picked ? "border-flame bg-flame-tint text-flame-dark" : "border-line hover:border-ink"}`}>{label}</button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
