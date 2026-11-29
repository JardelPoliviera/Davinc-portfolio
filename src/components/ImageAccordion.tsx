'use client'

import { useState } from 'react'
import type { GalleryEntry } from '@/lib/portfolio'
import { Photo } from './ui/Photo'

/** Image panels that expand on hover / tap */
export function ImageAccordion({ items }: { items: GalleryEntry[] }) {
  const [active, setActive] = useState(0)
  return (
    <div className="flex h-[560px] flex-col gap-3 md:h-[460px] md:flex-row">
      {items.map((item, i) => {
        const isActive = i === active
        return (
          <button
            key={item.id}
            onMouseEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
            onClick={() => setActive(i)}
            aria-expanded={isActive}
            className={`relative min-h-0 min-w-0 basis-0 overflow-hidden rounded-[1.75rem] text-left transition-[flex-grow] duration-700 ease-[cubic-bezier(.2,.8,.2,1)] ${
              isActive ? 'grow-[5]' : 'grow'
            }`}
          >
            <Photo
              image={item.image}
              alt={item.image?.alt || item.title}
              sizes="(min-width: 768px) 60vw, 100vw"
              className="absolute inset-0"
              imgClassName={`transition-transform duration-700 ${isActive ? 'scale-100' : 'scale-110'}`}
            />
            <div
              className={`absolute inset-0 transition-colors duration-500 ${
                isActive ? 'bg-gradient-to-t from-ink/85 via-ink/10 to-transparent' : 'bg-ink/45'
              }`}
            />
            <span
              className={`absolute inset-0 flex items-center justify-center font-serif text-lg text-white transition-opacity duration-300 md:rotate-180 md:[writing-mode:vertical-rl] ${
                isActive ? 'opacity-0' : 'opacity-100'
              }`}
            >
              {item.title}
            </span>
            <div
              className={`absolute inset-x-0 bottom-0 p-5 text-white transition-all duration-500 md:p-7 ${
                isActive ? 'translate-y-0 opacity-100 delay-200' : 'translate-y-4 opacity-0'
              }`}
            >
              <p className="text-xs font-semibold tracking-[0.2em] text-white/70 uppercase">
                {String(i + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
              </p>
              <h3 className="mt-2 font-serif text-2xl md:text-3xl">{item.title}</h3>
              {item.caption && <p className="mt-1 text-sm text-white/80">{item.caption}</p>}
            </div>
          </button>
        )
      })}
    </div>
  )
}
