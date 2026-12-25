"use client"

import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import { MapPin, X } from "lucide-react"
import type { ShownReview } from "@/lib/reviews"
import { Stars } from "./ReviewList"

const FIRST = 5000
const SHOW = 7000
const GAP = 8000
const KEY = "reviews-closed"

/** Small card in the corner that shows customer reviews one by one, local ones first. Closing it hides it for the visit. */
export function ReviewPopup({ reviews }: { reviews: ShownReview[] }) {
  const path = usePathname()
  const [at, setAt] = useState(0)
  const [shown, setShown] = useState(false)
  const [closed, setClosed] = useState(true)

  const [, section, city, area] = path.split("/")
  const near = section === "locations" ? (r: ShownReview) => (r.city === city ? (r.area === area ? 2 : 1) : 0) : () => 0
  const list = [...reviews].sort((a, b) => near(b) - near(a))

  useEffect(() => setClosed(sessionStorage.getItem(KEY) === "1"), [])

  useEffect(() => {
    if (closed || !reviews.length) return
    setAt(0)
    setShown(false)
    let timer = setTimeout(show, FIRST)
    function show() {
      setShown(true)
      timer = setTimeout(hide, SHOW)
    }
    function hide() {
      setShown(false)
      timer = setTimeout(() => { setAt((n) => (n + 1) % reviews.length); show() }, GAP)
    }
    return () => clearTimeout(timer)
  }, [path, closed, reviews.length])

  const r = list[at]
  if (closed || !r) return null
  return (
    <aside
      aria-label="Customer review"
      data-section="Review popup"
      className={`fixed bottom-[calc(5.25rem+env(safe-area-inset-bottom))] left-3 right-[4.5rem] z-20 rounded-2xl border border-line bg-white p-4 pr-11 shadow-lift transition-all duration-300 sm:right-auto sm:w-96 lg:bottom-8 lg:left-8 ${shown ? "" : "invisible translate-y-4 opacity-0"}`}
    >
      <Stars rating={r.rating} />
      <p className="mt-1.5 line-clamp-2 text-sm">{r.text}</p>
      <p className="mt-2 text-sm font-bold">{r.name}</p>
      <p className="flex items-center gap-1 text-sm text-body"><MapPin className="h-3.5 w-3.5 shrink-0 text-flame" aria-hidden />{r.place}</p>
      <button type="button" aria-label="Close reviews" data-ev="review_popup_close" onClick={() => { sessionStorage.setItem(KEY, "1"); setClosed(true) }} className="absolute right-1 top-1 grid h-10 w-10 place-items-center rounded-full text-body hover:text-flame"><X className="h-4 w-4" aria-hidden /></button>
    </aside>
  )
}
