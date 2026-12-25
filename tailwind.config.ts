import type { Config } from "tailwindcss"

/** Brand tokens. Use these names in components, never raw hex codes. */
const config: Config = {
  content: ["./app/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: "#13233A", soft: "#1D3350" },
        flame: { DEFAULT: "#C8440C", dark: "#A63707", tint: "#FCEBE2", soft: "#FFB28F" },
        cream: "#F8F5F0",
        line: { DEFAULT: "#DCD5C9", dark: "#B9AF9F" },
        body: "#4A5566",
        leaf: "#0B7A4B",
        whatsapp: "#0E7F48",
      },
      fontFamily: { sans: ["var(--font-inter)", "system-ui", "sans-serif"] },
      boxShadow: { card: "0 6px 20px -8px rgba(19,35,58,0.18)" },
    },
  },
  plugins: [],
}

export default config
