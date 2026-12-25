import type { MetadataRoute } from "next"
import { AREAS } from "@/data/areas"
import { CATEGORIES, SERVICES } from "@/data/catalog"
import { GUIDES } from "@/data/guides"
import { imageSrc, servicePath } from "@/lib/catalog"
import { CITIES, SITE } from "@/lib/site"

/** Change this when prices, services or areas change. Do not use new Date(). */
const UPDATED = "2026-12-26"

export default function sitemap(): MetadataRoute.Sitemap {
  const images = new Map<string, string>([["", "hero-technician"], ...CATEGORIES.map((c): [string, string] => [`/services/${c.slug}`, c.image]), ...SERVICES.map((s): [string, string] => [servicePath(s), s.image])])
  return [
    "",
    ...["/services", "/pricing", "/locations", "/guides", "/about", "/contact", "/privacy-policy", "/terms-of-service"],
    ...CATEGORIES.map((c) => `/services/${c.slug}`),
    ...SERVICES.map(servicePath),
    ...GUIDES.map((g) => `/guides/${g.slug}`),
    ...CITIES.map((c) => `/locations/${c.slug}`),
    ...AREAS.map((a) => `/locations/${a.city}/${a.slug}`),
  ].map((path) => ({ url: SITE.url + path, lastModified: UPDATED, ...(images.has(path) && { images: [SITE.url + imageSrc(images.get(path)!)] }) }))
}
