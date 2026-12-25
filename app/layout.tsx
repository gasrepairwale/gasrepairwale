import type { Metadata, Viewport } from "next"
import { Inter } from "next/font/google"
import Script from "next/script"
import type { ReactNode } from "react"
import { CITIES, SITE } from "@/lib/site"
import { BookingProvider } from "./_components/BookingProvider"
import { Footer } from "./_components/Footer"
import { Header } from "./_components/Header"
import { StickyBar } from "./_components/StickyBar"
import { JsonLd } from "./_components/ui"
import "./globals.css"

const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter" })

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: "Gas Repair Wale",
  verification: { google: "JUBZp6IFOyJ98MiNTifWjKfFF5Fanxoleua8AQ4lZSE" },
}

export const viewport: Viewport = { themeColor: "#13233A" }

/** One business with three branches. Ratings are left out until there is a public source to link to. */
const business = {
  "@graph": [
    { "@type": "Organization", "@id": `${SITE.url}/#org`, name: SITE.name, url: SITE.url, email: SITE.email, foundingDate: SITE.since },
    { "@type": "WebSite", "@id": `${SITE.url}/#website`, url: SITE.url, name: SITE.name, publisher: { "@id": `${SITE.url}/#org` } },
    ...CITIES.map((c) => ({
      "@type": "HomeAndConstructionBusiness",
      "@id": `${SITE.url}/locations/${c.slug}#branch`,
      name: `${SITE.name}, ${c.name}`,
      url: `${SITE.url}/locations/${c.slug}`,
      image: `${SITE.url}/images/services/hero.webp`,
      telephone: `+${c.phoneRaw}`,
      priceRange: "₹₹",
      parentOrganization: { "@id": `${SITE.url}/#org` },
      areaServed: { "@type": "City", name: c.name },
      address: { "@type": "PostalAddress", streetAddress: c.street, addressLocality: c.locality, addressRegion: c.state, postalCode: c.pin, addressCountry: "IN" },
    })),
  ],
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN" className={inter.variable}>
      <body>
        <JsonLd data={business} />
        <a href="#main" className="sr-only z-50 bg-white p-3 font-bold focus:not-sr-only focus:absolute">Skip to content</a>
        <BookingProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <StickyBar />
        </BookingProvider>
        {process.env.NODE_ENV === "production" && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${SITE.gaId}`} strategy="afterInteractive" />
            <Script id="ga" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${SITE.gaId}');`}</Script>
          </>
        )}
      </body>
    </html>
  )
}
