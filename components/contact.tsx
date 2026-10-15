import { ArrowUpRight, Download, Mail } from "lucide-react"
import { contactHeading, contacts, profile, thanks } from "@/content"
import { Button } from "@/components/ui/button"

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-20 border-t border-border bg-muted/50"
    >
      <div className="mx-auto w-full max-w-5xl px-5 py-16 sm:px-8 sm:py-24">
        <p className="font-mono text-sm text-primary tabular-nums">04</p>
        <h2
          id="contact-heading"
          className="mt-3 text-[1.65rem] leading-none font-semibold tracking-[-0.03em] sm:text-4xl"
        >
          {contactHeading}
        </h2>
        <p className="mt-4 max-w-[40ch] text-lg leading-relaxed text-pretty">
          {thanks}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild className="h-11 px-4">
            <a href={`mailto:${profile.email}`}>
              <Mail aria-hidden="true" />
              Email {profile.name}
            </a>
          </Button>
          <Button asChild variant="outline" className="h-11 bg-background px-4">
            <a href={profile.resumePath} download={profile.resumeFilename}>
              <Download aria-hidden="true" />
              Download resume
            </a>
          </Button>
        </div>
        <ul className="mt-10 grid gap-x-10 sm:grid-cols-2">
          {contacts.map((item) => (
            <li key={item.label} className="border-b border-border">
              <a
                href={item.href}
                className="flex min-h-14 items-center justify-between gap-4 py-3 hover:text-primary"
                {...(item.external
                  ? { target: "_blank", rel: "noreferrer noopener" }
                  : {})}
              >
                <span>
                  <span className="block font-mono text-[0.7rem] tracking-[0.14em] text-muted-foreground uppercase">
                    {item.label}
                  </span>
                  <span className="mt-0.5 block text-sm sm:text-base">{item.value}</span>
                </span>
                {item.external ? (
                  <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
                ) : null}
                {item.external ? (
                  <span className="sr-only"> (opens in a new tab)</span>
                ) : null}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
