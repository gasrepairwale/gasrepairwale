"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useRef, useState } from "react"
import { AlertTriangle, ArrowRight, ArrowUpRight, ChevronDown, CheckCircle2, LayoutGrid, MapPin, Menu, ShieldCheck, X } from "lucide-react"
import { AREAS } from "@/data/areas"
import { CATEGORIES, INSPECTION_FEE, SERVICES, WARRANTY_MONTHS } from "@/data/catalog"
import { categoryFrom, getCategory, priceLabel, servicePath, servicesIn } from "@/lib/catalog"
import { CITIES, cityFromPath } from "@/lib/site"
import { BookButton } from "./BookButton"
import { ContactLink } from "./ContactLink"
import { Logo } from "./Logo"
import { ServiceIcon } from "./icons"

/** Mega menu columns: category, then the services shown under it. */
const COLUMNS: [string, string[]][] = [
  ["gas-stove-repair", ["gas-stove-check-up", "stove-minor-repair", "stove-burner-replacement", "stove-gas-valve-replacement"]],
  ["gas-hob-repair", ["hob-check-up", "hob-auto-ignition-repair", "hob-burner-replacement", "hob-installation"]],
  ["gas-pipeline-installation", ["gas-pipeline-repair", "gas-pipe-replacement", "copper-gas-pipeline", "lpg-to-png-conversion"]],
]
const LINKS = [["/pricing", "Price list"], ["/about", "About us"], ["/contact", "Contact"]] as const

/** The first `max` items. When the open page is not one of them, it takes the last place, so the menu always shows where you are. */
function withCurrent<T>(items: T[], max: number, isCurrent: (item: T) => boolean): T[] {
  const shown = items.slice(0, max)
  const current = items.find(isCurrent)
  return !current || shown.includes(current) ? shown : [...shown.slice(0, -1), current]
}

type Open = "services" | "areas" | "mobile" | null

