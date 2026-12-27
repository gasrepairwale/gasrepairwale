import Link from "next/link"
import { notFound } from "next/navigation"
import { AlertTriangle, ArrowRight, BookOpen } from "lucide-react"
import { GUIDES, GUIDES_UPDATED } from "@/data/guides"
import { getService, priceLabel, servicePath } from "@/lib/catalog"
import { shareImage } from "@/lib/pages"
import { pageMeta } from "@/lib/seo"
import { SITE } from "@/lib/site"
import { GuideCards } from "../../_components/Answers"
import { BookButton } from "../../_components/BookButton"
import { ServiceIcon } from "../../_components/icons"
import { CtaBand } from "../../_components/Sections"
import { Crumbs, Eyebrow, FaqList, JsonLd } from "../../_components/ui"

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export const generateStaticParams = () => GUIDES.map((g) => ({ slug: g.slug }))

export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  const g = GUIDES.find((x) => x.slug === slug)
  return g ? pageMeta(g.title, g.description, `/guides/${g.slug}`) : {}
}

export default async function GuidePage({ params }: Props) {
  const { slug } = await params
  const g = GUIDES.find((x) => x.slug === slug)
  if (!g) notFound()
  const path = `/guides/${g.slug}`
  const services = g.services.flatMap((key) => getService(...(key.split("/") as [string, string])) ?? [])
  const at = GUIDES.indexOf(g)
  const next = [...GUIDES.slice(at + 1), ...GUIDES.slice(0, at)].slice(0, 3)
  const updated = new Date(GUIDES_UPDATED).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })

  return (
    <>
      <article>
        <header className="border-b border-line bg-cream"><div className="wrap py-8 sm:py-12">
          <Crumbs items={[["Guides", "/guides"], [g.question, path]]} />
          <Eyebrow icon={BookOpen}>Guide</Eyebrow>
          <h1 className="h1 max-w-4xl">{g.question}</h1>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed">{g.answer}</p>
          <p className="mt-4 text-sm text-body">By the <Link href="/about" className="font-semibold text-ink underline">Gas Repair Wale</Link> team. Updated {updated}.</p>
        </div></header>

        <div className="wrap grid grid-cols-1 gap-12 py-12 sm:py-16 lg:grid-cols-[1fr_22rem] lg:gap-14">
          <div className="min-w-0 space-y-12">
            <section data-section="Guide table">
              <h2 className="h2 mb-5">{g.table.title}</h2>
              <div className="card overflow-x-auto shadow-card">
                <table className="w-full text-left max-sm:text-sm">
                  <thead className="bg-ink text-sm text-white"><tr>{g.table.head.map((h) => <th key={h} className="px-3 py-3.5 align-top font-semibold sm:px-5">{h || <span className="sr-only">Point</span>}</th>)}</tr></thead>
                  <tbody className="divide-y divide-line">{g.table.rows.map((r) => <tr key={r[0]}>{r.map((c, i) => i ? <td key={i} className="px-3 py-3.5 align-top text-body sm:px-5">{c}</td> : <th key={i} scope="row" className="px-3 py-3.5 align-top font-semibold sm:px-5">{c}</th>)}</tr>)}</tbody>
                </table>
              </div>
            </section>
            <section data-section="Guide steps">
              <h2 className="h2 mb-5">{g.steps.title}</h2>
              <ol className="space-y-3">{g.steps.items.map((s, i) => <li key={s} className="card flex items-start gap-4 p-4 sm:p-5"><span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-ink font-display font-bold text-white" aria-hidden>{i + 1}</span><span className="pt-1.5">{s}</span></li>)}</ol>
            </section>
            {g.more.map((m) => <section key={m.title}><h2 className="font-display text-2xl font-bold">{m.title}</h2><p className="mt-3 text-lg leading-relaxed text-body">{m.text}</p></section>)}
          </div>
          <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start" data-section="Guide side">
            <div className="card p-6 shadow-card">
              <h2 className="h3">Services for this problem</h2>
              <ul className="mt-4 divide-y divide-line">
                {services.map((s) => <li key={s.id}><Link href={servicePath(s)} className="group flex items-center gap-3 py-3"><span className="tile"><ServiceIcon id={s.id} /></span><span className="flex-1"><span className="block font-semibold leading-snug group-hover:text-flame">{s.name}</span><span className="text-sm text-body">{priceLabel(s)}</span></span><ArrowRight className="h-4 w-4 text-flame" aria-hidden /></Link></li>)}
              </ul>
              <BookButton className="btn-flame mt-4 w-full">Book a visit</BookButton>
            </div>
            <p className="flex gap-3 rounded-2xl bg-flame-tint p-4 text-sm"><AlertTriangle className="h-5 w-5 shrink-0 text-flame" aria-hidden /><span>Smell gas now? Close the valve, open the windows, go outside and call. <Link href="/guides/gas-smell-at-home" className="font-semibold underline">What to do</Link></span></p>
          </aside>
        </div>
      </article>
      <FaqList faqs={g.faqs} title="More" />
      <section className="section" data-section="More guides"><div className="wrap"><h2 className="h2 mb-8">Other guides</h2><GuideCards guides={next} /></div></section>
      <CtaBand />
      <JsonLd data={{ "@type": "Article", headline: g.question, description: g.description, url: SITE.url + path, mainEntityOfPage: SITE.url + path, image: SITE.url + shareImage(path), datePublished: GUIDES_UPDATED, dateModified: GUIDES_UPDATED, inLanguage: "en-IN", author: { "@id": `${SITE.url}/#org` }, publisher: { "@id": `${SITE.url}/#org` } }} />
    </>
  )
}
