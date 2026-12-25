import Link from "next/link"
import { MapPin } from "lucide-react"
import type { Area } from "@/data/areas"

export function AreaLinks({ areas, narrow }: { areas: Area[]; narrow?: boolean }) {
  return (
    <ul className={`grid grid-cols-2 gap-3 ${narrow ? "" : "sm:grid-cols-3 lg:grid-cols-4"}`}>
      {[...areas].sort((a, b) => a.name.localeCompare(b.name)).map((a) => (
        <li key={a.slug}><Link href={`/locations/${a.city}/${a.slug}`} className="card group flex h-full min-h-16 items-center gap-3 px-4 py-3 transition-all hover:-translate-y-0.5 hover:border-flame hover:shadow-card"><MapPin className="h-5 w-5 shrink-0 text-flame" aria-hidden /><span className="min-w-0"><span className="block font-semibold leading-snug">{a.name}</span><span className="text-sm text-body">{a.pincode}</span></span></Link></li>
      ))}
    </ul>
  )
}
