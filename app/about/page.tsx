import Image from "next/image"
import { AREAS } from "@/data/areas"
import { SERVICES } from "@/data/catalog"
import { imageSrc } from "@/lib/catalog"
import { pageMeta } from "@/lib/seo"
import { CITIES, SITE } from "@/lib/site"
import { BookButton } from "../_components/BookButton"
import { HowItWorks, PriceRules } from "../_components/Sections"
import { Crumbs, Heading } from "../_components/ui"

export const metadata = pageMeta("About Gas Repair Wale | Gas Stove and Hob Repair", `Gas Repair Wale has repaired gas stoves, hobs and gas pipes at home since ${SITE.since}. See how we price, work and stand behind repairs.`, "/about")

export default function AboutPage() {
  return (
    <>
      <div className="bg-cream"><div className="wrap grid items-center gap-8 py-8 sm:py-12 lg:grid-cols-2">
        <div>
          <Crumbs items={[["About", "/about"]]} />
          <h1 className="h1">We repair gas stoves, and show the price first</h1>
          <p className="mt-4 text-lg text-body">Gas Repair Wale has worked in home kitchens since {SITE.since}. Today we cover {AREAS.length} areas in Pune, Mumbai and Hyderabad with {SERVICES.length} services, from a loose knob to a full copper gas line.</p>
          <BookButton className="btn-flame mt-6">Book a visit</BookButton>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl"><Image src={imageSrc("hero")} alt="Technician repairing a gas stove burner" fill priority sizes="(max-width: 1024px) 100vw, 540px" className="object-cover" /></div>
      </div></div>
      <section className="section"><div className="wrap"><Heading title="How we charge">You can check every rate on this site before calling us.</Heading><PriceRules /></div></section>
      <HowItWorks />
      <section className="section bg-cream"><div className="wrap"><Heading title="Our offices" />
        <div className="grid gap-4 md:grid-cols-3">{CITIES.map((c) => <address key={c.slug} className="card p-5 not-italic"><h3 className="text-xl font-extrabold">{c.name}</h3><p className="mt-2 text-body">{c.street}, {c.locality} {c.pin}</p></address>)}</div>
      </div></section>
    </>
  )
}
