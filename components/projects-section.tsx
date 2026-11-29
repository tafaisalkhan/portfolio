import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { projects } from '@/lib/data/projects'
import { ProjectCard } from '@/components/project-card'
import { Reveal } from '@/components/reveal'
import { Section, SectionHeading } from '@/components/section-heading'

export function ProjectsSection() {
  const featured = projects.filter((project) => project.featured)
  const additional = projects.filter((project) => !project.featured)

  return (
    <Section id="projects" labelledBy="projects-title" className="border-y border-border bg-card/30">
      <SectionHeading
        id="projects-title"
        eyebrow="Featured Enterprise Projects"
        title="Platforms I've helped architect and build."
        description="Employer and client products I contributed to. Each case study describes my role and contributions — the products themselves belong to their respective organizations."
      />

      <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {featured.map((project, index) => (
          <li key={project.slug} className={index === 0 ? 'md:col-span-2 lg:col-span-1' : undefined}>
            <Reveal delay={(index % 3) * 0.05} className="h-full">
              <ProjectCard project={project} />
            </Reveal>
          </li>
        ))}
      </ul>

      <Reveal className="mt-14">
        <h3 className="mb-5 font-mono text-xs tracking-widest text-muted-foreground uppercase">Additional projects</h3>
        <ul className="grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2">
          {additional.map((project) => (
            <li key={project.slug} className="bg-background">
              <Link
                href={`/projects/${project.slug}`}
                className="group flex items-center justify-between gap-4 p-5 transition-colors hover:bg-accent focus-visible:bg-accent focus-visible:outline-none"
              >
                <span>
                  <span className="block font-medium">{project.name}</span>
                  <span className="block text-sm text-muted-foreground">{project.category}</span>
                </span>
                <ArrowRight
                  className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-highlight"
                  aria-hidden="true"
                />
              </Link>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  )
}
