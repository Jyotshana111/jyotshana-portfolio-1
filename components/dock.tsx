import { nav } from "@/content"

export function Dock() {
  return (
    <nav
      aria-label="Sections"
      className="fixed inset-x-0 bottom-3 z-40 flex justify-center px-3"
    >
      <div className="dock flex max-w-full items-center gap-0.5 rounded-full border border-border bg-background/85 px-1.5 py-1 shadow-[0_10px_30px_-18px_color-mix(in_oklch,var(--foreground)_55%,transparent)] backdrop-blur-md">
        {nav.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="inline-flex min-h-11 items-center rounded-full px-2.5 text-xs text-muted-foreground hover:bg-muted hover:text-foreground sm:px-3.5 sm:text-sm"
          >
            {item.label}
          </a>
        ))}
      </div>
    </nav>
  )
}
