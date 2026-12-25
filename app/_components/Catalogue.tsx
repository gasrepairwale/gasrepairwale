"use client"

import { useEffect, useState } from "react"
import { LayoutGrid, Search, Sparkles, Table2 } from "lucide-react"
import { CATEGORIES, SERVICES } from "@/data/catalog"
import { searchServices } from "@/lib/catalog"
import { track } from "@/lib/track"
import { BookButton } from "./BookButton"
import { RateTable } from "./Sections"
import { ServiceCard } from "./ServiceCard"
import { ServiceIcon } from "./icons"

/** Searchable service list as cards or as a price table. Starts with popular services so the page stays short. */
export function Catalogue() {
  const [tab, setTab] = useState("popular")
  const [query, setQuery] = useState("")
  const [table, setTable] = useState(false)
  const q = query.trim()
  const list = q ? searchServices(q) : SERVICES.filter((s) => (tab === "popular" ? s.popular : tab === "all" || s.category === tab))
  const tabs = [{ slug: "popular", short: "Popular" }, ...CATEGORIES, { slug: "all", short: "All services" }]

  // Record a search once typing stops. Long numbers are removed in case someone types a phone number.
  const found = list.length
  useEffect(() => {
    if (q.length < 3) return
    const t = setTimeout(() => track("search", { label: q.replace(/\d{5,}/g, "").slice(0, 60), detail: `${found} found`, section: "Service list" }), 1200)
    return () => clearTimeout(t)
  }, [q, found])

  return (
    <div data-section="Service list">
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative min-w-0 flex-1 basis-64 sm:max-w-md">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-body" aria-hidden />
          <input type="search" aria-label="Search services" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search: low flame, knob, pipeline leak" className="field !rounded-full !pl-11" />
        </div>
        <div role="group" aria-label="View as" className="flex rounded-full border border-line bg-cream p-1">
          {([[false, "Cards", LayoutGrid], [true, "Price table", Table2]] as const).map(([value, label, Icon]) => (
            <button key={label} type="button" aria-pressed={table === value} data-ev="view_as" onClick={() => setTable(value)} className={`flex min-h-10 items-center gap-2 rounded-full px-4 text-sm font-semibold transition-colors ${table === value ? "bg-ink text-white" : "text-body hover:text-ink"}`}><Icon className="h-4 w-4" aria-hidden />{label}</button>
          ))}
        </div>
      </div>
      <div role="group" aria-label="Filter services" className="-mx-4 mt-5 flex gap-2 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0">
        {tabs.map((t) => {
          const active = !q && tab === t.slug
          return (
            <button key={t.slug} type="button" aria-pressed={active} data-ev="filter" onClick={() => { setTab(t.slug); setQuery("") }} className={`flex min-h-11 shrink-0 items-center gap-2 rounded-full border px-4 text-sm font-semibold transition-colors ${active ? "border-flame bg-flame text-white" : "border-line bg-white hover:border-ink"}`}>
              {t.slug === "popular" ? <Sparkles className="h-4 w-4" aria-hidden /> : t.slug === "all" ? <LayoutGrid className="h-4 w-4" aria-hidden /> : <ServiceIcon id={t.slug} className="h-4 w-4" />}{t.short}
            </button>
          )
        })}
      </div>
      <p className="sr-only" role="status">{found} services shown</p>
      <div className="mt-6">
        {!found ? (
          <div className="card p-10 text-center">
            <p className="h3">No service matches &ldquo;{query}&rdquo;</p>
            <p className="mb-5 mt-1 text-body">Tell us the problem and we will suggest the right service.</p>
            <BookButton>Book a visit</BookButton>
          </div>
        ) : table ? (
          <RateTable services={list} caption="Service prices" />
        ) : (
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">{list.map((s) => <ServiceCard key={`${s.category}/${s.id}`} service={s} />)}</div>
        )}
      </div>
    </div>
  )
}
