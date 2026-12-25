import Link from "next/link"
import { BrandMark } from "./BrandMark"

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" aria-label="Gas Repair Wale, home" className="flex items-center gap-3">
      <BrandMark light={light} className="h-11 w-11 sm:h-12 sm:w-12" />
      <span className="leading-none">
        <span className={`block font-display text-[1.3rem] font-extrabold tracking-tight sm:text-[1.4rem] ${light ? "text-white" : ""}`}>Gas Repair <span className={light ? "text-flame-soft" : "text-flame"}>Wale</span></span>
        <span className={`mt-1 block text-xs font-medium ${light ? "text-white/60" : "text-body"}`}>Pune, Mumbai, Hyderabad</span>
      </span>
    </Link>
  )
}
