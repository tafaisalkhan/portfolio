
'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { Download, Menu, X } from 'lucide-react'
import { navItems, siteConfig } from '@/lib/data/site'
import { ThemeToggle } from '@/components/theme-toggle'
import { cn } from '@/lib/utils'

export function SiteHeader({
  resumeAvailable,
}: {
  resumeAvailable: boolean
}) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8)
    }

    onScroll()

    window.addEventListener('scroll', onScroll, {
      passive: true,
    })

    return () => {
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  useEffect(() => {
    if (!open) return

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
      }
    }

    window.addEventListener('keydown', onKey)

    return () => {
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <header
      className={cn(
        'sticky top-0 z-50 border-b transition-colors',
        scrolled || open
          ? 'border-border bg-background/85 backdrop-blur-xl'
          : 'border-transparent bg-transparent',
      )}
    >
      {/* Accessibility */}
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:rounded-md focus:bg-primary focus:px-3 focus:py-2 focus:text-sm focus:text-primary-foreground"
      >
        Skip to content
      </a>

      {/* Header container */}
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">

        {/* Logo */}
        <Link
          href="/#home"
          onClick={() => setOpen(false)}
          className="flex shrink-0 items-center gap-2 whitespace-nowrap rounded-md font-mono text-sm font-semibold tracking-widest focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
        >
          <span className="flex size-8 shrink-0 items-center justify-center rounded-md border border-primary/40 bg-primary/10 text-highlight">
            {siteConfig.shortName.charAt(0)}
          </span>

          <span>{siteConfig.shortName}</span>

          <span className="sr-only">
            — {siteConfig.name}, home
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav
          aria-label="Primary"
          className="hidden xl:block"
        >
          <ul className="flex items-center gap-0.5">
            {navItems.map((item) => (
              <li
                key={item.href}
                className="shrink-0"
              >
                <Link
                  href={item.href}
                  className="inline-flex items-center whitespace-nowrap rounded-md px-2.5 py-2 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Header actions */}
        <div className="flex shrink-0 items-center gap-2">

          {/* Download CV */}
          {resumeAvailable ? (
            <a
              href={siteConfig.resumePath}
              download
              className="hidden h-10 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none sm:inline-flex"
            >
              <Download
                className="size-4 shrink-0"
                aria-hidden="true"
              />

              <span>Download CV</span>
            </a>
          ) : (
            <span
              aria-disabled="true"
              title="Resume PDF upload pending"
              className="hidden h-10 shrink-0 cursor-not-allowed items-center gap-2 whitespace-nowrap rounded-lg border border-dashed border-border px-4 text-sm text-muted-foreground sm:inline-flex"
            >
              <Download
                className="size-4 shrink-0"
                aria-hidden="true"
              />

              <span>CV pending</span>
            </span>
          )}

          {/* Theme toggle */}
          <div className="shrink-0">
            <ThemeToggle />
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            className="inline-flex size-10 shrink-0 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? (
              <X
                className="size-5"
                aria-hidden="true"
              />
            ) : (
              <Menu
                className="size-5"
                aria-hidden="true"
              />
            )}

            <span className="sr-only">
              {open ? 'Close menu' : 'Open menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile and tablet navigation */}
      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-border bg-background/95 backdrop-blur-xl xl:hidden"
        >
          <ul className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3 py-3 text-base text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                >
                  {item.label}
                </Link>
              </li>
            ))}

            {/* Download CV on small mobile screens */}
            {resumeAvailable && (
              <li className="mt-3 border-t border-border pt-3 sm:hidden">
                <a
                  href={siteConfig.resumePath}
                  download
                  onClick={() => setOpen(false)}
                  className="flex h-11 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                >
                  <Download
                    className="size-4 shrink-0"
                    aria-hidden="true"
                  />

                  <span>Download CV</span>
                </a>
              </li>
            )}
          </ul>
        </nav>
      )}
    </header>
  )
}
