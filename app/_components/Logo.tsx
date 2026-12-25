import Link from "next/link"
import { Flame } from "lucide-react"

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" aria-label="Gas Repair Wale, home" className="flex items-center gap-2.5">
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-flame text-white"><Flame className="h-6 w-6" aria-hidden /></span>
      <span className={`text-lg font-extrabold leading-tight tracking-tight ${light ? "text-white" : ""}`}>Gas Repair <span className={light ? "text-flame-soft" : "text-flame"}>Wale</span></span>
    </Link>
  )
}
