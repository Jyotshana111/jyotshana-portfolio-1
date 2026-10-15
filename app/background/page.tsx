import type { Metadata } from "next"
import Link from "next/link"
import { Background } from "@/components/background"
import { Dock } from "@/components/dock"
import { SiteHeader } from "@/components/site-header"
import { profile } from "@/content"

export const metadata: Metadata = {
  title: "Background",
  description: `Education, skills, and achievements for ${profile.name}.`,
}

export default function BackgroundPage() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto min-h-[75vh] w-full max-w-5xl px-5 py-8 sm:px-8">
        <Link href="/#top" className="text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline">
          ← Back to portfolio
        </Link>
        <Background />
      </main>
      <Dock />
      <footer className="border-t border-border">
        <div className="mx-auto max-w-5xl px-5 py-6 text-sm text-muted-foreground sm:px-8">
          {profile.name}
        </div>
      </footer>
    </>
  )
}
