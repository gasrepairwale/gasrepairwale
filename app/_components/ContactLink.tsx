import type { ReactNode } from "react"
import { Phone } from "lucide-react"
import { getCity, telHref, waHref } from "@/lib/site"
import { WhatsAppIcon } from "./WhatsAppIcon"

interface Props {
  type: "call" | "whatsapp"
  city: string
  className?: string
  /** WhatsApp text */
  message?: string
  icon?: boolean
  label?: string
  service?: string
  children: ReactNode
}

/** Every Call and WhatsApp link goes through here so each city gets its own number. <Tracker /> records the tap. */
export function ContactLink({ type, city, className, message, icon = true, label, service, children }: Props) {
  const c = getCity(city) ?? getCity("pune")!
  const href = type === "call" ? telHref(c) : waHref(c, message ?? "Hi, I need gas stove or hob repair. Please share the available time.")
  return (
    <a href={href} aria-label={label} className={className} data-city={c.slug} data-service={service} {...(type === "whatsapp" ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {icon && (type === "call" ? <Phone className="h-4 w-4 shrink-0" aria-hidden /> : <WhatsAppIcon className="h-4 w-4 shrink-0" />)}
      {children}
    </a>
  )
}
