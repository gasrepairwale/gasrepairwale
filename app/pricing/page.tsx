import Link from "next/link"
import { CATEGORIES, SERVICES } from "@/data/catalog"
import { inr, optionsOf, servicePath, servicesIn } from "@/lib/catalog"
import { pageMeta } from "@/lib/seo"
import { BookButton } from "../_components/BookButton"
import { PriceRules } from "../_components/Sections"
import { Crumbs } from "../_components/ui"

export const metadata = pageMeta("Gas Stove and Hob Repair Price List | Gas Repair Wale", "Full price list for gas stove and hob repair: visit fee, burners, valves, ignition parts, steam cleaning, gas pipe and LPG to PNG conversion.", "/pricing")

export default function PricingPage() {
  return (
    <>
      <div className="bg-cream"><div className="wrap py-8 sm:py-12">
        <Crumbs items={[["Price list", "/pricing"]]} />
        <h1 className="h1">Gas repair price list</h1>
        <p className="mb-7 mt-3 max-w-2xl text-lg text-body">{SERVICES.flatMap(optionsOf).filter((o) => o.price !== null).length} listed prices. The same prices apply in Pune, Mumbai and Hyderabad.</p>
        <PriceRules />
        <nav aria-label="Price groups" className="mt-7 flex flex-wrap gap-2 text-sm">{CATEGORIES.map((c) => <a key={c.slug} href={`#${c.slug}`} className="inline-flex min-h-10 items-center rounded-full border border-line-dark bg-white px-4 font-semibold hover:border-ink">{c.short}</a>)}</nav>
      </div></div>
      <div className="wrap max-w-4xl space-y-12 py-12">
        {CATEGORIES.map((c) => (
          <section key={c.slug} id={c.slug}>
            <h2 className="h2 mb-4">{c.name}</h2>
            <div className="space-y-4">
              {servicesIn(c.slug).map((s) => (
                <div key={s.id} className="card overflow-hidden">
                  <div className="flex items-center justify-between gap-3 bg-cream px-4 py-3 sm:px-5">
                    <h3 className="font-bold leading-snug"><Link href={servicePath(s)} className="hover:text-flame hover:underline">{s.name}</Link><span className="block text-sm font-normal text-body">{{ service: "Labour included", visit: "Adjusted in the repair bill", parts: "Labour extra", quote: "Quote after visit" }[s.kind]}</span></h3>
                    <BookButton service={`${s.category}/${s.id}`} label={`Book ${s.name}`} className="h-10 shrink-0 rounded-full border border-flame bg-white px-4 text-sm font-bold text-flame hover:bg-flame-tint">Book</BookButton>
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
    </>
  )
}
