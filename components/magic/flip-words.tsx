"use client"

import { useEffect, useState } from "react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"

export function FlipWords({ words }: { words: readonly string[] }) {
  const reduce = useReducedMotion()
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (reduce) return
    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % words.length)
    }, 2400)
    return () => window.clearInterval(id)
  }, [reduce, words.length])

  if (reduce) {
    return <span>{words.join(", ")}</span>
  }

  return (
    <span className="relative inline-grid align-bottom">
      <span className="invisible col-start-1 row-start-1">
        {words.reduce((longest, word) =>
          word.length > longest.length ? word : longest,
        )}
      </span>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={words[index]}
          className="col-start-1 row-start-1"
          initial={{ y: "35%", opacity: 0, filter: "blur(4px)" }}
          animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
          exit={{ y: "-35%", opacity: 0, filter: "blur(4px)" }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}
