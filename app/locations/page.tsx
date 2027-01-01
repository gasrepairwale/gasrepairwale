import Link from "next/link"
import { MapPin } from "lucide-react"
import { AREAS } from "@/data/areas"
import { pageMeta } from "@/lib/seo"
import { CITIES } from "@/lib/site"
import { AreaLinks } from "../_components/AreaLinks"
import { ContactLink } from "../_components/ContactLink"
import { CtaBand } from "../_components/Sections"
import { Crumbs, Eyebrow } from "../_components/ui"

export const metadata = pageMeta("Gas Stove, Hob and Pipe Repair Areas | Gas Repair Wale", `Find gas stove and hob repair in ${AREAS.length} areas of Hyderabad, Mumbai and Pune. Select your area for the local number and prices.`, "/locations")

export default function LocationsPage() {
  return (
    <>
      <div className="bg-cream"><div className="wrap py-8 sm:py-12">
        <Crumbs items={[["Areas", "/locations"]]} />
        <Eyebrow icon={MapPin}>{AREAS.length} areas in 3 cities</Eyebrow>
        <h1 className="h1">Areas <span className="text-flame">we cover</span></h1>
        <p className="mt-3 text-lg text-body">Pick your area to see the local number. We come to every apartment, house and colony there. Prices are the same everywhere.</p>
      </div></div>
      <div className="wrap space-y-12 py-12">
        {CITIES.map((c) => (
          <section key={c.slug} data-section={`Areas in ${c.name}`}>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <h2 className="h2"><Link href={`/locations/${c.slug}`} className="hover:text-flame">{c.name}</Link></h2>
              <ContactLink type="call" city={c.slug} className="btn-ink">{c.phone}</ContactLink>
            </div>
            <AreaLinks areas={AREAS.filter((a) => a.city === c.slug)} />
          </section>
        ))}
      </div>
      <CtaBand />
    </>
  )
}
