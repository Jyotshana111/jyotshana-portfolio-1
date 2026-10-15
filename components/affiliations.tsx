import { affiliations } from "@/content"

const markStyles = {
  oracle: "font-sans text-[1.25rem] font-bold tracking-[-0.09em] text-[#c74634]",
  isro: "font-sans text-lg font-bold tracking-[-0.06em] text-sky-700 dark:text-sky-300",
  drdo: "font-sans text-base font-bold tracking-[-0.04em] text-emerald-800 dark:text-emerald-300",
} as const

export function Affiliations() {
  return (
    <section aria-label="Organizations where I have worked and researched" className="py-7 sm:py-9">
      <div className="mx-auto w-full max-w-5xl px-5 sm:px-8">
        <p className="mb-4 font-mono text-[0.68rem] tracking-[0.14em] text-muted-foreground uppercase">
          Experience across
        </p>
        <ul className="grid grid-cols-1 border-y border-border sm:grid-cols-3">
          {affiliations.map((item) => (
            <li key={item.name} className="flex min-h-20 items-center gap-4 border-b border-border px-4 py-4 last:border-b-0 sm:border-r sm:border-b-0 sm:px-5 sm:last:border-r-0">
              <span aria-hidden="true" className={markStyles[item.tone]}>
                {item.mark}
              </span>
              <span className="text-xs leading-snug text-muted-foreground">{item.descriptor}</span>
              <span className="sr-only">{item.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
