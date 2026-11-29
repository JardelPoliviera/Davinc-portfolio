'use client'

import { useEffect, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { useActiveSection } from './hooks'

export const navLinks = [
  { id: 'about', label: 'Tentang' },
  { id: 'experience', label: 'Pengalaman' },
  { id: 'journey', label: 'Journey' },
  { id: 'contact', label: 'Kontak' },
]
const ids = navLinks.map((l) => l.id)

export function Navbar({ shortName }: { shortName: string }) {
  const active = useActiveSection(ids)
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
      <nav
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-full border py-2 pr-2 pl-5 transition-all duration-500 ${
          scrolled ? 'border-line bg-paper/80 shadow-[0_10px_40px_-20px_rgba(18,48,42,0.35)] backdrop-blur-xl' : 'border-transparent bg-transparent'
        }`}
      >
        <a href="#top" className="flex items-center gap-2.5" aria-label="Beranda">
          <span className="grid size-8 place-items-center rounded-full bg-ink font-serif text-sm text-paper italic">{shortName[0]}</span>
          <span className="font-serif text-lg tracking-tight">{shortName}.</span>
        </a>

        <ul className="hidden items-center gap-1 rounded-full bg-sand/70 p-1 md:flex">
          {navLinks.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                className={`block rounded-full px-4 py-2 text-sm font-medium transition-all duration-300 ${
                  active === l.id ? 'bg-white text-ink shadow-sm' : 'text-ink-soft hover:text-ink'
                }`}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="hidden items-center gap-1.5 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-paper transition-colors hover:bg-teal md:inline-flex"
        >
          Hubungi saya <ArrowUpRight className="size-4" />
        </a>

        <button
          onClick={() => setOpen((o) => !o)}
          className="grid size-10 place-items-center rounded-full bg-ink text-paper md:hidden"
          aria-label={open ? 'Tutup menu' : 'Buka menu'}
          aria-expanded={open}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>

      <div
        className={`fixed inset-x-4 top-20 origin-top rounded-3xl border border-line bg-paper p-3 shadow-2xl transition-all duration-300 md:hidden ${
          open ? 'scale-100 opacity-100' : 'pointer-events-none scale-95 opacity-0'
        }`}
      >
        <ul className="flex flex-col">
          {navLinks.map((l, i) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                onClick={() => setOpen(false)}
                className={`flex items-center justify-between rounded-2xl px-4 py-4 text-lg ${active === l.id ? 'bg-sand' : ''}`}
              >
                <span className="flex items-baseline gap-3">
                  <span className="font-serif text-sm text-clay italic">0{i + 1}</span>
                  <span className="font-serif">{l.label}</span>
                </span>
                <ArrowUpRight className="size-4 text-ink-soft" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  )
}
