/** The logo mark: a flame with a spanner cut out of it. app/icon.svg and the PNG icons use the same shapes. */
export const FLAME = "M25.5 3.5C27 11.5 39 17 39 30.2A15 14.8 0 0 1 9 30.2C9 23.6 12.4 19.3 15.6 15.7C16.2 18.7 17.5 20.6 19.7 21.3C23 17.2 22.7 10 25.5 3.5Z"
export const SPANNER = "M21.2 21.87A7.2 7.2 0 0 0 21 35.04V46H27V35.04A7.2 7.2 0 0 0 26.8 21.87V28.5A2.8 2.8 0 0 1 21.2 28.5Z"

export function BrandMark({ light = false, className = "h-11 w-11" }: { light?: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={`shrink-0 ${className}`} aria-hidden focusable="false">
      <rect width="48" height="48" rx="13" className={light ? "fill-white" : "fill-ink"} />
      <path d={FLAME} className={light ? "fill-flame" : "fill-flame-bright"} />
      <path d={SPANNER} className={light ? "fill-white" : "fill-ink"} />
    </svg>
  )
}
