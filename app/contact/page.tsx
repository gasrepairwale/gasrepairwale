import { AlertTriangle } from "lucide-react"
import { pageMeta } from "@/lib/seo"
import { CITIES, SITE } from "@/lib/site"
import { BookingForm } from "../_components/BookingForm"
import { ContactLink } from "../_components/ContactLink"
import { Crumbs } from "../_components/ui"

export const metadata = pageMeta("Contact Gas Repair Wale | Pune, Mumbai & Hyderabad", "Call or WhatsApp Gas Repair Wale. Pune and Mumbai: +91 83027 13127. Hyderabad: +91 63047 39440. Office addresses and online booking.", "/contact")

export default function ContactPage() {
  return (
    <div className="bg-cream"><div className="wrap grid gap-8 py-8 sm:py-12 lg:grid-cols-[1.1fr_1fr] lg:gap-12">
      <div>
        <Crumbs items={[["Contact", "/contact"]]} />
        <h1 className="h1">Contact us</h1>
        <div className="mt-6 space-y-4">
          {CITIES.map((c) => (
            <section key={c.slug} className="card p-5">
              <h2 className="text-xl font-extrabold">{c.name}</h2>
              <address className="mt-1 not-italic text-body">{c.street}, {c.locality} {c.pin}</address>
              <div className="mt-4 flex flex-wrap gap-2"><ContactLink type="call" city={c.slug} className="btn-ink">{c.phone}</ContactLink><ContactLink type="whatsapp" city={c.slug} className="btn-wa">WhatsApp</ContactLink></div>
            </section>
          ))}
        </div>
        <p className="mt-5">Email: <a href={`mailto:${SITE.email}`} className="link break-words">{SITE.email}</a></p>
      </div>
      <div className="space-y-4">
        <section className="card border-flame p-5">
          <h2 className="flex items-center gap-2 text-lg font-extrabold"><AlertTriangle className="h-5 w-5 text-flame" aria-hidden />If you smell gas now</h2>
          <ol className="mt-3 list-decimal space-y-1.5 pl-5"><li>Close the cylinder or main valve and put out all flames.</li><li>Open doors and windows. Do not touch any electrical switch.</li><li>Step outside, then call us. LPG helpline: <a href="tel:1906" className="link">1906</a>.</li></ol>
        </section>
        <section className="card relative p-5 shadow-card sm:p-7"><h2 className="mb-4 text-xl font-extrabold">Book a visit</h2><BookingForm /></section>
      </div>
    </div></div>
  )
}
