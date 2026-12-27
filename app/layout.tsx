import type { Metadata, Viewport } from "next"
import { Bricolage_Grotesque, Inter } from "next/font/google"
import type { ReactNode } from "react"
import { reviewsFor } from "@/lib/reviews"
import { CITIES, SITE } from "@/lib/site"
import { BackToTop } from "./_components/BackToTop"
import { BookingProvider } from "./_components/BookingProvider"
import { Footer } from "./_components/Footer"
import { Header } from "./_components/Header"
import { ReviewPopup } from "./_components/ReviewPopup"
import { StickyBar } from "./_components/StickyBar"
import { Tracker } from "./_components/Tracker"
import { JsonLd } from "./_components/ui"
import "./globals.css"

const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter" })
const display = Bricolage_Grotesque({ subsets: ["latin"], display: "swap", variable: "--font-display" })

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: "Gas Repair Wale",
  verification: { google: "JUBZp6IFOyJ98MiNTifWjKfFF5Fanxoleua8AQ4lZSE" },
}

export const viewport: Viewport = { themeColor: "#13233A" }

/**
 * Google Analytics. gtag() exists before anything is clicked, so early clicks are queued and not lost.
 * The Google script itself loads after the page, and never on localhost, so testing does not pollute reports.
 */
const analytics = `window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag("js",new Date());gtag("config","${SITE.gaId}");if(!/^(localhost|127\\.)/.test(location.hostname))addEventListener("load",function(){var s=document.createElement("script");s.async=true;s.src="https://www.googletagmanager.com/gtag/js?id=${SITE.gaId}";document.head.appendChild(s)})`

/** One business in three cities. A city without an office has no street address. Ratings are left out until there is a public source to link to. */
const business = {
  "@graph": [
    { "@type": "Organization", "@id": `${SITE.url}/#org`, name: SITE.name, url: SITE.url, email: SITE.email, foundingDate: SITE.since, contactPoint: [CITIES[0], CITIES[2]].map((c) => ({ "@type": "ContactPoint", telephone: `+${c.phoneRaw}`, contactType: "customer service", areaServed: c.slug === "pune" ? ["Pune", "Mumbai"] : ["Hyderabad"] })), logo: `${SITE.url}/icon-512.png` },
    { "@type": "WebSite", "@id": `${SITE.url}/#website`, url: SITE.url, name: SITE.name, publisher: { "@id": `${SITE.url}/#org` } },
    ...CITIES.map((c) => ({
      "@type": "HomeAndConstructionBusiness",
      "@id": `${SITE.url}/locations/${c.slug}#branch`,
      name: `${SITE.name}, ${c.name}`,
      url: `${SITE.url}/locations/${c.slug}`,
      image: `${SITE.url}/images/services/hero-technician.webp`,
      telephone: `+${c.phoneRaw}`,
      priceRange: "₹₹",
      openingHoursSpecification: { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], opens: SITE.hours.opens, closes: SITE.hours.closes },
      parentOrganization: { "@id": `${SITE.url}/#org` },
      areaServed: { "@type": "City", name: c.name },
      address: { "@type": "PostalAddress", addressLocality: c.name, addressRegion: c.state, ...(c.office && { streetAddress: c.office.street, postalCode: c.office.pin }), addressCountry: "IN" },
    })),
  ],
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN" className={`${inter.variable} ${display.variable}`}>
      <body>
        <script dangerouslySetInnerHTML={{ __html: analytics }} />
        <JsonLd data={business} />
        <a href="#main" className="sr-only z-50 bg-white p-3 font-bold focus:not-sr-only focus:absolute">Skip to content</a>
        <BookingProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <BackToTop />
          <ReviewPopup reviews={reviewsFor()} />
          <StickyBar />
          <Tracker />
        </BookingProvider>
      </body>
    </html>
  )
}
