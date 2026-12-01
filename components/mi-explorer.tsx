'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { CtaLink } from '@/components/cta-link'
import { ProductMockup } from '@/components/mi-mockups'
import { miProducts, type MiProduct } from '@/lib/mi-products'
import { cn } from '@/lib/utils'

const emphasis: Record<string, string> = {
  'mi-social': 'next post',
  'mi-venue-nexus': 'better follow-up',
  'mi-iriscale': 'how AI finds you',
  'mi-content': 'right creators',
}

function Headline({ product }: { product: MiProduct }) {
  const phrase = emphasis[product.id]
  const [before, after] = product.headline.split(phrase)
  return (
    <>
      {before}
      <em className="font-normal">{phrase}</em>
      {after}
    </>
  )
}

function Chapter({ product, active }: { product: MiProduct; active: boolean }) {
  return (
    <article
      id={product.anchor.slice(1)}
      data-mi-chapter={product.id}
      className="flex flex-col justify-center py-14 lg:min-h-[calc(100svh-6rem)] lg:py-16"
    >
      {/* On small screens the interface sits right above its copy; on desktop the sticky stage shows it */}
      <div
        aria-hidden="true"
        className="relative mb-8 overflow-hidden rounded-lg p-3 sm:p-6 lg:hidden"
      >
        <Image
          src={product.image}
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-ink/60" />
        <div className="relative">
          <ProductMockup id={product.id} animated={false} />
        </div>
      </div>

      <div
        className={cn(
          'relative transition-opacity duration-500 lg:pl-10',
          active ? 'lg:opacity-100' : 'lg:opacity-30',
        )}
      >
        <span
          aria-hidden="true"
          className={cn(
            'absolute top-2 left-0 hidden size-3 rounded-full transition-all duration-500 lg:block',
            active ? 'scale-125 bg-brand' : 'bg-ink-border',
          )}
        />
        <p className="flex items-center gap-3 text-xs font-medium tracking-[0.2em] text-ink-foreground uppercase">
          <span aria-hidden="true" className="h-px w-8 bg-brand lg:hidden" />
          {product.name}
        </p>
        <h3 className="mt-5 text-4xl leading-[1.05] font-medium tracking-tight text-balance md:text-5xl">
          <Headline product={product} />
        </h3>

        <dl className="mt-8 space-y-6">
          <div>
            <dt className="text-xs tracking-[0.18em] text-ink-muted uppercase">The problem</dt>
            <dd className="mt-2 text-lg leading-relaxed text-ink-foreground/90">
              {product.problem}
            </dd>
          </div>
          <div>
            <dt className="text-xs tracking-[0.18em] text-ink-muted uppercase">
              What it helps your team do
            </dt>
            <dd className="mt-2 text-lg leading-relaxed text-ink-muted">{product.helps}</dd>
          </div>
        </dl>

        <ul className="mt-6 flex flex-wrap gap-2">
          {product.support.split(' · ').map((item) => (
            <li
              key={item}
              className="rounded-full border border-ink-border px-3 py-1 text-sm text-ink-foreground/80"
            >
              {item}
            </li>
          ))}
        </ul>

        <div className="mt-9">
          <CtaLink href={product.demoHref} variant="lightSolid" className="w-full sm:w-auto">
            {product.action}
          </CtaLink>
        </div>
      </div>
    </article>
  )
}

export function MiExplorer() {
  const [activeId, setActiveId] = useState(miProducts[0].id)

  useEffect(() => {
    const chapters = document.querySelectorAll<HTMLElement>('[data-mi-chapter]')
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveId(entry.target.getAttribute('data-mi-chapter')!)
        }
      },
      { rootMargin: '-45% 0px -45% 0px' },
    )
    chapters.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <div id="mi-products">
      {/* Small screens: quick jump between the four products */}
      <nav
        aria-label="Moguls Intelligence products"
        className="sticky top-16 z-30 border-y border-ink-border bg-ink/95 backdrop-blur md:top-20 lg:hidden"
      >
        <ul className="scrollbar-none flex gap-2 overflow-x-auto px-5 py-3 md:px-10">
          {miProducts.map((p) => (
            <li key={p.id} className="shrink-0">
              <Link
                href={p.anchor}
                className="inline-flex min-h-10 items-center rounded-full border border-ink-border px-4 text-sm hover:border-ink-foreground"
              >
                {p.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 lg:gap-12">
          <div className="min-w-0 lg:col-span-5">
            {miProducts.map((p) => (
              <Chapter key={p.id} product={p} active={p.id === activeId} />
            ))}
          </div>

          {/* Desktop: one sticky console that changes with the chapter in view */}
          <div className="hidden lg:col-span-7 lg:block">
            <div
              aria-hidden="true"
              className="sticky top-24 h-[calc(100svh-7rem)] max-h-[46rem] min-h-[32rem] overflow-hidden rounded-lg"
            >
              <div className="absolute inset-0">
                {miProducts.map((p) => (
                  <Image
                    key={p.id}
                    src={p.image}
                    alt=""
                    fill
                    sizes="55vw"
                    className={cn(
                      'object-cover transition-opacity duration-700',
                      p.id === activeId ? 'opacity-100' : 'opacity-0',
                    )}
                  />
                ))}
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/45 to-ink/60" />

              <div className="absolute inset-6 flex items-center xl:inset-10">
                <div key={activeId} className="mi-rise max-h-full w-full">
                  <ProductMockup id={activeId} animated />
                </div>
              </div>

              <p className="absolute bottom-3 left-6 flex items-center gap-2 text-xs tracking-[0.18em] text-ink-foreground/80 uppercase xl:left-10">
                <span className="mi-pulse size-1.5 rounded-full bg-brand" />
                {miProducts.find((p) => p.id === activeId)?.tagline}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
