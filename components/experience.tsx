import { experience } from "@/content"
import { BulletList } from "@/components/bullet-list"
import { DateRange } from "@/components/date-range"
import { Section } from "@/components/section"

export function Experience() {
  return (
    <Section id="experience" index="01" title="Experience">
      <div>
        {experience.map((role) => (
          <article
            key={role.id}
            id={role.id}
            className="scroll-mt-24 border-t border-border py-8 first:border-t-0 first:pt-0"
          >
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
            {role.focus ? (
              <p className="mt-3 max-w-[62ch] text-sm font-medium text-pretty">
                {role.focus}
              </p>
            ) : null}
            <BulletList items={role.bullets} />
          </article>
        ))}
      </div>
    </Section>
  )
}
