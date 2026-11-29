import type { ProfileData } from '@/lib/portfolio'
import { TextScrollReveal } from './TextScrollReveal'
import { Photo } from './ui/Photo'
import { Reveal, Section, SectionHeading, Tag } from './ui/Section'

export function About({ profile }: { profile: ProfileData }) {
  return (
    <Section id="about" className="bg-white">
      <SectionHeading
        index="01"
        eyebrow="Tentang Saya"
        title={
          <>
            Dua disiplin, <em className="text-teal">satu ketelitian.</em>
          </>
        }
      />

      {profile.aboutStatement && (
        <TextScrollReveal
          text={profile.aboutStatement}
          className="max-w-4xl font-serif text-2xl leading-snug font-light tracking-tight text-ink md:text-[2.6rem] md:leading-[1.2]"
        />
      )}

      <div className="mt-16 grid gap-6 md:mt-24 md:grid-cols-12">
        <Reveal className="md:col-span-5">
          <Photo
            image={profile.aboutPhoto}
            alt={profile.aboutPhoto?.alt || `Foto ${profile.name}`}
            sizes="(min-width: 768px) 40vw, 90vw"
            className="aspect-[4/5] rounded-[2rem] md:aspect-auto md:h-full md:min-h-[520px]"
          />
        </Reveal>

        <div className="flex flex-col gap-6 md:col-span-7">
          {profile.education.map((e, i) => (
            <Reveal key={e.degree} delay={i * 120}>
              <article className="flex flex-col gap-3 rounded-[1.75rem] border border-line bg-paper p-6 md:p-8">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    {e.period && <p className="text-xs font-semibold tracking-[0.18em] text-clay uppercase">{e.period}</p>}
                    <h3 className="mt-2 font-serif text-2xl md:text-3xl">{e.degree}</h3>
                    {e.school && <p className="text-sm text-ink-soft">{e.school}</p>}
                  </div>
                  {e.status && <Tag tone={i === 0 ? 'default' : 'clay'}>{e.status}</Tag>}
                </div>
                {e.note && <p className="text-sm leading-relaxed text-ink-soft">{e.note}</p>}
              </article>
            </Reveal>
          ))}

          {profile.stats.length > 0 && (
            <Reveal delay={240}>
              <div className="grid grid-flow-col auto-cols-fr divide-x divide-paper/15 rounded-[1.75rem] bg-ink p-6 text-paper md:p-8">
                {profile.stats.map((s) => (
                  <div key={s.label} className="px-2 text-center first:pl-0 last:pr-0 md:px-4">
                    <p className="font-serif text-4xl font-light md:text-5xl">{s.value}</p>
                    <p className="mt-1 text-xs text-paper/60 md:text-sm">{s.label}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          )}

          {profile.interests.length > 0 && (
            <Reveal delay={320}>
              <div className="flex flex-wrap gap-2">
                {profile.interests.map((t) => (
                  <Tag key={t}>{t}</Tag>
                ))}
              </div>
            </Reveal>
          )}
        </div>
      </div>
    </Section>
  )
}
