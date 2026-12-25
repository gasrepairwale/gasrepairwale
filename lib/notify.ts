import nodemailer from "nodemailer"
import { bookingRows, type Booking } from "@/lib/booking"

type Row = [string, string]

export const escapeHtml = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`)

/** Sends one Telegram message. HTML mode with escaping, so names like "a_b" cannot break it. */
export async function sendTelegram(html: string): Promise<boolean> {
  const token = process.env.TELEGRAM_BOT_TOKEN
  const chat = process.env.TELEGRAM_CHAT_ID
  if (!token || !chat) return false
  try {
    const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chat, text: html, parse_mode: "HTML", disable_web_page_preview: true }),
      signal: AbortSignal.timeout(8000),
    })
    if (!res.ok) console.error("[telegram] rejected with status", res.status)
    return res.ok
  } catch (e) {
    console.error("[telegram] failed:", (e as Error).name)
    return false
  }
}

async function sendMail(subject: string, html: string): Promise<boolean> {
  const { SMTP_HOST: host, SMTP_USER: user, SMTP_PASS: pass } = process.env
  const to = process.env.MAIL_TO || user
  if (!host || !user || !pass || !to) return false
  const port = Number(process.env.SMTP_PORT || 587)
  try {
    await nodemailer
      .createTransport({ host, port, secure: port === 465, auth: { user, pass }, connectionTimeout: 8000, greetingTimeout: 8000, socketTimeout: 10000 })
      .sendMail({ from: process.env.MAIL_FROM || user, to, subject, html })
    return true
  } catch (e) {
    console.error("[mail] failed:", (e as Error).message)
    return false
  }
}

export const htmlRows = (rows: Row[]) => rows.map(([k, v]) => `<b>${k}:</b> ${escapeHtml(v)}`).join("\n")

/** True when at least one channel accepted the booking. The customer sees success only then. */
export async function notifyBooking(b: Booking, visit: Row[] = []): Promise<boolean> {
  const rows: Row[] = [...bookingRows(b), ["Page", b.page || "/"], ...visit]
  if (process.env.BOOKING_DRY_RUN === "1") {
    console.log("[booking dry run]", JSON.stringify(rows))
    return true
  }
  const telegram = `🔔 <b>New booking</b>\n\n${htmlRows(rows)}\n\n<a href="https://wa.me/91${b.phone}">WhatsApp customer</a>`
  const mail = `<h2>New booking</h2><table cellpadding="6">${rows.map(([k, v]) => `<tr><td><b>${k}</b></td><td>${escapeHtml(v)}</td></tr>`).join("")}</table><p><a href="tel:+91${b.phone}">Call customer</a> | <a href="https://wa.me/91${b.phone}">WhatsApp</a></p>`
  const sent = await Promise.all([sendTelegram(telegram), sendMail(`New booking: ${b.service}, ${b.area || b.city.name}`, mail)])
  return sent.some(Boolean)
}
