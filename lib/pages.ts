import { AREAS } from "@/data/areas"
import { ARRIVAL, CATEGORIES, INSPECTION_FEE, SERVICES } from "@/data/catalog"
import { GUIDES } from "@/data/guides"
import { categoryFrom, priceLabel, servicePath } from "@/lib/catalog"
import { CITIES } from "@/lib/site"

/** What the share picture of a page says. WhatsApp, Facebook and others show it when the link is sent. */
export interface Share {
  title: string
  line: string
  tag: string
  /** File name in public/images/services, without .webp */
  photo: string
}

const VISIT = `₹${INSPECTION_FEE} visit, adjusted in the bill`
const IN_CITIES = "At your home in Pune, Mumbai and Hyderabad"
const AREA_PHOTOS = ["gas-stove-check-up", "hob-check-up", "stove-minor-repair", "gas-pipe-replacement", "stove-burner-replacement", "hob-burner-replacement"]

/** Every page of the site. The sitemap and the share pictures are both made from this list. "" is the home page. */
export const PAGES: Record<string, Share> = {
  "": { title: "Gas stove, hob and pipeline repair", line: IN_CITIES, tag: VISIT, photo: "hero-technician" },
  "/services": { title: "Gas repair services and prices", line: `${SERVICES.length} services for stoves, hobs, pipes and restaurants`, tag: "See the price before you book", photo: "stove-gas-valve-replacement" },
  "/pricing": { title: "Gas repair price list", line: "Same prices in Pune, Mumbai and Hyderabad", tag: VISIT, photo: "stove-burner-replacement" },
  "/locations": { title: "Gas repair near you", line: `${AREAS.length} areas in Pune, Mumbai and Hyderabad`, tag: "Pick your area", photo: "gas-stove-check-up" },
  "/guides": { title: "Gas stove and hob guides", line: "Yellow flame, low flame, no spark, gas smell and more", tag: "Short, simple answers", photo: "hob-check-up" },
  "/about": { title: "We show the price first", line: "Repairing gas stoves, hobs and pipelines since 2013", tag: "About us", photo: "hero-technician" },
  "/contact": { title: "Call, WhatsApp or book online", line: CITIES.filter((c) => c.slug !== "mumbai").map((c) => `${c.slug === "pune" ? "Pune, Mumbai" : c.name}: ${c.phone}`).join("\n"), tag: "Contact", photo: "gas-pipe-replacement" },
  "/privacy-policy": { title: "Privacy policy", line: "How we use the details you share with us", tag: "gasrepairwale.com", photo: "hero-technician" },
  "/terms-of-service": { title: "Terms of service", line: "Booking, prices, cancellation and warranty", tag: "gasrepairwale.com", photo: "hero-technician" },
  ...Object.fromEntries([
    ...CATEGORIES.map((c) => [`/services/${c.slug}`, { title: c.name, line: IN_CITIES, tag: categoryFrom(c.slug), photo: c.image }]),
    ...SERVICES.map((s) => [servicePath(s), { title: s.name, line: s.points[0], tag: priceLabel(s), photo: s.image }]),
    ...GUIDES.map((g) => [`/guides/${g.slug}`, { title: g.question, line: "A short answer with simple steps", tag: "Read the guide", photo: g.services[0].split("/")[1] }]),
    ...CITIES.map((c, i) => [`/locations/${c.slug}`, { title: `Gas stove repair in ${c.name}`, line: `${AREAS.filter((a) => a.city === c.slug).length} areas covered. Stove, hob and pipeline`, tag: c.phone, photo: AREA_PHOTOS[i] }]),
    ...AREAS.map((a, i) => [`/locations/${a.city}/${a.slug}`, { title: `Gas stove repair in ${a.name}`, line: `${CITIES.find((c) => c.slug === a.city)!.name} ${a.pincode}. Usually at your door ${ARRIVAL}`, tag: CITIES.find((c) => c.slug === a.city)!.phone, photo: AREA_PHOTOS[i % AREA_PHOTOS.length] }]),
  ]),
}

/** Change this after running "npm run share-images", so WhatsApp and Facebook fetch the new pictures. */
const SHARE_VERSION = "20261227b"

export const shareFile = (path: string) => `/og${path || "/home"}.jpg`
export const shareImage = (path: string) => `${shareFile(path)}?v=${SHARE_VERSION}`
