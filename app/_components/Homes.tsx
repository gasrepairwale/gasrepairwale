import { Building2, House } from "lucide-react"
import type { Area } from "@/data/areas"
import type { Home } from "@/data/societies"
import { Heading } from "./ui"

/** Apartments, villas and colonies in one area, so people can see that we come to their building. */
export function Homes({ area, homes }: { area: Area; homes: Home[] }) {
  if (!homes.length) return null
  return (
    <section className="section" id="apartments" data-section="Apartments and colonies"><div className="wrap">
      <Heading icon={Building2} eyebrow="Apartments and colonies" title="Homes we visit in" accent={area.name}>Your building is not here? We come to every home in {area.name}. Please tell the security gate before the technician arrives.</Heading>
      <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {homes.map((h) => {
          const Icon = h.kind === "apartments" || h.kind === "township" ? Building2 : House
          return <li key={h.name} className="card flex items-start gap-3 px-4 py-3.5"><Icon className="mt-0.5 h-5 w-5 shrink-0 text-flame" aria-hidden /><span className="min-w-0"><span className="block font-semibold leading-snug">{h.name}</span><span className="text-sm text-body">{h.where}</span></span></li>
        })}
      </ul>
      <p className="mt-5 max-w-3xl text-sm text-body">Building names are shown only to tell you where we go. We are an independent service, not linked to these societies or their builders.</p>
    </div></section>
  )
}
