import type { Metadata } from "next"
import { PAGES, shareImage } from "@/lib/pages"
import { SITE } from "@/lib/site"

export function pageMeta(title: string, description: string, path: string): Metadata {
  const key = path === "/" ? "" : path
  const share = PAGES[key]
  // Stops the build when a new page has no share picture.
  if (!share) throw new Error(`Add ${path} to lib/pages.ts and run "npm run share-images"`)
  const url = SITE.url + key
  const images = [{ url: shareImage(key), width: 1200, height: 630, type: "image/jpeg", alt: `${share.title}. ${SITE.name}` }]
  return {
    title,
    description,
    alternates: { canonical: url },
    // Lets Google show a large photo and a full text preview in results.
    robots: { "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    openGraph: { type: path.startsWith("/guides/") ? "article" : "website", locale: "en_IN", siteName: SITE.name, url, title, description, images },
    twitter: { card: "summary_large_image", title, description, images },
  }
}
