import Link from "next/link"
import { ChevronDown, ChevronRight, CircleHelp, type LucideIcon } from "lucide-react"
import type { ReactNode } from "react"
import type { Faq } from "@/data/catalog"
import { SITE } from "@/lib/site"

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c") }} />
}

/** Visible breadcrumb plus its schema. The last item is the current page. */
export function Crumbs({ items }: { items: [string, string][] }) {
  const all: [string, string][] = [["Home", "/"], ...items]
  return (
    <nav aria-label="Breadcrumb" className="mb-6" data-section="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-1 text-sm text-body">
        {all.map(([name, href], i) => (
          <li key={href} className="flex items-center gap-1">
            {i > 0 && <ChevronRight className="h-3.5 w-3.5" aria-hidden />}
            {i < all.length - 1 ? <Link href={href} className="hover:text-ink hover:underline">{name}</Link> : <span aria-current="page" className="font-semibold text-ink">{name}</span>}
          </li>
        ))}
      </ol>
      <JsonLd data={{ "@type": "BreadcrumbList", itemListElement: all.map(([name, href], i) => ({ "@type": "ListItem", position: i + 1, name, item: SITE.url + (href === "/" ? "" : href) })) }} />
    </nav>
  )
}

export function Eyebrow({ icon: Icon, children, light }: { icon: LucideIcon; children: ReactNode; light?: boolean }) {
  return <p className={`eyebrow ${light ? "!text-flame-soft" : ""}`}><Icon className="h-4 w-4" aria-hidden />{children}</p>
}

/** Section heading: small label, title with an accent part, optional intro. */
export function Heading({ icon, eyebrow, title, accent, light, children }: { icon?: LucideIcon; eyebrow?: string; title: string; accent?: string; light?: boolean; children?: ReactNode }) {
  return (
    <div className="mb-8 max-w-2xl sm:mb-10">
      {icon && eyebrow && <Eyebrow icon={icon} light={light}>{eyebrow}</Eyebrow>}
      <h2 className="h2">{title}{accent && <> <span className={light ? "text-flame-soft" : "text-flame"}>{accent}</span></>}</h2>
      {children && <p className={`mt-3 text-lg ${light ? "text-white/75" : "text-body"}`}>{children}</p>}
    </div>
  )
}

export function FaqList({ faqs, title = "Common", accent = "questions" }: { faqs: Faq[]; title?: string; accent?: string }) {
  return (
    <section className="section bg-cream" data-section="FAQ">
      <div className="wrap grid grid-cols-1 gap-8 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Heading icon={CircleHelp} eyebrow="Before you book" title={title} accent={accent}>Still not sure? Call us and describe the problem.</Heading>
        </div>
        <div className="space-y-3">
          {faqs.map((f, i) => (
            <details key={f.q} open={i === 0} className="card group open:shadow-card">
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-bold sm:px-6">
                {f.q}
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-cream text-flame transition-colors group-open:bg-flame group-open:text-white"><ChevronDown className="h-5 w-5 transition-transform group-open:rotate-180" aria-hidden /></span>
              </summary>
              <p className="px-5 pb-6 leading-relaxed text-body sm:px-6">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
      <JsonLd data={{ "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />
    </section>
  )
}
