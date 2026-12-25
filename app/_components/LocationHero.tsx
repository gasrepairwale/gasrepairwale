import type { ReactNode } from "react"
import type { City } from "@/lib/site"
import { BookingForm } from "./BookingForm"
import { ContactLink } from "./ContactLink"

export function LocationHero({ city, place, title, crumbs, children }: { city: City; place: string; title: string; crumbs: ReactNode; children: ReactNode }) {
  return (
    <div className="bg-cream"><div className="wrap grid gap-8 py-8 sm:py-12 lg:grid-cols-[1.1fr_1fr] lg:gap-12">
      <div>
        {crumbs}
        <h1 className="h1">{title}</h1>
        {children}
        <div className="mt-6 flex flex-wrap gap-3">
          <ContactLink type="call" city={city.slug} className="btn-ink">{city.phone}</ContactLink>
          <ContactLink type="whatsapp" city={city.slug} className="btn-wa" message={`Hi, I need gas repair in ${place}. Please share the available time.`}>WhatsApp</ContactLink>
        </div>
      </div>
      <div className="card relative h-fit p-5 shadow-card sm:p-7"><h2 className="mb-4 text-xl font-extrabold">Book in {place}</h2><BookingForm /></div>
    </div></div>
  )
}
