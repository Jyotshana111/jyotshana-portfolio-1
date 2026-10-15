import { Contact } from "@/components/contact"
import { Experience } from "@/components/experience"
import { Hero } from "@/components/hero"
import { Intro } from "@/components/intro"
import { Research } from "@/components/research"
import { Dock } from "@/components/dock"
import { SiteHeader } from "@/components/site-header"
import { Work } from "@/components/work"
import { Affiliations } from "@/components/affiliations"
import { profile } from "@/content"

export default function Page() {
  return (
    <>
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:bg-primary focus:px-3 focus:py-2 focus:text-sm focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="content">
        <Hero />
        <Intro />
        <Affiliations />
        <Research />
        <Work />
        <Experience />
        <Contact />
      </main>
      <Dock />
      <footer className="border-t border-border">
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4 px-5 py-6 text-sm text-muted-foreground sm:px-8">
          <p>{profile.name}</p>
          <a
            href={profile.resumePath}
            download={profile.resumeFilename}
            className="inline-flex min-h-11 items-center underline-offset-4 hover:text-foreground hover:underline"
          >
            Resume
          </a>
        </div>
      </footer>
    </>
  )
}
