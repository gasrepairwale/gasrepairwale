import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { BadgeIndianRupee, MapPin, Tags } from "lucide-react"
import { AREAS } from "@/data/areas"
import { CATEGORIES, INSPECTION_FEE, LABOUR_CAP, WARRANTY_MONTHS } from "@/data/catalog"
import { categoryFrom, getCategory, imageSrc, servicePath, servicesIn } from "@/lib/catalog"
import { CATEGORY_FAQS } from "@/data/answers"
import { guidesFor } from "@/data/guides"
import { pageMeta } from "@/lib/seo"
import { CITIES, SITE } from "@/lib/site"
import { Brands, Guides, QuickAnswer } from "../../_components/Answers"
import { Reviews } from "../../_components/Reviews"
import { BookButton } from "../../_components/BookButton"
import { ContactLink } from "../../_components/ContactLink"
import { Estimator } from "../../_components/Estimator"
import { CtaBand, HowItWorks, offerSchema, Problems, RateTable, TrustChips } from "../../_components/Sections"
import { ServiceCard } from "../../_components/ServiceCard"
import { Crumbs, Eyebrow, FaqList, Heading, JsonLd } from "../../_components/ui"
import { ServiceIcon } from "../../_components/icons"

type Props = { params: Promise<{ service: string }> }

export const dynamicParams = false
export const generateStaticParams = () => CATEGORIES.map((c) => ({ service: c.slug }))

export async function generateMetadata({ params }: Props) {
  const c = getCategory((await params).service)
  return c ? pageMeta(c.name.length > 27 ? `${c.name} | Gas Repair Wale` : `${c.name} in Hyderabad, Mumbai & Pune`, c.description, `/services/${c.slug}`) : {}
}

export default async function CategoryPage({ params }: Props) {
  const c = getCategory((await params).service)
  if (!c) notFound()
  const services = servicesIn(c.slug)
  const leak = c.slug === "emergency-gas-repair"
  const faqs = [...(CATEGORY_FAQS[c.slug] ?? []), ...services.flatMap((s) => s.faqs.slice(0, 1)), ...services.flatMap((s) => s.faqs.slice(1))].slice(0, 9)

  return (
    <>
      <div className="border-b border-line bg-cream"><div className="wrap grid grid-cols-1 items-center gap-10 py-8 sm:py-12 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
        <div data-section="Hero">
          <Crumbs items={[["Services", "/services"], [c.name, `/services/${c.slug}`]]} />
          <Eyebrow icon={BadgeIndianRupee}>{services.length} services. {categoryFrom(c.slug)}</Eyebrow>
          <h1 className="h1">{c.name}</h1>
          <p className="mt-4 text-lg leading-relaxed text-body">{c.intro}</p>
          <div className="mb-7 mt-6 flex flex-wrap gap-3">
            {leak ? (
              CITIES.filter((x) => x.slug !== "mumbai").map((x) => <ContactLink key={x.slug} type="call" city={x.slug} service={c.name} className="btn-flame">{x.slug === "pune" ? "Call Pune or Mumbai" : "Call Hyderabad"}</ContactLink>)
            ) : (
              <><BookButton>Book a visit</BookButton><a href="#prices" className="btn-line">See all prices</a></>
            )}
          </div>
          <TrustChips />
        </div>
        <div className="relative aspect-[16/10] overflow-hidden rounded-3xl shadow-lift lg:aspect-[5/4.4]">
          <Image src={imageSrc(c.image)} alt={c.name} fill priority sizes="(max-width: 1024px) 100vw, 560px" className="object-cover" />
          <p className="absolute bottom-4 left-4 flex items-center gap-3 rounded-2xl bg-white p-3 pr-5 shadow-card"><span className="tile"><ServiceIcon id={c.slug} /></span><span><span className="block text-sm text-body">{WARRANTY_MONTHS}-month warranty</span><strong className="font-display text-lg leading-none">{categoryFrom(c.slug)}</strong></span></p>
        </div>
      </div></div>

      <QuickAnswer id={c.slug} />

      <section className="section"><div className="wrap">
        <Heading icon={Tags} eyebrow="Services and prices" title="Pick what you" accent="need fixed" />
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">{services.map((s) => <ServiceCard key={s.id} service={s} />)}</div>
      </div></section>

      <Problems category={c.slug} />

      <section id="prices" className="section"><div className="wrap">
        <Heading icon={BadgeIndianRupee} eyebrow="Price list" title={c.short} accent="prices">₹{INSPECTION_FEE} visit fee is adjusted in the bill. {servicesIn(c.slug).every((s) => s.kind === "quote") ? "The rest is in your written quote." : `Labour for parts and minor repairs is extra, up to ₹${LABOUR_CAP} per appliance.`}</Heading>
        <RateTable services={services} caption={`${c.name} price list`} />
      </div></section>

      <Estimator category={c.slug} />
      <div className="border-t border-line"><HowItWorks /></div>

      <section className="section border-t border-line" data-section="Cities"><div className="wrap">
        <Heading icon={MapPin} eyebrow="Where we work" title={`${c.short} in`} accent="your city" />
        <ul className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {CITIES.map((x) => (
            <li key={x.slug} className="card flex flex-col p-6 shadow-card">
              <Link href={`/locations/${x.slug}`} className="font-display text-xl font-bold hover:text-flame">{x.name}</Link>
              <p className="mt-1 text-body">{AREAS.filter((a) => a.city === x.slug).length} areas covered</p>
              <ul className="mt-4 flex flex-wrap gap-2">{AREAS.filter((a) => a.city === x.slug).slice(0, 6).map((a) => <li key={a.slug}><Link href={`/locations/${x.slug}/${a.slug}`} className="chip !px-3.5">{a.name}</Link></li>)}</ul>
              <ContactLink type="call" city={x.slug} service={c.name} className="btn-line mt-auto w-full">{x.phone}</ContactLink>
            </li>
          ))}
        </ul>
      </div></section>

      {["gas-stove-repair", "gas-hob-repair", "kitchen-appliance-repair"].includes(c.slug) && <Brands />}
      <Reviews category={c.slug} />
      <Guides guides={guidesFor(c.slug)} />
      <FaqList faqs={faqs} title={`${c.short}:`} />
      <CtaBand afterFaq title={c.slug === "kitchen-appliance-repair" ? "Chimney, geyser or oven trouble?" : undefined} />
      <JsonLd data={{ "@type": "Service", name: c.name, description: c.description, url: `${SITE.url}/services/${c.slug}`, provider: { "@id": `${SITE.url}/#org` }, areaServed: CITIES.map((x) => x.name), hasOfferCatalog: { "@type": "OfferCatalog", name: c.name, itemListElement: services.map((s) => ({ "@type": "Service", name: s.name, url: SITE.url + servicePath(s), offers: offerSchema(s) })) } }} />
    </>
  )
}
