import { Boxes, Cloud, Code2, Layers, Smartphone, Users, Workflow } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { Section, SectionHeading } from '@/components/section-heading'

const focusAreas = [
  { icon: Layers, title: 'Enterprise software architecture', text: 'Service boundaries, integration patterns, and extensible designs.' },
  { icon: Code2, title: 'Hands-on Java & Spring Boot', text: 'Still writing production code, not only diagrams.' },
  { icon: Boxes, title: 'Distributed systems & microservices', text: 'Gateways, BFFs, orchestrators, and domain services.' },
  { icon: Cloud, title: 'Multi-cloud provisioning & billing', text: 'Provider integrations across OpenStack, Huawei Cloud, and VMware.' },
  { icon: Smartphone, title: 'Full-stack web & mobile', text: 'From Angular frontends to published Android apps.' },
  { icon: Users, title: 'Technical leadership', text: 'Mentoring, code reviews, and cross-team collaboration.' },
  { icon: Workflow, title: 'End-to-end delivery', text: 'Across the full software development lifecycle.' },
]

export function About() {
  return (
    <Section id="about" labelledBy="about-title">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <SectionHeading id="about-title" eyebrow="About" title="An architect who still ships code." />
          <Reveal className="space-y-5 text-base leading-relaxed text-muted-foreground md:text-lg">
            <p>
              I&apos;m a Software Architect, Lead Java Engineer, Lead Engineer, and Full Stack Developer with more than 15 years of experience
              designing and building enterprise software. My work sits where architecture meets implementation:
              I define how systems fit together, and I stay hands-on in the Java and Spring Boot code that makes
              them run.
            </p>
            <p>
              Most recently I&apos;ve focused on distributed, microservice-based platforms for multi-cloud
              provisioning and billing — integrating multiple cloud providers and payment gateways behind clean,
              extensible abstractions.
            </p>
            <p>
              Alongside enterprise work, I&apos;ve built full-stack web applications and published mobile apps, and
              I&apos;ve led teams through delivery, mentoring engineers and collaborating closely with clients and
              stakeholders.
            </p>
          </Reveal>
        </div>

        <ul className="grid gap-3 sm:grid-cols-2">
          {focusAreas.map((area, index) => (
            <li key={area.title} className={index === focusAreas.length - 1 ? 'sm:col-span-2' : undefined}>
              <Reveal delay={index * 0.04} className="h-full">
                <div className="flex h-full gap-4 rounded-xl border border-border bg-card/50 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40">
                  <area.icon className="mt-0.5 size-5 shrink-0 text-highlight" aria-hidden="true" />
                  <div>
                    <h3 className="font-medium">{area.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{area.text}</p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
