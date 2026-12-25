/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  // There is no ESLint config in this project. Type errors do stop the build.
  eslint: { ignoreDuringBuilds: true },
  images: { deviceSizes: [640, 828, 1200], imageSizes: [64, 128, 256], minimumCacheTTL: 2678400 },
  async headers() {
    return [{ source: "/:path*", headers: [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "X-Frame-Options", value: "SAMEORIGIN" },
    ] }]
  },
}

export default nextConfig
