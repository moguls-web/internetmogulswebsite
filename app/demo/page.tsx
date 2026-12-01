import type { Metadata } from 'next'
import { DemoForm } from '@/components/demo-form'
import { miProducts } from '@/lib/mi-products'

export const metadata: Metadata = {
  title: 'Request a Moguls Intelligence Demo | Internet Moguls',
  description: 'Tell us about your hotel and which Moguls Intelligence solution you want to see.',
}

export default async function DemoPage({
  searchParams,
}: {
  searchParams: Promise<{ product?: string }>
}) {
  const { product } = await searchParams
  const initial = miProducts.some((p) => p.id === product) ? (product as string) : 'all'

  return (
    <main className="mx-auto max-w-3xl px-5 py-24 md:px-10 md:py-32">
      <p className="mb-5 text-xs font-medium tracking-[0.2em] text-brand uppercase">
        Moguls Intelligence
      </p>
      <h1 className="text-5xl leading-[1.02] font-medium tracking-tight text-balance md:text-6xl">
        Request a <em className="font-normal">demo.</em>
      </h1>
      <p className="mt-6 mb-12 text-lg leading-relaxed text-muted-foreground">
        Tell us about your hotel and what you&apos;d like to see. We&apos;ll confirm what&apos;s
        available and walk you through it.
      </p>
      <DemoForm key={initial} initialProduct={initial} />
    </main>
  )
}
