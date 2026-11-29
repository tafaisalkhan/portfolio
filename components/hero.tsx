'use client'

import { motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { ArrowRight, Mail } from 'lucide-react'
import { heroStats, siteConfig } from '@/lib/data/site'
import { HeroIllustration } from '@/components/hero-illustration'
import { ResumeButton } from '@/components/resume-button'

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
}

const titles = ['Senior Full Stack Developer', 'Hands-on Software Architect', 'Java & Spring Boot Specialist', 'Microservices Architect']
function TypingTitle() {
  const [text, setText] = useState(titles[0])
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let index = 0, count = titles[0].length, deleting = true
    let timer: ReturnType<typeof setTimeout>
    const tick = () => {
      count += deleting ? -1 : 1
      setText(titles[index].slice(0, count))
      let delay = deleting ? 40 : 75
      if (count === 0) { index = (index + 1) % titles.length; deleting = false; delay = 250 }
      else if (count === titles[index].length) { deleting = true; delay = 1800 }
      timer = setTimeout(tick, delay)
    }
    timer = setTimeout(tick, 1800)
    return () => clearTimeout(timer)
  }, [])
  return <><span className="sr-only">Senior Full Stack Developer and Hands-on Software Architect</span><span aria-hidden="true">{text}<span className="motion-safe:animate-pulse">|</span></span></>
}
export function Hero({ resumeAvailable }: { resumeAvailable: boolean }) {
  return (
    <section id="home" aria-labelledby="hero-title" className="relative overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_20%,transparent_70%)]" />
        <div className="absolute -top-40 left-1/2 h-[480px] w-[900px] -translate-x-1/2 rounded-full bg-primary/15 blur-3xl" />
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pt-16 pb-20 md:px-8 md:pt-24 lg:grid-cols-[1.25fr_1fr] lg:pb-28">
        <motion.div
          initial="hidden"
          animate="show"
          transition={{ staggerChildren: 0.08 }}
          className="flex flex-col"
        >
          <motion.p
            variants={fadeUp}
            className="mb-5 font-mono text-xs font-medium tracking-[0.2em] text-highlight uppercase"
          >
            <TypingTitle />
          </motion.p>
          <motion.p variants={fadeUp} className="mb-3 text-lg font-medium text-muted-foreground">
            {siteConfig.name}
          </motion.p>
          <motion.h1
            id="hero-title"
            variants={fadeUp}
            className="text-4xl leading-[1.08] font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl"
          >
            Architecting Scalable Systems.{' '}
            <span className="bg-gradient-to-r from-primary to-highlight bg-clip-text text-transparent">
              Building Real-World Products.
            </span>
          </motion.h1>
          <motion.p
            variants={fadeUp}
            className="mt-6 max-w-xl text-base leading-relaxed text-pretty text-muted-foreground md:text-lg"
          >
            {siteConfig.description}
          </motion.p>

          <motion.p variants={fadeUp} className="mt-4 text-sm font-medium text-highlight">Open to Work · Remote Worldwide · Open to Relocation</motion.p>
          <motion.div variants={fadeUp} className="mt-9 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="group inline-flex h-11 items-center gap-2 rounded-lg bg-primary px-5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
            >
              Explore My Work
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </a>
            <ResumeButton available={resumeAvailable} label="Download Resume" />
            <a
              href="#contact"
              className="inline-flex h-11 items-center gap-2 rounded-lg px-5 text-sm font-medium text-foreground transition-colors hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            >
              <Mail className="size-4" aria-hidden="true" />
              Contact Me
            </a>
          </motion.div>

          <motion.dl variants={fadeUp} className="mt-12 grid max-w-lg grid-cols-3 gap-4 border-t border-border pt-8">
            {heroStats.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse gap-1">
                <dt className="text-xs leading-snug text-muted-foreground md:text-sm">{stat.label}</dt>
                <dd className="text-3xl font-semibold tracking-tight md:text-4xl">{stat.value}</dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative hidden rounded-2xl border border-border bg-card/40 p-6 sm:block"
        >
          <div className="mb-2 flex items-center justify-between font-mono text-[10px] tracking-widest text-muted-foreground uppercase">
            <span>Service topology</span>
            <span className="flex items-center gap-1.5">
              <span className="size-1.5 rounded-full bg-highlight" aria-hidden="true" />
              Illustrative
            </span>
          </div>
          <HeroIllustration />
        </motion.div>
      </div>
    </section>
  )
}
