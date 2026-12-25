import Link from "next/link"
import { ChevronDown, ChevronRight } from "lucide-react"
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
    <nav aria-label="Breadcrumb" className="mb-5">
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

export function Heading({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="mb-7 max-w-2xl">
      <h2 className="h2">{title}</h2>
      {children && <p className="mt-2 text-body">{children}</p>}
    </div>
  )
}

export function FaqList({ faqs, title = "Common questions" }: { faqs: Faq[]; title?: string }) {
  return (
    <section className="section bg-cream">
      <div className="wrap max-w-3xl">
        <h2 className="h2 mb-6">{title}</h2>
        <div className="space-y-3">
          {faqs.map((f, i) => (
            <details key={f.q} open={i === 0} className="card group">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-bold">
                {f.q}
                <ChevronDown className="h-5 w-5 shrink-0 text-flame transition-transform group-open:rotate-180" aria-hidden />
              </summary>
              <p className="px-5 pb-5 text-body">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
      <JsonLd data={{ "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />
    </section>
  )
}
