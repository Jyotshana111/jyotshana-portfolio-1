import { Download, Mail } from "lucide-react"
import { highlights, profile } from "@/content"
import { FlipWords } from "@/components/magic/flip-words"
import { Magnetic } from "@/components/magic/magnetic"
import { NumberTicker } from "@/components/magic/number-ticker"
import { Spotlight } from "@/components/magic/spotlight"
import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section id="top" aria-labelledby="name" className="relative overflow-hidden">
      <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0" />
      <div aria-hidden="true" className="hero-beams pointer-events-none absolute inset-0" />
      <Spotlight />
      <div className="relative mx-auto w-full max-w-5xl px-5 pt-12 pb-10 sm:px-8 sm:pt-16 sm:pb-14">
        <p className="font-mono text-xs tracking-[0.14em] text-primary uppercase sm:text-sm">
          {profile.eyebrow}
        </p>
        <h1
          id="name"
          className="mt-3 max-w-[12ch] text-5xl leading-[0.92] font-semibold tracking-[-0.045em] text-balance sm:text-6xl lg:text-7xl"
        >
          {profile.name}
        </h1>
        <p className="mt-5 max-w-[18ch] text-2xl leading-[1.05] font-medium tracking-[-0.03em] text-balance sm:max-w-[22ch] sm:text-4xl">
          {profile.hook}
        </p>
        <p className="mt-4 max-w-[40rem] text-base text-muted-foreground sm:text-lg">
          <span className="sr-only">{profile.flipSentence}</span>
          <span aria-hidden="true">
            {profile.flipLead} <FlipWords words={profile.flipWords} />.
          </span>
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Magnetic>
            <Button asChild className="shimmer-button relative h-11 overflow-hidden px-4">
              <a href={`mailto:${profile.email}`}>
                <Mail aria-hidden="true" />
                Email
              </a>
            </Button>
          </Magnetic>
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
          <span aria-hidden="true">·</span>
          <a
            href={profile.github}
            className="inline-flex min-h-11 items-center underline-offset-4 hover:text-foreground hover:underline"
            rel="noreferrer noopener"
            target="_blank"
          >
            GitHub
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </p>
        <dl className="mt-10 grid grid-cols-3 gap-3 border-t border-border pt-6 sm:gap-8">
          {highlights.map((item) => (
            <div key={item.label} className="min-w-0">
              <dt className="font-mono text-2xl tracking-tight text-foreground sm:text-3xl">
                <NumberTicker value={item.value} decimals={item.decimals} />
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
