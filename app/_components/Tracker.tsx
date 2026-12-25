"use client"

import { usePathname } from "next/navigation"
import { useEffect } from "react"
import { addStep, track } from "@/lib/track"

/** Records every click on a link, button or accordion. Details come from data attributes, see lib/track.ts. */
export function Tracker() {
  const path = usePathname()

  useEffect(() => addStep(`Page ${path}`), [path])

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest<HTMLElement>("a, button, summary, [data-ev]")
      if (!el || el.dataset.ev === "none") return
      const href = el.getAttribute("href") ?? ""
      const name = href.startsWith("tel:") ? "phone_call" : href.includes("wa.me/") ? "whatsapp_contact" : el.dataset.ev || (href ? "link_click" : "button_click")
      const label = (el.getAttribute("aria-label") || el.innerText || href).replace(/\s+/g, " ").trim().slice(0, 100)
      track(name, {
        label,
        section: el.closest<HTMLElement>("[data-section]")?.dataset.section ?? "Page",
        service: el.dataset.service,
        city: el.dataset.city,
      })
    }
    // Capture phase: runs before a click closes a menu or leaves the page.
    document.addEventListener("click", onClick, true)
    return () => document.removeEventListener("click", onClick, true)
  }, [])

  return null
}