export function Header() {
  const path = usePathname()
  const city = cityFromPath(path)
  const [open, setOpen] = useState<Open>(null)
  const nav = useRef<HTMLElement>(null)

  useEffect(() => setOpen(null), [path])
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null)
    const onDown = (e: PointerEvent) => !nav.current?.contains(e.target as Node) && setOpen(null)
    document.addEventListener("keydown", onKey)
    document.addEventListener("pointerdown", onDown)
    return () => {
      document.removeEventListener("keydown", onKey)
      document.removeEventListener("pointerdown", onDown)
    }
  }, [])

  const on = (href: string) => path === href || path.startsWith(`${href}/`)
  const current = (href: string) => (path === href ? ("page" as const) : undefined)
  const activeTile = "!bg-flame !text-white"
  const navLink = (href: string) => `relative py-2 transition-colors hover:text-flame ${on(href) ? "text-flame after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:rounded-full after:bg-flame" : ""}`
  const hover = (menu: Open) => ({
    onPointerEnter: (e: React.PointerEvent) => e.pointerType === "mouse" && setOpen(menu),
    onPointerLeave: (e: React.PointerEvent) => e.pointerType === "mouse" && setOpen(null),
  })
  const trigger = (menu: "services" | "areas", href: string, label: string) => (
    <span className="flex items-center gap-1">
      <Link href={href} className={navLink(href)}>{label}</Link>
      <button type="button" aria-label={`Show ${label.toLowerCase()} menu`} aria-expanded={open === menu} onClick={() => setOpen(open === menu ? null : menu)} className="grid h-10 w-7 place-items-center hover:text-flame">
        <ChevronDown className={`h-4 w-4 transition-transform ${open === menu ? "rotate-180 text-flame" : ""}`} aria-hidden />
      </button>
    </span>
  )

  return (
    <>
      <div className="bg-ink text-sm text-white" data-section="Top bar">
        <div className="wrap flex flex-wrap items-center justify-center gap-x-6 py-1.5 sm:justify-between">
          <p className="flex items-center gap-2"><AlertTriangle className="h-4 w-4 shrink-0 text-flame-soft" aria-hidden />Smell gas? Close the valve, then call</p>
          <p className="flex gap-5">
            {(city ? [city] : [CITIES[0], CITIES[2]]).map((c) => (
              <ContactLink key={c.slug} type="call" city={c.slug} className="inline-flex min-h-8 items-center gap-1.5 font-bold hover:text-flame-soft" label={`Call ${city ? c.name : c.slug === "pune" ? "Pune and Mumbai" : c.name}`}>
                <span className="font-normal text-white/75">{city ? c.name : c.slug === "pune" ? "Pune, Mumbai" : c.name}</span>
                <span className={city ? "" : "hidden md:inline"}>{c.phone}</span>
              </ContactLink>
            ))}
          </p>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur-md" data-section="Header">
        <nav ref={nav} aria-label="Main" className="wrap relative">
          <div className="flex h-[4.5rem] items-center justify-between gap-4">
            <Logo />
            <div className="hidden items-center gap-7 text-[0.95rem] font-semibold lg:flex">
              <Link href="/" className={`relative py-2 hover:text-flame ${path === "/" ? "text-flame after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:rounded-full after:bg-flame" : ""}`}>Home</Link>

              <div {...hover("services")} className="flex h-[4.5rem] items-center">
                {trigger("services", "/services", "Services")}
                {open === "services" && (
                  <div className="absolute inset-x-4 top-full -mt-1.5 pt-1.5 sm:inset-x-6 lg:inset-x-8" data-section="Services menu">
                    <div className="animate-drop overflow-hidden rounded-3xl border border-line bg-white text-sm shadow-menu">
                      <div className="flex items-center justify-between gap-4 border-b border-line bg-cream px-6 py-3.5">
                        <p className="flex items-center gap-2.5 text-base font-bold"><LayoutGrid className="h-5 w-5 text-flame" aria-hidden />All repair services<span className="rounded-full border border-line bg-white px-2.5 py-0.5 text-xs font-semibold text-body">{SERVICES.length} services</span></p>
                        <p className="flex gap-5 font-medium text-body">
                          <span className="flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-leaf" aria-hidden />₹{INSPECTION_FEE} visit, adjusted in the bill</span>
                          <span className="flex items-center gap-1.5"><ShieldCheck className="h-4 w-4 text-leaf" aria-hidden />{WARRANTY_MONTHS}-month repair warranty</span>
                        </p>
                      </div>
                      <div className="grid grid-cols-[1fr_1fr_1fr_0.95fr]">
                        {COLUMNS.map(([slug, ids]) => {
                          const cat = getCategory(slug)
                          const list = servicesIn(slug)
                          if (!cat) return null
                          return (
                            <div key={slug} className="border-r border-line p-4">
                              <Link href={`/services/${slug}`} aria-current={current(`/services/${slug}`)} className={`group mb-1.5 flex items-center justify-between rounded-xl px-2.5 py-2 text-base font-bold hover:text-flame ${on(`/services/${slug}`) ? "text-flame-dark" : ""} ${path === `/services/${slug}` ? "bg-flame-tint" : ""}`}>
                                <span className="flex items-center gap-2"><ServiceIcon id={slug} className="h-5 w-5 text-flame" />{cat.short}</span>
                                <ArrowUpRight className="h-4 w-4 text-body group-hover:text-flame" aria-hidden />
                              </Link>
                              {withCurrent([...ids.flatMap((id) => list.find((x) => x.id === id) ?? []), ...list.filter((x) => !ids.includes(x.id))], ids.length, (x) => on(servicePath(x))).map((s) => {
                                const active = on(servicePath(s))
                                return (
                                  <Link key={s.id} href={servicePath(s)} aria-current={current(servicePath(s))} className={`group flex items-center gap-3 rounded-2xl p-2.5 transition-colors ${active ? "bg-flame-tint text-flame-dark" : "hover:bg-cream"}`}>
                                    <span className={`tile ${active ? activeTile : ""}`}><ServiceIcon id={s.id} /></span>
                                    <span className="min-w-0">
                                      <span className="block font-semibold leading-snug">{s.name}</span>
                                      <span className="block text-[0.8rem] font-normal text-body">{priceLabel(s)}</span>
                                    </span>
                                  </Link>
                                )
                              })}
                              <Link href={`/services/${slug}`} className="link mt-1.5 inline-flex min-h-9 items-center px-2.5">All {list.length} services</Link>
                            </div>
                          )
                        })}
                        <div className="flex flex-col gap-3 p-4">
                          {["burner-descaling", "emergency-gas-repair", "commercial-bhatti"].map((slug) => {
                            const cat = getCategory(slug)
                            return cat && (
                              <Link key={slug} href={`/services/${slug}`} aria-current={current(`/services/${slug}`)} className={`group flex items-start gap-3 rounded-2xl border p-3.5 transition-colors hover:border-flame ${on(`/services/${slug}`) ? "border-flame bg-flame-tint text-flame-dark" : "border-line"}`}>
                                <span className={`tile ${on(`/services/${slug}`) ? activeTile : ""}`}><ServiceIcon id={slug} /></span>
                                <span><span className="block font-semibold leading-snug">{cat.name}</span><span className="mt-0.5 block text-[0.8rem] font-normal text-body">{categoryFrom(slug)}</span></span>
                              </Link>
                            )
                          })}
                          <div className="mt-auto rounded-2xl bg-ink p-4 font-normal text-white">
                            <p className="font-display text-base font-bold">Not sure what is wrong?</p>
                            <p className="mt-1 text-white/75">Book a visit. The technician finds the fault and quotes first.</p>
                            <BookButton className="btn mt-3 w-full bg-white text-ink hover:bg-cream">Book a visit</BookButton>
                          </div>
                        </div>
                      </div>
                      <div className="flex justify-end gap-6 border-t border-line bg-cream px-6 py-3">
                        <Link href="/services" className="link flex items-center gap-1">See all services<ArrowRight className="h-4 w-4" aria-hidden /></Link>
                        <Link href="/pricing" className="link flex items-center gap-1">Full price list<ArrowRight className="h-4 w-4" aria-hidden /></Link>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div {...hover("areas")} className="flex h-[4.5rem] items-center">
                {trigger("areas", "/locations", "Areas")}
                {open === "areas" && (
                  <div className="absolute inset-x-4 top-full -mt-1.5 pt-1.5 sm:inset-x-6 lg:inset-x-8" data-section="Areas menu">
                    <div className="grid animate-drop grid-cols-3 overflow-hidden rounded-3xl border border-line bg-white text-sm shadow-menu">
                      {CITIES.map((c) => {
                        const areas = AREAS.filter((a) => a.city === c.slug)
                        return (
                          <div key={c.slug} className="border-r border-line p-5 last:border-0">
                            <Link href={`/locations/${c.slug}`} aria-current={current(`/locations/${c.slug}`)} className={`group -m-2 flex items-center gap-3 rounded-2xl p-2 ${on(`/locations/${c.slug}`) ? "text-flame-dark" : ""} ${path === `/locations/${c.slug}` ? "bg-flame-tint" : ""}`}>
                              <span className={`tile ${on(`/locations/${c.slug}`) ? activeTile : ""}`}><MapPin className="h-5 w-5" aria-hidden /></span>
                              <span><span className="block font-display text-lg font-bold leading-tight group-hover:text-flame">{c.name}</span><span className="block font-normal text-body">{areas.length} areas</span></span>
                            </Link>
                            <ul className="mt-5 grid grid-cols-2 gap-x-1">
                              {withCurrent(areas, 10, (a) => on(`/locations/${c.slug}/${a.slug}`)).map((a) => <li key={a.slug}><Link href={`/locations/${c.slug}/${a.slug}`} aria-current={current(`/locations/${c.slug}/${a.slug}`)} className={`block truncate rounded-lg px-2 py-1.5 ${on(`/locations/${c.slug}/${a.slug}`) ? "bg-flame font-bold text-white" : "font-medium text-body hover:bg-cream hover:text-ink"}`}>{a.name}</Link></li>)}
                            </ul>
                            <div className="mt-2 flex items-center justify-between border-t border-line pt-3">
                              <Link href={`/locations/${c.slug}`} className="link">All areas</Link>
                              <ContactLink type="call" city={c.slug} className="flex items-center gap-1.5 font-bold hover:text-flame">{c.phone}</ContactLink>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  </div>
                )}
              </div>
              {LINKS.map(([href, label]) => <Link key={href} href={href} aria-current={current(href)} className={navLink(href)}>{label}</Link>)}
            </div>

            <div className="flex items-center gap-2">
              {city && <ContactLink type="call" city={city.slug} label={`Call ${city.name}`} className="grid h-11 w-11 place-items-center rounded-full border border-line-dark hover:border-ink lg:hidden">{null}</ContactLink>}
              <BookButton className="btn-flame !pr-2 max-sm:hidden">Book a visit<span className="grid h-8 w-8 place-items-center rounded-full bg-white/20"><ArrowUpRight className="h-4 w-4" aria-hidden /></span></BookButton>
              <button type="button" aria-label={open === "mobile" ? "Close menu" : "Open menu"} aria-expanded={open === "mobile"} onClick={() => setOpen(open === "mobile" ? null : "mobile")} className="grid h-11 w-11 place-items-center rounded-full border border-line-dark lg:hidden">
                {open === "mobile" ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
              </button>
            </div>
          </div>

          {open === "mobile" && (
            <div className="absolute inset-x-0 top-full max-h-[calc(100dvh-13.5rem)] animate-drop overflow-y-auto border-b border-line bg-white p-4 shadow-menu lg:hidden" data-section="Mobile menu">
              <p className="mb-2 flex justify-between text-sm font-semibold text-body"><span>Services</span><Link href="/services" className="link">See all {SERVICES.length}</Link></p>
              <div className="space-y-2">
                {CATEGORIES.map((c) => (
                  <Link key={c.slug} href={`/services/${c.slug}`} className={`group flex items-center gap-3 rounded-2xl border p-3 ${on(`/services/${c.slug}`) ? "border-flame bg-flame-tint" : "border-line"}`}>
                    <span className={`tile ${on(`/services/${c.slug}`) ? activeTile : ""}`}><ServiceIcon id={c.slug} /></span>
                    <span className="min-w-0 flex-1"><span className={`block font-bold leading-snug ${on(`/services/${c.slug}`) ? "text-flame-dark" : ""}`}>{c.name}</span><span className="text-sm text-body">{servicesIn(c.slug).length} services. {categoryFrom(c.slug)}</span></span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-body" aria-hidden />
                  </Link>
                ))}
              </div>
              <p className="mb-2 mt-5 text-sm font-semibold text-body">Cities</p>
              <div className="grid grid-cols-3 gap-2">
                {CITIES.map((c) => <Link key={c.slug} href={`/locations/${c.slug}`} aria-current={current(`/locations/${c.slug}`)} className={`rounded-2xl border p-3 text-center ${on(`/locations/${c.slug}`) ? "border-flame bg-flame-tint text-flame-dark" : "border-line"}`}><MapPin className="mx-auto h-5 w-5 text-flame" aria-hidden /><span className="mt-1 block text-sm font-bold">{c.name}</span></Link>)}
              </div>
              <div className="mt-4 divide-y divide-line border-t border-line">
                {[...LINKS, ["/guides", "Guides"] as const].map(([href, label]) => <Link key={href} href={href} aria-current={current(href)} className={`flex min-h-12 items-center justify-between px-1 font-semibold ${on(href) ? "text-flame" : ""}`}>{label}<ArrowUpRight className="h-4 w-4 text-body" aria-hidden /></Link>)}
              </div>
            </div>
          )}
        </nav>
      </header>
    </>
  )
}
