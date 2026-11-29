import type { ExperienceEntry, GalleryEntry } from '@/lib/portfolio'
import { ImageAccordion } from './ImageAccordion'
import { EmptyState, Reveal, Section, SectionHeading, Tag } from './ui/Section'

export function Experience({ experiences, moments }: { experiences: ExperienceEntry[]; moments: GalleryEntry[] }) {
  return (
    <Section id="experience">
      <SectionHeading
        index="02"
        eyebrow="Pengalaman & Organisasi"
        title={
          <>
            Belajar memimpin <em className="text-teal">dengan melayani.</em>
          </>
        }
        description="Organisasi menjadi ruang saya mengasah kepemimpinan, mengelola keuangan, dan berkontribusi langsung untuk masyarakat."
      />

      {experiences.length > 0 ? (
        <ol className="border-t border-line">
          {experiences.map((x, i) => (
            <li key={x.id}>
              <Reveal delay={i * 80}>
                <ExperienceRow {...x} index={i + 1} />
              </Reveal>
            </li>
          ))}
        </ol>
      ) : (
        <EmptyState>Pengalaman akan segera ditambahkan.</EmptyState>
      )}

      {moments.length > 0 && (
        <Reveal className="mt-16 md:mt-24">
          <div className="mb-6 flex items-end justify-between gap-4">
            <h3 className="font-serif text-2xl md:text-3xl">Momen organisasi</h3>
            <p className="hidden text-sm text-ink-soft md:block">Arahkan kursor untuk melihat</p>
          </div>
          <ImageAccordion items={moments} />
        </Reveal>
      )}
    </Section>
  )
}

export function ExperienceRow({ role, organization, period, description, tags, index }: ExperienceEntry & { index: number }) {
  return (
    <article className="group grid gap-3 border-b border-line py-7 transition-colors md:grid-cols-12 md:gap-8 md:py-9 md:hover:bg-white/60">
      <div className="flex items-baseline gap-4 md:col-span-3 md:pl-4">
        <span className="font-serif text-sm text-clay italic">{String(index).padStart(2, '0')}</span>
        <span className="text-sm font-medium text-ink-soft">{period}</span>
      </div>
      <div className="md:col-span-5">
        <h3 className="font-serif text-2xl leading-tight transition-colors group-hover:text-teal md:text-[1.75rem]">{role}</h3>
        <p className="mt-1 text-sm font-medium text-ink-soft">{organization}</p>
      </div>
      <div className="flex flex-col gap-4 md:col-span-4 md:pr-4">
        {description && <p className="text-sm leading-relaxed text-ink-soft">{description}</p>}
        {tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {tags.map((t) => (
              <Tag key={t}>{t}</Tag>
            ))}
          </div>
        )}
      </div>
    </article>
  )
}
