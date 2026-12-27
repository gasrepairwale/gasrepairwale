import type { MetadataRoute } from "next"
import { CATEGORIES, SERVICES } from "@/data/catalog"
import { imageSrc, servicePath } from "@/lib/catalog"
import { PAGES } from "@/lib/pages"
import { SITE } from "@/lib/site"

/** Change this when prices, services or areas change. Do not use new Date(). */
const UPDATED = "2026-12-26"

export default function sitemap(): MetadataRoute.Sitemap {
  const images = new Map<string, string>([["", "hero-technician"], ...CATEGORIES.map((c): [string, string] => [`/services/${c.slug}`, c.image]), ...SERVICES.map((s): [string, string] => [servicePath(s), s.image])])
  return Object.keys(PAGES).map((path) => ({ url: SITE.url + path, lastModified: UPDATED, ...(images.has(path) && { images: [SITE.url + imageSrc(images.get(path)!)] }) }))
}
