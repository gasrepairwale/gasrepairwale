import Link from "next/link"
import { BadgeIndianRupee } from "lucide-react"
import { CATEGORIES, SERVICES } from "@/data/catalog"
import { inr, optionsOf, servicePath, servicesIn } from "@/lib/catalog"
import { pageMeta } from "@/lib/seo"
import { BookButton } from "../_components/BookButton"
import { ServiceIcon } from "../_components/icons"
import { CtaBand, PriceRules } from "../_components/Sections"
import { Crumbs, Eyebrow } from "../_components/ui"

export const metadata = pageMeta("Gas Stove and Hob Repair Price List | Gas Repair Wale", "Full price list for gas stove and hob repair: visit fee, burners, valves, ignition parts, gas pipe and LPG to PNG conversion.", "/pricing")

export default function PricingPage() {
  return (
    <>
      <div className="bg-cream"><div className="wrap py-8 sm:py-12">
        <Crumbs items={[["Price list", "/pricing"]]} />
        <Eyebrow icon={BadgeIndianRupee}>Same price in every city</Eyebrow>
        <h1 className="h1">Gas repair <span className="text-flame">price list</span></h1>
        <p className="mb-7 mt-3 max-w-2xl text-lg text-body">{SERVICES.flatMap(optionsOf).filter((o) => o.price !== null).length} listed prices. The same prices apply in Pune, Mumbai and Hyderabad.</p>
        <PriceRules />
        <nav aria-label="Price groups" className="mt-7 flex flex-wrap gap-2 text-sm">{CATEGORIES.map((c) => <a key={c.slug} href={`#${c.slug}`} className="chip"><ServiceIcon id={c.slug} className="h-4 w-4 text-flame" />{c.short}</a>)}</nav>
      </div></div>
      <div className="wrap max-w-4xl space-y-12 py-12">
        {CATEGORIES.map((c) => (
          <section key={c.slug} id={c.slug} data-section="Price list">
            <h2 className="h2 mb-6 flex items-center gap-3"><ServiceIcon id={c.slug} className="h-8 w-8 text-flame" />{c.name}</h2>
            <div className="space-y-4">
              {servicesIn(c.slug).map((s) => (
                <div key={s.id} className="card overflow-hidden shadow-card">
                  <div className="flex items-center justify-between gap-3 bg-cream px-4 py-3 sm:px-5">
                    <h3 className="font-bold leading-snug"><Link href={servicePath(s)} className="hover:text-flame hover:underline">{s.name}</Link><span className="block text-sm font-normal text-body">{{ service: "Labour included", visit: "Adjusted in the repair bill", parts: "Labour extra", quote: "Quote after visit" }[s.kind]}</span></h3>
                    <BookButton service={`${s.category}/${s.id}`} label={`Book ${s.name}`} className="btn-out shrink-0">Book</BookButton>
                  </div>
                  <dl className="divide-y divide-line">
                    {optionsOf(s).map((o) => <div key={o.id} className="flex justify-between gap-4 px-4 py-2.5 sm:px-5"><dt>{o.name}{o.unit && <span className="text-sm text-body"> ({o.unit})</span>}</dt><dd className="shrink-0 font-bold">{o.price === null ? "On quote" : inr(o.price)}</dd></div>)}
                  </dl>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
      <CtaBand />
    </>
  )
}
