/** @type {import('next').NextConfig} */
const nextConfig = {
  // Set NEXT_DIST_DIR to build or test while "npm run dev" is running. Sharing .next breaks the CSS of the dev server.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  poweredByHeader: false,
  // There is no ESLint config in this project. Type errors do stop the build.
  eslint: { ignoreDuringBuilds: true },
  images: { formats: ["image/avif", "image/webp"], deviceSizes: [640, 828, 1200], imageSizes: [64, 128, 256], minimumCacheTTL: 2678400 },
  async redirects() {
    // Steam cleaning is switched off for now (see HIDDEN_CATEGORIES in data/catalog.ts). Temporary, so Google keeps the old URL.
    return ["/services/burner-descaling", "/services/burner-descaling/:id"].map((source) => ({ source, destination: "/services/gas-stove-repair", permanent: false }))
  },
  async headers() {
    return [{ source: "/:path*", headers: [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "X-Frame-Options", value: "SAMEORIGIN" },
    ] }]
  },
}

export default nextConfig
