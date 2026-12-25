import Image from "next/image"
import { notFound } from "next/navigation"
import { CATEGORIES, INSPECTION_FEE, LABOUR_CAP, WARRANTY_DAYS } from "@/data/catalog"
import { categoryFrom, getCategory, imageSrc, servicePath, servicesIn } from "@/lib/catalog"
import { pageMeta } from "@/lib/seo"
import { CITIES, SITE } from "@/lib/site"
import { BookButton } from "../../_components/BookButton"
import { ContactLink } from "../../_components/ContactLink"
import { HowItWorks, offerSchema, RateTable } from "../../_components/Sections"
import { ServiceCard } from "../../_components/ServiceCard"
import { Crumbs, FaqList, Heading, JsonLd } from "../../_components/ui"

type Props = { params: Promise<{ service: string }> }

export const dynamicParams = false
export const generateStaticParams = () => CATEGORIES.map((c) => ({ service: c.slug }))

export async function generateMetadata({ params }: Props) {
  const c = getCategory((await params).service)
  return c ? pageMeta(`${c.name} in Pune, Mumbai & Hyderabad`, c.description, `/services/${c.slug}`) : {}
}

export default async function CategoryPage({ params }: Props) {
  const c = getCategory((await params).service)
  if (!c) notFound()
  const services = servicesIn(c.slug)
  const leak = c.slug === "emergency-gas-repair"
  const faqs = services.flatMap((s) => s.faqs.slice(0, 1)).slice(0, 6)

  return (
    <>
      <div className="bg-cream"><div className="wrap grid items-center gap-8 py-8 sm:py-12 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <Crumbs items={[["Services", "/services"], [c.name, `/services/${c.slug}`]]} />
          <h1 className="h1">{c.name}</h1>
          <p className="mt-3 text-lg text-body">{c.intro}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            {leak ? (
              CITIES.filter((x) => x.slug !== "mumbai").map((x) => <ContactLink key={x.slug} type="call" city={x.slug} className="btn-flame">{x.slug === "pune" ? "Call Pune or Mumbai" : "Call Hyderabad"}</ContactLink>)
            ) : (
              <><BookButton>Book a visit</BookButton><a href="#prices" className="btn-line">{categoryFrom(c.slug)}, see prices</a></>
            )}
          </div>
        </div>
        <div className="relative hidden aspect-[4/3] overflow-hidden rounded-2xl lg:block"><Image src={imageSrc(c.image)} alt={c.name} fill priority sizes="420px" className="object-cover" /></div>
      </div></div>

      <section className="section"><div className="wrap">
        <Heading title={`${services.length} services you can book`} />
        <div className="grid gap-4 lg:grid-cols-2">{services.map((s) => <ServiceCard key={s.id} service={s} />)}</div>
      </div></section>

      <section id="prices" className="section border-t border-line"><div className="wrap">
        <Heading title={`${c.name} prices`}>₹{INSPECTION_FEE} visit fee is adjusted in the bill. Labour for parts and minor repairs is extra, up to ₹{LABOUR_CAP} per appliance. Repairs carry a {WARRANTY_DAYS}-day warranty.</Heading>
        <RateTable services={services} caption={`${c.name} price list`} />
      </div></section>

      <HowItWorks />
      <FaqList faqs={faqs} />
      <JsonLd data={{ "@type": "Service", name: c.name, description: c.description, url: `${SITE.url}/services/${c.slug}`, provider: { "@id": `${SITE.url}/#org` }, areaServed: CITIES.map((x) => x.name), hasOfferCatalog: { "@type": "OfferCatalog", name: c.name, itemListElement: services.map((s) => ({ "@type": "Service", name: s.name, url: SITE.url + servicePath(s), offers: offerSchema(s) })) } }} />
    </>
  )
}
