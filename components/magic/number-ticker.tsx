"use client"

import { useLayoutEffect, useRef } from "react"
import { cn } from "cn"

type NumberTickerProps = {
  value: number
  decimals?: number
  className?: string
}

export function NumberTicker({
  value,
  decimals = 0,
  className,
}: NumberTickerProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const text = value.toFixed(decimals)

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const start = performance.now()
    const duration = 700
    let frame = 0
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration)
      const eased = 1 - (1 - progress) ** 3
      el.textContent = (value * eased).toFixed(decimals)
      if (progress < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [decimals, value])

  return (
    <span ref={ref} className={cn("tabular-nums", className)}>
      {text}
    </span>
  )
}
