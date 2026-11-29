'use client'

import type { ReactNode } from 'react'
import { useInView } from '../hooks'

export function Section({ id, children, className = '' }: { id: string; children: ReactNode; className?: string }) {
  return (
    <section id={id} className={`scroll-mt-24 px-5 py-20 sm:px-8 md:py-32 ${className}`}>
      <div className="mx-auto w-full max-w-6xl">{children}</div>
    </section>
  )
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
}: {
  index: string
  eyebrow: string
  title: ReactNode
  description?: string
}) {
  return (
    <Reveal className="mb-12 flex flex-col gap-4 md:mb-16">
      <span className="inline-flex items-center gap-3 text-xs font-semibold tracking-[0.2em] text-clay uppercase">
        <span className="font-serif text-sm tracking-normal text-ink-soft italic">{index}</span>
        <span className="h-px w-8 bg-clay/50" />
        {eyebrow}
      </span>
      <h2 className="max-w-2xl font-serif text-4xl leading-[1.05] font-light tracking-tight text-ink md:text-6xl">{title}</h2>
      {description && <p className="max-w-xl text-base leading-relaxed text-ink-soft md:text-lg">{description}</p>}
    </Reveal>
  )
}

export function Reveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const { ref, inView } = useInView<HTMLDivElement>()
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${inView ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'} ${className}`}
    >
      {children}
    </div>
  )
}

export function Tag({ children, tone = 'default' }: { children: ReactNode; tone?: 'default' | 'clay' }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${
        tone === 'clay' ? 'bg-clay/10 text-clay' : 'border border-line bg-white text-ink-soft'
      }`}
    >
      {children}
    </span>
  )
}

export function EmptyState({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-[1.75rem] border border-dashed border-line bg-white/60 px-6 py-14 text-center text-sm text-ink-soft">
      {children}
    </div>
  )
}
