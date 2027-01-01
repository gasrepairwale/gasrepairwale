import Link from "next/link"
import { ArrowRight, BadgeIndianRupee, CalendarCheck, CircleCheck, ClipboardList, EyeOff, IndianRupee, Lock, PhoneCall, ScanSearch, ShieldCheck, TriangleAlert, UserRoundCheck, Wallet, Wrench } from "lucide-react"
import { INSPECTION_FEE, LABOUR_CAP, WARRANTY_MONTHS, type Service } from "@/data/catalog"
import { PROBLEMS, START_HERE } from "@/data/problems"
import { getService, priceLabel, priceRange, rangeLabel, servicePath } from "@/lib/catalog"
import { CITIES } from "@/lib/site"
import { BookButton } from "./BookButton"
import { ContactLink } from "./ContactLink"
import { ServiceIcon } from "./icons"
import { Heading } from "./ui"

const STEPS = [
  [CalendarCheck, "Choose the service", "Pick the problem or part, or tell us you are not sure. No advance payment."],
  [PhoneCall, "We confirm the time", "Our team calls you to confirm the visit and asks for the brand of your stove or appliance."],
  [ScanSearch, "Check, then quote", "The technician finds the fault and gives you the price. Work starts only after you agree."],
  [ShieldCheck, "Repair and test", `The repair is tested and the gas joints are checked for leaks. Repairs carry a ${WARRANTY_MONTHS}-month warranty.`],
] as const

const PREPARE = [
  "Turn the stove or hob off an hour before, so it is cool to touch.",
  "Clear the counter and the space around the cylinder or gas valve.",
  "Keep the brand name and number of burners ready. A photo on WhatsApp helps.",
  "If you smell gas, do not wait. Close the valve, open the windows, go outside and call.",
]

