import type { GalleryEntry } from '@/lib/portfolio'
import { GalleryGrid } from './GalleryGrid'
import { PolaroidLine } from './PolaroidLine'
import { EmptyState, Reveal, SectionHeading } from './ui/Section'

export function Journey({ gallery }: { gallery: GalleryEntry[] }) {
  const travelPolaroids = gallery.filter((g) => g.category === 'traveling' && g.featured && g.image)
  const polaroids = travelPolaroids.length >= 3 ? travelPolaroids : gallery.filter((g) => g.featured && g.image)

  return (
    <section id="journey" className="scroll-mt-24 bg-sand/60 py-20 md:py-32">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index="03"
          eyebrow="Gallery & Journey"
          title={
            <>
              Setiap perjalanan <em className="text-clay">punya cerita.</em>
            </>
          }
          description="Kumpulan momen dari tempat-tempat yang saya kunjungi dan kegiatan yang membentuk saya."
        />
      </div>

      {polaroids.length > 0 && (
        <div className="mb-10 w-full overflow-hidden md:mb-14">
          <PolaroidLine items={polaroids} />
        </div>
      )}

      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        {gallery.length > 0 ? (
          <Reveal>
            <GalleryGrid items={gallery} />
          </Reveal>
        ) : (
          <EmptyState>Foto perjalanan akan segera ditambahkan.</EmptyState>
        )}
      </div>
    </section>
  )
}
