import { MessageSquareQuote } from "lucide-react"
import { reviewsFor } from "@/lib/reviews"
import { ReviewList } from "./ReviewList"
import { Heading } from "./ui"

export function Reviews(at: { city?: string; area?: string; category?: string }) {
  const reviews = reviewsFor(at)
  if (!reviews.length) return null
  return (
    <section className="section border-t border-line bg-cream" data-section="Reviews">
      <div className="wrap">
        <Heading icon={MessageSquareQuote} eyebrow="Customer reviews" title="What customers say" accent="after the repair" />
        <ReviewList reviews={reviews} />
      </div>
    </section>
  )
}
