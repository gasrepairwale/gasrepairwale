import Link from "next/link"
import { CATEGORIES } from "@/data/catalog"
import { AREAS } from "@/data/areas"
import { CITIES, SITE } from "@/lib/site"
import { ContactLink } from "./ContactLink"
import { Logo } from "./Logo"

const link = "inline-flex min-h-8 items-center text-white/80 hover:text-white hover:underline"

export function Footer() {
  return (
    <footer className="bg-ink pb-24 pt-12 text-sm text-white lg:pb-8">
      <div className="wrap">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="space-y-4">
            <Logo light />
            <p className="max-w-xs text-white/80">Gas stove, hob and pipe repair at your home in Pune, Mumbai and Hyderabad.</p>
            <a href={`mailto:${SITE.email}`} className={link}>{SITE.email}</a>
          </div>
          <div>
            <p className="mb-2 font-bold">Services</p>
            <ul>{CATEGORIES.map((c) => <li key={c.slug}><Link href={`/services/${c.slug}`} className={link}>{c.name}</Link></li>)}</ul>
          </div>
          <div>
            <p className="mb-2 font-bold">Company</p>
            <ul>
              {[["/services", "All services"], ["/pricing", "Price list"], ["/locations", "Areas we serve"], ["/about", "About us"], ["/contact", "Contact"], ["/privacy-policy", "Privacy policy"], ["/terms-of-service", "Terms of service"]].map(([h, l]) => (
                <li key={h}><Link href={h} className={link}>{l}</Link></li>
              ))}
            </ul>
          </div>
          <div className="space-y-4">
            {CITIES.map((c) => (
              <div key={c.slug}>
                <Link href={`/locations/${c.slug}`} className="font-bold hover:underline">{c.name}</Link>
                <p className="text-white/80">{AREAS.filter((a) => a.city === c.slug).length} areas</p>
                <ContactLink type="call" city={c.slug} icon={false} className={link}>{c.phone}</ContactLink>
              </div>
            ))}
          </div>
        </div>
        <p className="mt-10 border-t border-white/20 pt-6 text-white/70">© {new Date().getFullYear()} {SITE.name}</p>
      </div>
    </footer>
  )
}
