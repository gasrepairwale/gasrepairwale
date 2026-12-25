import Image from "next/image"
import Link from "next/link"
import { Clock, ListChecks, ShieldCheck } from "lucide-react"
import { WARRANTY_DAYS, type Service } from "@/data/catalog"
import { imageSrc, optionsOf, priceLabel, servicePath } from "@/lib/catalog"
import { BookButton } from "./BookButton"

export function ServiceCard({ service: s }: { service: Service }) {
  const key = `${s.category}/${s.id}`
  const count = optionsOf(s).length
  return (
    <article className="card flex flex-col p-4 transition-shadow hover:shadow-card sm:p-5">
      <div className="flex flex-1 gap-4">
        <div className="min-w-0 flex-1">
          <h3 className="text-lg font-bold leading-snug"><Link href={servicePath(s)} className="hover:text-flame">{s.name}</Link></h3>
          <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-0.5">
            <strong>{priceLabel(s)}</strong>
            <span className="inline-flex items-center gap-1 text-sm text-body"><Clock className="h-3.5 w-3.5" aria-hidden />{s.time}</span>
          </p>
          <ul className="mt-2.5 space-y-1 text-sm text-body">
            {s.points.map((p) => <li key={p} className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-flame" aria-hidden />{p}</li>)}
          </ul>
        </div>
        <div className="w-24 shrink-0 sm:w-28">
          <div className="relative aspect-square overflow-hidden rounded-xl bg-cream">
            <Image src={imageSrc(s.image)} alt="" fill sizes="112px" className="object-cover" />
          </div>
          <BookButton service={key} label={`Add ${s.name}`} className="mt-2 h-10 w-full rounded-lg border border-flame bg-white text-sm font-bold text-flame hover:bg-flame-tint">Add</BookButton>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3 text-sm">
        <span className="inline-flex items-center gap-1.5 text-body">
          {s.kind === "quote" ? <><ListChecks className="h-4 w-4" aria-hidden />Written quote first</> : <><ShieldCheck className="h-4 w-4" aria-hidden />{WARRANTY_DAYS}-day warranty</>}
        </span>
        <BookButton service={key} className="link inline-flex min-h-9 items-center" label={`View details of ${s.name}`}>View details{count > 1 && ` (${count} options)`}</BookButton>
      </div>
    </article>
  )
}
