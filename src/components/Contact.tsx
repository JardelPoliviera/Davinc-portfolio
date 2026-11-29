import type { ReactNode } from 'react'
import { ArrowUpRight, AtSign, Mail, Phone } from 'lucide-react'
import type { ProfileData } from '@/lib/portfolio'
import { LiquidButton } from './ui/LiquidButton'
import { Reveal, Section } from './ui/Section'

const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden>
    <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4v11H3v-11Zm6.5 0h3.8v1.6h.06c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.77 2.6 4.77 6v5.45h-4v-4.83c0-1.15-.02-2.63-1.6-2.63-1.6 0-1.85 1.25-1.85 2.55v4.91h-4v-11Z" />
  </svg>
)

export function Contact({ profile }: { profile: ProfileData }) {
  const c = profile.contact
  const channels: { icon: ReactNode; label: string; value: string; href: string }[] = [
    c.email && { icon: <Mail className="size-5" strokeWidth={1.5} />, label: 'Email', value: c.email, href: `mailto:${c.email}` },
    c.phone && { icon: <Phone className="size-5" strokeWidth={1.5} />, label: 'WhatsApp', value: c.phone, href: `https://wa.me/${c.phone.replace(/\D/g, '')}` },
    c.linkedinUrl && { icon: <LinkedInIcon />, label: 'LinkedIn', value: c.linkedinHandle || c.linkedinUrl, href: c.linkedinUrl },
    c.instagramUrl && { icon: <AtSign className="size-5" strokeWidth={1.5} />, label: 'Instagram', value: c.instagramHandle || c.instagramUrl, href: c.instagramUrl },
  ].filter(Boolean) as { icon: ReactNode; label: string; value: string; href: string }[]

  return (
    <Section id="contact">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2.5rem] bg-ink px-6 py-14 text-paper md:px-16 md:py-20">
          <div className="pointer-events-none absolute -right-24 -bottom-24 size-96 rounded-full bg-teal/60 blur-3xl" />
          <div className="pointer-events-none absolute -top-20 -left-20 size-72 rounded-full bg-clay/25 blur-3xl" />

          <div className="relative grid gap-12 md:grid-cols-2 md:gap-16">
            <div className="flex flex-col gap-6">
              <span className="inline-flex items-center gap-3 text-xs font-semibold tracking-[0.2em] text-clay uppercase">
                <span className="font-serif text-sm tracking-normal text-paper/50 italic">04</span>
                <span className="h-px w-8 bg-clay/50" />
                Kontak
              </span>
              <h2 className="font-serif text-4xl leading-[1.05] font-light tracking-tight md:text-6xl">
                Mari berbincang <em className="text-[#e9b394]">& berkolaborasi.</em>
              </h2>
              <p className="max-w-md leading-relaxed text-paper/70">
                Terbuka untuk peluang kerja di bidang farmasi, akuntansi, maupun kolaborasi kegiatan sosial. Atau sekadar bertukar cerita perjalanan.
              </p>
              {c.email && (
                <div className="mt-2">
                  <LiquidButton href={`mailto:${c.email}`} variant="light" size="lg">
                    Kirim email ke {profile.shortName} <ArrowUpRight className="size-4" />
                  </LiquidButton>
                </div>
              )}
            </div>

            <ul className="flex flex-col divide-y divide-paper/10 self-end">
              {channels.map((ch) => (
                <li key={ch.label}>
                  <a href={ch.href} target="_blank" rel="noreferrer" className="group flex items-center gap-4 py-5">
                    <span className="grid size-11 shrink-0 place-items-center rounded-full border border-paper/15 text-paper/80 transition-colors group-hover:bg-paper group-hover:text-ink">
                      {ch.icon}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-xs text-paper/50">{ch.label}</span>
                      <span className="block truncate font-medium">{ch.value}</span>
                    </span>
                    <ArrowUpRight className="size-5 text-paper/40 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-paper" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Reveal>
    </Section>
  )
}

export function Footer({ profile }: { profile: ProfileData }) {
  return (
    <footer className="px-5 pb-10 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 border-t border-line pt-8 text-sm text-ink-soft md:flex-row">
        <p>
          © {new Date().getFullYear()} {profile.name}
          {profile.credential && `, ${profile.credential}`}
        </p>
        {profile.tagline && <p className="font-serif italic">{profile.tagline}</p>}
      </div>
    </footer>
  )
}
