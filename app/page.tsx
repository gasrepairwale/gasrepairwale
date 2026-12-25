import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Check } from "lucide-react"
import { AREAS } from "@/data/areas"
import { CATEGORIES, INSPECTION_FEE, LABOUR_CAP, WARRANTY_DAYS, type Faq } from "@/data/catalog"
import { categoryFrom, imageSrc, servicesIn } from "@/lib/catalog"
import { pageMeta } from "@/lib/seo"
import { CITIES } from "@/lib/site"
import { BookingForm } from "./_components/BookingForm"
import { Catalogue } from "./_components/Catalogue"
import { HowItWorks } from "./_components/Sections"
import { FaqList, Heading } from "./_components/ui"

export const metadata = pageMeta(
  "Gas Stove Repair in Pune, Mumbai & Hyderabad | Gas Repair Wale",
  "Gas stove and hob repair at home in Pune, Mumbai and Hyderabad. See the price of every repair and part before you book. ₹149 visit fee adjusted in the bill.",
  "/",
)

const FAQS: Faq[] = [
  { q: "How much does gas stove repair cost?", a: `The visit is ₹${INSPECTION_FEE} and is adjusted in your bill if you repair. Minor repairs start at ₹309 and a small brass burner is ₹209. Labour for part changes and minor repairs is extra, up to ₹${LABOUR_CAP} per appliance.` },
  { q: "Do I have to pay in advance?", a: "No. You pay after the work is done, by cash or UPI." },
  { q: "What should I do if I smell gas?", a: "Close the cylinder or main valve, put out flames, open doors and windows and do not touch electrical switches. Go outside and call us. For an LPG emergency you can also call 1906." },
  { q: "Do repairs come with a warranty?", a: `Yes. Repairs carry a ${WARRANTY_DAYS}-day warranty. If the same problem returns, we visit again. New pipeline installations carry a 1-year warranty.` },
  { q: "I do not know what is wrong. What should I book?", a: "Book a gas stove check-up or a hob check-up. The technician finds the fault and quotes from the price list before starting." },
]

export default function HomePage() {
  return (
    <>
      <section className="bg-cream">
        <div className="wrap grid gap-8 py-8 sm:py-12 lg:grid-cols-[1.1fr_1fr] lg:items-start lg:gap-12">
          <div>
            <h1 className="h1">Gas stove and hob repair <span className="text-flame">at your home</span></h1>
            <p className="mt-4 max-w-xl text-lg text-body">Pick the problem, see the price, book a visit. We serve {AREAS.length} areas in Pune, Mumbai and Hyderabad.</p>
            <ul className="mt-5 grid gap-2 font-semibold sm:grid-cols-2">
              {["Price list you can check first", `₹${INSPECTION_FEE} visit, adjusted in the bill`, `${WARRANTY_DAYS}-day repair warranty`, "Pay after the work is done"].map((t) => (
                <li key={t} className="flex items-center gap-2"><Check className="h-5 w-5 shrink-0 text-leaf" aria-hidden />{t}</li>
              ))}
            </ul>
            <div className="relative mt-7 hidden aspect-[16/9] overflow-hidden rounded-2xl lg:block">
              <Image src={imageSrc("hero")} alt="Technician repairing a gas stove burner in a home kitchen" fill priority sizes="(max-width: 1024px) 1px, 560px" className="object-cover" />
            </div>
          </div>
          <div className="card relative p-5 shadow-card sm:p-7">
            <h2 className="mb-4 text-xl font-extrabold">Book a visit</h2>
            <BookingForm />
          </div>
        </div>
      </section>

      <section className="section" id="services">
        <div className="wrap">
          <Heading title="Services and prices">Open &ldquo;View details&rdquo; to see every option with its price.</Heading>
          <Catalogue />
          <Link href="/pricing" className="btn-line mt-8">See the full price list</Link>
        </div>
      </section>

      <section className="section bg-cream">
        <div className="wrap">
          <Heading title="Browse by type" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CATEGORIES.map((c) => (
              <Link key={c.slug} href={`/services/${c.slug}`} className="card group flex items-center gap-4 p-3 hover:shadow-card">
                <span className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl"><Image src={imageSrc(c.image)} alt="" fill sizes="80px" className="object-cover" /></span>
                <span className="min-w-0 flex-1">
                  <span className="block font-bold leading-snug group-hover:text-flame">{c.name}</span>
                  <span className="mt-0.5 block text-sm text-body">{servicesIn(c.slug).length} services. {categoryFrom(c.slug)}</span>
                </span>
                <ArrowRight className="mr-1 h-5 w-5 shrink-0 text-flame" aria-hidden />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <HowItWorks />

      <section className="section bg-ink text-white">
        <div className="wrap grid items-center gap-8 lg:grid-cols-2">
          <div>
            <h2 className="h2">A yellow flame wastes gas</h2>
            <p className="mt-3 text-lg text-white/80">Yellow or orange flame and black vessels mean the burner is not getting enough air. Cleaning often fixes it. If a part is worn, you see its price before we change it.</p>
            <Link href="/services/burner-descaling/gas-stove-steam-cleaning" className="btn mt-5 bg-white text-ink hover:bg-cream">See steam cleaning prices</Link>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[["stove-dirty", "Needs cleaning", "Gas burner with yellow flame and grease"], ["clean-flame", "Healthy flame", "Clean brass burner with blue flame"]].map(([img, label, alt]) => (
              <figure key={img}><div className="relative aspect-square overflow-hidden rounded-2xl"><Image src={imageSrc(img)} alt={alt} fill sizes="(max-width: 1024px) 50vw, 270px" className="object-cover" /></div><figcaption className="mt-2 text-center font-semibold">{label}</figcaption></figure>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Heading title="Areas we serve" />
          <div className="grid gap-4 md:grid-cols-3">
            {CITIES.map((c) => {
              const areas = AREAS.filter((a) => a.city === c.slug)
              return (
                <div key={c.slug} className="card p-5">
                  <h3 className="text-xl font-extrabold">{c.name}</h3>
                  <ul className="mt-3 flex flex-wrap gap-2 text-sm">
                    {areas.slice(0, 8).map((a) => <li key={a.slug}><Link href={`/locations/${c.slug}/${a.slug}`} className="inline-flex min-h-9 items-center rounded-full border border-line px-3 hover:border-ink">{a.name}</Link></li>)}
                  </ul>
                  <Link href={`/locations/${c.slug}`} className="link mt-4 inline-block">All {areas.length} areas in {c.name}</Link>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <FaqList faqs={FAQS} />
    </>
  )
}
