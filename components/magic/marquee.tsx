import type { CSSProperties, ReactNode } from "react"
import { cn } from "cn"

type MarqueeProps = {
  children: ReactNode
  className?: string
  duration?: string
}

/**
 * Magic UI-style marquee. The track is duplicated for a seamless loop and
 * hidden from assistive tech because the same skills are listed later.
 */
export function Marquee({ children, className, duration = "70s" }: MarqueeProps) {
  return (
    <div
      className={cn("marquee group", className)}
      style={{ "--marquee-duration": duration } as CSSProperties}
      aria-hidden="true"
    >
      <div className="marquee-track animate-marquee">{children}</div>
      <div className="marquee-track animate-marquee motion-reduce:hidden">
        {children}
      </div>
    </div>
  )
}
