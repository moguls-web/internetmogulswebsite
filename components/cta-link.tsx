import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { cn } from '@/lib/utils'

const variants = {
  brand: 'bg-brand text-brand-foreground hover:bg-foreground hover:text-background',
  ink: 'bg-foreground text-background hover:bg-brand hover:text-brand-foreground',
  outline: 'border border-foreground/30 text-foreground hover:bg-foreground hover:text-background',
  outlineLight:
    'border border-ink-foreground/40 text-ink-foreground hover:bg-ink-foreground hover:text-ink',
  lightSolid: 'bg-ink-foreground text-ink hover:bg-brand hover:text-brand-foreground',
} as const

export function CtaLink({
  href,
  variant = 'ink',
  children,
  className,
  arrow = true,
}: {
  href: string
  variant?: keyof typeof variants
  children: React.ReactNode
  className?: string
  arrow?: boolean
}) {
  return (
    <Link
      href={href}
      className={cn(
        'group inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand',
        variants[variant],
        className,
      )}
    >
      {children}
      {arrow && (
        <ArrowUpRight
          aria-hidden="true"
          className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      )}
    </Link>
  )
}
