import { ImageResponse } from "next/og"
import { FLAME, SPANNER } from "./_components/BrandMark"

export const alt = "Gas Repair Wale: gas stove and hob repair at home"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", background: "#13233A", color: "#fff", padding: 80 }}>
        <div style={{ display: "flex", flexDirection: "column", width: 700 }}>
          <div style={{ fontSize: 40, color: "#FFB28F" }}>Gas Repair Wale</div>
          <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.1, marginTop: 20 }}>Gas stove and hob repair at your home</div>
          <div style={{ fontSize: 34, marginTop: 32, color: "#DCD5C9" }}>Pune, Mumbai and Hyderabad</div>
        </div>
        <svg width="330" height="374" viewBox="7 2 34 44"><path d={FLAME} fill="#FF7A3D" /><path d={SPANNER} fill="#13233A" /></svg>
      </div>
    ),
    size,
  )
}
