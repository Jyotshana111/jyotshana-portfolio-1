import { paper } from "@/content"

export function Research() {
  return (
    <section id="research" aria-labelledby="research-heading" className="scroll-mt-20">
      <div className="mx-auto w-full max-w-5xl px-5 sm:px-8">
        <article className="flex flex-col gap-3 border-y border-border py-5 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
          <div>
            <p className="font-mono text-[0.7rem] tracking-[0.14em] text-primary uppercase">
              {paper.kicker}
            </p>
            <h2 id="research-heading" className="mt-2 max-w-[55ch] text-lg font-medium tracking-tight text-balance sm:text-xl">
              {paper.title}
            </h2>
          </div>
          <p className="shrink-0 text-sm text-muted-foreground sm:text-right">
            {paper.detail}
          </p>
        </article>
      </div>
    </section>
  )
}
