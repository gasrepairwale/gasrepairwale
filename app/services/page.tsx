import Image from "next/image"
import Link from "next/link"
import { CATEGORIES, LABOUR_CAP, SERVICES } from "@/data/catalog"
import { categoryFrom, imageSrc, rangeLabel, servicePath, servicesIn } from "@/lib/catalog"
import { pageMeta } from "@/lib/seo"
import { Crumbs } from "../_components/ui"
import { HowItWorks } from "../_components/Sections"

export const metadata = pageMeta("Gas Repair Services and Prices | Gas Repair Wale", `All ${SERVICES.length} gas repair services with prices: stove and hob repair, steam cleaning, gas pipes, leak checks and commercial kitchens.`, "/services")

export default function ServicesPage() {
  return (
    <>
      <div className="bg-cream"><div className="wrap py-8 sm:py-12">
        <Crumbs items={[["Services", "/services"]]} />
        <h1 className="h1">All gas repair services</h1>
        <p className="mt-3 max-w-2xl text-lg text-body">{SERVICES.length} services in {CATEGORIES.length} groups. Open one to see every option and its price. Labour for parts and minor repairs is extra, up to ₹{LABOUR_CAP} per appliance.</p>
      </div></div>
      <section className="section"><div className="wrap grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {CATEGORIES.map((c) => (
          <section key={c.slug} className="card flex flex-col overflow-hidden">
            <div className="relative aspect-[16/9]"><Image src={imageSrc(c.image)} alt="" fill sizes="(max-width: 768px) 100vw, 360px" className="object-cover" /></div>
            <div className="flex flex-1 flex-col p-5">
              <h2 className="text-xl font-extrabold"><Link href={`/services/${c.slug}`} className="hover:text-flame">{c.name}</Link></h2>
              <ul className="my-4 flex-1 divide-y divide-line border-y border-line">
                {servicesIn(c.slug).map((s) => (
                  <li key={s.id}><Link href={servicePath(s)} className="flex min-h-11 items-center justify-between gap-3 py-2 hover:text-flame"><span>{s.name}</span><span className="shrink-0 text-right text-sm font-bold">{rangeLabel(s)}</span></Link></li>
                ))}
              </ul>
              <Link href={`/services/${c.slug}`} className="btn-line">{categoryFrom(c.slug)}, see details</Link>
            </div>
          </section>
        ))}
      </div></section>
      <HowItWorks />
    </>
  )
}
