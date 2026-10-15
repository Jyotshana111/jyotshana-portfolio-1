"use client"

import { useEffect, useRef } from "react"
import { cn } from "cn"

export function Spotlight({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    const parent = el?.parentElement
    if (!el || !parent) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const onMove = (event: PointerEvent) => {
      const rect = parent.getBoundingClientRect()
      el.style.setProperty("--sx", `${event.clientX - rect.left}px`)
      el.style.setProperty("--sy", `${event.clientY - rect.top}px`)
    }

    parent.addEventListener("pointermove", onMove, { passive: true })
    return () => parent.removeEventListener("pointermove", onMove)
  }, [])

  return <div ref={ref} aria-hidden="true" className={cn("spotlight", className)} />
}
