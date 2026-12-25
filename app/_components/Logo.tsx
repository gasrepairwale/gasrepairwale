import Link from "next/link"
import { Flame } from "lucide-react"

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" aria-label="Gas Repair Wale, home" className="group flex items-center gap-3">
      <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-2xl text-white transition-colors ${light ? "bg-flame" : "bg-ink group-hover:bg-flame"}`}><Flame className={`h-6 w-6 ${light ? "" : "text-flame-soft group-hover:text-white"}`} aria-hidden /></span>
      <span className="leading-none">
        <span className={`block font-display text-xl font-extrabold tracking-tight ${light ? "text-white" : ""}`}>Gas Repair <span className={light ? "text-flame-soft" : "text-flame"}>Wale</span></span>
        <span className={`mt-1 block text-xs font-medium ${light ? "text-white/60" : "text-body"}`}>Pune, Mumbai, Hyderabad</span>
      </span>
    </Link>
  )
}
