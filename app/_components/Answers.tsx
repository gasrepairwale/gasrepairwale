import Image from "next/image"
import Link from "next/link"
import { ArrowRight, BadgeCheck, BookOpen, MessageCircleQuestion, PhoneCall } from "lucide-react"
import { ANSWERS, BRANDS } from "@/data/answers"
import { GUIDES, type Guide } from "@/data/guides"
import type { City } from "@/lib/site"
import { Heading } from "./ui"

/** The main question of a page with a short, complete answer. */
export function QuickAnswer({ id = "", item = ANSWERS[id] }: { id?: string; item?: { q: string; a: string } }) {
  if (!item) return null
  return (
    <section className="border-b border-line bg-white" data-section="Quick answer">
      <div className="wrap py-9 sm:py-12">
        <div className="flex max-w-4xl gap-4 sm:gap-6">
          <span className="tile !h-12 !w-12 max-sm:hidden"><MessageCircleQuestion className="h-6 w-6" aria-hidden /></span>
          <div><h2 className="font-display text-xl font-bold leading-snug sm:text-2xl">{item.q}</h2><p className="mt-2.5 text-lg leading-relaxed text-body">{item.a}</p></div>
        </div>
      </div>
    </section>
  )
}

export function GuideCards({ guides = GUIDES }: { guides?: Guide[] }) {
  return (
    <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
      {guides.map((g) => (
        <li key={g.slug}>
          <Link href={`/guides/${g.slug}`} className="card group flex h-full flex-col p-6 transition-all hover:-translate-y-0.5 hover:border-flame hover:shadow-lift">
            <span className="font-display text-lg font-bold leading-snug group-hover:text-flame">{g.question}</span>
            <span className="mt-2 flex-1 text-body">{g.description}</span>
            <span className="mt-4 flex items-center gap-1.5 text-sm font-semibold text-flame">Read the guide<ArrowRight className="h-4 w-4" aria-hidden /></span>
          </Link>
        </li>
      ))}
    </ul>
  )
}

export function Guides({ guides, title = "Fix it yourself," }: { guides?: Guide[]; title?: string }) {
  if (guides && !guides.length) return null
  return (
    <section className="section border-t border-line" data-section="Guides">
      <div className="wrap">
        <Heading icon={BookOpen} eyebrow="Guides" title={title} accent="or know when to call" />
        <GuideCards guides={guides?.slice(0, 3)} />
        <Link href="/guides" className="btn-line mt-8">All guides<ArrowRight className="h-4 w-4" aria-hidden /></Link>
      </div>
    </section>
  )
}

/** Every brand once. Logos are in public/images/brands, named after the brand. */
const BRAND_NAMES = [...new Set(BRANDS.flatMap(([, names]) => names))]

export function Brands() {
  return (
    <section className="section border-t border-line" data-section="Brands">
      <div className="wrap">
        <Heading icon={BadgeCheck} eyebrow="Brands" title="We repair" accent="all brands">These are the common ones. We work on other brands too. Tell us the name when you book.</Heading>
        <ul className="grid grid-cols-3 gap-2.5 sm:grid-cols-4 sm:gap-3 lg:grid-cols-8">
          {BRAND_NAMES.map((b) => (
            <li key={b} className="flex flex-col items-center gap-2 rounded-2xl border border-line bg-white px-2 pb-2.5 pt-4 text-center">
              <span className="relative block h-9 w-full max-w-[6.5rem]"><Image src={`/images/brands/${b.toLowerCase().replace(/ /g, "-")}.webp`} alt="" fill sizes="104px" className="object-contain" /></span>
              <span className="text-sm font-semibold leading-tight">{b}</span>
            </li>
          ))}
        </ul>
        <p className="mt-5 max-w-3xl text-sm text-body">We are an independent repair service and not an authorised service centre of these brands. The logos belong to their owners and are shown only to tell you which brands we repair. If your appliance is still under the maker&rsquo;s warranty, call the brand first.</p>
      </div>
    </section>
  )
}

/** Who to call depends on where the leak is and on the city's piped gas company. */
export function WhoToCall({ city, place }: { city: City; place: string }) {
  const tel = (n: string) => <a href={`tel:${n.replace(/\s/g, "")}`} className="link inline-flex min-h-8 items-center whitespace-nowrap" data-ev={n === city.phone ? undefined : "helpline_call"} data-city={city.slug}>{n}</a>
  const rows = [
    ["Stove, hob, pipe or regulator in your kitchen", <>Gas Repair Wale, {city.name}</>, city.phone],
    ["LPG cylinder leaking", "National LPG emergency helpline", "1906"],
    ["Piped gas meter, stairs or building line", city.png.name, city.png.emergency],
  ] as const
  return (
    <section className="section border-t border-line" data-section="Who to call">
      <div className="wrap">
        <Heading icon={PhoneCall} eyebrow="Gas emergency numbers" title="Who to call for a gas problem in" accent={place}>Piped gas in {city.name} comes from {city.png.name} ({city.png.short}). If you smell gas, close the valve, open the windows and step outside before you call.</Heading>
        <div className="card overflow-hidden shadow-card">
          <table className="w-full text-left">
            <caption className="sr-only">Gas emergency numbers for {place}</caption>
            <thead className="bg-ink text-sm text-white"><tr><th className="px-4 py-3.5 font-semibold sm:px-6">Where the problem is</th><th className="hidden px-4 py-3.5 font-semibold sm:table-cell">Who to call</th><th className="px-4 py-3.5 text-right font-semibold sm:px-6">Number</th></tr></thead>
            <tbody className="divide-y divide-line">
              {rows.map(([where, who, n]) => <tr key={where}><td className="px-4 py-3.5 font-semibold sm:px-6">{where}<span className="block text-sm font-normal text-body sm:hidden">{who}</span></td><td className="hidden px-4 py-3.5 text-body sm:table-cell">{who}</td><td className="px-4 py-3.5 text-right sm:px-6">{tel(n)}</td></tr>)}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
