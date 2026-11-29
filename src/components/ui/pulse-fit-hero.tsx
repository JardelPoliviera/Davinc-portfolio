'use client'

import type { CSSProperties, ReactNode } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { ArrowRight, ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'

/*
 * Adapted from 21st.dev "pulse-fit-hero":
 * - actions/cards use `href` (props come from a Server Component, so functions can't be passed)
 * - styling via Tailwind + the site's theme tokens instead of inline style objects
 * - images via next/image so Payload uploads go through the Figma image loader
 * - the card loop uses a CSS marquee (-50% of a duplicated track) so it never jumps
 */

export interface NavigationItem {
  label: string
  href: string
  hasDropdown?: boolean
}

export interface HeroImage {
  url: string
  alt: string
}

export interface ProgramCard {
  image: HeroImage
  category: string
  title: string
  href?: string
}

interface Action {
  label: string
  href: string
}

export interface PulseFitHeroProps {
  logo?: ReactNode
  /** Optional built-in header; omit when the page already has a navbar */
  navigation?: NavigationItem[]
  ctaButton?: Action
  eyebrow?: ReactNode
  title: ReactNode
  subtitle?: string
  primaryAction?: Action
  secondaryAction?: Action
  disclaimer?: ReactNode
  socialProof?: { avatars: HeroImage[]; text: string }
  programs?: ProgramCard[]
  className?: string
  children?: ReactNode
}

export function PulseFitHero({
  logo,
  navigation,
  ctaButton,
  eyebrow,
  title,
  subtitle,
  primaryAction,
  secondaryAction,
  disclaimer,
  socialProof,
  programs = [],
  className,
  children,
}: PulseFitHeroProps) {
  return (
    <section
      className={cn(
        'relative flex min-h-screen w-full flex-col overflow-hidden bg-gradient-to-b from-sand via-paper to-paper',
        className,
      )}
      aria-label="Hero"
    >
      {navigation && (
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative z-20 flex items-center justify-between px-8 py-8 lg:px-16"
        >
          <div className="text-2xl font-bold text-ink">{logo}</div>
          <nav className="hidden items-center gap-8 lg:flex" aria-label="Main navigation">
            {navigation.map((item) => (
              <a key={item.label} href={item.href} className="flex items-center gap-1 text-ink-soft transition-opacity hover:opacity-70">
                {item.label}
                {item.hasDropdown && <ChevronDown className="size-4" />}
              </a>
            ))}
          </nav>
          {ctaButton && (
            <a
              href={ctaButton.href}
              className="rounded-full border border-line bg-white px-6 py-3 font-medium text-ink shadow-[0_2px_8px_rgba(0,0,0,0.08)] transition-transform hover:scale-105"
            >
              {ctaButton.label}
            </a>
          )}
        </motion.header>
      )}

      {children ? (
        <div className="relative z-10 flex w-full flex-1 items-center justify-center">{children}</div>
      ) : (
        <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-5">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex max-w-4xl flex-col items-center gap-7 text-center md:gap-8"
          >
            {eyebrow}
            <h1 className="font-serif text-[clamp(2.75rem,8vw,6rem)] leading-[0.98] font-light tracking-tight text-ink">{title}</h1>
            {subtitle && <p className="max-w-[600px] text-[clamp(1rem,2vw,1.2rem)] leading-relaxed text-ink-soft">{subtitle}</p>}

            {(primaryAction || secondaryAction) && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="flex w-full flex-col items-center gap-3 sm:w-auto sm:flex-row sm:gap-4"
              >
                {primaryAction && (
                  <a
                    href={primaryAction.href}
                    className="group liquid-metal inline-flex w-full rounded-full p-[2px] shadow-[0_8px_30px_-8px_rgba(18,48,42,0.45)] transition-transform hover:scale-105 sm:w-auto"
                  >
                    <span className="relative inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-ink px-8 py-4 text-base font-semibold text-paper transition-colors group-hover:bg-teal md:text-lg">
                      <span className="liquid-metal-sheen pointer-events-none absolute inset-0" />
                      <span className="relative">{primaryAction.label}</span>
                      <ArrowRight className="relative size-5" />
                    </span>
                  </a>
                )}
                {secondaryAction && (
                  <a
                    href={secondaryAction.href}
                    className="w-full rounded-full border border-ink/20 px-8 py-4 text-base font-semibold text-ink transition-all hover:scale-105 hover:bg-white sm:w-auto md:text-lg"
                  >
                    {secondaryAction.label}
                  </a>
                )}
              </motion.div>
            )}

            {disclaimer && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="text-sm text-ink-soft italic"
              >
                {disclaimer}
              </motion.div>
            )}

            {socialProof && socialProof.avatars.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.7 }}
                className="flex items-center gap-3"
              >
                <div className="flex -space-x-2">
                  {socialProof.avatars.map((a, i) => (
                    <span key={i} className="relative size-10 overflow-hidden rounded-full border-2 border-white bg-sand">
                      <Image src={a.url} alt={a.alt} fill sizes="40px" className="object-cover" />
                    </span>
                  ))}
                </div>
                <span className="text-sm font-medium text-ink-soft">{socialProof.text}</span>
              </motion.div>
            )}
          </motion.div>
        </div>
      )}

      {programs.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="relative z-10 w-full overflow-hidden py-12 md:py-16"
        >
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-paper to-transparent md:w-[150px]" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-paper to-transparent md:w-[150px]" />

          <div
            className="marquee flex w-max"
            style={{ animationDuration: `${programs.length * 6}s` } as CSSProperties}
          >
            {[...programs, ...programs].map((p, i) => (
              <div key={i} className="shrink-0 pr-4 md:pr-6" aria-hidden={i >= programs.length}>
                <motion.a
                  href={p.href ?? '#'}
                  tabIndex={i >= programs.length ? -1 : undefined}
                  whileHover={{ scale: 1.04, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="relative block h-[340px] w-[250px] overflow-hidden rounded-3xl bg-sand shadow-[0_8px_32px_rgba(0,0,0,0.12)] md:h-[480px] md:w-[356px]"
                >
                  <Image src={p.image.url} alt={p.image.alt || p.title} fill sizes="(min-width: 768px) 356px, 250px" className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/70" />
                  <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2 p-6">
                    <span className="text-xs font-medium tracking-[0.1em] text-white/80 uppercase">{p.category}</span>
                    <h3 className="font-serif text-2xl leading-tight text-white">{p.title}</h3>
                  </div>
                </motion.a>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </section>
  )
}
