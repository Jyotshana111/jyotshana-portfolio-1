"use client"

import Link from "next/link"
import { ArrowLeft, ArrowRight, ArrowUpRight, AudioLines, FileSearch, Layers, MessagesSquare, Waves } from "lucide-react"
import { useRef, useState, type CSSProperties } from "react"
import { projects } from "@/content"
import { Section } from "@/components/section"
import styles from "./work.module.css"

const caseStudies: Partial<Record<string, string>> = {
  "Issue Triage Assistant": "/case-studies/issue-triage",
  "Recruitment AI Agent": "/case-studies/recruitment-ai-agent",
}

const icons = [MessagesSquare, FileSearch, Waves, AudioLines]

export function Work() {
  const [turn, setTurn] = useState(0)
  const [expanded, setExpanded] = useState(false)
  const touch = useRef<{ x: number; y: number } | null>(null)
  const count = projects.length
  const selected = ((turn % count) + count) % count
  const active = projects[selected]

  function rotate(steps: number) {
    setExpanded(false)
    setTurn((current) => current + steps)
  }

  return (
    <Section id="work" index="01" title="Selected work">
      <div role="region" aria-label="Projects" aria-roledescription="carousel"
        onKeyDown={(event) => {
          if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return
          event.preventDefault()
          const direction = event.key === "ArrowLeft" ? -1 : 1
          event.currentTarget.querySelector<HTMLButtonElement>(direction < 0 ? "[data-prev]" : "[data-next]")?.focus()
          rotate(direction)
        }}
      >
        <div className={styles.stage}
          onTouchStart={(event) => {
            const point = event.touches[0]
            touch.current = event.touches.length === 1 ? { x: point.clientX, y: point.clientY } : null
          }}
          onTouchCancel={() => { touch.current = null }}
          onTouchEnd={(event) => {
            const start = touch.current
            touch.current = null
            if (!start) return
            const dx = event.changedTouches[0].clientX - start.x
            const dy = event.changedTouches[0].clientY - start.y
            if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) rotate(dx < 0 ? 1 : -1)
          }}
        >
          {projects.map((project, i) => {
            const offset = (i - selected + count) % count
            const steps = offset > count / 2 ? offset - count : offset
            const current = i === selected
            const Icon = icons[i] ?? Layers
            const caseStudy = caseStudies[project.title]
            return (
              <article key={project.title} className={styles.card}
                data-position={current ? "front" : Math.abs(steps) === 1 ? "side" : "back"}
                aria-hidden={!current} aria-label={project.title}
                style={{ "--work-angle": ((i - turn) * 360 / count) + "deg" } as CSSProperties}
              >
                <div className={styles.face} inert={!current}>
                  <div className={styles.topline}>
                    <span className={styles.icon}><Icon size={20} aria-hidden="true" /></span>
                    <span>{project.when}</span>
                  </div>
                  <p className={styles.category}>{project.kicker}</p>
                  <h3>{project.title}</h3>
                  <p className={styles.summary}>{project.summary}</p>
                  <div className={styles.actions}>
                    {caseStudy && <Link href={caseStudy} aria-label={`Read case study: ${project.title}`}>Case study <ArrowRight size={15} aria-hidden="true" /></Link>}
                    <button type="button" aria-expanded={current && expanded} aria-controls="work-detail"
                      onClick={() => setExpanded(!expanded)}>Project details <span aria-hidden="true">{expanded && current ? "−" : "+"}</span></button>
                  </div>
                </div>
                {!current && Math.abs(steps) === 1 && (
                  <button type="button" tabIndex={-1} className={styles.selectCard}
                    aria-label={`Show ${project.title}`} onClick={() => rotate(steps)} />
                )}
              </article>
            )
          })}
        </div>
        <div className={styles.controls}>
          <button type="button" data-prev aria-label="Previous project" onClick={() => rotate(-1)}><ArrowLeft size={18} /></button>
          <span aria-live="polite" aria-atomic="true">
            {String(selected + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
            <span className="sr-only"> — {active.title}</span>
          </span>
          <button type="button" data-next aria-label="Next project" onClick={() => rotate(1)}><ArrowRight size={18} /></button>
        </div>
        <div id="work-detail" hidden={!expanded} className={styles.detail}>
          <p className="font-mono text-xs text-primary">{active.stack}</p>
          {active.note && <p className="mt-3">{active.note}</p>}
          <ul className="mt-3 list-disc space-y-2 pl-5">{active.bullets.map((text) => <li key={text}>{text}</li>)}</ul>
          {active.links && <ul className="mt-3 flex flex-wrap gap-x-5">{active.links.map((link) => (
            <li key={link.href}><a href={link.href} target="_blank" rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-1 text-primary underline underline-offset-4">
              {link.label}<ArrowUpRight size={14} aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span>
            </a></li>
          ))}</ul>}
        </div>
      </div>
    </Section>
  )
}
