import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowRight, BookOpen, CheckCircle2, Clock, Lock, MapPin, ShieldCheck, Tags, Wallet, X } from "lucide-react"
import { AREAS } from "@/data/areas"
import { GUIDES } from "@/data/guides"
import { PRICE_NOTES, SERVICES, WARRANTY_MONTHS } from "@/data/catalog"
import { getCategory, getService, imageSrc, inr, priceLabel, priceRange, rangeLabel, servicePath, servicesIn } from "@/lib/catalog"
import { pageMeta } from "@/lib/seo"
import { CITIES, SITE } from "@/lib/site"
import { BookButton } from "../../../_components/BookButton"
import { Reviews } from "../../../_components/Reviews"
import { ContactLink } from "../../../_components/ContactLink"
import { CtaBand, HowItWorks, offerSchema } from "../../../_components/Sections"
import { Crumbs, FaqList, Heading, JsonLd } from "../../../_components/ui"
import { ServiceIcon } from "../../../_components/icons"

type Props = { params: Promise<{ service: string; sku: string }> }

export const dynamicParams = false
export const generateStaticParams = () => SERVICES.map((s) => ({ service: s.category, sku: s.id }))

export async function generateMetadata({ params }: Props) {
  const p = await params
  const s = getService(p.service, p.sku)
  if (!s) return {}
  const r = priceRange(s)
  return pageMeta(`${s.name}${r ? ` from ${inr(r.min)}` : ""} | Gas Repair Wale`, `${s.name} at home in Hyderabad, Mumbai and Pune. ${s.points[0]}. ${r ? `Price: ${rangeLabel(s)}. Pay after the work.` : "Written quote after a visit."}`, servicePath(s))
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
  const guides = GUIDES.filter((g) => g.services.includes(key))

  const leak = c.slug === "emergency-gas-repair" || s.id === "gas-pipeline-repair"

  return (
    <>
      <div className="border-b border-line bg-cream"><div className="wrap grid grid-cols-1 items-center gap-10 py-8 sm:py-12 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
        <div data-section="Hero">
          <Crumbs items={[["Services", "/services"], [c.short, `/services/${c.slug}`], [s.name, servicePath(s)]]} />
          <p className="eyebrow"><ServiceIcon id={s.id} className="h-4 w-4" />{c.short}</p>
          <h1 className="h1">{s.name}</h1>
          <p className="mt-4 flex flex-wrap items-baseline gap-x-3"><span className="font-display text-3xl font-extrabold text-flame">{priceLabel(s)}</span></p>
          <ul className="mt-4 space-y-2 text-lg text-body">{s.points.map((t) => <li key={t} className="flex gap-2.5"><CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-leaf" aria-hidden />{t}</li>)}</ul>
          <div className="mt-7 flex flex-wrap gap-3">
            <BookButton service={key}>Choose and book<ArrowRight className="h-4 w-4" aria-hidden /></BookButton>
            {leak && CITIES.filter((x) => x.slug !== "mumbai").map((x) => <ContactLink key={x.slug} type="call" city={x.slug} service={s.name} className="btn-ink">{x.slug === "pune" ? "Call Pune or Mumbai" : "Call Hyderabad"}</ContactLink>)}
          </div>
        </div>
        <div className="relative aspect-[16/10] overflow-hidden rounded-3xl shadow-lift lg:aspect-[5/4]"><Image src={imageSrc(s.image)} alt={s.name} fill priority sizes="(max-width: 1024px) 100vw, 560px" className="object-cover" /></div>
      </div></div>

      <section className="section"><div className="wrap grid grid-cols-1 gap-12 lg:grid-cols-[1fr_22rem] lg:gap-14">
        <div className="min-w-0 space-y-14">
          <div data-section="Options and prices">
            <Heading icon={Tags} eyebrow="Options and prices" title="Choose what" accent="you need">{PRICE_NOTES[s.kind]}</Heading>
            <div className="space-y-6">
              {s.groups.map((g) => (
                <div key={g.name}>
                  <h3 className="mb-3 font-bold">{g.name}</h3>
                  <ul className="card divide-y divide-line overflow-hidden shadow-card">
                    {g.options.map((o) => (
                      <li key={o.id} className="flex min-h-[4.5rem] items-center gap-3 px-4 py-3 transition-colors hover:bg-cream sm:gap-6 sm:px-6">
                        <span className="min-w-0 flex-1"><span className="block font-semibold">{o.name}</span>{(o.unit || o.note) && <span className="block text-sm text-body">{[o.note, o.unit].filter(Boolean).join(", ")}</span>}</span>
                        <span className="shrink-0 text-lg font-bold tabular-nums">{o.price === null ? <span className="text-base">On quote</span> : inr(o.price)}</span>
                        <BookButton service={key} option={o.id} label={`Book ${o.name}`} className="btn-out shrink-0">Book</BookButton>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h2 className="h2">About <span className="text-flame">this service</span></h2>
            <p className="mt-4 text-lg leading-relaxed text-body">{s.about}</p>
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="card p-6"><h3 className="h3">Included</h3><ul className="mt-4 space-y-3">{s.included.map((t) => <li key={t} className="flex gap-2.5"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-leaf" aria-hidden />{t}</li>)}</ul></div>
              <div className="card p-6"><h3 className="h3">Not included</h3><ul className="mt-4 space-y-3">{s.excluded.map((t) => <li key={t} className="flex gap-2.5"><X className="mt-0.5 h-5 w-5 shrink-0 text-flame" aria-hidden />{t}</li>)}</ul></div>
            </div>
          </div>
        </div>
        <aside className="lg:sticky lg:top-28 lg:self-start" data-section="Side booking card">
          <div className="overflow-hidden rounded-3xl border border-line bg-white shadow-lift">
            <div className="bg-ink p-6 text-white"><p className="text-white/70">{s.name}</p><p className="mt-1 font-display text-2xl font-extrabold">{priceLabel(s)}</p></div>
            <ul className="space-y-3.5 p-6">
              <li className="flex gap-3"><Clock className="h-5 w-5 shrink-0 text-flame" aria-hidden />Takes about {s.time}</li>
              <li className="flex gap-3"><ShieldCheck className="h-5 w-5 shrink-0 text-flame" aria-hidden />{WARRANTY_MONTHS}-month repair warranty</li>
              <li className="flex gap-3"><Wallet className="h-5 w-5 shrink-0 text-flame" aria-hidden />Pay after the work is done</li>
              <li className="flex gap-3"><Lock className="h-5 w-5 shrink-0 text-flame" aria-hidden />Your number is never sold</li>
            </ul>
            <div className="space-y-2.5 border-t border-line p-6">
              <BookButton service={key} className="btn-flame w-full">Book now</BookButton>
              {[CITIES[0], CITIES[2]].map((x) => <ContactLink key={x.slug} type="whatsapp" city={x.slug} service={s.name} className="btn-line w-full" message={`Hi, I need ${s.name}. Please share the available time.`}>Ask {x.slug === "pune" ? "Pune, Mumbai" : x.name} team</ContactLink>)}
            </div>
          </div>
        </aside>
      </div></section>

      <div className="border-t border-line"><HowItWorks /></div>
      <Reviews category={s.category} />
      <FaqList faqs={s.faqs} title={`${s.name}:`} />

      <section className="section" data-section="Related services"><div className="wrap">
        {related.length > 0 && (
          <>
            <Heading icon={Tags} eyebrow="In the same group" title="Related" accent="services" />
            <ul className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {related.map((r) => (
                <li key={r.id}><Link href={servicePath(r)} className="card group flex h-full items-center gap-4 p-5 transition-all hover:-translate-y-0.5 hover:border-flame hover:shadow-lift">
                  <span className="tile !h-12 !w-12"><ServiceIcon id={r.id} className="h-6 w-6" /></span>
                  <span><span className="block font-bold leading-snug group-hover:text-flame">{r.name}</span><span className="text-sm text-body">{priceLabel(r)}</span></span>
                </Link></li>
              ))}
            </ul>
          </>
        )}
        {guides.length > 0 && (
          <>
            <h2 className="mb-3 mt-10 font-display text-lg font-bold">Good to know</h2>
            <ul className="flex flex-wrap gap-2">{guides.map((g) => <li key={g.slug}><Link href={`/guides/${g.slug}`} className="chip"><BookOpen className="h-4 w-4 shrink-0 text-flame" aria-hidden />{g.question}</Link></li>)}</ul>
          </>
        )}
        <h2 className="mb-3 mt-10 font-display text-lg font-bold">Available in</h2>
        <ul className="flex flex-wrap gap-2">{CITIES.map((x) => <li key={x.slug}><Link href={`/locations/${x.slug}`} className="chip"><MapPin className="h-4 w-4 text-flame" aria-hidden />{x.name}, {AREAS.filter((a) => a.city === x.slug).length} areas</Link></li>)}</ul>
      </div></section>
      <CtaBand title={s.category === "kitchen-appliance-repair" ? "Chimney, geyser or oven trouble?" : undefined} />
      <JsonLd data={{ "@type": "Service", name: s.name, description: s.about, url: SITE.url + servicePath(s), image: SITE.url + imageSrc(s.image), provider: { "@id": `${SITE.url}/#org` }, areaServed: CITIES.map((x) => x.name), offers: offerSchema(s) }} />
    </>
  )
}
