import type { CSSProperties } from 'react'
import type { GalleryEntry } from '@/lib/portfolio'
import { Photo } from './ui/Photo'

const tilts = [-4, 3, -2, 5, -5, 2, -3, 4]

/** Polaroids hanging on a string, drifting slowly (pauses on hover) */
export function PolaroidLine({ items }: { items: GalleryEntry[] }) {
  if (!items || items.length === 0) return null

  // Ensure enough items so the hanging line completely fills any screen width (even 4K / Ultrawide)
  let base = [...items]
  while (base.length < 8) {
    base = [...base, ...items]
  }
  const loop = [...base, ...base]

  return (
    <div className="relative w-full overflow-hidden py-6 [mask-image:linear-gradient(90deg,transparent,black_4%,black_96%,transparent)]">
      {/* Continuous background wire/rope line so the string is always full from edge to edge */}
      <div className="pointer-events-none absolute top-[36px] inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-ink/20 to-transparent" />

      <div
        className="marquee flex w-max"
        style={{ animationDuration: `${Math.max(45, base.length * 6)}s` } as CSSProperties}
      >
        {loop.map((p, i) => (
          <div key={`${p.id}-${i}`} className="relative flex w-56 shrink-0 flex-col items-center pt-8 md:w-64" aria-hidden={i >= base.length}>
            {/* Hanging string curve for each polaroid */}
            <svg className="absolute top-0 left-0 h-10 w-full text-ink/25" viewBox="0 0 100 20" preserveAspectRatio="none" aria-hidden>
              <path d="M0 4 Q50 18 100 4" fill="none" stroke="currentColor" strokeWidth="0.8" vectorEffect="non-scaling-stroke" />
            </svg>
            <figure
              className="sway relative bg-white p-2.5 pb-12 shadow-[0_20px_40px_-20px_rgba(18,48,42,0.45)] transition-transform duration-300 hover:scale-105"
              style={{ '--r': `${tilts[i % tilts.length]}deg`, animationDelay: `${(i % 5) * -1.2}s` } as CSSProperties}
            >
              {/* Clothespin / tape clip holding polaroid to the string */}
              <span className="absolute -top-3 left-1/2 h-6 w-3 -translate-x-1/2 rounded-sm bg-clay shadow-sm" />
              <Photo image={p.image} alt={p.image?.alt || p.title} sizes="220px" className="size-44 md:size-52" />
              <figcaption className="absolute right-3 bottom-3 left-3 flex items-baseline justify-between gap-2">
                <span className="truncate font-serif text-base italic">{p.title}</span>
                <span className="shrink-0 text-[11px] text-ink-soft">{p.year}</span>
              </figcaption>
            </figure>
          </div>
        ))}
      </div>
    </div>
  )
}
