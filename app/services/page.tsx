import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, LayoutGrid } from "lucide-react"
import { CATEGORIES, LABOUR_CAP, SERVICES } from "@/data/catalog"
import { categoryFrom, imageSrc, priceLabel, servicePath, servicesIn } from "@/lib/catalog"
import { pageMeta } from "@/lib/seo"
import { CtaBand, HowItWorks } from "../_components/Sections"
import { Crumbs, Eyebrow } from "../_components/ui"
import { ServiceIcon } from "../_components/icons"

export const metadata = pageMeta("Gas Repair Services and Prices | Gas Repair Wale", `All ${SERVICES.length} services with prices: gas stove, hob and pipeline repair, chimney and gas geyser repair, leak checks and commercial kitchens.`, "/services")

export default function ServicesPage() {
  return (
    <>
      <div className="border-b border-line bg-cream"><div className="wrap py-8 sm:py-12">
        <Crumbs items={[["Services", "/services"]]} />
        <Eyebrow icon={LayoutGrid}>{SERVICES.length} services in {CATEGORIES.length} groups</Eyebrow>
        <h1 className="h1">All gas <span className="text-flame">repair services</span></h1>
        <p className="mt-4 max-w-2xl text-lg text-body">Open a service to see its options and prices. Labour for parts and minor repairs is extra, up to ₹{LABOUR_CAP} per appliance. Other work is quoted in writing after the visit.</p>
        <nav aria-label="Service groups" className="mt-7 flex flex-wrap gap-2">{CATEGORIES.map((c, i) => <a key={c.slug} href={`#${c.slug}`} className="chip"><ServiceIcon id={c.slug} className="h-4 w-4 text-flame" />{c.short}</a>)}</nav>
      </div></div>
      {CATEGORIES.map((c, i) => (
        <section key={c.slug} id={c.slug} className={`section ${i % 2 ? "bg-cream" : ""}`} data-section={c.name}>
          <div className="wrap grid grid-cols-1 gap-8 lg:grid-cols-[1fr_2.1fr] lg:gap-12">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <div className="relative aspect-[16/9] overflow-hidden rounded-3xl lg:aspect-[4/3]"><Image src={imageSrc(c.image)} alt={c.name} fill priority={i === 0} sizes="(max-width: 1024px) 100vw, 380px" className="object-cover" /></div>
              <h2 className="mt-5 font-display text-2xl font-extrabold leading-tight sm:text-3xl">{c.name}</h2>
              <p className="mt-2 text-body">{c.intro}</p>
              <Link href={`/services/${c.slug}`} className="btn-ink mt-5">{categoryFrom(c.slug)}, see all<ArrowUpRight className="h-4 w-4" aria-hidden /></Link>
            </div>
            <ul className="grid grid-cols-1 content-start gap-3 sm:grid-cols-2">
              {servicesIn(c.slug).map((s) => (
                <li key={s.id}><Link href={servicePath(s)} className="card group flex h-full gap-4 p-5 transition-all hover:-translate-y-0.5 hover:border-flame hover:shadow-lift">
                  <span className="tile !h-12 !w-12"><ServiceIcon id={s.id} className="h-6 w-6" /></span>
                  <span className="min-w-0 flex-1"><span className="block font-display text-lg font-bold leading-snug group-hover:text-flame">{s.name}</span><span className="mt-1 block text-sm text-body">{s.points[0]}</span><strong className="mt-2 block">{priceLabel(s)}</strong></span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-body group-hover:text-flame" aria-hidden />
                </Link></li>
              ))}
            </ul>
          </div>
        </section>
      ))}
      <HowItWorks />
      <CtaBand />
    </>
  )
}
