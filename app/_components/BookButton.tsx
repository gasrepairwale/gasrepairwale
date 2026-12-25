"use client"

import type { ReactNode } from "react"
import { SERVICES } from "@/data/catalog"
import { useBooking } from "./BookingProvider"

interface Props {
  /** "category/service" */
  service?: string
  /** Option selected when the popup opens */
  option?: string
  /** Event name for tracking */
  ev?: "book_click" | "view_details" | "add"
  className?: string
  label?: string
  children: ReactNode
}

export function BookButton({ service, option, ev = "book_click", className = "btn-flame", label, children }: Props) {
  const { showOptions, book } = useBooking()
  const name = SERVICES.find((s) => `${s.category}/${s.id}` === service)?.name
  return (
    <button type="button" className={className} aria-label={label} aria-haspopup="dialog" data-ev={ev} data-service={name} onClick={() => (service ? showOptions(service, option) : book())}>
      {children}
    </button>
  )
}
