import type { MetadataRoute } from "next"
import { SITE } from "@/lib/site"

/** AI search bots are named so it is clear they are welcome. A named bot ignores the "*" group, so each group blocks /api/ itself. */
const AI_BOTS = ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-SearchBot", "Claude-User", "PerplexityBot", "Perplexity-User", "Google-Extended", "Applebot-Extended"]

export default function robots(): MetadataRoute.Robots {
  return {
    rules: ["*", AI_BOTS].map((userAgent) => ({ userAgent, allow: "/", disallow: "/api/" })),
    sitemap: `${SITE.url}/sitemap.xml`,
  }
}
