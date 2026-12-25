"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useRef } from "react"
import { AlertTriangle, ChevronDown, Menu, X } from "lucide-react"
import { CATEGORIES } from "@/data/catalog"
import { AREAS } from "@/data/areas"
import { categoryFrom } from "@/lib/catalog"
import { CITIES, cityFromPath } from "@/lib/site"
import { BookButton } from "./BookButton"
import { ContactLink } from "./ContactLink"
import { Logo } from "./Logo"

const LINKS = [["/pricing", "Price list"], ["/about", "About"], ["/contact", "Contact"]] as const

export function Header() {
  const path = usePathname()
  const city = cityFromPath(path)
  const nav = useRef<HTMLElement>(null)

  // Close open menus after navigation, on Escape and on outside click.
  useEffect(() => {
    const closeAll = () => nav.current?.querySelectorAll("details[open]").forEach((d) => d.removeAttribute("open"))
    closeAll()
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeAll()
    const onClick = (e: MouseEvent) => !nav.current?.contains(e.target as Node) && closeAll()
    document.addEventListener("keydown", onKey)
    document.addEventListener("click", onClick)
    return () => {
      document.removeEventListener("keydown", onKey)
      document.removeEventListener("click", onClick)
    }
  }, [path])

  const active = (href: string) => (path === href || path.startsWith(`${href}/`) ? "text-flame" : "hover:text-flame")
  const services = CATEGORIES.map((c) => (
    <Link key={c.slug} href={`/services/${c.slug}`} className="flex min-h-11 items-center justify-between gap-4 rounded-lg px-3 py-2 hover:bg-cream">
      <span className="font-semibold">{c.name}</span>
      <span className="shrink-0 text-sm text-body">{categoryFrom(c.slug)}</span>
    </Link>
  ))
  const cities = CITIES.map((c) => (
    <Link key={c.slug} href={`/locations/${c.slug}`} className="flex min-h-11 items-center justify-between gap-6 rounded-lg px-3 py-2 hover:bg-cream">
      <span className="font-semibold">{c.name}</span>
      <span className="text-sm text-body">{AREAS.filter((a) => a.city === c.slug).length} areas</span>
    </Link>
  ))

  return (
    <header className="sticky top-0 z-40 bg-white">
      <div className="bg-ink text-sm text-white">
        <div className="wrap flex flex-wrap items-center justify-center gap-x-4 py-1 sm:justify-between">
          <p className="flex items-center gap-2"><AlertTriangle className="h-4 w-4 shrink-0 text-flame-soft" aria-hidden /><span>Smell gas? Close the valve and call</span></p>
          <p className="flex gap-4">
            {(city ? [city] : [CITIES[0], CITIES[2]]).map((c) => (
              <ContactLink key={c.slug} type="call" city={c.slug} icon={false} className="inline-flex min-h-8 items-center gap-1.5 font-bold hover:underline">
                <span className="font-normal text-white/80">{city ? c.name : c.slug === "pune" ? "Pune, Mumbai" : c.name}</span>
                <span className={city ? "" : "hidden md:inline"}>{c.phone}</span>
                {!city && <span className="underline md:hidden">Call</span>}
              </ContactLink>
            ))}
          </p>
        </div>
      </div>
      <nav ref={nav} aria-label="Main" className="border-b border-line">
        <div className="wrap flex h-16 items-center justify-between gap-4">
          <Logo />
          <div className="hidden items-center gap-7 text-[0.95rem] font-semibold lg:flex">
            {([["/services", "Services", services, "w-96"], ["/locations", "Areas", cities, "w-64"]] as const).map(([href, label, items, width]) => (
              <details key={href} name="menu" className="relative">
                <summary className={`flex h-11 cursor-pointer list-none items-center gap-1 ${active(href)}`}>{label}<ChevronDown className="h-4 w-4" aria-hidden /></summary>
                <div className={`card absolute left-0 top-12 p-2 shadow-card ${width}`}>
                  {items}
                  <Link href={href} className="link block border-t border-line px-3 pb-1.5 pt-3 text-sm">See all {label.toLowerCase()}</Link>
                </div>
              </details>
            ))}
            {LINKS.map(([href, label]) => <Link key={href} href={href} className={active(href)}>{label}</Link>)}
          </div>
          <div className="flex items-center gap-2">
            <BookButton className="btn-flame max-sm:hidden">Book a visit</BookButton>
            <details className="lg:hidden">
              <summary aria-label="Menu" className="group grid h-11 w-11 cursor-pointer list-none place-items-center rounded-full border border-line-dark">
                <Menu className="h-5 w-5 [details[open]_&]:hidden" aria-hidden />
                <X className="hidden h-5 w-5 [details[open]_&]:block" aria-hidden />
              </summary>
              <div className="absolute inset-x-0 top-full max-h-[75dvh] overflow-y-auto border-b border-line bg-white p-4 shadow-card">
                <p className="px-3 text-sm text-body">Services</p>
                {services}
                <p className="mt-3 px-3 text-sm text-body">Cities</p>
                {cities}
                <div className="mt-3 border-t border-line pt-2">
                  {LINKS.map(([href, label]) => <Link key={href} href={href} className="flex min-h-11 items-center px-3 font-semibold">{label}</Link>)}
                </div>
              </div>
            </details>
          </div>
        </div>
      </nav>
    </header>
  )
}
