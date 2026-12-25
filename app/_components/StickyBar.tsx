"use client"

import { usePathname } from "next/navigation"
import { CalendarCheck, Phone } from "lucide-react"
import { CITIES, cityFromPath } from "@/lib/site"
import { BookButton } from "./BookButton"
import { ContactLink } from "./ContactLink"
import { WhatsAppIcon } from "./WhatsAppIcon"

/** Phone only. On pages without a city, Call asks which city so the right team answers. */
export function StickyBar() {
  const city = cityFromPath(usePathname())
  const cell = "flex min-h-[3.25rem] flex-col items-center justify-center gap-0.5 rounded-2xl text-[0.8rem] font-bold text-white"
  const ask = (type: "call" | "whatsapp", label: string, color: string) => {
    const Icon = type === "call" ? Phone : WhatsAppIcon
    const face = <><Icon className="h-[1.1rem] w-[1.1rem]" />{label}</>
    return city ? (
      <ContactLink type={type} city={city.slug} icon={false} className={`${cell} ${color}`}>{face}</ContactLink>
    ) : (
      <details name="sticky" className="relative">
        <summary className={`${cell} cursor-pointer list-none ${color}`}>{face}</summary>
        <div className="card absolute bottom-[3.75rem] left-0 w-48 p-1.5 shadow-menu">
          <p className="px-3 py-1.5 text-sm text-body">Select your city</p>
          {CITIES.map((c) => <ContactLink key={c.slug} type={type} city={c.slug} className="flex min-h-11 items-center gap-2.5 rounded-xl px-3 font-semibold hover:bg-cream">{c.name}</ContactLink>)}
        </div>
      </details>
    )
  }
  return (
    <div data-section="Phone bottom bar" className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-white/95 p-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] backdrop-blur-md lg:hidden">
      <div className="grid grid-cols-3 gap-2">
        {ask("call", "Call now", "bg-ink")}
        {ask("whatsapp", "WhatsApp", "bg-whatsapp")}
        <BookButton className={`${cell} bg-flame`}><CalendarCheck className="h-[1.1rem] w-[1.1rem]" aria-hidden />Book visit</BookButton>
      </div>
    </div>
  )
}
