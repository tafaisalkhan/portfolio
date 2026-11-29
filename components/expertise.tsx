import { Sparkles } from 'lucide-react'
import { skillGroups } from '@/lib/data/skills'
import { Reveal } from '@/components/reveal'
import { Section, SectionHeading } from '@/components/section-heading'
import { cn } from '@/lib/utils'

export function Expertise() {
  const production = skillGroups.filter((group) => group.level === 'production')
  const emerging = skillGroups.filter((group) => group.level === 'emerging')

  return (
    <Section id="expertise" labelledBy="expertise-title" className="border-y border-border bg-card/30">
      <SectionHeading
        id="expertise-title"
        eyebrow="Technical Expertise"
        title="A deep, production-tested toolkit."
        description="Technologies used to deliver real systems, grouped by discipline. Emerging areas are listed separately and clearly marked."
      />

      <div className="mb-6 flex items-center gap-3 font-mono text-xs tracking-widest text-muted-foreground uppercase">
        <span className="size-2 rounded-full bg-primary" aria-hidden="true" />
        Production expertise
      </div>
      <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {production.map((group, index) => (
          <li key={group.id} className={cn(index === 0 && 'lg:row-span-1')}>
            <Reveal delay={index * 0.04} className="h-full">
              <SkillCard title={group.title} description={group.description} skills={group.skills} />
            </Reveal>
          </li>
        ))}
      </ul>

      {emerging.map((group) => (
        <Reveal key={group.id} className="mt-10">
          <div className="mb-6 flex items-center gap-3 font-mono text-xs tracking-widest text-muted-foreground uppercase">
            <span className="size-2 rounded-full border border-highlight" aria-hidden="true" />
            Emerging familiarity
          </div>
          <div className="flex flex-col gap-5 rounded-xl border border-dashed border-highlight/40 bg-background/40 p-6 md:flex-row md:items-center md:justify-between">
            <div className="flex gap-4">
              <Sparkles className="mt-0.5 size-5 shrink-0 text-highlight" aria-hidden="true" />
              <div>
                <h3 className="font-medium">{group.title}</h3>
                <p className="mt-1 max-w-md text-sm leading-relaxed text-muted-foreground">{group.description}</p>
              </div>
            </div>
            <ul className="flex flex-wrap gap-2" aria-label={`${group.title} technologies`}>
              {group.skills.map((skill) => (
                <li
                  key={skill}
                  className="rounded-md border border-dashed border-highlight/40 px-2.5 py-1 font-mono text-xs text-highlight"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      ))}
    </Section>
  )
}

function SkillCard({ title, description, skills }: { title: string; description: string; skills: string[] }) {
  return (
    <div className="group h-full rounded-xl border border-border bg-background/60 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5">
      <h3 className="text-lg font-medium">{title}</h3>
      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{description}</p>
      <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${title} technologies`}>
        {skills.map((skill) => (
          <li
            key={skill}
            className="rounded-md border border-border bg-card px-2.5 py-1 text-xs font-medium text-foreground/90"
          >
            {skill}
          </li>
        ))}
      </ul>
    </div>
  )
}
