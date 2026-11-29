import { experience } from '@/lib/data/experience'
import { Reveal } from '@/components/reveal'
import { Section, SectionHeading } from '@/components/section-heading'

export function ExperienceTimeline() {
  return (
    <Section id="experience" labelledBy="experience-title">
      <SectionHeading
        id="experience-title"
        eyebrow="Professional Experience"
        title="15+ years across five companies."
        description="From enterprise web and mobile engineering to leading architecture for multi-cloud platforms."
      />

      <ol className="relative">
        <span
          aria-hidden="true"
          className="absolute top-2 bottom-2 left-[7px] w-px bg-gradient-to-b from-primary via-border to-transparent md:left-[calc(12rem+7px)]"
        />
        {experience.map((item, index) => (
          <li key={item.company} className="relative pb-12 pl-10 last:pb-0 md:grid md:grid-cols-[12rem_1fr] md:gap-10 md:pl-0">
            <span
              aria-hidden="true"
              className={
                index === 0
                  ? 'absolute top-1.5 left-0 size-[15px] rounded-full border-2 border-highlight bg-background shadow-[0_0_0_4px_color-mix(in_oklab,var(--highlight)_20%,transparent)] md:left-48'
                  : 'absolute top-1.5 left-0 size-[15px] rounded-full border-2 border-border bg-background md:left-48'
              }
            />
            <p className="mb-2 font-mono text-xs tracking-wide text-muted-foreground md:mb-0 md:pt-1 md:pr-6 md:text-right">
              {item.period}
            </p>
            <Reveal delay={index * 0.05} className="md:pl-10">
              <div className="rounded-xl border border-border bg-card/50 p-6 transition-colors duration-300 hover:border-primary/40">
                <h3 className="text-lg font-semibold">{item.role}</h3>
                <p className="text-sm font-medium text-highlight">{item.company}</p>
                <ul className="mt-4 space-y-2">
                  {item.highlights.map((highlight) => (
                    <li key={highlight} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                      <span aria-hidden="true" className="mt-2 size-1 shrink-0 rounded-full bg-primary" />
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  )
}
