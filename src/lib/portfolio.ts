import { unstable_cache } from 'next/cache'
import { getPayloadClient } from '@/lib/payload'
import { PORTFOLIO_TAG } from '@/hooks/revalidatePortfolio'
import type { Media } from '@/payload-types'

export type Img = { url: string; alt: string; width: number; height: number } | null

// IDs are numbers with SQLite and strings with MongoDB; an unpopulated relation is just the ID.
function toImg(m: string | number | Media | null | undefined): Img {
  if (!m || typeof m !== 'object' || !m.url) return null
  return { url: relativeFileURL(m.url), alt: m.alt ?? '', width: m.width ?? 1200, height: m.height ?? 1200 }
}

/**
 * Payload may return `http://<host>/api/media/file/x.jpg`. Keep it relative so next/image
 * treats it as a local image on any domain (localhost, Vercel, VPS) without remotePatterns.
 */
function relativeFileURL(url: string) {
  try {
    const u = new URL(url)
    return u.pathname.startsWith('/api/') ? `${u.pathname}${u.search}` : url
  } catch {
    return url
  }
}

export type GalleryEntry = {
  id: string
  image: Img
  title: string
  caption: string
  year: string
  category: 'traveling' | 'organisasi'
  featured: boolean
}

export type ExperienceEntry = {
  id: string
  role: string
  organization: string
  period: string
  description: string
  tags: string[]
}

async function loadPortfolio() {
  const payload = await getPayloadClient()
  const [profile, gallery, experiences] = await Promise.all([
    payload.findGlobal({ slug: 'profile', depth: 1, overrideAccess: false }),
    payload.find({ collection: 'gallery-photos', depth: 1, sort: '_order', limit: 100, overrideAccess: false }),
    payload.find({ collection: 'experiences', depth: 0, sort: '_order', limit: 50, overrideAccess: false }),
  ])

  return {
    profile: {
      name: profile.name ?? '',
      shortName: profile.shortName ?? profile.name?.split(' ')[0] ?? '',
      credential: profile.credential ?? '',
      headline: profile.headline ?? '',
      location: profile.location ?? '',
      status: profile.status ?? '',
      tagline: profile.tagline ?? '',
      heroPhoto: toImg(profile.heroPhoto),
      heroPolaroid: toImg(profile.heroPolaroid),
      heroPolaroidCaption: profile.heroPolaroidCaption ?? '',
      aboutPhoto: toImg(profile.aboutPhoto),
      aboutStatement: profile.aboutStatement ?? '',
      education: (profile.education ?? []).map((e) => ({
        degree: e.degree,
        school: e.school ?? '',
        period: e.period ?? '',
        status: e.status ?? '',
        note: e.note ?? '',
      })),
      stats: (profile.stats ?? []).map((s) => ({ value: s.value, label: s.label })),
      interests: (profile.interests ?? []).map((i) => i.label),
      contact: {
        email: profile.email ?? '',
        phone: profile.phone ?? '',
        linkedinUrl: profile.linkedinUrl ?? '',
        linkedinHandle: profile.linkedinHandle ?? '',
        instagramUrl: profile.instagramUrl ?? '',
        instagramHandle: profile.instagramHandle ?? '',
      },
    },
    gallery: gallery.docs.map<GalleryEntry>((g) => ({
      id: String(g.id),
      image: toImg(g.photo),
      title: g.title,
      caption: g.caption ?? '',
      year: g.year ?? '',
      category: g.category,
      featured: Boolean(g.featured),
    })),
    experiences: experiences.docs.map<ExperienceEntry>((x) => ({
      id: String(x.id),
      role: x.role,
      organization: x.organization,
      period: x.period,
      description: x.description ?? '',
      tags: (x.tags ?? []).map((t) => t.label),
    })),
  }
}

/** Cached snapshot; Payload hooks expire the `portfolio` tag on every edit. */
export const getPortfolio = unstable_cache(loadPortfolio, ['portfolio-data'], { tags: [PORTFOLIO_TAG] })

export type Portfolio = Awaited<ReturnType<typeof loadPortfolio>>
export type ProfileData = Portfolio['profile']
