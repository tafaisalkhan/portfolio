import Image from 'next/image'
import { ArrowUpRight, Smartphone } from 'lucide-react'
import { mobileApps, mobilePortfolio } from '@/lib/data/mobile-apps'
import { siteConfig } from '@/lib/data/site'
import { Reveal } from '@/components/reveal'
import { Section, SectionHeading } from '@/components/section-heading'

export function MobileApps() {
  return (
    <Section id="mobile-apps" labelledBy="mobile-apps-title">
      <SectionHeading
        id="mobile-apps-title"
        eyebrow="Mobile Application Portfolio"
        title="From Enterprise Architecture to Published Mobile Products"
        description={`${mobilePortfolio.publishedCount} applications published under the ${mobilePortfolio.developer} developer brand on ${mobilePortfolio.platform}.`}
      />

      <Reveal>
        <div className="relative overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-card to-background p-8 md:p-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-highlight/10 blur-3xl"
          />
          <div className="relative grid gap-10 md:grid-cols-[auto_1fr_auto] md:items-center">
            <div className="flex size-20 items-center justify-center rounded-2xl border border-primary/40 bg-primary/10">
              <Smartphone className="size-9 text-highlight" aria-hidden="true" />
            </div>
            <div>
              <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase">Developer</p>
              <p className="mt-1 text-2xl font-semibold tracking-tight">{mobilePortfolio.developer}</p>
              <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted-foreground">
                A catalog of published mobile applications. Individual app listings will appear here once
                verified — in the meantime, browse the full catalog on Google Play.
              </p>
            </div>
            <div className="flex flex-col items-start gap-4 md:items-end">
              <p className="flex items-baseline gap-2">
                <span className="text-5xl font-semibold tracking-tight">{mobilePortfolio.publishedCount}</span>
                <span className="text-sm text-muted-foreground">published apps</span>
              </p>
              <a
                href={siteConfig.googlePlay}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-lg bg-primary px-5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
              >
                View on Google Play
                <ArrowUpRight className="size-4" aria-hidden="true" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </div>
          </div>
        </div>
      </Reveal>

      {mobileApps.length > 0 ? (
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {mobileApps.map((app, index) => (
            <li key={app.playStoreUrl}>
              <Reveal delay={(index % 3) * 0.05} className="h-full">
                <a
                  href={app.playStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-full gap-4 rounded-xl border border-border bg-card/50 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                >
                  <Image src={app.icon} alt="" width={56} height={56} className="size-14 rounded-xl" />
                  <span className="flex flex-col">
                    <span className="font-medium">{app.name}</span>
                    <span className="font-mono text-[11px] tracking-wider text-highlight uppercase">{app.category}</span>
                    <span className="mt-2 text-sm text-muted-foreground">{app.description}</span>
                  </span>
                </a>
              </Reveal>
            </li>
          ))}
        </ul>
      ) : null}
    </Section>
  )
}
