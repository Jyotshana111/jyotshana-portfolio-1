import { ArrowUpRight } from "lucide-react"
import { paper, projects, publications } from "@/content"
import { BulletList } from "@/components/bullet-list"
import { TiltCard } from "@/components/magic/tilt-card"
import { Section } from "@/components/section"
import { Badge } from "@/components/ui/badge"

export function Work() {
  return (
    <Section id="work" index="02" title="Work">
      <div className="mb-8 border border-border bg-card px-4 py-5 sm:px-6">
        <p className="font-mono text-xs tracking-[0.14em] text-primary uppercase">
          {paper.kicker}
        </p>
        <h3 className="mt-3 max-w-[40ch] text-xl font-semibold tracking-tight text-balance sm:text-2xl">
          {paper.title}
        </h3>
        <p className="mt-2 max-w-[62ch] text-sm text-muted-foreground sm:text-base">
          {paper.detail}
        </p>
      </div>

      <div className="bento">
        {projects.map((project) => (
          <TiltCard
            key={project.title}
            className={project.featured ? "md:col-span-2" : undefined}
          >
            <article className="flex h-full min-w-0 flex-col border border-border bg-card p-4 sm:p-5">
              <div className="flex items-baseline justify-between gap-3 font-mono text-[0.7rem] tracking-wide text-muted-foreground uppercase">
                <span>{project.kicker}</span>
                <span className="shrink-0 tabular-nums">{project.when}</span>
              </div>
              <h3 className="mt-4 text-lg font-semibold tracking-tight text-balance sm:text-xl">
                {project.title}
              </h3>
              <p className="mt-2 max-w-[62ch] text-sm leading-relaxed text-pretty sm:text-base">
                {project.summary}
              </p>
              <p className="mt-3 font-mono text-xs text-primary">{project.stack}</p>
              {project.note ? (
                <p className="mt-3 max-w-[62ch] text-sm text-muted-foreground">
                  {project.note}
                </p>
              ) : null}
              <BulletList items={project.bullets} />
              {project.links ? (
                <ul className="mt-4 flex flex-wrap gap-2">
                  {project.links.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        className="inline-flex min-h-11 items-center gap-1 border border-border px-3 text-sm hover:bg-muted"
                        target="_blank"
                        rel="noreferrer noopener"
                      >
                        {link.label}
                        <ArrowUpRight aria-hidden="true" className="size-3.5" />
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    </li>
                  ))}
                </ul>
              ) : null}
            </article>
          </TiltCard>
        ))}
      </div>

      <div className="mt-12">
        <h3 className="text-sm font-medium tracking-tight text-primary">
          Publications
        </h3>
        <div className="mt-4 grid gap-4">
          {publications.map((item) => (
            <article key={item.title} className="border border-border px-4 py-4 sm:px-5">
              <Badge variant={item.kind === "Under review" ? "default" : "outline"}>
                {item.kind}
              </Badge>
              <h4 className="mt-3 max-w-[62ch] text-lg font-semibold tracking-tight text-balance">
                {item.title}
              </h4>
              <p className="mt-1 text-sm text-muted-foreground">
                {item.venue}
                {item.when && item.whenIso ? (
                  <>
                    {" · "}
                    <time dateTime={item.whenIso}>{item.when}</time>
                  </>
                ) : null}
              </p>
              {item.detail ? (
                <p className="mt-3 max-w-[68ch] leading-relaxed text-pretty">
                  {item.detail}
                </p>
              ) : null}
            </article>
          ))}
        </div>
      </div>
    </Section>
  )
}
