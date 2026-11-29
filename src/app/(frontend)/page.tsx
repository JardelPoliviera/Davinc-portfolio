import { About } from '@/components/About'
import { Contact, Footer } from '@/components/Contact'
import { Experience } from '@/components/Experience'
import { Hero } from '@/components/Hero'
import { Journey } from '@/components/Journey'
import { Navbar } from '@/components/Navbar'
import { getPortfolio } from '@/lib/portfolio'

export default async function HomePage() {
  const { profile, gallery, experiences } = await getPortfolio()
  const moments = gallery.filter((g) => g.category === 'organisasi' && g.featured)

  return (
    <>
      <Navbar shortName={profile.shortName || 'P'} />
      <main>
        <Hero profile={profile} gallery={gallery} />
        <About profile={profile} />
        <Experience experiences={experiences} moments={moments} />
        <Journey gallery={gallery} />
        <Contact profile={profile} />
      </main>
      <Footer profile={profile} />
    </>
  )
}
