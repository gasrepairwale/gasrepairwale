import type { Metadata } from "next"
import { SITE } from "@/lib/site"

export function pageMeta(title: string, description: string, path: string): Metadata {
  const url = SITE.url + (path === "/" ? "" : path)
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: "website", locale: "en_IN", siteName: SITE.name, url, title, description, images: ["/opengraph-image"] },
    twitter: { card: "summary_large_image", title, description, images: ["/opengraph-image"] },
  }
}
