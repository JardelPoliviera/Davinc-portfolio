import type { ReactNode } from 'react'

type Props = {
  children: ReactNode
  href?: string
  variant?: 'dark' | 'light'
  size?: 'md' | 'lg'
  className?: string
}

/** Button with a rotating "liquid metal" frame */
export function LiquidButton({ children, href = '#', variant = 'dark', size = 'md', className = '' }: Props) {
  const inner = variant === 'dark' ? 'bg-ink text-paper group-hover:bg-teal' : 'bg-paper text-ink group-hover:bg-white'
  const pad = size === 'lg' ? 'px-8 py-4 text-base' : 'px-6 py-3 text-sm'
  return (
    <a
      href={href}
      className={`group liquid-metal relative inline-flex rounded-full p-[2px] shadow-[0_8px_30px_-8px_rgba(18,48,42,0.45)] transition-transform duration-300 hover:-translate-y-0.5 active:translate-y-0 ${className}`}
    >
      <span className={`relative inline-flex items-center gap-2 overflow-hidden rounded-full font-semibold tracking-tight transition-colors duration-300 ${inner} ${pad}`}>
        <span className="liquid-metal-sheen pointer-events-none absolute inset-0" />
        <span className="relative inline-flex items-center gap-2">{children}</span>
      </span>
    </a>
  )
}

export function GhostButton({ children, href = '#', className = '' }: { children: ReactNode; href?: string; className?: string }) {
  return (
    <a
      href={href}
      className={`inline-flex items-center gap-2 rounded-full border border-ink/15 px-6 py-3 text-sm font-semibold text-ink transition-colors hover:border-ink/40 hover:bg-white ${className}`}
    >
      {children}
    </a>
  )
}
