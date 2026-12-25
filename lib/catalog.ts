import { CATEGORIES, SERVICES, type Service } from "@/data/catalog"

export const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`

export const getCategory = (slug: string) => CATEGORIES.find((c) => c.slug === slug)
export const getService = (category: string, id: string) => SERVICES.find((s) => s.category === category && s.id === id)
export const servicesIn = (category: string) => SERVICES.filter((s) => s.category === category)
export const servicePath = (s: Pick<Service, "category" | "id">) => `/services/${s.category}/${s.id}`
export const imageSrc = (name: string) => `/images/services/${name}.webp`
export const optionsOf = (s: Service) => s.groups.flatMap((g) => g.options)

/** Lowest and highest listed price without add-ons such as a nut, or null when the service is quoted after a visit. */
export function priceRange(s: Service): { min: number; max: number } | null {
  const prices = optionsOf(s).flatMap((o) => (o.price === null || o.addOn ? [] : [o.price]))
  return prices.length ? { min: Math.min(...prices), max: Math.max(...prices) } : null
}

export function priceLabel(s: Service): string {
  const r = priceRange(s)
  if (!r) return "Quote after visit"
  return `${r.min === r.max ? "" : "Starts at "}${inr(r.min)}${s.kind === "parts" ? " + labour" : s.kind === "visit" ? " visit" : ""}`
}

export function rangeLabel(s: Service): string {
  const r = priceRange(s)
  if (!r) return "Quote after visit"
  return r.min === r.max ? inr(r.min) + (s.kind === "visit" ? " visit" : "") : `${inr(r.min)} to ${inr(r.max)}`
}

/** Lowest full price in a category. Part prices are left out because labour is added to them. */
export function categoryFrom(slug: string): string {
  const mins = servicesIn(slug).filter((s) => s.kind !== "parts").flatMap((s) => priceRange(s)?.min ?? [])
  return mins.length ? `From ${inr(Math.min(...mins))}` : "Quote after visit"
}

export function searchServices(query: string): Service[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  return SERVICES.filter((s) => {
    const text = [s.name, getCategory(s.category)?.name, ...s.points, ...optionsOf(s).map((o) => o.name)].join(" ").toLowerCase()
    return words.every((w) => text.includes(w))
  })
}
