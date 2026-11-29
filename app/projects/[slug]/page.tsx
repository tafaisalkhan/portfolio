import type { Metadata } from 'next'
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
