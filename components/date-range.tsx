import { cn } from "cn"
import type { Dated } from "@/content"

export function DateRange({
  start,
  startIso,
  end,
  endIso,
  className,
}: Dated & { className?: string }) {
  return (
    <span
      className={cn(
        "font-mono text-xs tracking-wide text-muted-foreground tabular-nums",
        className,
      )}
    >
      <time dateTime={startIso}>{start}</time>
      {end && endIso ? (
        <>
          <span aria-hidden="true"> – </span>
          <span className="sr-only"> to </span>
          <time dateTime={endIso}>{end}</time>
        </>
      ) : null}
    </span>
  )
}
