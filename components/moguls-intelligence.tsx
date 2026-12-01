import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { CtaLink } from '@/components/cta-link'
import { MiExplorer } from '@/components/mi-explorer'
import { BOOK_A_CALL_HREF, GENERAL_DEMO_HREF, miProducts } from '@/lib/mi-products'

export function MogulsIntelligence() {
  return (
    <section id="moguls-intelligence" className="bg-ink text-ink-foreground">
      <div className="mx-auto max-w-7xl px-5 pt-20 md:px-10 md:pt-32">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="mb-6 flex items-center gap-3 text-xs font-medium tracking-[0.2em] text-brand uppercase">
              <span aria-hidden="true" className="mi-pulse size-2 rounded-full bg-brand" />
              Moguls Intelligence
            </p>
            <h2 className="text-5xl leading-[1.02] font-medium tracking-tight text-balance md:text-7xl ">
              The future of hotel marketing is{' '}
              <em className="font-normal">already taking shape.</em>
            </h2>
          </div>
          <div className="lg:col-span-4">
            <p className="text-lg leading-relaxed text-ink-muted text-pretty">
              Four AI assisted solutions built around the work hotels do every day. Hospitality
              only, with your team in control.
            </p>
            <div className="mt-8">
              <CtaLink href={GENERAL_DEMO_HREF} variant="brand">
                Request a Demo
              </CtaLink>
            </div>
          </div>
        </div>

        <ul className="mt-16 grid border-t border-ink-border sm:grid-cols-2 lg:grid-cols-4">
          {miProducts.map((p) => (
            <li key={p.id} className="border-b border-ink-border sm:odd:border-r lg:border-r lg:last:border-r-0">
              <Link
                href={p.anchor}
                className="group flex h-full flex-col justify-between gap-8 p-6 transition-colors hover:bg-ink-foreground hover:text-ink md:p-8"
              >
                <ArrowUpRight
                  aria-hidden="true"
                  className="size-5 self-end text-ink-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand"
                />
                <span>
                  <span className="block text-xl font-medium">{p.name}</span>
                  <span className="mt-2 block text-sm leading-relaxed text-ink-muted group-hover:text-ink/70">
                    {p.tagline}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <MiExplorer />

      <div className="border-t border-ink-border">
        <div className="mx-auto max-w-7xl px-5 py-20 text-center md:px-10 md:py-32">
          <h3 className="mx-auto max-w-4xl text-4xl leading-[1.05] font-medium tracking-tight text-balance md:text-6xl">
            See what <em className="font-normal">Moguls Intelligence</em> can do for your hotel.
          </h3>
          <div className="mt-10 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <CtaLink href={GENERAL_DEMO_HREF} variant="brand">
              Request a Demo
            </CtaLink>
            <CtaLink href={BOOK_A_CALL_HREF} variant="outlineLight" arrow={false}>
              Or talk to us first
            </CtaLink>
          </div>
          <p className="mx-auto mt-8 max-w-lg text-sm leading-relaxed text-ink-muted">
            Capabilities and availability for each solution are confirmed during your demo. Screens
            shown are illustrative.
          </p>
        </div>
      </div>
    </section>
  )
}
