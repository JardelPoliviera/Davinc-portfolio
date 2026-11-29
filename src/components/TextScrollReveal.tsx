'use client'

import { useScrollProgress } from './hooks'

/** Sentence that lights up word by word as you scroll */
export function TextScrollReveal({ text, className = '' }: { text: string; className?: string }) {
  const { ref, progress } = useScrollProgress<HTMLParagraphElement>()
  const words = text.split(' ')
  return (
    <p ref={ref} className={`flex flex-wrap ${className}`}>
      {words.map((w, i) => {
        const local = Math.min(1, Math.max(0, (progress - i / words.length) * words.length))
        return (
          <span key={i} className="mr-[0.25em] transition-opacity duration-150" style={{ opacity: 0.15 + local * 0.85 }}>
            {w}
          </span>
        )
      })}
    </p>
  )
}
