import { intro, marqueeSkills } from "@/content"
import { Marquee } from "@/components/magic/marquee"
import { Separator } from "@/components/ui/separator"

export function Intro() {
  return (
    <section id="intro" aria-labelledby="intro-heading" className="scroll-mt-20">
      <div className="mx-auto w-full max-w-5xl px-5 sm:px-8">
        <Separator />
        <h2 id="intro-heading" className="mt-10 text-sm font-medium tracking-tight text-primary">
          Introduction
        </h2>
        <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-pretty sm:text-lg">
          {intro}
        </p>
      </div>
      <div className="mt-10 border-y border-border py-3">
        <Marquee>
          {marqueeSkills.map((skill) => (
            <span
              key={skill}
              className="font-mono text-xs tracking-wide text-muted-foreground"
            >
              {skill}
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  )
}
