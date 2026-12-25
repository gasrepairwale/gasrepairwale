import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, Clock, ListChecks, Plus, ShieldCheck } from "lucide-react"
import { WARRANTY_MONTHS, type Service } from "@/data/catalog"
import { getCategory, imageSrc, optionsOf, priceLabel, servicePath } from "@/lib/catalog"
import { BookButton } from "./BookButton"
import { ServiceIcon } from "./icons"

export function ServiceCard({ service: s }: { service: Service }) {
  const key = `${s.category}/${s.id}`
  const count = optionsOf(s).length
  return (
    <article className="card group flex flex-col p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-line-dark hover:shadow-lift sm:p-6" data-section="Service card">
      <div className="flex flex-1 gap-4 sm:gap-6">
        <div className="min-w-0 flex-1">
          <p className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-flame-tint px-2.5 py-1 text-xs font-semibold text-flame-dark"><ServiceIcon id={s.id} className="h-3.5 w-3.5" />{getCategory(s.category)?.short}</p>
          <h3 className="font-display text-lg font-bold leading-snug sm:text-xl"><Link href={servicePath(s)} className="-my-1 inline-block py-1 hover:text-flame">{s.name}</Link></h3>
          <p className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-0.5">
            <strong className="text-[1.05rem]">{priceLabel(s)}</strong>
            <span className="inline-flex items-center gap-1 text-sm text-body"><Clock className="h-3.5 w-3.5" aria-hidden />{s.time}</span>
          </p>
          <ul className="mt-3 space-y-1.5 text-sm text-body">
            {s.points.map((p) => <li key={p} className="flex gap-2.5"><span className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 rounded-full bg-flame" aria-hidden />{p}</li>)}
          </ul>
        </div>
        <div className="w-24 shrink-0 text-center sm:w-32">
          <Link href={servicePath(s)} aria-label={`${s.name} page`} className="relative block aspect-square overflow-hidden rounded-2xl bg-cream">
            <Image src={imageSrc(s.image)} alt="" fill sizes="128px" className="object-cover transition-transform duration-500 group-hover:scale-105" />
          </Link>
          <BookButton service={key} ev="add" label={`Add ${s.name}`} className="relative -mt-5 inline-flex h-10 w-[84%] items-center justify-center gap-1 rounded-xl border border-flame bg-white text-sm font-bold text-flame shadow-card transition-colors hover:bg-flame hover:text-white">Add<Plus className="h-4 w-4" aria-hidden /></BookButton>
        </div>
      </div>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3.5 text-sm">
        <span className="inline-flex items-center gap-1.5 text-body">
          {s.kind === "quote" ? <><ListChecks className="h-4 w-4 text-leaf" aria-hidden />Written quote first</> : <><ShieldCheck className="h-4 w-4 text-leaf" aria-hidden />{WARRANTY_MONTHS}-month warranty</>}
        </span>
        <BookButton service={key} ev="view_details" className="link inline-flex min-h-10 items-center gap-1" label={`View details of ${s.name}`}>View details{count > 1 && ` (${count} options)`}<ArrowUpRight className="h-4 w-4" aria-hidden /></BookButton>
      </div>
    </article>
  )
}
