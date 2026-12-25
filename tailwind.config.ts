import type { Config } from "tailwindcss"

/** Brand tokens. Use these names in components, never raw hex codes. */
const config: Config = {
  content: ["./app/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: "#13233A", soft: "#1D3350", line: "#2B4263" },
        flame: { DEFAULT: "#C8440C", dark: "#A63707", tint: "#FCEBE2", soft: "#FFB28F", bright: "#FF7A3D" },
        cream: { DEFAULT: "#F8F5F0", dark: "#EFE9DF" },
        line: { DEFAULT: "#DCD5C9", dark: "#B9AF9F" },
        body: "#4A5566",
        leaf: "#0B7A4B",
        whatsapp: "#0E7F48",
      },
      fontFamily: { display: ["Rupee", "var(--font-display)", "var(--font-inter)", "sans-serif"], sans: ["Rupee", "var(--font-inter)", "system-ui", "sans-serif"] },
      boxShadow: { card: "0 6px 20px -8px rgba(19,35,58,0.18)", lift: "0 24px 48px -20px rgba(19,35,58,0.28)", menu: "0 32px 64px -16px rgba(19,35,58,0.32)" },
      keyframes: { drop: { from: { transform: "translateY(-8px)" } }, sheet: { from: { transform: "translateY(24px)" } } },
      animation: { drop: "drop .18s ease-out", sheet: "sheet .24s ease-out" },
    },
  },
  plugins: [],
}

export default config
