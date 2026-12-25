import Link from "next/link"
import type { Area } from "@/data/areas"

export function AreaLinks({ areas }: { areas: Area[] }) {
  return (
    <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
      {[...areas].sort((a, b) => a.name.localeCompare(b.name)).map((a) => (
        <li key={a.slug}><Link href={`/locations/${a.city}/${a.slug}`} className="card flex h-full min-h-14 flex-col justify-center px-4 py-2 hover:border-ink"><span className="font-semibold leading-snug">{a.name}</span><span className="text-sm text-body">{a.pincode}</span></Link></li>
      ))}
    </ul>
  )
}
