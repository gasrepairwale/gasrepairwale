"use client"

import { useEffect, useState } from "react"
import { ArrowUp } from "lucide-react"

/** Appears after about one screen of scrolling. On phones it sits above the bottom bar. */
export function BackToTop() {
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const onScroll = () => setShown(window.scrollY > window.innerHeight)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <button
      type="button"
      aria-label="Back to top"
      data-ev="back_to_top"
      onClick={() => window.scrollTo({ top: 0 })}
      className={`fixed bottom-[calc(5.25rem+env(safe-area-inset-bottom))] right-3 z-20 grid h-12 w-12 place-items-center rounded-full border border-line bg-white text-flame shadow-lift transition-all duration-200 hover:border-flame hover:bg-flame hover:text-white lg:bottom-8 lg:right-8 ${shown ? "" : "invisible translate-y-3 opacity-0"}`}
    >
      <ArrowUp className="h-5 w-5" aria-hidden />
    </button>
  )
}
