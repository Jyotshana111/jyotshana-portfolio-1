import { awards, education, skillGroups, toolkit } from "@/content"
import { BulletList } from "@/components/bullet-list"
import { DateRange } from "@/components/date-range"
import { Section } from "@/components/section"
import { Separator } from "@/components/ui/separator"

export function Background() {
  return (
    <Section id="background" index="03" title="Background">
      <div className="space-y-12">
        <div>
          <h3 className="text-sm font-medium tracking-tight text-primary">
            Skills and Expertise
          </h3>
          <div className="mt-5 border border-border bg-card px-4 py-4 sm:px-5">
            <p className="font-mono text-[0.7rem] tracking-[0.14em] text-primary uppercase">
              {toolkit.label}
            </p>
            <p className="mt-2 font-medium">{toolkit.primary}</p>
            <p className="mt-1 text-sm text-muted-foreground">{toolkit.secondary}</p>
          </div>
          <dl className="mt-5 divide-y divide-border border-y border-border">
            {skillGroups.map((group) => (
              <div
                key={group.label}
                className="grid gap-1 py-4 sm:grid-cols-[13rem_minmax(0,1fr)] sm:gap-8 sm:py-5"
              >
                <dt className="font-medium">{group.label}</dt>
                <dd className="text-muted-foreground">{group.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div>
          <h3 className="text-sm font-medium tracking-tight text-primary">Education</h3>
          <div className="mt-4">
            {education.map((item) => (
              <article
                key={item.degree}
                className="border-t border-border py-6 first:border-t-0 first:pt-0"
              >
                <div className="flex flex-col gap-1 md:flex-row md:items-baseline md:justify-between md:gap-8">
                  <h4 className="text-lg font-semibold tracking-tight">{item.degree}</h4>
                  <div className="order-first md:order-none md:text-right">
                    <DateRange {...item} className="md:text-sm" />
                  </div>
                </div>
                <p className="mt-1 text-muted-foreground">{item.school}</p>
                <p className="mt-2 font-mono text-sm tabular-nums">
                  CGPA {item.cgpa}
                </p>
              </article>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-medium tracking-tight text-primary">
            Awards and Achievements
          </h3>
          <BulletList items={awards} />
        </div>
      </div>
      <Separator className="mt-12" />
    </Section>
  )
}
