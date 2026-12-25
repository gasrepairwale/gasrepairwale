"use client"

import { usePathname } from "next/navigation"
import { CITIES, cityFromPath } from "@/lib/site"
import { useBooking } from "./BookingProvider"
import { ContactLink } from "./ContactLink"

/** Phone only. On pages without a city, Call asks which city so the right team answers. */
export function StickyBar() {
  const city = cityFromPath(usePathname())
  const { book } = useBooking()
  const cell = "flex min-h-12 items-center justify-center gap-2 rounded-xl text-sm font-bold text-white"
  const ask = (type: "call" | "whatsapp", label: string, color: string) =>
    city ? (
      <ContactLink type={type} city={city.slug} className={`${cell} ${color}`}>{label}</ContactLink>
    ) : (
      <details name="sticky" className="relative">
        <summary className={`${cell} cursor-pointer list-none ${color}`}>{label}</summary>
        <div className="card absolute bottom-14 left-0 w-44 p-1.5 shadow-card">
          {CITIES.map((c) => <ContactLink key={c.slug} type={type} city={c.slug} className="flex min-h-11 items-center gap-2 rounded-lg px-3 font-semibold hover:bg-cream">{c.name}</ContactLink>)}
        </div>
      </details>
    )
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-white p-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] lg:hidden">
      <div className="grid grid-cols-3 gap-2">
        {ask("call", "Call", "bg-ink")}
        {ask("whatsapp", "WhatsApp", "bg-whatsapp")}
        <button type="button" onClick={() => book()} className={`${cell} bg-flame`}>Book</button>
      </div>
    </div>
  )
}
