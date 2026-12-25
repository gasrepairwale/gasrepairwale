import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Check, Clock, ShieldCheck, Tag, X } from "lucide-react"
import { AREAS } from "@/data/areas"
import { PRICE_NOTES, SERVICES, WARRANTY_DAYS } from "@/data/catalog"
import { getCategory, getService, imageSrc, inr, priceLabel, priceRange, rangeLabel, servicePath, servicesIn } from "@/lib/catalog"
import { pageMeta } from "@/lib/seo"
import { CITIES, SITE } from "@/lib/site"
import { BookButton } from "../../../_components/BookButton"
import { ContactLink } from "../../../_components/ContactLink"
import { HowItWorks, offerSchema } from "../../../_components/Sections"
import { Crumbs, FaqList, Heading, JsonLd } from "../../../_components/ui"

type Props = { params: Promise<{ service: string; sku: string }> }

export const dynamicParams = false
export const generateStaticParams = () => SERVICES.map((s) => ({ service: s.category, sku: s.id }))

export async function generateMetadata({ params }: Props) {
  const p = await params
  const s = getService(p.service, p.sku)
  if (!s) return {}
  const r = priceRange(s)
  return pageMeta(`${s.name}${r ? ` from ${inr(r.min)}` : ""} | Gas Repair Wale`, `${s.name} at home in Pune, Mumbai and Hyderabad. ${s.points[0]}. ${r ? `Price: ${rangeLabel(s)}.` : "Written quote after a visit."}`, servicePath(s))
}

export default async function ServicePage({ params }: Props) {
  const p = await params
  const s = getService(p.service, p.sku)
  const c = getCategory(p.service)
  if (!s || !c) notFound()
  const key = `${s.category}/${s.id}`
  const siblings = servicesIn(c.slug)
  const start = siblings.findIndex((x) => x.id === s.id)
  const related = [...siblings.slice(start + 1), ...siblings.slice(0, start)].slice(0, 3)

  return (
    <>
      <div className="bg-cream"><div className="wrap grid items-center gap-8 py-8 sm:py-12 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <Crumbs items={[["Services", "/services"], [c.short, `/services/${c.slug}`], [s.name, servicePath(s)]]} />
          <h1 className="h1">{s.name}</h1>
          <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 font-semibold">
            <li className="flex items-center gap-2"><Tag className="h-5 w-5 text-flame" aria-hidden />{priceLabel(s)}</li>
            <li className="flex items-center gap-2"><Clock className="h-5 w-5 text-flame" aria-hidden />{s.time}</li>
            {s.kind !== "quote" && <li className="flex items-center gap-2"><ShieldCheck className="h-5 w-5 text-flame" aria-hidden />{WARRANTY_DAYS}-day repair warranty</li>}
          </ul>
          <ul className="mt-4 space-y-1.5 text-body">{s.points.map((t) => <li key={t} className="flex gap-2"><Check className="mt-0.5 h-5 w-5 shrink-0 text-leaf" aria-hidden />{t}</li>)}</ul>
          <div className="mt-6 flex flex-wrap gap-3">
            <BookButton service={key}>Choose and book</BookButton>
            {c.slug === "emergency-gas-repair" && CITIES.filter((x) => x.slug !== "mumbai").map((x) => <ContactLink key={x.slug} type="call" city={x.slug} className="btn-ink">{x.slug === "pune" ? "Call Pune or Mumbai" : "Call Hyderabad"}</ContactLink>)}
          </div>
        </div>
        <div className="relative aspect-[16/9] overflow-hidden rounded-2xl lg:aspect-[4/3]"><Image src={imageSrc(s.image)} alt={s.name} fill priority sizes="(max-width: 1024px) 100vw, 420px" className="object-cover" /></div>
      </div></div>

      <section className="section"><div className="wrap max-w-4xl">
        <Heading title="Options and prices">{PRICE_NOTES[s.kind]}</Heading>
        <div className="space-y-6">
          {s.groups.map((g) => (
            <div key={g.name}>
              <h3 className="mb-2 font-bold">{g.name}</h3>
              <ul className="card divide-y divide-line">
                {g.options.map((o) => (
                  <li key={o.id} className="flex min-h-16 items-center gap-3 px-4 py-3 sm:gap-5 sm:px-5">
                    <span className="min-w-0 flex-1"><span className="block font-semibold">{o.name}</span>{(o.unit || o.note) && <span className="block text-sm text-body">{[o.note, o.unit].filter(Boolean).join(", ")}</span>}</span>
                    <span className="shrink-0 font-bold">{o.price === null ? "On quote" : inr(o.price)}</span>
                    <BookButton service={key} option={o.id} label={`Book ${o.name}`} className="h-10 shrink-0 rounded-full border border-flame px-4 text-sm font-bold text-flame hover:bg-flame-tint">Book</BookButton>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div></section>

      <section className="section border-t border-line"><div className="wrap max-w-4xl">
        <h2 className="h2">About this service</h2>
        <p className="mt-3 text-lg leading-relaxed text-body">{s.about}</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <div className="card p-5"><h3 className="font-bold">Included</h3><ul className="mt-3 space-y-2">{s.included.map((t) => <li key={t} className="flex gap-2"><Check className="mt-0.5 h-5 w-5 shrink-0 text-leaf" aria-hidden />{t}</li>)}</ul></div>
          <div className="card p-5"><h3 className="font-bold">Not included</h3><ul className="mt-3 space-y-2">{s.excluded.map((t) => <li key={t} className="flex gap-2"><X className="mt-0.5 h-5 w-5 shrink-0 text-flame" aria-hidden />{t}</li>)}</ul></div>
        </div>
      </div></section>

      <HowItWorks />
      <FaqList faqs={s.faqs} title={`${s.name}: questions`} />

      <section className="section"><div className="wrap">
        {related.length > 0 && (
          <>
            <Heading title="Related services" />
            <ul className="grid gap-4 md:grid-cols-3">
              {related.map((r) => (
                <li key={r.id}><Link href={servicePath(r)} className="card flex items-center gap-4 p-3 hover:shadow-card">
                  <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl"><Image src={imageSrc(r.image)} alt="" fill sizes="64px" className="object-cover" /></span>
                  <span><span className="block font-bold leading-snug">{r.name}</span><span className="text-sm text-body">{priceLabel(r)}</span></span>
                </Link></li>
              ))}
            </ul>
          </>
        )}
        <h2 className="mb-3 mt-10 text-lg font-bold">Available in</h2>
        <ul className="flex flex-wrap gap-2 text-sm">{CITIES.map((x) => <li key={x.slug}><Link href={`/locations/${x.slug}`} className="inline-flex min-h-10 items-center rounded-full border border-line-dark px-4 hover:border-ink">{x.name}, {AREAS.filter((a) => a.city === x.slug).length} areas</Link></li>)}</ul>
      </div></section>
      <JsonLd data={{ "@type": "Service", name: s.name, description: s.about, url: SITE.url + servicePath(s), image: SITE.url + imageSrc(s.image), provider: { "@id": `${SITE.url}/#org` }, areaServed: CITIES.map((x) => x.name), offers: offerSchema(s) }} />
    </>
  )
}
