import { CATEGORY_FAQS } from "@/data/answers"
import { CATEGORIES, INSPECTION_FEE, LABOUR_CAP, WARRANTY_MONTHS, type Faq } from "@/data/catalog"
import { inr, priceLabel, servicePath, servicesIn } from "@/lib/catalog"
import { CITIES, SITE } from "@/lib/site"

/** The long version of llms.txt: every price option and question, from the same data as the pages. */
export const dynamic = "force-static"

const questions = (faqs: Faq[] = []) => faqs.flatMap((f) => [`Q: ${f.q}`, `A: ${f.a}`, ""])

export function GET() {
  const lines = [
    `# ${SITE.name}: all services and prices`,
    "",
    ...CITIES.map((c) => `- ${c.name}: ${c.phone}`),
    `- Visit fee ${inr(INSPECTION_FEE)}, adjusted in the bill. Where a price says "+ labour", labour is up to ${inr(LABOUR_CAP)} per appliance. Warranty ${WARRANTY_MONTHS} months.`,
    "",
    ...CATEGORIES.flatMap((c) => [
      `## ${c.name}`, "", c.intro, "", ...questions(CATEGORY_FAQS[c.slug]),
      ...servicesIn(c.slug).flatMap((s) => [
        `### ${s.name}`, "", SITE.url + servicePath(s), "", s.about, "",
        `Price: ${priceLabel(s)}. Time: ${s.time}.`,
        ...s.groups.flatMap((g) => g.options.map((o) => `- ${g.name}, ${o.name}: ${o.price === null ? "quote after visit" : inr(o.price)}${o.unit ? ` ${o.unit}` : ""}`)),
        `Included: ${s.included.join("; ")}`, `Not included: ${s.excluded.join("; ")}`, "", ...questions(s.faqs),
      ]),
    ]),
  ]
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } })
}
