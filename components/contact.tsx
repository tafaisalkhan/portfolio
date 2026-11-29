import { ArrowUpRight, GraduationCap, Mail, MapPin } from 'lucide-react'
import { education, siteConfig } from '@/lib/data/site'
import { Reveal } from '@/components/reveal'
import { ResumeButton } from '@/components/resume-button'
import { Section, SectionHeading } from '@/components/section-heading'

const linkClass =
  'inline-flex h-11 items-center gap-2 rounded-lg border border-border bg-card/60 px-5 text-sm font-medium transition-colors hover:border-primary/50 hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none'

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden="true">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  )
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden="true">
      <path d="M12 .5a12 12 0 0 0-3.8 23.39c.6.11.82-.26.82-.58v-2.03c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.33-1.76-1.33-1.76-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.8 1.3 3.49 1 .1-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.12-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.66 1.66.25 2.88.12 3.18.77.84 1.23 1.91 1.23 3.22 0 4.61-2.8 5.62-5.48 5.92.43.37.82 1.1.82 2.22v3.29c0 .32.21.7.82.58A12 12 0 0 0 12 .5Z" />
    </svg>
  )
}

export function Contact({ resumeAvailable }: { resumeAvailable: boolean }) {
  return (
    <Section id="contact" labelledBy="contact-title">
      <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
        <Reveal>
          <div className="relative h-full overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-primary/15 via-card to-background p-8 md:p-12">
            <p className="mb-3 font-mono text-xs font-medium tracking-[0.2em] text-highlight uppercase">Contact</p>
            <h2 id="contact-title" className="text-3xl font-semibold tracking-tight text-balance md:text-4xl">
              Let&apos;s build something that scales.
            </h2>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-muted-foreground">
              Open to remote roles, architecture leadership positions, and consulting engagements. The fastest way to
              reach me is by email.
            </p>
            <p className="mt-6 flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="size-4 text-highlight" aria-hidden="true" />
              {siteConfig.location}
            </p>
            <a
              href={`mailto:${siteConfig.email}`}
              className="mt-2 inline-block text-lg font-medium break-all underline decoration-primary/50 underline-offset-4 hover:decoration-highlight md:text-xl"
            >
              {siteConfig.email}
            </a>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={`mailto:${siteConfig.email}`}
                className="inline-flex h-11 items-center gap-2 rounded-lg bg-primary px-5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
              >
                <Mail className="size-4" aria-hidden="true" />
                Email Me
              </a>
              <a href={siteConfig.linkedin} target="_blank" rel="noopener noreferrer" className={linkClass}>
                <LinkedInIcon />
                LinkedIn
                <span className="sr-only">(opens in a new tab)</span>
              </a>
              {siteConfig.github ? (
                <a href={siteConfig.github} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  <GitHubIcon />
                  GitHub
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              ) : (
                <span
                  aria-disabled="true"
                  title="GitHub profile URL pending confirmation"
                  className="inline-flex h-11 cursor-not-allowed items-center gap-2 rounded-lg border border-dashed border-border px-5 text-sm text-muted-foreground"
                >
                  <GitHubIcon />
                  GitHub
                  <span className="rounded bg-muted px-1.5 py-0.5 font-mono text-[10px] tracking-wider uppercase">
                    Pending
                  </span>
                </span>
              )}
              <ResumeButton available={resumeAvailable} />
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <section aria-labelledby="education-title" className="flex h-full flex-col rounded-2xl border border-border bg-card/50 p-8">
            <p className="mb-3 font-mono text-xs font-medium tracking-[0.2em] text-highlight uppercase">Education</p>
            <GraduationCap className="mb-4 size-8 text-highlight" aria-hidden="true" />
            <h3 id="education-title" className="text-xl font-semibold tracking-tight">
              {education.degree}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{education.institution}</p>
            <p className="mt-1 font-mono text-xs text-muted-foreground">{education.period}</p>
            <a
              href={siteConfig.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-auto inline-flex items-center gap-1 pt-8 text-sm font-medium text-primary hover:underline dark:text-highlight"
            >
              Full profile on LinkedIn
              <ArrowUpRight className="size-4" aria-hidden="true" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </section>
        </Reveal>
      </div>
    </Section>
  )
}
