import Image from "next/image"
import Link from "next/link"
import { ArrowRight, ArrowUpRight, CheckCircle2, Flame, LayoutGrid, MapPin, Spline, Tags } from "lucide-react"
import { AREAS } from "@/data/areas"
import { BRANDS } from "@/data/answers"
import { ARRIVAL, CATEGORIES, INSPECTION_FEE, LABOUR_CAP, SERVICES, WARRANTY_MONTHS, type Faq } from "@/data/catalog"
import { categoryFrom, imageSrc, servicesIn } from "@/lib/catalog"
import { GUIDES } from "@/data/guides"
import { pageMeta } from "@/lib/seo"
import { CITIES, SITE } from "@/lib/site"
import { Brands, Guides, QuickAnswer } from "./_components/Answers"
import { Reviews } from "./_components/Reviews"
import { BookButton } from "./_components/BookButton"
import { BookingCard } from "./_components/BookingCard"
import { Catalogue } from "./_components/Catalogue"
import { ContactLink } from "./_components/ContactLink"
import { Estimator } from "./_components/Estimator"
import { CtaBand, HowItWorks, Problems, Promise as OurPromise, TrustChips } from "./_components/Sections"
import { Eyebrow, FaqList, Heading } from "./_components/ui"
import { ServiceIcon } from "./_components/icons"

export const metadata = pageMeta(
  "Gas Stove Repair in Pune, Mumbai & Hyderabad | Gas Repair Wale",
  "Gas stove, hob and gas pipeline repair at home in Pune, Mumbai and Hyderabad. See the price before you book. ₹149 visit fee adjusted in the bill.",
  "/",
)

const FAQS: Faq[] = [
  { q: "How much does gas stove repair cost?", a: `The visit is ₹${INSPECTION_FEE} and is adjusted in your bill if you repair. Minor repairs start at ₹309 and a small brass burner is ₹349. Labour for part changes and minor repairs is extra, up to ₹${LABOUR_CAP} per appliance.` },
  { q: "Do you repair gas pipelines too?", a: `Yes. We repair leaking joints, bent or drilled copper pipe and stuck valves, and we install new lines. The visit is ₹${INSPECTION_FEE}. You get the repair price after the leak test.` },
  { q: "Which stove and hob brands do you repair?", a: `${[...new Set(BRANDS.slice(0, 2).flatMap(([, names]) => names))].join(", ")} and all other brands. We are independent, so call the brand first if your stove is still under its warranty.` },
  { q: "How soon can a technician come?", a: `You can ask for a visit today or up to 30 days ahead. Pick the day and time in the form, and our team calls you to confirm it. For a visit right away, we usually reach you ${ARRIVAL} of confirming.` },
  { q: "Do I have to pay in advance?", a: "No. You pay after the work is done, by cash or UPI." },
  { q: "What should I do if I smell gas?", a: "Close the cylinder or main valve, put out flames, open doors and windows and do not touch electrical switches. Go outside and call us. For an LPG emergency you can also call 1906." },
  { q: "Do repairs come with a warranty?", a: `Yes. Repairs carry a ${WARRANTY_MONTHS}-month warranty. If the same problem returns, we visit again. New pipelines carry the same warranty.` },
  { q: "What happens to my phone number?", a: "It goes to our booking team so they can confirm your visit. We do not sell it, and you can ask us to delete it." },
]

