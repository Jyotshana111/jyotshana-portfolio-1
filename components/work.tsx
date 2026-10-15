import { ArrowUpRight } from "lucide-react"
import { projects } from "@/content"
import { TiltCard } from "@/components/magic/tilt-card"
import { Section } from "@/components/section"

export function Work() {
  return (
    <Section id="work" index="02" title="Work">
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
              <p className="mt-2 max-w-[62ch] text-sm leading-relaxed text-muted-foreground text-pretty">
                {project.summary}
              </p>
              <p className="mt-3 font-mono text-[0.7rem] text-primary">{project.stack}</p>
              {project.note ? (
                <p className="mt-3 max-w-[62ch] text-sm text-muted-foreground">
                  {project.note}
                </p>
              ) : null}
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

    </Section>
  )
}