export function HowItWorks() {
  return (
    <section className="section" data-section="How it works">
      <div className="wrap">
        <Heading icon={ClipboardList} eyebrow="How it works" title="From booking to" accent="blue flame" />
        <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map(([Icon, title, text], i) => (
            <li key={title} className="card rise relative overflow-hidden p-6">
              <span className="absolute -right-1 -top-4 font-display text-[5.5rem] font-extrabold leading-none text-cream-dark" aria-hidden>{i + 1}</span>
              <span className="relative grid h-12 w-12 place-items-center rounded-2xl bg-ink text-flame-soft"><Icon className="h-6 w-6" aria-hidden /></span>
              <h3 className="h3 relative mt-5">{title}</h3>
              <p className="relative mt-2 text-body">{text}</p>
            </li>
          ))}
        </ol>
        <div className="mt-6 rounded-3xl border border-line bg-white p-6 sm:p-7">
          <h3 className="h3">Before the technician arrives</h3>
          <ul className="mt-4 grid grid-cols-1 gap-3 text-body md:grid-cols-2 md:gap-x-10">
            {PREPARE.map((t) => <li key={t} className="flex gap-3"><CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-flame" aria-hidden />{t}</li>)}
          </ul>
        </div>
      </div>
    </section>
  )
}

export function PriceRules() {
  return (
    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      {([
        [BadgeIndianRupee, `₹${INSPECTION_FEE} visit fee`, "Adjusted in your bill when you go ahead with the repair."],
        [Wrench, `Labour up to ₹${LABOUR_CAP}`, "Per appliance, for part changes and minor repairs. Pipeline, chimney and geyser work is quoted after the visit."],
        [ShieldCheck, `${WARRANTY_MONTHS}-month repair warranty`, "If the same problem comes back, we visit again and fix it."],
      ] as const).map(([Icon, title, text]) => (
        <li key={title} className="card p-6"><Icon className="h-7 w-7 text-flame" aria-hidden /><p className="mt-4 font-display text-xl font-bold">{title}</p><p className="mt-1 text-body">{text}</p></li>
      ))}
    </ul>
  )
}

/** Price table for a list of services. On phones the time column is hidden. */
export function RateTable({ services, caption }: { services: Service[]; caption: string }) {
  return (
    <div className="card overflow-hidden shadow-card" data-section="Price table">
      <table className="w-full text-left">
        <caption className="sr-only">{caption}</caption>
        <thead className="bg-ink text-sm text-white">
          <tr><th className="px-4 py-3.5 font-semibold sm:px-6">Service</th><th className="hidden px-4 py-3.5 font-semibold sm:table-cell">Time</th><th className="px-4 py-3.5 text-right font-semibold">Price</th><th className="hidden px-6 py-3.5 sm:table-cell"><span className="sr-only">Book</span></th></tr>
        </thead>
        <tbody className="divide-y divide-line">
          {services.map((s) => (
            <tr key={`${s.category}/${s.id}`} className="group transition-colors hover:bg-cream">
              <td className="px-4 py-3.5 sm:px-6"><Link href={servicePath(s)} className="flex items-center gap-3 font-semibold hover:text-flame"><span className="tile max-sm:hidden"><ServiceIcon id={s.id} /></span>{s.name}</Link></td>
              <td className="hidden px-4 py-3.5 text-sm text-body sm:table-cell">{s.time}</td>
              <td className="px-4 py-3.5 text-right font-bold tabular-nums">{rangeLabel(s)}{s.kind === "parts" && <span className="block text-xs font-normal text-body">+ labour</span>}</td>
              <td className="hidden px-6 py-3.5 text-right sm:table-cell"><BookButton service={`${s.category}/${s.id}`} label={`Book ${s.name}`} className="btn-out">Book</BookButton></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/** "What you see, why, what to book" cards for a category, or the common ones from every category. */
export function Problems({ category, className = "bg-cream" }: { category?: string; className?: string }) {
  const list = category ? (PROBLEMS[category] ?? []).map((p) => ({ ...p, category })) : START_HERE.flatMap(([c, sign]) => (PROBLEMS[c] ?? []).filter((p) => p.sign === sign).map((p) => ({ ...p, category: c })))
  if (!list.length) return null
  return (
    <section className={`section ${className}`} data-section="Common problems">
      <div className="wrap">
        {category
          ? <Heading icon={TriangleAlert} eyebrow="Common problems" title="What you see, and" accent="what it means">Match your problem to find the right service.</Heading>
          : <Heading icon={TriangleAlert} eyebrow="Start here" title="What is wrong with" accent="your stove or hob?">Find your problem to see the likely cause, what to book and the price.</Heading>}
        <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {list.map((p) => {
            const s = getService(p.category, p.service)
            return s && (
              <li key={p.sign} className="card rise flex flex-col p-6">
                <h3 className="h3">{p.sign}</h3>
                <p className="mt-2 flex-1 text-body"><span className="font-semibold text-ink">Likely cause:</span> {p.cause}.</p>
                <Link href={servicePath(s)} className="group mt-5 flex items-center gap-3 border-t border-line pt-4">
                  <span className="tile"><ServiceIcon id={s.id} /></span>
                  <span className="flex-1"><span className="block font-semibold leading-snug group-hover:text-flame">{s.name}</span><span className="text-sm text-body">{priceLabel(s)}</span></span>
                  <ArrowRight className="h-4 w-4 text-flame" aria-hidden />
                </Link>
              </li>
            )
          })}
        </ul>
        {!category && (
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-line bg-white p-6">
            <p className="max-w-2xl"><strong className="block font-display text-lg">Not sure what is wrong?</strong><span className="text-body">Book a check-up. The technician finds the fault and tells you the price before any repair. The ₹{INSPECTION_FEE} visit is adjusted in your bill.</span></p>
            <BookButton>Book a check-up</BookButton>
          </div>
        )}
      </div>
    </section>
  )
}

/** Why the customer can trust us with the job and with their details. */
export function Promise() {
  return (
    <section className="section" data-section="Our promise">
      <div className="wrap">
        <Heading icon={UserRoundCheck} eyebrow="What you can expect" title="Your home, your money and" accent="your details are safe" />
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {([
            [IndianRupee, "No surprise bill", ["Stove and hob prices are on this website", "You approve the price before work starts", "Nothing to pay in advance"]],
            [ShieldCheck, "Safe gas work", ["Joints checked for leaks after every repair", "Pipelines pressure tested before use", "You are shown where to close the gas"]],
            [Lock, "Private by default", ["Your number goes only to our booking team", "This site uses an encrypted connection", "We do not sell your details. Ask us to delete them any time"]],
          ] as const).map(([Icon, title, points], i) => (
            <div key={title} className={`rise rounded-3xl p-7 ${i === 2 ? "bg-ink text-white" : "border border-line bg-white"}`}>
              <span className={`grid h-14 w-14 place-items-center rounded-2xl ${i === 2 ? "bg-ink-soft text-flame-soft" : "bg-flame-tint text-flame"}`}><Icon className="h-7 w-7" aria-hidden /></span>
              <h3 className="mt-5 font-display text-xl font-bold">{title}</h3>
              <ul className={`mt-3 space-y-2.5 ${i === 2 ? "text-white/75" : "text-body"}`}>
                {points.map((t) => <li key={t} className="flex gap-2.5"><span className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${i === 2 ? "bg-flame-soft" : "bg-flame"}`} aria-hidden />{t}</li>)}
              </ul>
              {i === 2 && <Link href="/privacy-policy" className="mt-5 inline-flex min-h-10 items-center gap-2 font-semibold text-flame-soft hover:underline"><EyeOff className="h-4 w-4" aria-hidden />How we use your details</Link>}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/** Closing call to action. Shows one city's number when the page belongs to a city. */
export function CtaBand({ city, title = "Stove, hob or pipeline trouble?", afterFaq }: { city?: string; title?: string; afterFaq?: boolean }) {
  const cities = city ? CITIES.filter((c) => c.slug === city) : [CITIES[0], CITIES[2]]
  return (
    <section className={`bg-cream pb-14 sm:pb-20 ${afterFaq ? "" : "pt-14 sm:pt-20"}`} data-section="Closing banner">
      <div className="wrap">
        <div className="grid grid-cols-1 items-center gap-8 rounded-3xl bg-flame p-7 text-white sm:p-12 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <h2 className="h2">{title}</h2>
            <p className="mt-3 text-lg text-white/90">Book a visit now. We call you to confirm the time, and you pay only after the work is done.</p>
          </div>
          <div className="flex flex-col gap-3">
            <BookButton className="btn w-full bg-white text-ink hover:bg-cream"><CalendarCheck className="h-4 w-4" aria-hidden />Book a visit</BookButton>
            {cities.map((c) => <ContactLink key={c.slug} type="call" city={c.slug} className="btn w-full bg-ink text-white hover:bg-ink-soft">{city ? c.name : c.slug === "pune" ? "Pune, Mumbai" : c.name}: {c.phone}</ContactLink>)}
          </div>
        </div>
      </div>
    </section>
  )
}

/** Four short reasons under a page hero. */
export function TrustChips() {
  return (
    <ul className="grid grid-cols-2 gap-2 text-sm font-semibold leading-snug sm:gap-2.5">
      {([[BadgeIndianRupee, "See the price before you book"], [Wallet, `₹${INSPECTION_FEE} visit, adjusted in the bill`], [ShieldCheck, `${WARRANTY_MONTHS}-month repair warranty`], [Lock, "Pay after the work is done"]] as const).map(([Icon, t]) => (
        <li key={t} className="flex items-center gap-2.5 rounded-2xl border border-line bg-white px-3 py-3 sm:gap-3 sm:px-3.5"><Icon className="h-5 w-5 shrink-0 text-flame" aria-hidden />{t}</li>
      ))}
    </ul>
  )
}

/** schema.org offer for a service, or undefined when it has no listed price. */
export function offerSchema(s: Service) {
  const r = priceRange(s)
  return r ? { "@type": "AggregateOffer", priceCurrency: "INR", lowPrice: r.min, highPrice: r.max, offerCount: s.groups.flatMap((g) => g.options).filter((o) => !o.addOn).length } : undefined
}
