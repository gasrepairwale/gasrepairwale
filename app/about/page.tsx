import Image from "next/image"
import { BadgeIndianRupee, CalendarDays, Flame, MapPin, ShieldCheck, Wrench } from "lucide-react"
import { AREAS } from "@/data/areas"
import { SERVICES, WARRANTY_MONTHS } from "@/data/catalog"
import { imageSrc } from "@/lib/catalog"
import { pageMeta } from "@/lib/seo"
import { CITIES, SITE } from "@/lib/site"
import { BookButton } from "../_components/BookButton"
import { ContactLink } from "../_components/ContactLink"
import { CtaBand, HowItWorks, PriceRules, Promise as OurPromise } from "../_components/Sections"
import { Crumbs, Eyebrow, Heading } from "../_components/ui"

export const metadata = pageMeta("About Gas Repair Wale | Gas Stove and Hob Repair", `Gas Repair Wale has repaired gas stoves, hobs and gas pipes at home since ${SITE.since}. See how we price, work and stand behind repairs.`, "/about")

export default function AboutPage() {
  return (
    <>
      <div className="border-b border-line bg-cream"><div className="wrap grid grid-cols-1 items-center gap-10 py-8 sm:py-12 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
        <div data-section="Hero">
          <Crumbs items={[["About", "/about"]]} />
          <Eyebrow icon={Flame}>About us</Eyebrow>
          <h1 className="h1">We fix gas stoves, and show <span className="text-flame">the price first</span></h1>
          <p className="mt-5 text-lg leading-relaxed text-body">Gas Repair Wale has worked in home kitchens since {SITE.since}. We cover {AREAS.length} areas in Pune, Mumbai and Hyderabad, from a loose knob to a leaking gas pipeline.</p>
          <div className="mt-7 flex flex-wrap gap-3"><BookButton>Book a visit</BookButton><ContactLink type="call" city="pune" className="btn-line">Pune, Mumbai</ContactLink><ContactLink type="call" city="hyderabad" className="btn-line">Hyderabad</ContactLink></div>
        </div>
        <div className="relative aspect-[5/4] overflow-hidden rounded-3xl shadow-lift"><Image src={imageSrc("hero-technician")} alt="Technician repairing a gas stove burner" fill priority sizes="(max-width: 1024px) 100vw, 560px" className="object-cover" /></div>
      </div></div>
      <section className="border-b border-line"><ul className="wrap grid grid-cols-2 gap-4 py-10 lg:grid-cols-4">
        {([[CalendarDays, SITE.since, "Working since"], [MapPin, String(AREAS.length), "Areas in three cities"], [Wrench, String(SERVICES.length), "Services with details"], [ShieldCheck, `${WARRANTY_MONTHS} months`, "Repair warranty"]] as const).map(([Icon, n, t]) => (
          <li key={t} className="rounded-3xl bg-cream p-4 sm:p-6"><Icon className="h-6 w-6 text-flame" aria-hidden /><p className="mt-4 font-display text-2xl sm:text-4xl font-extrabold">{n}</p><p className="mt-1 text-body">{t}</p></li>
        ))}
      </ul></section>
      <section className="section"><div className="wrap"><Heading icon={BadgeIndianRupee} eyebrow="How we charge" title="Check every rate" accent="before calling us" /><PriceRules /></div></section>
      <div className="bg-cream"><HowItWorks /></div>
      <OurPromise />
      <section className="section border-t border-line" data-section="Offices"><div className="wrap"><Heading icon={MapPin} eyebrow="Our offices" title="Three cities," accent="local teams" />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">{CITIES.map((c) => <address key={c.slug} className="card p-6 not-italic shadow-card"><h3 className="font-display text-xl font-bold">{c.name}</h3><p className="mb-4 mt-2 text-body">{c.street}, {c.locality} {c.pin}</p><ContactLink type="call" city={c.slug} className="link inline-flex items-center gap-2">{c.phone}</ContactLink></address>)}</div>
      </div></section>
      <CtaBand />
    </>
  )
}
