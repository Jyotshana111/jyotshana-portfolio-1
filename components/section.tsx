import type { ReactNode } from "react"
import { cn } from "cn"

type SectionProps = {
  id: string
  title: string
  index?: string
  children: ReactNode
  className?: string
}

export function Section({ id, title, index, children, className }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={cn("scroll-mt-20 py-14 sm:py-20", className)}
    >
      <div className="mx-auto w-full max-w-5xl px-5 sm:px-8">
        <div className="mb-8 flex items-baseline gap-3 sm:mb-10">
          {index ? (
            <span className="font-mono text-sm text-primary tabular-nums">
              {index}
            </span>
          ) : null}
          <h2
            id={`${id}-heading`}
            className="text-[1.65rem] leading-none font-semibold tracking-[-0.03em] text-balance sm:text-4xl"
          >
            {title}
          </h2>
        </div>
        {children}
      </div>
    </section>
  )
}
