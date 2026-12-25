import { NextResponse } from "next/server"
import { parseBooking } from "@/lib/booking"
import { clientIp, createLimiter, isSameSite } from "@/lib/guard"
import { notifyBooking } from "@/lib/notify"
import { visitRows } from "@/lib/visit"

const allow = createLimiter(5, 10 * 60_000)
const FAILED = "We could not send your booking. Please call or WhatsApp us."

export async function POST(req: Request) {
  if (!isSameSite(req)) return NextResponse.json({ error: "Not allowed." }, { status: 403 })
  if (!allow(clientIp(req))) return NextResponse.json({ error: "Too many requests. Please call or WhatsApp us." }, { status: 429 })

  const body = await req.text()
  if (body.length > 10_000) return NextResponse.json({ error: "Request too large." }, { status: 413 })
  let raw: Record<string, unknown>
  try {
    raw = JSON.parse(body)
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 })
  }
  // Bots fill the hidden field. Answer as if it worked and send nothing.
  if (raw?.company) return NextResponse.json({ ok: true })

  const parsed = parseBooking(raw)
  if (!parsed.ok) return NextResponse.json({ error: "Please check the form.", errors: parsed.errors }, { status: 400 })
  if (!(await notifyBooking(parsed.booking, visitRows(raw.visit)))) return NextResponse.json({ error: FAILED }, { status: 502 })
  return NextResponse.json({ ok: true })
}
