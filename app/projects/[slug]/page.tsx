import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight, Check } from 'lucide-react'
import { getProject, projects } from '@/lib/data/projects'
import { isResumeAvailable } from '@/lib/resume'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'

export const dynamicParams = false

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }))
}

export async function generateMetadata({ params }: PageProps<'/projects/[slug]'>): Promise<Metadata> {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) return {}
  return {
    title: `${project.name} — ${project.category}`,
    description: project.purpose,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: { title: `${project.name} — Case Study`, description: project.purpose },
  }
}

export default async function ProjectPage({ params }: PageProps<'/projects/[slug]'>) {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) notFound()

  const index = projects.findIndex((item) => item.slug === project.slug)
  const next = projects[(index + 1) % projects.length]

  return (
    <>
      <SiteHeader resumeAvailable={isResumeAvailable()} />
      <main id="main" className="mx-auto max-w-4xl px-5 pt-12 pb-24 md:px-8 md:pt-16">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 rounded-md text-sm text-muted-foreground hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          All projects
        </Link>

        <header className="mt-10 border-b border-border pb-10">
          <p className="font-mono text-xs tracking-[0.2em] text-highlight uppercase">{project.category}</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-balance md:text-5xl">{project.name}</h1>
          <p className="mt-6 text-lg leading-relaxed text-pretty text-muted-foreground">{project.purpose}</p>
        </header>

        <dl className="grid gap-6 border-b border-border py-8 sm:grid-cols-2">
          <div>
            <dt className="font-mono text-xs tracking-widest text-muted-foreground uppercase">My role</dt>
            <dd className="mt-2 font-medium">{project.role}</dd>
          </div>
          <div>
            <dt className="font-mono text-xs tracking-widest text-muted-foreground uppercase">Technologies</dt>
            <dd className="mt-2">
              {project.technologies.length > 0 ? (
                <ul className="flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <li key={tech} className="rounded border border-border bg-card px-2 py-0.5 text-xs">
                      {tech}
                    </li>
                  ))}
                </ul>
              ) : (
                <span className="text-sm text-muted-foreground">Not yet documented</span>
              )}
            </dd>
          </div>
        </dl>

        <section aria-labelledby="contributions" className="py-10">
          <h2 id="contributions" className="text-2xl font-semibold tracking-tight">
            Contributions
          </h2>
          <ul className="mt-6 space-y-3">
            {project.contributions.map((item) => (
              <li key={item} className="flex gap-3 rounded-lg border border-border bg-card/50 p-4 leading-relaxed">
                <Check className="mt-1 size-4 shrink-0 text-highlight" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </section>

        {project.architecture ? (
          <section aria-labelledby="architecture" className="border-t border-border py-10">
            <h2 id="architecture" className="text-2xl font-semibold tracking-tight">
              Architecture highlights
            </h2>
            <ol className="mt-6 space-y-3">
              {project.architecture.map((item, i) => (
                <li key={item} className="flex gap-4 leading-relaxed">
                  <span className="font-mono text-sm text-highlight">{String(i + 1).padStart(2, '0')}</span>
                  <span className="text-muted-foreground">{item}</span>
                </li>
              ))}
            </ol>
          </section>
        ) : null}

        {project.decisions ? (
          <section aria-labelledby="decisions" className="border-t border-border py-10">
            <h2 id="decisions" className="text-2xl font-semibold tracking-tight">
              Key architectural decisions
            </h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {project.decisions.map((decision) => (
                <li key={decision.title} className="rounded-xl border border-border bg-card/50 p-5">
                  <h3 className="font-medium">{decision.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{decision.detail}</p>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {project.diagram ? (
          <section aria-labelledby="architecture-diagram" className="border-t border-border py-10">
            <h2 id="architecture-diagram" className="text-2xl font-semibold tracking-tight">
              Reference architecture
            </h2>
            <figure className="mt-6 overflow-hidden rounded-2xl border border-border bg-card p-2 shadow-sm md:p-3">
              {(['light', 'dark'] as const).map((theme) => (
                <a
                  key={theme}
                  href={project.diagram![theme]}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={theme === 'dark' ? 'hidden dark:block' : 'block dark:hidden'}
                >
                  <Image
                    src={project.diagram![theme]}
                    alt={project.diagram!.alt}
                    width={1536}
                    height={1024}
                    sizes="(min-width: 1024px) 896px, 100vw"
                    className="h-auto w-full rounded-xl"
                  />
                  <span className="sr-only">Open full-size architecture image</span>
                </a>
              ))}
              <figcaption className="px-2 pt-3 pb-1 text-center text-xs text-muted-foreground">
                {project.diagram.caption}
              </figcaption>
            </figure>
          </section>
        ) : null}

        <p className="rounded-lg border border-dashed border-border p-4 text-sm leading-relaxed text-muted-foreground">
          This product belongs to its respective employer or client. This page describes my individual role and
          contributions only; screenshots, source code, and internal metrics are not shared.
        </p>

        <nav aria-label="Next project" className="mt-12">
          <Link
            href={`/projects/${next.slug}`}
            className="group flex items-center justify-between rounded-xl border border-border bg-card/50 p-6 transition-colors hover:border-primary/40 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          >
            <span>
              <span className="block font-mono text-xs tracking-widest text-muted-foreground uppercase">
                Next project
              </span>
              <span className="mt-1 block text-lg font-medium">{next.name}</span>
            </span>
            <ArrowRight className="size-5 text-highlight transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </nav>
      </main>
      <SiteFooter />
    </>
  )
}
