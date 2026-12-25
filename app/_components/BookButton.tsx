"use client"

import type { ReactNode } from "react"
import { useBooking } from "./BookingProvider"

interface Props {
  /** "category/service" */
  service?: string
  /** Option selected when the popup opens */
  option?: string
  className?: string
  label?: string
  children: ReactNode
}

export function BookButton({ service, option, className = "btn-flame", label, children }: Props) {
  const { showOptions, book } = useBooking()
  return (
    <button type="button" className={className} aria-label={label} aria-haspopup="dialog" onClick={() => (service ? showOptions(service, option) : book())}>
      {children}
    </button>
  )
}
