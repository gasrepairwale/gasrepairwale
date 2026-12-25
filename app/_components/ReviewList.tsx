"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight, MapPin, Quote, Star } from "lucide-react"
import { CATEGORIES } from "@/data/catalog"
import type { ShownReview } from "@/lib/reviews"

const PAGE = 6

export function Stars({ rating }: { rating: number }) {
  return (
    <span className="flex gap-0.5 text-flame" role="img" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((n) => <Star key={n} className={`h-4 w-4 ${n <= rating ? "fill-current" : "opacity-30"}`} aria-hidden />)}
    </span>
  )
}

function Person({ review }: { review: ShownReview }) {
  return (
    <span className="flex items-center gap-3">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-ink font-display font-bold text-white" aria-hidden>{review.name[0]}</span>
      <span><span className="block font-bold leading-snug">{review.name}</span><span className="flex items-center gap-1 text-sm text-body"><MapPin className="h-3.5 w-3.5 shrink-0 text-flame" aria-hidden />{review.place}</span></span>
    </span>
  )
}

/** One large review with arrows, then cards. The filter shows only services that have reviews. */
export function ReviewList({ reviews }: { reviews: ShownReview[] }) {
  const [category, setCategory] = useState("")
  const [at, setAt] = useState(0)
  const [count, setCount] = useState(PAGE)
  const list = category ? reviews.filter((r) => r.category === category) : reviews
  const big = list[at]
  const tabs = CATEGORIES.filter((c) => reviews.some((r) => r.category === c.slug))
  const pick = (slug: string) => { setCategory(slug); setAt(0); setCount(PAGE) }
  const move = (by: number) => setAt((at + by + list.length) % list.length)
  const arrow = "grid h-11 w-11 place-items-center rounded-full border border-line bg-white transition-colors hover:border-flame hover:bg-flame hover:text-white"

  return (
    <>
      {tabs.length > 1 && (
        <div className="mb-6 flex flex-wrap gap-2" role="group" aria-label="Filter reviews by service">
          {[{ slug: "", name: "All reviews" }, ...tabs].map((c) => (
            <button key={c.slug} type="button" aria-pressed={category === c.slug} data-ev="review_filter" onClick={() => pick(c.slug)} className={`min-h-11 rounded-full border px-4 text-sm font-semibold transition-colors ${category === c.slug ? "border-ink bg-ink text-white" : "border-line bg-white hover:border-flame"}`}>{c.name}</button>
          ))}
        </div>
      )}

      <figure className="card relative overflow-hidden p-6 shadow-card sm:p-10">
        <Quote className="absolute bottom-4 right-6 h-28 w-28 text-flame-tint max-sm:hidden" aria-hidden />
        <div className="relative" aria-live="polite">
          <div className="flex flex-wrap items-center gap-3"><Stars rating={big.rating} /><span className="text-sm text-body">{big.date}</span></div>
          <blockquote className="mt-4 max-w-4xl text-lg leading-relaxed sm:text-xl">{big.text}</blockquote>
          <figcaption className="mt-6"><Person review={big} /></figcaption>
        </div>
        {list.length > 1 && (
          <div className="relative mt-6 flex items-center gap-2">
            <button type="button" aria-label="Previous review" onClick={() => move(-1)} className={arrow}><ChevronLeft className="h-5 w-5" aria-hidden /></button>
            <button type="button" aria-label="Next review" onClick={() => move(1)} className={arrow}><ChevronRight className="h-5 w-5" aria-hidden /></button>
            <span className="ml-2 text-sm text-body">{at + 1} of {list.length}</span>
          </div>
        )}
      </figure>

      {list.length > 1 && (
        <ul className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {list.slice(0, count).map((r) => (
            <li key={r.name + r.area + r.date} className="card flex flex-col p-6">
              <span className="flex items-center justify-between gap-3"><Stars rating={r.rating} /><span className="text-sm text-body">{r.date}</span></span>
              <p className="mb-5 mt-3 line-clamp-5 flex-1 text-body">{r.text}</p>
              <Person review={r} />
            </li>
          ))}
        </ul>
      )}
      {count < list.length && <button type="button" data-ev="reviews_more" onClick={() => setCount(count + PAGE)} className="btn-line mt-8">Show more reviews</button>}
    </>
  )
}
