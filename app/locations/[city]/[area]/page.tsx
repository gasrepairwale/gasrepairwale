import Link from "next/link"
import { notFound } from "next/navigation"
import { Clock, MapPin, Tags } from "lucide-react"
import { AREAS, type Area } from "@/data/areas"
import { homesIn } from "@/data/societies"
import { ARRIVAL, INSPECTION_FEE, SERVICES } from "@/data/catalog"
import { pageMeta } from "@/lib/seo"
import { getCity, SITE } from "@/lib/site"
import { Brands, WhoToCall } from "../../../_components/Answers"
import { Reviews } from "../../../_components/Reviews"
import { AreaLinks } from "../../../_components/AreaLinks"
import { Homes } from "../../../_components/Homes"
import { LocationHero } from "../../../_components/LocationHero"
import { CtaBand, HowItWorks, Problems, Promise as OurPromise, RateTable } from "../../../_components/Sections"
import { ServiceCard } from "../../../_components/ServiceCard"
import { Crumbs, FaqList, Heading, JsonLd } from "../../../_components/ui"

type Props = { params: Promise<{ city: string; area: string }> }

export const dynamicParams = false
export const generateStaticParams = () => AREAS.map((a) => ({ city: a.city, area: a.slug }))

const list = (names: string[]) => new Intl.ListFormat("en-GB").format(names)

/** Google shows about 60 characters. These two already rank with the old title, so they keep it. */
const titleFor = (a: Area, city: string) =>
  ["gachibowli", "manikonda"].includes(a.slug)
    ? `Gas Repair in ${a.name} | Gas Stove and Hob Service`
    : [`Gas Stove Repair in ${a.name}, ${city} | ₹${INSPECTION_FEE} Visit`, `Gas Stove Repair in ${a.name} | ₹${INSPECTION_FEE} Visit`].find((t) => t.length <= 60) ?? `Gas Stove Repair in ${a.name}`

const find = (city: string, slug: string) => AREAS.find((a) => a.city === city && a.slug === slug)

export async function generateMetadata({ params }: Props) {
  const p = await params
  const a = find(p.city, p.area)
  const c = getCity(p.city)
  return a && c ? pageMeta(titleFor(a, c.name), `Gas stove repair in ${a.name}${a.name.includes(c.name) ? "" : `, ${c.name}`}, near ${a.landmarks[0]}. Hob and pipe too. ₹${INSPECTION_FEE} visit, adjusted in the bill. Call ${c.phone}.`, `/locations/${a.city}/${a.slug}`) : {}
}

export default async function AreaPage({ params }: Props) {
  const p = await params
  const a = find(p.city, p.area)
  const c = getCity(p.city)
  if (!a || !c) notFound()
  const nearby = a.nearby.flatMap((slug) => find(a.city, slug) ?? [])
  const popular = SERVICES.filter((s) => s.popular)
  const path = `/locations/${a.city}/${a.slug}`
  const homes = homesIn(a)

  return (
    <>
      <LocationHero city={c} place={a.name} title="Gas stove repair in" crumbs={<Crumbs items={[["Areas", "/locations"], [c.name, `/locations/${c.slug}`], [a.name, path]]} />}>
        <p className="mt-3 text-lg text-body">Gas repair near you: gas stove, hob and gas pipe service at your home in {a.name} ({a.pincode}), including homes near {list(a.landmarks.slice(0, 3))}.</p>
        <p className="mt-4 flex items-center gap-2 font-semibold"><Clock className="h-5 w-5 text-flame" aria-hidden />Usual arrival: {ARRIVAL} of confirming</p>
      </LocationHero>

      <Problems className="bg-white" />

      <section className="section border-t border-line"><div className="wrap">
        <Heading icon={Tags} eyebrow="Services and prices" title="Popular repairs in" accent={a.name} />
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">{popular.slice(0, 6).map((s) => <ServiceCard key={s.id} service={s} />)}</div>
        <h3 className="mb-4 mt-10 font-display text-xl font-bold">More services</h3>
        <RateTable services={popular.slice(6)} caption={`More gas repair prices in ${a.name}`} />
        <Link href="/services" className="btn-line mt-6">See all {SERVICES.length} services</Link>
      </div></section>

      <section className="section bg-cream" data-section="Nearby areas"><div className="wrap grid grid-cols-1 gap-10 lg:grid-cols-2">
        <div>
          <h2 className="h2">Places we cover in {a.name}</h2>
          <p className="mt-3 text-lg leading-relaxed text-body">{a.about}</p>
          <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">{a.landmarks.map((l) => <li key={l} className="card flex items-center gap-2.5 px-4 py-3 font-medium"><MapPin className="h-4 w-4 shrink-0 text-flame" aria-hidden />{l}</li>)}</ul>
        </div>
        <div>
          <h2 className="h2 mb-4">Nearby areas</h2>
          <AreaLinks areas={nearby} narrow />
        </div>
      </div></section>

      <Homes area={a} homes={homes} />
      <HowItWorks />
      <OurPromise />
      <Reviews city={c.slug} area={a.slug} />
      <Brands />
      <WhoToCall city={c} place={a.name} />
      <FaqList title={`Gas repair in ${a.name}:`} accent="questions" faqs={[
        { q: `How soon can a technician reach ${a.name}?`, a: `Usually ${ARRIVAL} of confirming your booking. Traffic and the time of day can change this, and we will tell you on the call.` },
        { q: `How much is a gas stove check-up in ${a.name}?`, a: `₹${INSPECTION_FEE}, adjusted in your bill when you repair. Prices are the same in all areas of ${c.name}.` },
        { q: `Which parts of ${a.name} do you cover?`, a: `All of PIN code ${a.pincode}, including ${list(a.landmarks)}.` },
        ...(homes.length > 3 ? [{ q: `Do you come to apartments and gated communities in ${a.name}?`, a: `Yes, we come to every apartment, gated community, colony and independent house in ${a.name}. Some well-known ones are ${list(homes.slice(0, 5).map((h) => h.name))}. Please tell the security gate about the visit and send us your tower and flat number.` }] : []),
        { q: `I have piped gas in ${a.name}. Can you repair my stove?`, a: `Yes. We work on the stove, hob and pipe after the meter. The meter and supply line belong to ${c.png.name}, emergency number ${c.png.emergency}.` },
        { q: `Do you also cover areas around ${a.name}?`, a: `Yes, including ${list(nearby.slice(0, 4).map((n) => n.name))}.` },
        { q: "What should I do if I smell gas right now?", a: `Close the cylinder or main valve, open the windows, do not touch switches, step outside and call ${c.phone}. You can also call the LPG helpline 1906.` },
      ]} />
      <CtaBand afterFaq city={c.slug} title={`Need a technician in ${a.name}?`} />
      <JsonLd data={{ "@type": "Service", name: `Gas stove repair in ${a.name}`, serviceType: "Gas appliance repair", url: SITE.url + path, provider: { "@id": `${SITE.url}/locations/${c.slug}#branch` }, areaServed: { "@type": "Place", name: `${a.name}, ${c.name}`, address: { "@type": "PostalAddress", addressLocality: a.name, addressRegion: c.state, postalCode: a.pincode, addressCountry: "IN" } } }} />
    </>
  )
}
