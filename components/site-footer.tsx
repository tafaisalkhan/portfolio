import Link from 'next/link'
import { siteConfig } from '@/lib/data/site'

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-10 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between md:px-8">
        <p>
          © {new Date().getFullYear()} {siteConfig.name}. {siteConfig.location}.
        </p>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-5">
            <li>
              <a href={`mailto:${siteConfig.email}`} className="hover:text-foreground">
                Email
              </a>
            </li>
            <li>
              <a href={siteConfig.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-foreground">
                LinkedIn
              </a>
            </li>
            <li>
              <Link href="/#home" className="hover:text-foreground">
                Back to top
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  )
}
