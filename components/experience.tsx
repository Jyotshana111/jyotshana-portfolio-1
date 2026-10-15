import { experience, experienceLead } from "@/content"
import { BulletList } from "@/components/bullet-list"
import { DateRange } from "@/components/date-range"
import { Section } from "@/components/section"

export function Experience() {
  return (
    <Section id="experience" index="01" title="Experience">
      <p className="mb-8 max-w-[46ch] text-muted-foreground">{experienceLead}</p>
      <ol className="timeline">
        {experience.map((role) => (
          <li key={role.id} id={role.id} className="timeline-item scroll-mt-24">
            <article>
              <div className="flex flex-col gap-1 md:flex-row md:items-baseline md:justify-between md:gap-8">
                <h3 className="text-lg font-semibold tracking-tight sm:text-xl">
                  {role.organization}
                </h3>
                <div className="order-first md:order-none md:text-right">
                  <DateRange {...role} className="md:text-sm" />
                </div>
              </div>
              <p className="mt-1 text-muted-foreground">
                {role.title}
                {role.location ? <span> · {role.location}</span> : null}
              </p>
              <p className="mt-3 max-w-[62ch] text-sm font-medium text-pretty">
                {role.summary}
              </p>
              <BulletList items={role.bullets} />
            </article>
          </li>
        ))}
      </ol>
    </Section>
  )
}
