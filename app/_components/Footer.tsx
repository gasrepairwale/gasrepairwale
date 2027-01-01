import Link from "next/link"
import { BadgeIndianRupee, Lock, Mail, MapPin, ShieldCheck, Wallet } from "lucide-react"
import { AREAS } from "@/data/areas"
import { CATEGORIES, INSPECTION_FEE, WARRANTY_MONTHS } from "@/data/catalog"
import { servicePath, servicesIn } from "@/lib/catalog"
import { CITIES, officeText, SITE } from "@/lib/site"
import { ContactLink } from "./ContactLink"
import { Logo } from "./Logo"
import { ServiceIcon } from "./icons"

const link = "inline-flex min-h-8 items-center text-white/70 transition-colors hover:text-white"

export function Footer() {
  return (
    <footer className="bg-ink pb-28 text-sm text-white lg:pb-8" data-section="Footer">
      <div className="border-b border-ink-line">
        <ul className="wrap grid grid-cols-2 gap-x-6 gap-y-5 py-8 lg:grid-cols-4">
          {([
            [BadgeIndianRupee, "Prices shown first", `₹${INSPECTION_FEE} visit, adjusted in the bill`],
            [ShieldCheck, `${WARRANTY_MONTHS}-month repair warranty`, "Same problem again? We come back"],
            [Wallet, "Pay after the work", "Cash or UPI, no advance"],
            [Lock, "Your details stay private", "Never sold to anyone"],
          ] as const).map(([Icon, title, text]) => (
            <li key={title} className="flex flex-col gap-3 sm:flex-row sm:items-center"><span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-ink-soft text-flame-soft"><Icon className="h-5 w-5" aria-hidden /></span><span><span className="block font-bold">{title}</span><span className="text-white/60">{text}</span></span></li>
          ))}
        </ul>
      </div>

      <div className="wrap grid grid-cols-1 gap-x-8 gap-y-10 py-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div className="space-y-5">
          <Logo light />
          <p className="max-w-sm leading-relaxed text-white/70">Gas stove, hob and gas pipeline repair at your home and restaurant. Working in kitchens since {SITE.since}.</p>
          <a href={`mailto:${SITE.email}`} className={`${link} gap-2`}><Mail className="h-4 w-4 text-flame-soft" aria-hidden />{SITE.email}</a>
          <div className="flex flex-wrap gap-2">
            {[CITIES[0], CITIES[2]].map((c) => <ContactLink key={c.slug} type="whatsapp" city={c.slug} className="btn bg-whatsapp text-white hover:brightness-110">{c.slug === "pune" ? "Pune, Mumbai" : c.name}</ContactLink>)}
          </div>
        </div>
        {[["gas-stove-repair", "gas-hob-repair", "kitchen-appliance-repair"], ["gas-pipeline-installation", "emergency-gas-repair", "burner-descaling", "commercial-bhatti"]].map((slugs) => (
          <div key={slugs[0]} className="space-y-7">
            {slugs.map((slug) => {
              const c = CATEGORIES.find((x) => x.slug === slug)
              return c && (
                <div key={slug}>
                  <Link href={`/services/${slug}`} className="mb-1 flex min-h-9 items-center gap-2 font-bold hover:text-flame-soft"><ServiceIcon id={slug} className="h-4 w-4 text-flame-soft" />{c.short}</Link>
                  <ul>{servicesIn(slug).slice(0, 5).map((s) => <li key={s.id}><Link href={servicePath(s)} className={link}>{s.name}</Link></li>)}</ul>
                </div>
              )
            })}
          </div>
        ))}
        <div className="space-y-6">
          {CITIES.map((c) => (
            <address key={c.slug} className="not-italic">
              <Link href={`/locations/${c.slug}`} className="flex min-h-9 items-center gap-2 font-bold hover:text-flame-soft"><MapPin className="h-4 w-4 text-flame-soft" aria-hidden />{c.name}</Link>
              <p className="leading-relaxed text-white/60">{officeText(c)}</p>
              <ContactLink type="call" city={c.slug} icon={false} className="inline-flex min-h-8 items-center font-semibold hover:text-flame-soft">{c.phone}</ContactLink>
            </address>
          ))}
        </div>
      </div>

      <div className="border-t border-ink-line">
        <div className="wrap space-y-3 py-8">
          {CITIES.map((c) => (
            <details key={c.slug} className="group rounded-2xl border border-ink-line px-4" open={c.slug === "hyderabad"}>
              <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between font-semibold">Gas stove repair areas in {c.name}<span className="text-white/60">{AREAS.filter((a) => a.city === c.slug).length} areas</span></summary>
              <ul className="flex flex-wrap gap-2 pb-4">
                {AREAS.filter((a) => a.city === c.slug).map((a) => <li key={a.slug}><Link href={`/locations/${c.slug}/${a.slug}`} className="inline-flex min-h-9 items-center rounded-full bg-ink-soft px-3.5 text-white/80 transition-colors hover:bg-flame hover:text-white">{a.name}</Link></li>)}
              </ul>
            </details>
          ))}
        </div>
      </div>

      <div className="border-t border-ink-line">
        <div className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-3 pt-6">
          <p className="flex flex-wrap items-center gap-x-4 text-white/60">
            <span>© {new Date().getFullYear()} {SITE.name}</span>
            <span>Website by <a href="https://b29technology.com/" target="_blank" rel="noopener" className="inline-flex min-h-8 items-center font-semibold text-white transition-colors hover:text-flame-soft">B29 Technology</a></span>
          </p>
          <ul className="flex flex-wrap gap-x-6">
            {[["/services", "All services"], ["/pricing", "Price list"], ["/locations", "Areas"], ["/guides", "Guides"], ["/about", "About us"], ["/contact", "Contact"], ["/privacy-policy", "Privacy policy"], ["/terms-of-service", "Terms"]].map(([h, l]) => <li key={h}><Link href={h} className={link}>{l}</Link></li>)}
          </ul>
        </div>
      </div>
    </footer>
  )
}
