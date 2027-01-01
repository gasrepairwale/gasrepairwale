import type { CitySlug } from "@/data/areas"

export const SITE = {
  name: "Gas Repair Wale",
  url: "https://gasrepairwale.com",
  email: "info@gasrepairwale.com",
  since: "2013",
  /** Every day, same as the time slots in lib/booking.ts. */
  hours: { text: "Every day, 8 am to 8 pm", opens: "08:00", closes: "20:00" },
  gaId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "G-ELBP9XJCKC",
}

export interface City {
  slug: CitySlug
  name: string
  state: string
  phone: string
  /** Digits with country code, for tel: and wa.me links. */
  phoneRaw: string
  /** Left out where technicians visit homes but there is no office to walk in to. */
  office?: { street: string; locality: string; pin: string }
  /** Piped gas company and its 24-hour number, taken from the company's own website. */
  png: { name: string; short: string; emergency: string }
}

/** Order used in menus and lists. Mumbai shares its number with Pune, so lists of numbers use the first and last. */
export const CITIES: City[] = [
  { slug: "hyderabad", name: "Hyderabad", state: "Telangana", phone: "+91 63047 39440", phoneRaw: "916304739440", png: { name: "Bhagyanagar Gas Limited", short: "BGL", emergency: "1800 599 6991" } },
  { slug: "mumbai", name: "Mumbai", state: "Maharashtra", phone: "+91 89051 67105", phoneRaw: "918905167105", office: { street: "Shop No. 1, Dalvi Plazza, Om Nagar, JB Nagar, Andheri East", locality: "Mumbai", pin: "400059" }, png: { name: "Mahanagar Gas Limited", short: "MGL", emergency: "1800 266 9944" } },
  { slug: "pune", name: "Pune", state: "Maharashtra", phone: "+91 89051 67105", phoneRaw: "918905167105", office: { street: "Sr No. 123, Ganesh Nagar, Phursungi, Pune-Saswad Road", locality: "Pune", pin: "412308" }, png: { name: "Maharashtra Natural Gas Limited", short: "MNGL", emergency: "9011 676 767" } },
]

export const getCity = (slug?: string) => CITIES.find((c) => c.slug === slug)

/** City from a /locations/<city>/... path. Other pages fall back to the main number. */
export const cityFromPath = (path: string) => getCity(path.match(/^\/locations\/([^/]+)/)?.[1])

/** Office address, or how the city is served when there is no office. */
export const officeText = (c: City) => (c.office ? `${c.office.street}, ${c.office.locality} ${c.office.pin}` : `Home visits only. Our technicians come to you anywhere in ${c.name}.`)

export const telHref = (c: City) => `tel:+${c.phoneRaw}`

export const waHref = (c: City, text: string) => `https://wa.me/${c.phoneRaw}?text=${encodeURIComponent(text)}`
