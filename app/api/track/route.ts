import { clientIp, createLimiter, isSameSite } from "@/lib/guard"
import { escapeHtml, htmlRows, sendTelegram } from "@/lib/notify"
import { getCity } from "@/lib/site"
import { ALERTS, type AlertName } from "@/lib/track"
import { clip, visitRows } from "@/lib/visit"

const allow = createLimiter(60, 10 * 60_000)
/** The same tap repeated within 15 seconds sends one message. */
const once = createLimiter(1, 15_000)

/** Tells the team about taps and form steps. See lib/track.ts for the list. */
export async function POST(req: Request) {
  const done = new Response(null, { status: 204 })
  const ip = clientIp(req)
  if (!isSameSite(req) || !allow(ip)) return done
  const body = await req.text()
  if (body.length > 4000) return done
  try {
    const e = JSON.parse(body)
    if (typeof e?.name !== "string" || !Object.hasOwn(ALERTS, e.name)) return done
    const label = clip(e.label, 120)
    if (!once(`${ip}|${e.name}|${label}`)) return done
    const rows = ([
      ["Button", label],
      ["Where", clip(e.section, 80)],
      ["Service", clip(e.service, 100)],
      ["City", getCity(clip(e.city, 20))?.name ?? ""],
      ["Details", clip(e.detail, 300)],
      ["Page", clip(e.page, 200)],
      ...visitRows(e.visit),
    ] as [string, string][]).filter(([, v]) => v)
    if (process.env.BOOKING_DRY_RUN === "1") console.log("[track dry run]", e.name, JSON.stringify(rows))
    else await sendTelegram(`<b>${escapeHtml(ALERTS[e.name as AlertName])}</b>\n\n${htmlRows(rows)}`)
  } catch {
    // A bad beacon is not worth an error.
  }
  return done
}
