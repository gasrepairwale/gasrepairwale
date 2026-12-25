"use client"

import { useState } from "react"
import { Search } from "lucide-react"
import { CATEGORIES, SERVICES } from "@/data/catalog"
import { searchServices } from "@/lib/catalog"
import { BookButton } from "./BookButton"
import { ServiceCard } from "./ServiceCard"

/** Searchable service list. Starts with popular services so the page stays short. */
export function Catalogue() {
  const [tab, setTab] = useState("popular")
  const [query, setQuery] = useState("")
  const list = query.trim() ? searchServices(query) : SERVICES.filter((s) => (tab === "popular" ? s.popular : tab === "all" || s.category === tab))
  const tabs = [{ slug: "popular", short: "Popular" }, ...CATEGORIES, { slug: "all", short: "All services" }]

  return (
    <div>
      <div className="relative max-w-md">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-body" aria-hidden />
        <input type="search" aria-label="Search services" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search: low flame, knob, hob spark" className="field !pl-10" />
      </div>
      <div role="group" aria-label="Filter services" className="-mx-4 mt-4 flex gap-2 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0">
        {tabs.map((t) => {
          const on = !query.trim() && tab === t.slug
          return (
            <button key={t.slug} type="button" aria-pressed={on} onClick={() => { setTab(t.slug); setQuery("") }} className={`min-h-10 shrink-0 rounded-full border px-4 text-sm font-semibold ${on ? "border-ink bg-ink text-white" : "border-line-dark bg-white hover:border-ink"}`}>
              {t.short}
            </button>
          )
        })}
      </div>
      <p className="sr-only" role="status">{list.length} services shown</p>
      {list.length ? (
        <div className="mt-5 grid gap-4 lg:grid-cols-2">{list.map((s) => <ServiceCard key={`${s.category}/${s.id}`} service={s} />)}</div>
      ) : (
        <div className="card mt-5 p-8 text-center">
          <p className="font-bold">No service matches &ldquo;{query}&rdquo;</p>
          <p className="mb-4 mt-1 text-sm text-body">Tell us the problem and we will suggest the right service.</p>
          <BookButton>Book a visit</BookButton>
        </div>
      )}
    </div>
  )
}
