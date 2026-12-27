import { AREAS } from "@/data/areas"
import { ANSWERS, BRANDS } from "@/data/answers"
import { CATEGORIES, INSPECTION_FEE, LABOUR_CAP, WARRANTY_MONTHS } from "@/data/catalog"
import { GUIDES } from "@/data/guides"
import { priceLabel, servicePath, servicesIn } from "@/lib/catalog"
import { CITIES, officeText, SITE } from "@/lib/site"

/** Plain text summary of the site for AI assistants. Built from the same data as the pages, so prices cannot differ. */
export const dynamic = "force-static"

export function GET() {
  const u = SITE.url
  const lines = [
    `# ${SITE.name}`,
    "",
    `> ${ANSWERS.home.a}`,
    "",
    ...CITIES.map((c) => `- ${c.name}: phone and WhatsApp ${c.phone}. ${c.office ? "Office: " : ""}${officeText(c)}`),
    `- Email: ${SITE.email}`,
    `- Hours: ${SITE.hours.text}`,
    `- Visit fee: ₹${INSPECTION_FEE}, adjusted in the bill if you repair`,
    `- Labour for parts and minor repairs: extra, up to ₹${LABOUR_CAP} per appliance. Quoted work has labour in the quote`,
    `- Warranty: ${WARRANTY_MONTHS} months on repairs and new pipelines`,
    "- Payment: after the work, by cash or UPI",
    ...BRANDS.map(([group, names]) => `- Brands repaired, ${group.toLowerCase()}: ${names.join(", ")} and others.`),
    `- Independent service, not an authorised centre.`,
    "",
    ...CATEGORIES.flatMap((c) => [`## [${c.name}](${u}/services/${c.slug})`, "", c.description, "", ...servicesIn(c.slug).map((s) => `- [${s.name}](${u}${servicePath(s)}): ${priceLabel(s)}, ${s.time}`), ""]),
    "## Guides",
    "",
    ...GUIDES.map((g) => `- [${g.question}](${u}/guides/${g.slug}): ${g.answer}`),
    "",
    "## Areas",
    "",
    ...CITIES.map((c) => `- [${c.name}](${u}/locations/${c.slug}): ${AREAS.filter((a) => a.city === c.slug).map((a) => a.name).join(", ")}`),
    "",
    "## Other pages",
    "",
    `- [Every price option and question in one file](${u}/llms-full.txt)`,
    `- [Full price list](${u}/pricing)`,
    `- [About](${u}/about)`,
    `- [Contact](${u}/contact)`,
    "",
  ]
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } })
}
