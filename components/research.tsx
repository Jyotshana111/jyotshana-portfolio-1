import { paper } from "@/content"
import { BookOpenCheck, Sparkles } from "lucide-react"

export function Research() {
  return (
    <section id="research" aria-labelledby="research-heading" className="scroll-mt-20">
      <div className="mx-auto w-full max-w-5xl px-5 sm:px-8">
        <article className="relative overflow-hidden border border-primary/25 bg-primary/[0.06] p-5 sm:p-7">
          <div aria-hidden="true" className="absolute -right-10 -top-14 size-48 rounded-full border border-primary/10" />
          <div className="relative grid gap-5 sm:grid-cols-[auto_1fr] sm:items-start sm:gap-5">
            <span className="grid size-11 place-items-center border border-primary/25 bg-background text-primary">
              <BookOpenCheck aria-hidden="true" className="size-5" />
            </span>
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-background px-3 py-1 font-mono text-[0.68rem] tracking-wide text-primary uppercase">
                <Sparkles aria-hidden="true" className="size-3.5" />
                {paper.kicker}
              </p>
              <h2 id="research-heading" className="mt-3 max-w-[58ch] text-xl leading-snug font-semibold tracking-tight text-balance sm:text-2xl">
                {paper.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {paper.detail}
              </p>
            </div>
          </div>
        </article>
      </div>
    </section>
  )
}
