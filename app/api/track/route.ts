import { clientIp, createLimiter, isSameSite } from "@/lib/guard"
import { escapeHtml, sendTelegram } from "@/lib/notify"
import { getCity } from "@/lib/site"

const allow = createLimiter(10, 10 * 60_000)

/** Tells the team when someone taps Call or WhatsApp. */
export async function POST(req: Request) {
  if (!isSameSite(req) || !allow(clientIp(req))) return new Response(null, { status: 204 })
  const body = await req.text()
  if (body.length < 1000 && process.env.BOOKING_DRY_RUN !== "1") {
    try {
      const { type, city, page } = JSON.parse(body)
      const action = type === "call" ? "Call" : "WhatsApp"
      await sendTelegram(`<b>${action} tapped</b>\nCity: ${getCity(city)?.name ?? "Not known"}\nPage: ${escapeHtml(String(page).slice(0, 200))}`)
    } catch {
      // A bad beacon is not worth an error.
    }
  }
  return new Response(null, { status: 204 })
}
