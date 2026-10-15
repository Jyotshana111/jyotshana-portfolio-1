import { cn } from "cn"

type TextRevealProps = {
  text: string
  className?: string
}

/**
 * Magic UI-style word reveal. CSS only, so the page stays a server component.
 * Reduced motion shows the sentence immediately.
 */
export function TextReveal({ text, className }: TextRevealProps) {
  const words = text.split(" ")

  return (
    <span className={className}>
      {words.map((word, index) => (
        <span
          key={`${word}-${index}`}
          className={cn("reveal-word", index < words.length - 1 && "mr-[0.28em]")}
          style={{ animationDelay: `${index * 42}ms` }}
        >
          {word}
        </span>
      ))}
    </span>
  )
}
