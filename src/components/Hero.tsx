import { MapPin } from 'lucide-react'
import type { GalleryEntry, ProfileData } from '@/lib/portfolio'
import { PulseFitHero, type HeroImage, type ProgramCard } from './ui/pulse-fit-hero'

const asHeroImage = (img: NonNullable<ProfileData['heroPhoto']>, fallbackAlt: string): HeroImage => ({
  url: img.url,
  alt: img.alt || fallbackAlt,
})

export function Hero({ profile, gallery }: { profile: ProfileData; gallery: GalleryEntry[] }) {
  const [first, ...rest] = profile.name.split(' ')

  // Cards: the two hero photos from Profil, then featured photos from Foto Galeri
  const cards: ProgramCard[] = []
  if (profile.heroPhoto)
    cards.push({ image: asHeroImage(profile.heroPhoto, profile.name), category: 'Halo, saya', title: profile.shortName, href: '#about' })
  if (profile.heroPolaroid)
    cards.push({
      image: asHeroImage(profile.heroPolaroid, profile.heroPolaroidCaption),
      category: profile.heroPolaroidCaption || 'Jejak terakhir',
      title: profile.location || 'Perjalanan',
      href: '#journey',
    })
  gallery
    .filter((g) => g.featured && g.image && !cards.some((c) => c.image.url === g.image!.url))
    .forEach((g) =>
      cards.push({
        image: asHeroImage(g.image!, g.title),
        category: [g.category === 'organisasi' ? 'Organisasi' : 'Traveling', g.year].filter(Boolean).join(' · '),
        title: g.title,
        href: '#journey',
      }),
    )

  const avatars = gallery
    .filter((g) => g.category === 'organisasi' && g.image)
    .slice(0, 4)
    .map((g) => asHeroImage(g.image!, g.title))
  const proofText = profile.stats
    .slice(1)
    .map((s) => `${s.value} ${s.label.toLowerCase()}`)
    .join(' · ')

  return (
    <div id="top">
      <PulseFitHero
        className="pt-28 md:pt-32"
        eyebrow={
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {profile.status && (
              <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white/70 px-3 py-1.5 text-xs font-medium text-ink-soft shadow-xs">
                <span className="relative flex size-2">
                  <span className="absolute inset-0 animate-ping rounded-full bg-teal/60" />
                  <span className="relative size-2 rounded-full bg-teal" />
                </span>
                {profile.status}
              </span>
            )}
            {profile.credential && (
              <span className="inline-flex items-center rounded-full border border-clay/30 bg-clay/10 px-3 py-1.5 text-xs font-semibold text-clay shadow-xs">
                {profile.credential}
              </span>
            )}
          </div>
        }
        title={
          <span className="inline-block text-center">
            {first} {rest.length > 0 && <span className="text-teal italic">{rest.join(' ')}</span>}
          </span>
        }
        subtitle={profile.headline}
        primaryAction={{ label: 'Mari terhubung', href: '#contact' }}
        secondaryAction={{ label: 'Lihat journey', href: '#journey' }}
        disclaimer={
          (profile.education.length > 0 || profile.location) && (
            <span className="inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-ink-soft sm:text-sm not-italic">
              <span>Universitas Dharma Andalas &amp; Universitas Andalas</span>
              {profile.location && (
                <span className="inline-flex items-center gap-1">
                  <MapPin className="size-3.5 text-clay" />
                  {profile.location}
                </span>
              )}
            </span>
          )
        }
        socialProof={avatars.length > 0 && proofText ? { avatars, text: proofText } : undefined}
        programs={cards}
      />
    </div>
  )
}
