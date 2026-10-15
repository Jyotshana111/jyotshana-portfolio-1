import { Download, Mail } from "lucide-react"
import { highlights, profile } from "@/content"
import { BorderBeam } from "@/components/magic/border-beam"
import { TextReveal } from "@/components/magic/text-reveal"
import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section id="top" aria-labelledby="name" className="relative overflow-hidden">
      <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0" />
      <div className="relative mx-auto w-full max-w-5xl px-5 pt-12 pb-10 sm:px-8 sm:pt-16 sm:pb-14">
        <p className="font-mono text-[0.72rem] tracking-[0.16em] text-primary uppercase">
          {profile.role}
        </p>
        <h1
          id="name"
          className="mt-3 max-w-[12ch] text-5xl leading-[0.92] font-semibold tracking-[-0.045em] text-balance sm:text-6xl lg:text-7xl"
        >
          {profile.name}
        </h1>
        <p className="mt-3 text-lg text-muted-foreground sm:text-xl">
          {profile.organization}
        </p>
        <p className="mt-6 max-w-[38rem] text-xl leading-snug tracking-[-0.02em] text-balance sm:text-2xl">
          <TextReveal text={profile.hook} />
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild className="relative h-11 px-4">
            <a href={`mailto:${profile.email}`}>
              <Mail aria-hidden="true" />
              Email
              <span className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]">
                <BorderBeam size={64} duration={7} borderWidth={1.5} />
              </span>
            </a>
          </Button>
          <Button asChild variant="outline" className="h-11 bg-background px-4">
            <a href={profile.resumePath} download={profile.resumeFilename}>
              <Download aria-hidden="true" />
              Download resume
            </a>
          </Button>
        </div>
        <p className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
          <a
            href={profile.phoneHref}
            className="inline-flex min-h-11 items-center underline-offset-4 hover:text-foreground hover:underline"
          >
            {profile.phone}
          </a>
          <span aria-hidden="true">·</span>
          <a
            href={profile.linkedin}
            className="inline-flex min-h-11 items-center underline-offset-4 hover:text-foreground hover:underline"
            rel="noreferrer noopener"
            target="_blank"
          >
            LinkedIn
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </p>
        <dl className="mt-10 grid grid-cols-3 gap-3 border-t border-border pt-6 sm:gap-8">
          {highlights.map((item) => (
            <div key={item.label}>
              <dt className="font-mono text-2xl tracking-tight text-foreground tabular-nums sm:text-3xl">
                {item.value}
              </dt>
              <dd className="mt-1 text-xs leading-snug text-muted-foreground sm:text-sm">
                {item.label}
                <span className="mt-0.5 block">{item.detail}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
