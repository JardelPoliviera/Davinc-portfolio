'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import type { GalleryEntry } from '@/lib/portfolio'
import { Photo } from './ui/Photo'

const filters = [
  { id: 'all', label: 'Semua' },
  { id: 'traveling', label: 'Traveling' },
  { id: 'organisasi', label: 'Organisasi' },
] as const

// Tile size pattern keeps the grid tidy yet lively
const spans = ['md:col-span-2 md:row-span-2', '', '', 'md:row-span-2', '', 'md:col-span-2', '', '', '']

export function GalleryGrid({ items }: { items: GalleryEntry[] }) {
  const [filter, setFilter] = useState<(typeof filters)[number]['id']>('all')
  const [open, setOpen] = useState<number | null>(null)
  const shown = (filter === 'all' ? items : items.filter((i) => i.category === filter)).filter((i) => i.image)
  const current = open !== null ? shown[open] : undefined

  useEffect(() => {
    if (open === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null)
      if (e.key === 'ArrowRight') setOpen((o) => (o === null ? o : (o + 1) % shown.length))
      if (e.key === 'ArrowLeft') setOpen((o) => (o === null ? o : (o - 1 + shown.length) % shown.length))
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, shown.length])

  return (
    <div>
      <div className="mb-6 flex gap-2 overflow-x-auto">
        {filters.map((f) => (
          <button
            key={f.id}
            onClick={() => setFilter(f.id)}
            className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-medium transition-colors ${
              filter === f.id ? 'bg-ink text-paper' : 'border border-line bg-white text-ink-soft hover:text-ink'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {shown.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-line bg-white/60 px-6 py-14 text-center text-sm text-ink-soft">
          Belum ada foto di kategori ini.
        </div>
      ) : (
        <div className="grid auto-rows-[160px] grid-cols-2 gap-3 [grid-auto-flow:dense] md:auto-rows-[200px] md:grid-cols-4 md:gap-4">
          {shown.map((p, i) => (
            <button
              key={p.id}
              onClick={() => setOpen(i)}
              className={`group relative overflow-hidden rounded-2xl md:rounded-3xl ${
                filter === 'all' ? spans[i % spans.length] : i === 0 ? 'col-span-2 row-span-2' : ''
              }`}
            >
              <Photo
                image={p.image}
                alt={p.image?.alt || p.title}
                sizes="(min-width: 768px) 50vw, 50vw"
                className="absolute inset-0"
                imgClassName="transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent opacity-80 transition-opacity md:opacity-0 md:group-hover:opacity-100" />
              <div className="absolute right-3 bottom-3 left-3 flex items-end justify-between text-left text-white md:right-4 md:bottom-4 md:left-4 md:translate-y-2 md:opacity-0 md:transition-all md:group-hover:translate-y-0 md:group-hover:opacity-100">
                <span className="font-serif text-base md:text-lg">{p.title}</span>
                <span className="text-xs text-white/75">{p.year}</span>
              </div>
            </button>
          ))}
        </div>
      )}

      {open !== null && current?.image && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/90 p-4 backdrop-blur-sm"
          onClick={() => setOpen(null)}
          role="dialog"
          aria-modal
        >
          <button className="absolute top-5 right-5 grid size-11 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20" aria-label="Tutup">
            <X className="size-5" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation()
              setOpen((open - 1 + shown.length) % shown.length)
            }}
            className="absolute left-3 z-10 grid size-11 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20 md:left-8"
            aria-label="Sebelumnya"
          >
            <ChevronLeft className="size-5" />
          </button>
          <figure className="flex max-h-full max-w-4xl flex-col items-center gap-4" onClick={(e) => e.stopPropagation()}>
            <Image
              src={current.image.url}
              alt={current.image.alt || current.title}
              width={current.image.width}
              height={current.image.height}
              sizes="(min-width: 1024px) 900px, 95vw"
              className="h-auto max-h-[78vh] w-auto rounded-2xl object-contain"
            />
            <figcaption className="text-center text-white">
              <span className="font-serif text-xl">{current.title}</span>
              <span className="ml-3 text-sm text-white/60">{current.year}</span>
              {current.caption && <p className="mt-1 text-sm text-white/70">{current.caption}</p>}
            </figcaption>
          </figure>
          <button
            onClick={(e) => {
              e.stopPropagation()
              setOpen((open + 1) % shown.length)
            }}
            className="absolute right-3 z-10 grid size-11 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20 md:right-8"
            aria-label="Berikutnya"
          >
            <ChevronRight className="size-5" />
          </button>
        </div>
      )}
    </div>
  )
}
