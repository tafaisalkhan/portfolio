export const siteConfig = {
  name: 'Muhammad Faisal Khan',
  shortName: 'MFK',
  title: 'Software Architect | Lead Java Engineer | Lead Engineer | Full Stack Developer',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://faysalkhan.vercel.app',
  description:
    'Software Architect, Lead Java Engineer, Lead Engineer, and Full Stack Developer based in Karachi, Pakistan, with 15+ years of software development experience, including 8 years in Java. Specialized in Spring Boot, microservices, distributed systems, REST APIs, and cloud-native applications. Available for remote opportunities worldwide.',
  email: 'muhammadfaysal.khan7@gmail.com',
  location: 'Karachi, Pakistan · Remote Worldwide',
  linkedin: 'https://www.linkedin.com/in/muhammad-faisal-khan-3611a5b',
  /** Set to the confirmed GitHub profile URL. While null, the GitHub action is shown as pending. */
  github: (process.env.NEXT_PUBLIC_GITHUB_URL ?? null) as string | null,
  googlePlay: 'https://play.google.com/store/apps/developer?id=Next.Level',
  resumePath: '/resume.pdf',
}

export const navItems = [
  { label: 'Home', href: '/#home' },
  { label: 'Experience', href: '/#experience' },
  { label: 'Projects', href: '/#projects' },
  { label: 'Architecture', href: '/#architecture' },
  { label: 'Expertise', href: '/#expertise' },
  { label: 'Certifications', href: '/#certifications' },
  { label: 'About', href: '/#about' },
  { label: 'Mobile Apps', href: '/#mobile-apps' },
  { label: 'Contact', href: '/#contact' },
] as const

export const heroStats = [
  { value: '15+', label: 'Years of Experience' },
  { value: '8', label: 'Years of Java Experience' },
  { value: '19', label: 'Published Mobile Apps' },
] as const

export const education = {
  degree: 'Master of Computer Science',
  institution: 'Karachi Institute of Economics and Technology (KIET)',
  period: '2006 – 2008',
}
