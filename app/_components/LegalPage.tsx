import { CITIES, SITE } from "@/lib/site"
import { Crumbs } from "./ui"

export function LegalPage({ title, path, updated, intro, sections }: { title: string; path: string; updated: string; intro: string; sections: [string, string[]][] }) {
  return (
    <article className="wrap max-w-3xl py-8 sm:py-12">
      <Crumbs items={[[title, path]]} />
      <h1 className="h1">{title}</h1>
      <p className="mt-2 text-sm text-body">Last updated: {updated}</p>
      <p className="mt-6 text-lg text-body">{intro}</p>
      {sections.map(([heading, items]) => (
        <section key={heading} className="mt-9">
          <h2 className="font-display text-xl font-bold">{heading}</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-body">{items.map((t) => <li key={t}>{t}</li>)}</ul>
        </section>
      ))}
      <section className="mt-9"><h2 className="font-display text-xl font-bold">Questions</h2><p className="mt-3 text-body">Write to <a className="link" href={`mailto:${SITE.email}`}>{SITE.email}</a> or call {CITIES[0].phone} (Hyderabad) or {CITIES[2].phone} (Pune, Mumbai).</p></section>
    </article>
  )
}
