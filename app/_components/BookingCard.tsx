import { CalendarCheck } from "lucide-react"
import { BookingForm } from "./BookingForm"

/** The booking form in a card, for page heroes. */
export function BookingCard({ title = "Book a technician" }: { title?: string }) {
  return (
    <div className="relative h-fit overflow-hidden rounded-3xl border border-line bg-white shadow-lift" data-section="Hero form">
      <div className="flex items-center gap-4 border-b border-line px-5 py-5 sm:px-7">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-flame text-white"><CalendarCheck className="h-6 w-6" aria-hidden /></span>
        <div><h2 className="font-display text-xl font-bold leading-tight">{title}</h2><p className="text-sm text-body">Takes a minute. We call to confirm the time.</p></div>
      </div>
      <div className="p-5 sm:p-7"><BookingForm source="Hero form" /></div>
    </div>
  )
}
