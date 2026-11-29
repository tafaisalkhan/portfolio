import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import type { Project } from '@/lib/data/projects'

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group relative flex h-full flex-col rounded-xl border border-border bg-card/50 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5">
      <p className="font-mono text-[11px] tracking-widest text-highlight uppercase">{project.category}</p>
      <h3 className="mt-3 text-xl font-semibold tracking-tight">
        <Link
          href={`/projects/${project.slug}`}
          className="after:absolute after:inset-0 after:rounded-xl focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-ring"
        >
          {project.name}
        </Link>
      </h3>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{project.purpose}</p>
      <p className="mt-4 text-sm">
        <span className="text-muted-foreground">Role: </span>
        <span className="font-medium">{project.role}</span>
      </p>
      {project.technologies.length > 0 ? (
        <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies">
          {project.technologies.slice(0, 6).map((tech) => (
            <li key={tech} className="rounded border border-border px-2 py-0.5 text-xs text-muted-foreground">
              {tech}
            </li>
          ))}
          {project.technologies.length > 6 ? (
            <li className="px-1 py-0.5 text-xs text-muted-foreground">+{project.technologies.length - 6}</li>
          ) : null}
        </ul>
      ) : null}
      <span className="mt-auto flex items-center gap-1 pt-6 text-sm font-medium text-primary dark:text-highlight">
        Read case study
        <ArrowUpRight
          className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
      </span>
    </article>
  )
}
