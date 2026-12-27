/** @type {import('next').NextConfig} */
const nextConfig = {
  // Set NEXT_DIST_DIR to build or test while "npm run dev" is running. Sharing .next breaks the CSS of the dev server.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  poweredByHeader: false,
  // There is no ESLint config in this project. Type errors do stop the build.
  eslint: { ignoreDuringBuilds: true },
  images: { formats: ["image/avif", "image/webp"], deviceSizes: [640, 828, 1200], imageSizes: [64, 128, 256], minimumCacheTTL: 2678400 },
  // The old share picture. Links sent before December 2026 still ask for it.
  async redirects() {
    return [{ source: "/opengraph-image", destination: "/og/home.jpg", permanent: true }]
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
