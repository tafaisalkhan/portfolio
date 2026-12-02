import { About } from '@/components/about'
import { ArchitectureShowcase } from '@/components/architecture-showcase'
import { Certifications } from '@/components/certifications'
import { Contact } from '@/components/contact'
import { ExperienceTimeline } from '@/components/experience-timeline'
import { Expertise } from '@/components/expertise'
import { Hero } from '@/components/hero'
import { MobileApps } from '@/components/mobile-apps'
import { ProjectsSection } from '@/components/projects-section'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { isResumeAvailable } from '@/lib/resume'
import { siteConfig } from '@/lib/data/site'

export default function Page() {
  const resumeAvailable = isResumeAvailable()

  const personJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: siteConfig.name,
    jobTitle: 'Software Architect',
    email: `mailto:${siteConfig.email}`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Karachi',
      addressCountry: 'PK',
    },
    url: siteConfig.url,
    sameAs: [
      siteConfig.linkedin,
      siteConfig.github,
    ].filter(Boolean),
  }

  return (
    <>
      <SiteHeader resumeAvailable={resumeAvailable} />

      <main id="main">
        <Hero resumeAvailable={resumeAvailable} />
        <ExperienceTimeline />
        <ProjectsSection />
        <ArchitectureShowcase />
        <Expertise />
        <Certifications />
        <About />
        <MobileApps />
        <Contact resumeAvailable={resumeAvailable} />
      </main>

      <SiteFooter />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personJsonLd)
            .replace(/</g, '\\u003c'),
        }}
      />
    </>
  )
}