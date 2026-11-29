import { Download } from 'lucide-react'
import { cn } from '@/lib/utils'
import { siteConfig } from '@/lib/data/site'

type ResumeButtonProps = {
  available: boolean
  label?: string
  variant?: 'primary' | 'outline'
  className?: string
}

const base =
  'inline-flex h-11 items-center justify-center gap-2 rounded-lg px-5 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none'

export function ResumeButton({ available, label = 'Download CV', variant = 'outline', className }: ResumeButtonProps) {
  const styles =
    variant === 'primary'
      ? 'bg-primary text-primary-foreground hover:bg-primary/90'
      : 'border border-border bg-card/60 text-foreground hover:border-primary/50 hover:bg-accent'

  if (!available) {
    return (
      <span
        aria-disabled="true"
        title="Resume PDF upload pending"
        className={cn(base, 'cursor-not-allowed border border-dashed border-border text-muted-foreground', className)}
      >
        <Download className="size-4" aria-hidden="true" />
        {label}
        <span className="rounded bg-muted px-1.5 py-0.5 font-mono text-[10px] tracking-wider uppercase">Pending</span>
      </span>
    )
  }

  return (
    <a href={siteConfig.resumePath} download className={cn(base, styles, className)}>
      <Download className="size-4" aria-hidden="true" />
      {label}
    </a>
  )
}