export default function HomePage() {
  return (
    <>
      <section className="border-b border-line bg-cream">
        <div className="wrap grid grid-cols-1 gap-10 py-9 sm:py-14 lg:grid-cols-[1.05fr_1fr] lg:items-start lg:gap-14">
          <div data-section="Hero">
            <p className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-line bg-white py-1.5 pl-1.5 pr-4 text-sm font-semibold"><span className="grid h-7 w-7 place-items-center rounded-full bg-flame text-white"><Flame className="h-4 w-4" aria-hidden /></span>Repairing gas stoves since {SITE.since}</p>
            <h1 className="h1">Gas stove, hob and pipeline repair <span className="text-flame">at your home</span></h1>
            <p className="mb-6 mt-5 max-w-xl text-lg leading-relaxed text-body">Pick the problem, see the price, book a visit. Our technicians cover {AREAS.length} areas in Pune, Mumbai and Hyderabad.</p>
            <TrustChips />
            <div className="relative mt-6 hidden overflow-hidden rounded-3xl lg:block">
              <Image src={imageSrc("hero-technician")} alt="Technician repairing a gas stove burner in a home kitchen" width={1200} height={796} priority sizes="(max-width: 1024px) 1px, 620px" className="aspect-[2/1] w-full object-cover" />
              <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-3 rounded-2xl bg-ink/90 p-3 pl-4 text-sm text-white backdrop-blur">
                <span><strong className="block">Gas smell or a leak?</strong><span className="text-white/75">Close the valve and call now</span></span>
                <span className="flex gap-2">{[CITIES[0], CITIES[2]].map((c) => <ContactLink key={c.slug} type="call" city={c.slug} className="btn bg-white !px-4 text-ink hover:bg-cream">{c.slug === "pune" ? "Pune, Mumbai" : c.name}</ContactLink>)}</span>
              </div>
            </div>
          </div>
          <BookingCard />
        </div>
      </section>

      <QuickAnswer id="home" />

      <section className="border-b border-line bg-white" data-section="Category strip">
        <ul className="wrap grid grid-cols-2 gap-3 py-8 lg:grid-cols-4">
          {CATEGORIES.map((c) => (
            <li key={c.slug}><Link href={`/services/${c.slug}`} className="group flex h-full items-center gap-3 rounded-2xl border border-transparent p-2.5 max-[380px]:flex-col max-[380px]:items-start transition-colors hover:border-line hover:bg-cream"><span className="tile !h-12 !w-12"><ServiceIcon id={c.slug} className="h-6 w-6" /></span><span><span className="block font-bold leading-tight">{c.short}</span><span className="text-sm text-body">{categoryFrom(c.slug)}</span></span></Link></li>
          ))}
          <li><Link href="/pricing" className="group flex h-full items-center gap-3 rounded-2xl border border-transparent p-2.5 max-[380px]:flex-col max-[380px]:items-start transition-colors hover:border-line hover:bg-cream"><span className="tile !h-12 !w-12"><Tags className="h-6 w-6" aria-hidden /></span><span><span className="block font-bold leading-tight">Price list</span><span className="text-sm text-body">All {SERVICES.length} services</span></span></Link></li>
        </ul>
      </section>

      <Problems />

      <section className="section" id="services">
        <div className="wrap">
          <Heading icon={Tags} eyebrow="Services and prices" title="Every repair," accent="with its price">Open &ldquo;View details&rdquo; to pick options and see your total.</Heading>
          <Catalogue />
          <Link href="/pricing" className="btn-line mt-9">See the full price list<ArrowRight className="h-4 w-4" aria-hidden /></Link>
        </div>
      </section>

      <section className="section bg-ink text-white" data-section="Pipeline section">
        <div className="wrap grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <Eyebrow icon={Spline} light>Gas pipeline repair</Eyebrow>
            <h2 className="h2">Leaking joint or damaged gas pipe? <span className="text-flame-soft">We repair the line</span></h2>
            <p className="mt-4 text-lg text-white/75">The technician tests every joint, shows you the exact spot and quotes before starting. The line is pressure tested before gas is turned back on.</p>
            <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {["Leak at a joint or bend", "Bent, cut or drilled copper pipe", "Valve leaking or stuck", "Low pressure on all burners", "Old rubber hose replacement", "New copper line and shifting"].map((t) => <li key={t} className="flex gap-2.5"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-flame-soft" aria-hidden />{t}</li>)}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <BookButton service="gas-pipeline-installation/gas-pipeline-repair">Book pipeline repair, ₹{INSPECTION_FEE} visit</BookButton>
              <Link href="/services/gas-pipeline-installation" className="btn border border-white/30 hover:border-white">All pipeline services</Link>
            </div>
          </div>
          <div className="relative aspect-[5/4] overflow-hidden rounded-3xl"><Image src={imageSrc("copper-gas-pipeline")} alt="Copper gas pipe with a yellow valve running along a kitchen wall to a gas stove" fill sizes="(max-width: 1024px) 100vw, 580px" className="object-cover" /></div>
        </div>
      </section>

      <HowItWorks />

      <section className="section bg-cream" data-section="Browse by type">
        <div className="wrap">
          <Heading icon={LayoutGrid} eyebrow="Browse by type" title="What needs" accent="fixing?" />
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CATEGORIES.map((c) => (
              <Link key={c.slug} href={`/services/${c.slug}`} className="rise group overflow-hidden rounded-3xl border border-line bg-white transition-shadow hover:shadow-lift">
                <span className="relative block aspect-[16/10] overflow-hidden"><Image src={imageSrc(c.image)} alt="" fill sizes="(max-width: 640px) 100vw, 600px" className="object-cover transition-transform duration-500 group-hover:scale-105" /><span className="absolute left-4 top-4 grid h-12 w-12 place-items-center rounded-2xl bg-white text-flame shadow-card"><ServiceIcon id={c.slug} className="h-6 w-6" /></span></span>
                <span className="flex items-center justify-between gap-3 p-5">
                  <span><span className="block font-display text-lg font-bold leading-snug group-hover:text-flame">{c.name}</span><span className="mt-1 block text-body">{servicesIn(c.slug).length} services. {categoryFrom(c.slug)}</span></span>
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-line transition-colors group-hover:border-flame group-hover:bg-flame group-hover:text-white"><ArrowUpRight className="h-5 w-5" aria-hidden /></span>
                </span>
              </Link>
            ))}
            <div className="flex flex-col justify-between gap-6 rounded-3xl bg-ink p-6 text-white">
              <div><h3 className="font-display text-xl font-bold leading-snug">Not in this list?</h3><p className="mt-2 text-white/75">Tell us what is wrong. The technician finds the fault and gives you a price first.</p></div>
              <BookButton className="btn w-full bg-white text-ink hover:bg-cream">Book a visit</BookButton>
            </div>
          </div>
        </div>
      </section>

      <Estimator />
      <OurPromise />
      <Reviews />
      <Brands />
      <Guides guides={GUIDES} />

      <section className="section border-t border-line" data-section="Areas">
        <div className="wrap">
          <Heading icon={MapPin} eyebrow={`${AREAS.length} areas in 3 cities`} title="Find us" accent="near you" />
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
            {CITIES.map((c) => {
              const areas = AREAS.filter((a) => a.city === c.slug)
              return (
                <div key={c.slug} className="flex flex-col rounded-3xl border border-line bg-white p-6 shadow-card">
                  <div className="flex items-center justify-between"><h3 className="font-display text-2xl font-bold">{c.name}</h3><span className="rounded-full bg-flame-tint px-3 py-1 text-sm font-semibold text-flame-dark">{areas.length} areas</span></div>
                  <ul className="mb-5 mt-4 flex flex-1 flex-wrap content-start gap-2">
                    {areas.slice(0, 9).map((a) => <li key={a.slug}><Link href={`/locations/${c.slug}/${a.slug}`} className="chip !px-3.5">{a.name}</Link></li>)}
                  </ul>
                  <div className="flex items-center justify-between border-t border-line pt-4"><Link href={`/locations/${c.slug}`} className="link inline-flex min-h-10 items-center">All areas</Link><ContactLink type="call" city={c.slug} className="flex min-h-10 items-center gap-2 font-bold hover:text-flame">{c.phone}</ContactLink></div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <FaqList faqs={FAQS} />
      <CtaBand afterFaq />
    </>
  )
}
