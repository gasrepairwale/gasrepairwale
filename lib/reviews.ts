import { AREAS } from "@/data/areas"
import { REVIEWS, type Review } from "@/data/reviews"
import { CITIES } from "@/lib/site"

export interface ShownReview extends Omit<Review, "source"> {
  place: string
}

/** Reviews with the closest match first: same area, then same city, then same category. */
export function reviewsFor(at: { city?: string; area?: string; category?: string } = {}): ShownReview[] {
  const score = (r: Review) => (r.city === at.city ? (r.area === at.area ? 4 : 2) : 0) + (r.category === at.category ? 1 : 0)
  return [...REVIEWS]
    .sort((a, b) => score(b) - score(a))
    .map(({ source: _source, ...r }) => {
      const area = AREAS.find((a) => a.city === r.city && a.slug === r.area)?.name
      const city = CITIES.find((c) => c.slug === r.city)?.name
      return { ...r, place: [area, city].filter(Boolean).join(", ") }
    })
}
