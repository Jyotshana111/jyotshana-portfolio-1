import { projects, publications, research } from "@/content"
import { BulletList } from "@/components/bullet-list"
import { DateRange } from "@/components/date-range"
import { Section } from "@/components/section"
import { Badge } from "@/components/ui/badge"

export function Work() {
  return (
    <Section id="work" index="02" title="Work">
      <div className="space-y-12">
        <div>
          <h3 className="text-sm font-medium tracking-tight text-primary">Research</h3>
          <div className="mt-4 divide-y divide-border border-y border-border">
            {research.map((item) => (
              <article key={item.id} className="py-6">
                <h4 className="max-w-[62ch] text-lg font-semibold tracking-tight text-balance">
                  {item.title}
                </h4>
                <p className="mt-2 text-sm text-muted-foreground">
                  {item.organization} · {item.location} ·{" "}
                  <DateRange {...item} className="text-sm" />
                </p>
                <p className="mt-3 max-w-[68ch] leading-relaxed text-pretty">
                  {item.result}
                </p>
                <a
                  href={`#${item.experienceId}`}
                  className="mt-3 inline-flex min-h-11 items-center text-sm text-primary underline-offset-4 hover:underline"
                >
                  {item.organization} internship
                </a>
              </article>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-medium tracking-tight text-primary">
            Publications
          </h3>
          <div className="mt-4 grid gap-4">
            {publications.map((item) => (
              <article
                key={item.title}
                className="border border-border px-4 py-4 sm:px-5"
              >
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

        <div>
          <h3 className="text-sm font-medium tracking-tight text-primary">Projects</h3>
          <div>
            {projects.map((project) => (
              <article key={project.title} className="border-t border-border py-8">
                <div className="flex flex-col gap-1 md:flex-row md:items-baseline md:justify-between md:gap-8">
                  <h4 className="text-lg font-semibold tracking-tight">{project.title}</h4>
                  <div className="order-first md:order-none md:text-right">
                    <DateRange {...project} className="md:text-sm" />
                  </div>
                </div>
                <BulletList items={project.bullets} />
              </article>
            ))}
          </div>
        </div>
      </div>
    </Section>
  )
}
