import type { ReactNode } from "react"
import { MapPin } from "lucide-react"
import type { City } from "@/lib/site"
import { BookingCard } from "./BookingCard"
import { ContactLink } from "./ContactLink"
import { TrustChips } from "./Sections"
import { Eyebrow } from "./ui"

export function LocationHero({ city, place, title, crumbs, children }: { city: City; place: string; title: string; crumbs: ReactNode; children: ReactNode }) {
  return (
    <div className="bg-cream"><div className="wrap grid grid-cols-1 gap-10 py-8 sm:py-12 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
      <div data-section="Hero">
        {crumbs}
        <Eyebrow icon={MapPin}>{place === city.name ? "Serving the whole city" : `${city.name} team`}</Eyebrow>
        <h1 className="h1">{title} <span className="text-flame">{place === city.name ? place : `${place}, ${city.name}`}</span></h1>
        {children}
        <div className="mt-6 flex flex-wrap gap-3">
          <ContactLink type="call" city={city.slug} className="btn-ink">{city.phone}</ContactLink>
          <ContactLink type="whatsapp" city={city.slug} className="btn-wa" message={`Hi, I need gas repair in ${place}. Please share the available time.`}>WhatsApp</ContactLink>
        </div>
        <div className="mt-7"><TrustChips /></div>
      </div>
      <BookingCard title={`Book in ${place}`} />
    </div></div>
  )
}
