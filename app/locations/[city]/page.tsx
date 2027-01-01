import { notFound } from "next/navigation"
import { Clock, MapPin, Tags } from "lucide-react"
import { AREAS } from "@/data/areas"
import { ARRIVAL, INSPECTION_FEE, LABOUR_CAP, SERVICES, WARRANTY_MONTHS } from "@/data/catalog"
import { pageMeta } from "@/lib/seo"
import { CITIES, getCity, officeText, SITE } from "@/lib/site"
import { QuickAnswer, WhoToCall } from "../../_components/Answers"
import { Reviews } from "../../_components/Reviews"
import { AreaLinks } from "../../_components/AreaLinks"
import { Catalogue } from "../../_components/Catalogue"
import { Estimator } from "../../_components/Estimator"
import { LocationHero } from "../../_components/LocationHero"
import { CtaBand, HowItWorks, Problems, Promise as OurPromise } from "../../_components/Sections"
import { Crumbs, FaqList, Heading, JsonLd } from "../../_components/ui"

type Props = { params: Promise<{ city: string }> }

export const dynamicParams = false
export const generateStaticParams = () => CITIES.map((c) => ({ city: c.slug }))

export async function generateMetadata({ params }: Props) {
  const c = getCity((await params).city)
  return c ? pageMeta(`Gas Stove Repair in ${c.name} | Gas Service Near You`, `Gas stove repair in ${c.name} at your home, hob and gas pipe too. ₹${INSPECTION_FEE} visit, adjusted in the bill. 8 am to 8 pm, every day. Call ${c.phone}.`, `/locations/${c.slug}`) : {}
}

export default async function CityPage({ params }: Props) {
  const c = getCity((await params).city)
  if (!c) notFound()
  const areas = AREAS.filter((a) => a.city === c.slug)
  return (
    <>
      <LocationHero city={c} place={c.name} title="Gas stove repair in" crumbs={<Crumbs items={[["Areas", "/locations"], [c.name, `/locations/${c.slug}`]]} />}>
        <p className="mt-3 text-lg text-body">Need gas repair or a gas mechanic near you? Our technician comes to your home in {areas.length} areas of {c.name} and repairs your gas stove, hob or gas pipe. Check the price first, then book.</p>
        <p className="mt-4 flex items-center gap-2 font-semibold"><Clock className="h-5 w-5 shrink-0 text-flame" aria-hidden />{SITE.hours.text}. Usual arrival: {ARRIVAL} of confirming</p>
        <address className="mt-3 not-italic text-body">{c.office && <strong className="block text-ink">{c.name} office</strong>}{officeText(c)}</address>
      </LocationHero>
      <QuickAnswer item={{ q: `How do I book gas stove repair in ${c.name}?`, a: `Call or WhatsApp ${c.phone}, or fill the form on this page. A technician usually reaches you ${ARRIVAL} of confirming, any day from 8 am to 8 pm. The visit costs ₹${INSPECTION_FEE}, adjusted in your bill if you repair. Minor repairs start at ₹309 and a small brass burner is ₹349, with labour extra up to ₹${LABOUR_CAP} per appliance.` }} />
      <Problems className="bg-white" />
      <section className="section bg-cream"><div className="wrap"><Heading icon={Tags} eyebrow="Services and prices" title="Gas repair services in" accent={c.name} /><Catalogue /></div></section>
      <section className="section"><div className="wrap"><Heading icon={MapPin} eyebrow={`${areas.length} areas`} title="Areas we cover in" accent={c.name} /><AreaLinks areas={areas} /></div></section>
      <div className="bg-cream"><HowItWorks /></div>
      <Estimator />
      <OurPromise />
      <Reviews city={c.slug} />
      <WhoToCall city={c} place={c.name} />
      <FaqList faqs={[
        { q: `Is there a gas repair service near me in ${c.name}?`, a: `Yes. We cover ${areas.length} areas of ${c.name}, including ${new Intl.ListFormat("en-GB").format(areas.slice(0, 5).map((a) => a.name))}. A technician usually reaches you ${ARRIVAL} of confirming.` },
        { q: "Do you repair or refill gas cylinders?", a: "No. Cylinders are handled by your gas agency. We repair what connects to it: the regulator, gas pipe, stove and hob. If a cylinder is leaking, close it, move outside and call 1906." },
        { q: `What does a gas stove check-up cost in ${c.name}?`, a: `₹${INSPECTION_FEE}. It is adjusted in your bill when you go ahead with the repair.` },
        { q: `Which number should I call in ${c.name}?`, a: `Call or WhatsApp ${c.phone}.` },
        { q: `How much does gas stove repair cost in ${c.name}?`, a: `Minor repairs start at ₹309 and a small brass burner is ₹349, with labour extra up to ₹${LABOUR_CAP} per appliance. The price is agreed before work starts.` },
        { q: `Who supplies piped gas in ${c.name}?`, a: `${c.png.name} (${c.png.short}). Its emergency number is ${c.png.emergency}. We repair the stove, hob and pipe after the meter.` },
        { q: `Do you convert stoves from LPG to PNG in ${c.name}?`, a: "Yes. The jets are changed on each burner for ₹449, and labour is extra. Your piped gas connection must already be active." },
        { q: `Are you open on Sunday in ${c.name}?`, a: `Yes. We visit homes in ${c.name} every day, Sunday included, from 8 am to 8 pm.` },
        { q: "My area is not listed. Can you still come?", a: "Often yes. Call or WhatsApp us with your pin code and we will confirm." },
        { q: "Is there a warranty?", a: `Yes, repairs carry a ${WARRANTY_MONTHS}-month warranty.` },
      ]} />
      <CtaBand afterFaq city={c.slug} title={`Need a technician in ${c.name}?`} />
      <JsonLd data={{ "@type": "Service", name: `Gas repair in ${c.name}`, serviceType: "Gas appliance repair", url: `${SITE.url}/locations/${c.slug}`, provider: { "@id": `${SITE.url}/locations/${c.slug}#branch` }, areaServed: { "@type": "City", name: c.name } }} />
    </>
  )
}
