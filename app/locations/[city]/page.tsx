import { notFound } from "next/navigation"
import { MapPin, Tags } from "lucide-react"
import { AREAS } from "@/data/areas"
import { INSPECTION_FEE, LABOUR_CAP, SERVICES, WARRANTY_MONTHS } from "@/data/catalog"
import { pageMeta } from "@/lib/seo"
import { CITIES, getCity, SITE } from "@/lib/site"
import { WhoToCall } from "../../_components/Answers"
import { Reviews } from "../../_components/Reviews"
import { AreaLinks } from "../../_components/AreaLinks"
import { Catalogue } from "../../_components/Catalogue"
import { Estimator } from "../../_components/Estimator"
import { LocationHero } from "../../_components/LocationHero"
import { CtaBand, HowItWorks, Promise as OurPromise } from "../../_components/Sections"
import { Crumbs, FaqList, Heading, JsonLd } from "../../_components/ui"

type Props = { params: Promise<{ city: string }> }

export const dynamicParams = false
export const generateStaticParams = () => CITIES.map((c) => ({ city: c.slug }))

export async function generateMetadata({ params }: Props) {
  const c = getCity((await params).city)
  return c ? pageMeta(`Gas Stove Repair in ${c.name} | Hob and Pipe Repair`, `Gas stove, hob and gas pipe repair at home in ${AREAS.filter((a) => a.city === c.slug).length} areas of ${c.name}. ${SERVICES.length} services with listed prices. Call ${c.phone}.`, `/locations/${c.slug}`) : {}
}

export default async function CityPage({ params }: Props) {
  const c = getCity((await params).city)
  if (!c) notFound()
  const areas = AREAS.filter((a) => a.city === c.slug)
  return (
    <>
      <LocationHero city={c} place={c.name} title="Gas stove and pipeline repair in" crumbs={<Crumbs items={[["Areas", "/locations"], [c.name, `/locations/${c.slug}`]]} />}>
        <p className="mt-3 text-lg text-body">Stove, hob and gas pipe repair at home across {areas.length} areas of {c.name}. Check the price first, then book.</p>
        <address className="mt-4 not-italic text-body"><strong className="block text-ink">{c.name} office</strong>{c.street}, {c.locality} {c.pin}</address>
      </LocationHero>
      <section className="section"><div className="wrap"><Heading icon={Tags} eyebrow="Services and prices" title="What we repair in" accent={c.name} /><Catalogue /></div></section>
      <section className="section bg-cream"><div className="wrap"><Heading icon={MapPin} eyebrow={`${areas.length} areas`} title="Areas we cover in" accent={c.name} /><AreaLinks areas={areas} /></div></section>
      <HowItWorks />
      <Estimator />
      <OurPromise />
      <Reviews city={c.slug} />
      <WhoToCall city={c} place={c.name} />
      <FaqList faqs={[
        { q: `What does a gas stove check-up cost in ${c.name}?`, a: `₹${INSPECTION_FEE}. It is adjusted in your bill when you go ahead with the repair.` },
        { q: `Which number should I call in ${c.name}?`, a: `Call or WhatsApp ${c.phone}.` },
        { q: `How much does gas stove repair cost in ${c.name}?`, a: `Minor repairs start at ₹309 and a small brass burner is ₹349, with labour extra up to ₹${LABOUR_CAP} per appliance. The price is agreed before work starts.` },
        { q: `Who supplies piped gas in ${c.name}?`, a: `${c.png.name} (${c.png.short}). Its emergency number is ${c.png.emergency}. We repair the stove, hob and pipe after the meter.` },
        { q: `Do you convert stoves from LPG to PNG in ${c.name}?`, a: "Yes. The jets are changed on each burner for ₹449, and labour is extra. Your piped gas connection must already be active." },
        { q: "My area is not listed. Can you still come?", a: "Often yes. Call or WhatsApp us with your pin code and we will confirm." },
        { q: "Is there a warranty?", a: `Yes, repairs carry a ${WARRANTY_MONTHS}-month warranty.` },
      ]} />
      <CtaBand afterFaq city={c.slug} title={`Need a technician in ${c.name}?`} />
      <JsonLd data={{ "@type": "Service", name: `Gas stove repair in ${c.name}`, serviceType: "Gas appliance repair", url: `${SITE.url}/locations/${c.slug}`, provider: { "@id": `${SITE.url}/locations/${c.slug}#branch` }, areaServed: { "@type": "City", name: c.name } }} />
    </>
  )
}
