import Image from 'next/image'
import { Reveal } from '@/components/reveal'
import { Section, SectionHeading } from '@/components/section-heading'

export function ArchitectureShowcase() {
  return (
    <Section id="architecture" labelledBy="architecture-title" className="border-y border-border bg-card/30">
      <SectionHeading
        id="architecture-title"
        eyebrow="Architecture Showcase"
        title="How scalable platforms fit together."
        description="A reference cloud-native microservices pattern reflecting how I design distributed platforms — combining BFF, Keycloak (OIDC/SAML), Spring Boot services, Kafka, Redis, pluggable cloud/payment abstractions, and Kubernetes."
      />

      <Reveal>
        <figure className="overflow-hidden rounded-2xl border border-border bg-card p-2 shadow-sm md:p-3">
          {(['light', 'dark'] as const).map((theme) => (
            <a key={theme} href={`/images/architecture-${theme}.png`} target="_blank" rel="noopener noreferrer" className={theme === 'dark' ? 'hidden dark:block' : 'block dark:hidden'}>
              <Image src={`/images/architecture-${theme}.png`} alt="Illustrative Cloud7 architecture with BFF, Keycloak, five Spring Boot services, Kafka, cloud and payment providers, MySQL, Redis and Kubernetes." width={1536} height={1024} sizes="(min-width: 1024px) 1024px, 100vw" className="h-auto w-full rounded-xl" />
              <span className="sr-only">Open full-size architecture image</span>
            </a>
          ))}
          <figcaption className="px-2 pt-3 pb-1 text-center text-xs text-muted-foreground">Illustrative reference architecture (not a proprietary employer diagram). Kafka powers internal messaging; cloud providers (Factory Method) and payment gateways (Strategy Pattern) are accessed through their respective services. Click to enlarge.</figcaption>
        </figure>
      </Reveal>
    </Section>
  )
}
