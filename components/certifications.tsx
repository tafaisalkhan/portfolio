import { Award, CalendarDays, ExternalLink } from 'lucide-react'
import Image from 'next/image'
import { Reveal } from '@/components/reveal'
import { Section, SectionHeading } from '@/components/section-heading'

const certifications = [
  {
    id: 'micro1',
    title: 'micro1 AI Interview Certification',
    issuer: 'micro1',
    date: 'November 25, 2026',
    description:
      "Recognized for outstanding performance during micro1’s AI interview.",
    signedBy: 'Ali Ansari, Founder & CEO',
    image: '/certificates/micro1-certificate.jpg',
    credentialUrl:
      'https://micro1-portal-data.s3.amazonaws.com/engineer-certificates/m1-1795607885-0aaa9f15-5f2c-47ba-95df-a7b061e162d4.jpg',
  },
]

export function Certifications() {
  return (
    <Section
      id="certifications"
      labelledBy="certifications-title"
    >
      <SectionHeading
        id="certifications-title"
        eyebrow="Credentials"
        title="Certifications & Recognition"
      />

      <div className="mt-8 grid gap-6">
        {certifications.map((certificate, index) => (
          <Reveal
            key={certificate.id}
            delay={index * 0.05}
          >
            <article
              className="
                grid overflow-hidden rounded-2xl
                border border-border bg-card/50
                transition-all duration-300
                hover:border-primary/40
                lg:grid-cols-2
              "
            >
              {/* Certificate preview */}
              <a
                href={certificate.image}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Enlarge ${certificate.title}`}
                className="
                  group relative block overflow-hidden
                  bg-muted/30 p-4 md:p-6
                "
              >
                <Image
                  src={certificate.image}
                  alt={certificate.title}
                  width={1530}
                  height={992}
                  className="
                    h-auto w-full rounded-lg
                    object-contain shadow-lg
                    transition-transform duration-300
                    group-hover:scale-[1.02]
                  "
                />

                <span
                  className="
                    absolute bottom-8 right-8
                    flex items-center gap-2
                    rounded-lg bg-black/70
                    px-3 py-2 text-xs text-white
                  "
                >
                  <ExternalLink className="size-3" />
                  Enlarge
                </span>
              </a>

              {/* Certificate details */}
              <div
                className="
                  flex flex-col justify-center
                  gap-5 p-6 md:p-8
                "
              >
                <div
                  className="
                    flex size-12 items-center
                    justify-center rounded-xl
                    border border-primary/20
                    bg-primary/10
                  "
                >
                  <Award
                    className="size-6 text-highlight"
                    aria-hidden="true"
                  />
                </div>

                <div>
                  <p
                    className="
                      text-sm font-medium text-highlight
                    "
                  >
                    {certificate.issuer}
                  </p>

                  <h3
                    className="
                      mt-2 text-xl font-semibold
                      tracking-tight md:text-2xl
                    "
                  >
                    {certificate.title}
                  </h3>
                </div>

                <div
                  className="
                    flex items-center gap-2
                    text-sm text-muted-foreground
                  "
                >
                  <CalendarDays
                    className="size-4"
                    aria-hidden="true"
                  />
                  <time dateTime="2026-11-25">
                    {certificate.date}
                  </time>
                </div>

                <p
                  className="
                    leading-relaxed text-muted-foreground
                  "
                >
                  {certificate.description}
                </p>

                <p
                  className="
                    text-sm text-muted-foreground
                  "
                >
                  Signed by {certificate.signedBy}
                </p>

                <div className="flex flex-wrap gap-3">
                  <a
                    href={certificate.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
                      inline-flex items-center gap-2
                      rounded-lg bg-primary px-4 py-3
                      text-sm font-medium
                      text-primary-foreground
                      transition-colors
                      hover:bg-primary/90
                      focus-visible:ring-2
                      focus-visible:ring-ring
                      focus-visible:outline-none
                    "
                  >
                    View Original Certificate
                    <ExternalLink className="size-4" />
                  </a>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}