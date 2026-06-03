import { prisma } from '@/lib/prisma'
import { seedDatabase } from '@/lib/seed'
import { redirect } from 'next/navigation'
import Navbar from '@/components/portfolio/Navbar'
import Hero from '@/components/portfolio/Hero'
import About from '@/components/portfolio/About'
import Skills from '@/components/portfolio/Skills'
import Projects from '@/components/portfolio/Projects'
import Experience from '@/components/portfolio/Experience'
import Contact from '@/components/portfolio/Contact'
import Footer from '@/components/portfolio/Footer'
import ParticlesBg from '@/components/portfolio/ParticlesBg'
import type { Profile, Skill, Project, Experience as ExpType, Settings } from '@/types'

export const revalidate = 60 // ISR: revalidate every 60s

export default async function HomePage() {
  await seedDatabase()

  const [profile, skills, projects, experience, settings] = await Promise.all([
    prisma.profile.findFirst(),
    prisma.skill.findMany({ orderBy: { order: 'asc' } }),
    prisma.project.findMany({ orderBy: { order: 'asc' } }),
    prisma.experience.findMany({ orderBy: { order: 'asc' } }),
    prisma.settings.findFirst(),
  ])

  if (!profile || !settings) redirect('/admin/login')

  if (settings.maintenanceMode) {
    return (
      <div id="maintenance-screen" style={{ display: 'flex' }}>
        <div className="maintenance-icon">🔧</div>
        <h1 className="maintenance-title">Under Maintenance</h1>
        <p className="maintenance-msg">We&apos;re working on something amazing. Check back soon!</p>
      </div>
    )
  }

  return (
    <>
      <ParticlesBg />
      <div className="bg-orb bg-orb-1" />
      <div className="bg-orb bg-orb-2" />
      <div className="bg-orb bg-orb-3" />

      <Navbar profile={profile as unknown as Profile} />

      <main>
        <Hero profile={profile as unknown as Profile} />
        <About profile={profile as unknown as Profile} />
        <Skills skills={skills as unknown as Skill[]} />
        <Projects projects={projects as unknown as Project[]} />
        <Experience experience={experience as unknown as ExpType[]} />
        <Contact profile={profile as unknown as Profile} />
      </main>

      <Footer profile={profile as unknown as Profile} />
    </>
  )
}
