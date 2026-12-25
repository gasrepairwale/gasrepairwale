import Link from "next/link"
import { INSPECTION_FEE, LABOUR_CAP, WARRANTY_DAYS, type Service } from "@/data/catalog"
import { priceRange, rangeLabel, servicePath } from "@/lib/catalog"
import { BookButton } from "./BookButton"
import { Heading } from "./ui"

const STEPS = [
  ["Choose the service", "Pick the problem or part, or tell us you are not sure. No advance payment."],
  ["We confirm the time", "Our team calls you to confirm the visit and asks for your stove or hob brand."],
  ["Check, then quote", "The technician finds the fault and gives you the price. Work starts only after you agree."],
  ["Repair and test", `Every burner is lit and joints are checked for leaks. Repairs carry a ${WARRANTY_DAYS}-day warranty.`],
]

export function HowItWorks() {
  return (
    <section className="section">
      <div className="wrap">
        <Heading title="How a visit works" />
        <ol className="grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map(([title, text], i) => (
            <li key={title} className="border-t-2 border-flame pt-4">
              <span className="text-2xl font-extrabold text-flame">{i + 1}</span>
              <h3 className="mt-1 text-lg font-bold">{title}</h3>
              <p className="mt-1 text-body">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export function PriceRules() {
  return (
    <ul className="grid gap-4 sm:grid-cols-3">
      {[
        [`₹${INSPECTION_FEE} visit fee`, "Adjusted in your bill when you go ahead with the repair."],
        [`Labour up to ₹${LABOUR_CAP}`, "Per appliance, for part changes and minor repairs. Steam cleaning already includes labour."],
        [`${WARRANTY_DAYS}-day repair warranty`, "If the same problem comes back, we visit again and fix it."],
      ].map(([title, text]) => (
        <li key={title} className="card p-5"><p className="text-lg font-extrabold">{title}</p><p className="mt-1 text-body">{text}</p></li>
      ))}
    </ul>
  )
}

/** Price table for a list of services. On phones the time column is hidden. */
export function RateTable({ services, caption }: { services: Service[]; caption: string }) {
  return (
    <div className="card overflow-hidden">
      <table className="w-full text-left">
        <caption className="sr-only">{caption}</caption>
        <thead className="bg-cream text-sm">
          <tr><th className="px-4 py-3">Service</th><th className="hidden px-4 py-3 sm:table-cell">Time</th><th className="px-4 py-3 text-right">Price</th><th className="hidden px-4 py-3 sm:table-cell"><span className="sr-only">Book</span></th></tr>
        </thead>
        <tbody className="divide-y divide-line">
          {services.map((s) => (
            <tr key={s.id}>
              <td className="px-4 py-3"><Link href={servicePath(s)} className="font-semibold hover:text-flame hover:underline">{s.name}</Link></td>
              <td className="hidden px-4 py-3 text-sm text-body sm:table-cell">{s.time}</td>
              <td className="px-4 py-3 text-right font-bold">{rangeLabel(s)}{s.kind === "parts" && <span className="block text-xs font-normal text-body">+ labour</span>}</td>
              <td className="hidden px-4 py-3 text-right sm:table-cell"><BookButton service={`${s.category}/${s.id}`} label={`Book ${s.name}`} className="h-9 rounded-full border border-flame px-4 text-sm font-bold text-flame hover:bg-flame-tint">Book</BookButton></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/** schema.org offer for a service, or undefined when it has no listed price. */
export function offerSchema(s: Service) {
  const r = priceRange(s)
  return r ? { "@type": "AggregateOffer", priceCurrency: "INR", lowPrice: r.min, highPrice: r.max, offerCount: s.groups.flatMap((g) => g.options).length } : undefined
}

