import type { CitySlug } from "./areas"

/**
 * Reviews written by customers. Add only what a customer really wrote, in their words,
 * and keep the screenshot or Google link in `source`. While the list is empty, the review
 * section and the review popup stay hidden on every page.
 */
export interface Review {
  name: string
  city: CitySlug
  /** Slug from data/areas.ts, where the job was done. */
  area: string
  /** Category slug, such as "gas-stove-repair". */
  category: string
  rating: 1 | 2 | 3 | 4 | 5
  text: string
  /** Month of the review, such as "March 2025". */
  date: string
  /** Google review link, or a note on where the original is kept. Not shown on the site. */
  source: string
}

export const REVIEWS: Review[] = []
