import type { CSSProperties } from "react"
import { cn } from "cn"

type BorderBeamProps = {
  className?: string
  size?: number
  duration?: number
  delay?: number
  borderWidth?: number
  colorFrom?: string
  colorTo?: string
}

/**
 * Magic UI-style border beam, drawn in the site's single accent.
 * Decorative only: hidden from assistive tech, and still when motion is reduced.
 */
export function BorderBeam({
  className,
  size = 72,
  duration = 8,
  delay = 0,
  borderWidth = 1,
  colorFrom = "var(--primary)",
  colorTo = "transparent",
}: BorderBeamProps) {
  return (
    <span
      aria-hidden="true"
      className={cn("border-beam", className)}
      style={
        {
          "--beam-size": `${size}px`,
          "--beam-duration": `${duration}s`,
          "--beam-delay": `${delay}s`,
          "--beam-width": `${borderWidth}px`,
          "--beam-from": colorFrom,
          "--beam-to": colorTo,
        } as CSSProperties
      }
    />
  )
}
