import type { CSSProperties, ReactNode } from 'react'
import Image from 'next/image'
import { Check, Search, Sparkles } from 'lucide-react'
import { cn } from '@/lib/utils'

type MockProps = { animated: boolean }

function Rise({
  delay = 0,
  animated,
  className,
  children,
}: {
  delay?: number
  animated: boolean
  className?: string
  children: ReactNode
}) {
  return (
    <div
      className={cn(animated && 'mi-rise', className)}
      style={animated ? ({ '--d': `${delay}ms` } as CSSProperties) : undefined}
    >
      {children}
    </div>
  )
}

function Label({ children }: { children: ReactNode }) {
  return (
    <p className="text-xs font-medium tracking-[0.16em] text-muted-foreground uppercase">
      {children}
    </p>
  )
}

export function MockupWindow({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex max-h-full w-full flex-col overflow-hidden rounded-lg bg-background text-foreground shadow-2xl shadow-black/50">
      <div className="flex items-center justify-between gap-4 border-b border-border px-4 py-3">
        <div className="flex items-center gap-3">
          <span className="flex gap-1.5" aria-hidden="true">
            <i className="size-2.5 rounded-full bg-border" />
            <i className="size-2.5 rounded-full bg-border" />
            <i className="size-2.5 rounded-full bg-border" />
          </span>
          <span className="text-sm font-medium">{title}</span>
        </div>
        <span className="text-xs tracking-[0.16em] text-muted-foreground uppercase">
          Illustrative
        </span>
      </div>
      <div className="min-h-0 overflow-hidden p-4 md:p-5">{children}</div>
    </div>
  )
}

/* MI Social: a draft caption written beside the hotel's own photo, waiting for team review */
function SocialMock({ animated }: MockProps) {
  const words = 'Golden hour looks different from the rooftop. Reserve the pool deck before sunset.'.split(
    ' ',
  )
  const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S']
  const planned = [0, 2, 4, 5]

  return (
    <div className="grid gap-5 md:grid-cols-[0.8fr_1fr]">
      <Rise animated={animated} delay={0}>
        <div className="overflow-hidden rounded-md border border-border bg-card">
          <div className="flex items-center gap-2 px-3 py-2.5">
            <span className="grid size-7 place-items-center rounded-full bg-foreground text-xs font-medium text-background">
              YH
            </span>
            <span className="text-sm font-medium">yourhotel</span>
          </div>
          <div className="relative aspect-square">
            <Image
              src="/images/mi-social.png"
              alt=""
              fill
              sizes="(min-width: 1024px) 280px, 70vw"
              className="object-cover"
            />
          </div>
        </div>
      </Rise>

      <div className="flex flex-col gap-4">
        <Rise animated={animated} delay={150}>
          <Label>Draft caption</Label>
          <p className="mt-2 text-base leading-relaxed">
            {words.map((word, i) => (
              <span
                key={`${word}-${i}`}
                className={cn('mr-1 inline-block', animated && 'mi-rise')}
                style={animated ? ({ '--d': `${450 + i * 80}ms` } as CSSProperties) : undefined}
              >
                {word}
              </span>
            ))}
          </p>
        </Rise>

        <Rise animated={animated} delay={300} className="flex flex-wrap gap-2">
          {['Brand voice', 'Your property photo'].map((chip) => (
            <span key={chip} className="rounded-full bg-muted px-3 py-1 text-sm">
              {chip}
            </span>
          ))}
        </Rise>

        <Rise animated={animated} delay={450}>
          <Label>This week</Label>
          <ul className="mt-2 grid grid-cols-7 gap-1.5">
            {days.map((day, i) => (
              <li
                key={`${day}-${i}`}
                className={cn(
                  'flex flex-col items-center gap-1.5 rounded-md border py-2 text-xs',
                  i === 2 ? 'border-brand' : 'border-border',
                )}
              >
                {day}
                <span
                  className={cn(
                    'size-2 rounded-full',
                    i === 2 ? 'bg-brand' : planned.includes(i) ? 'bg-foreground' : 'bg-border',
                  )}
                />
              </li>
            ))}
          </ul>
        </Rise>

        <Rise animated={animated} delay={600} className="mt-auto">
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
            <p className="text-sm font-medium">
              <span className={cn('mr-2 inline-block size-2 rounded-full bg-brand', animated && 'mi-pulse')} />
              Awaiting team review
            </p>
            <div className="flex gap-2">
              <span className="rounded-full border border-border px-3 py-1.5 text-sm">Edit</span>
              <span className="rounded-full bg-foreground px-3 py-1.5 text-sm text-background">
                Approve
              </span>
            </div>
          </div>
        </Rise>
      </div>
    </div>
  )
}

/* MI Venue Nexus: enquiries moving across a pipeline, with a follow-up drafted for review */
function VenueMock({ animated }: MockProps) {
  const columns = [
    {
      label: 'Enquiry',
      cards: [
        { title: 'Wedding reception', meta: '250 guests · February', source: 'Website form' },
        { title: 'Corporate offsite', meta: '60 guests · Two days', source: 'Email' },
      ],
    },
    {
      label: 'Qualified',
      cards: [{ title: 'Destination wedding', meta: 'Dates and budget noted', source: 'Phone call' }],
    },
    {
      label: 'Follow-up',
      cards: [
        { title: 'Anniversary dinner', meta: 'Site visit proposed', source: 'WhatsApp', active: true },
      ],
    },
  ]

  return (
    <div className="flex flex-col gap-5">
      <div className="grid gap-3 sm:grid-cols-3">
        {columns.map((col, ci) => (
          <div key={col.label} className="rounded-md bg-muted p-2.5">
            <div className="mb-2.5 flex items-center justify-between px-1">
              <Label>{col.label}</Label>
              <span className="text-xs text-muted-foreground">{col.cards.length}</span>
            </div>
            <div className="flex flex-col gap-2">
              {col.cards.map((card, i) => (
                <Rise
                  key={card.title}
                  animated={animated}
                  delay={120 + ci * 160 + i * 120}
                  className={cn(
                    'rounded-md bg-background p-3 shadow-sm',
                    'active' in card && card.active && 'ring-2 ring-brand',
                  )}
                >
                  <p className="text-sm font-medium">{card.title}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{card.meta}</p>
                  <p className="mt-2 text-xs tracking-wide text-muted-foreground uppercase">
                    {card.source}
                  </p>
                </Rise>
              ))}
            </div>
          </div>
        ))}
      </div>

      <Rise animated={animated} delay={750} className="rounded-md border border-border p-4">
        <div className="flex items-center justify-between gap-3">
          <Label>Suggested follow-up</Label>
          <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Sparkles aria-hidden="true" className="size-3.5 text-brand" />
            Drafted for your team
          </span>
        </div>
        <p className="mt-3 rounded-md bg-muted p-3 text-sm leading-relaxed">
          Thank you for your anniversary dinner enquiry. The terrace is available on your date. Would
          you like to plan a site visit this week?
        </p>
        <div className="mt-3 flex justify-end gap-2">
          <span className="rounded-full border border-border px-3 py-1.5 text-sm">Edit</span>
          <span className="rounded-full bg-brand px-3 py-1.5 text-sm text-brand-foreground">
            Review and send
          </span>
        </div>
      </Rise>
    </div>
  )
}

/* MI IRISCALE: an AI answer that names the hotel, plus visibility tracked over time */
function IriscaleMock({ animated }: MockProps) {
  const tracked = [
    { q: 'Quiet boutique resort in Goa for a weekend', appears: true },
    { q: 'Best hotel for a destination wedding in Rajasthan', appears: false },
    { q: 'Family friendly beach stay near Candolim', appears: true },
  ]
  const bars = [28, 34, 30, 46, 52, 48, 64, 74]

  return (
    <div className="flex flex-col gap-4">
      <Rise
        animated={animated}
        delay={0}
        className="flex items-center gap-3 rounded-full border border-border px-4 py-2.5"
      >
        <Search aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
        <p className="truncate text-sm">Which boutique resort in Goa is good for a quiet weekend?</p>
      </Rise>

      <Rise animated={animated} delay={200} className="rounded-md bg-muted p-4">
        <Label>AI answer</Label>
        <p className="mt-2 text-sm leading-relaxed">
          For a quiet weekend, travellers often point to small beachfront properties.{' '}
          <mark className="rounded-sm bg-brand px-1.5 py-0.5 text-brand-foreground">Your Hotel</mark>{' '}
          is described as a whitewashed boutique resort close to the sea, with unhurried mornings and
          a calm pool deck.
        </p>
      </Rise>

      <div className="grid gap-4 md:grid-cols-[1.25fr_1fr]">
        <Rise animated={animated} delay={400}>
          <Label>Tracked questions</Label>
          <ul className="mt-2 divide-y divide-border">
            {tracked.map((t) => (
              <li key={t.q} className="flex items-center justify-between gap-3 py-2.5">
                <span className="text-sm leading-snug">{t.q}</span>
                <span
                  className={cn(
                    'shrink-0 rounded-full px-2.5 py-1 text-xs',
                    t.appears
                      ? 'bg-foreground text-background'
                      : 'border border-dashed border-muted-foreground text-muted-foreground',
                  )}
                >
                  {t.appears ? 'Appears' : 'Not yet'}
                </span>
              </li>
            ))}
          </ul>
        </Rise>

        <Rise animated={animated} delay={550}>
          <div className="flex items-center justify-between">
            <Label>Visibility over time</Label>
            <span className="flex gap-1.5">
              {['AEO', 'GEO'].map((tag) => (
                <span key={tag} className="rounded-full bg-muted px-2 py-0.5 text-xs">
                  {tag}
                </span>
              ))}
            </span>
          </div>
          <div className="mt-3 flex h-24 items-end gap-1.5">
            {bars.map((h, i) => (
              <span
                key={i}
                className={cn(
                  'flex-1 rounded-sm',
                  i === bars.length - 1 ? 'bg-brand' : 'bg-foreground/80',
                  animated && 'mi-grow',
                )}
                style={
                  {
                    height: `${h}%`,
                    ...(animated ? { '--d': `${700 + i * 80}ms` } : {}),
                  } as CSSProperties
                }
              />
            ))}
          </div>
        </Rise>
      </div>
    </div>
  )
}

/* MI Content: a stay brief, matched creators, and where each collaboration stands */
function ContentMock({ animated }: MockProps) {
  const creators = [
    { initials: 'AK', niche: 'Mountain travel' },
    { initials: 'RS', niche: 'Family stays' },
    { initials: 'NM', niche: 'Food and wellness' },
  ]
  const steps = ['Invited', 'Accepted', 'Stay hosted', 'Content shared']

  return (
    <div className="flex flex-col gap-5">
      <Rise animated={animated} delay={0} className="flex gap-4 rounded-md border border-border p-3">
        <div className="relative size-20 shrink-0 overflow-hidden rounded-md">
          <Image
            src="/images/mi-content.png"
            alt=""
            fill
            sizes="80px"
            className="object-cover"
          />
        </div>
        <div className="min-w-0">
          <Label>Stay brief</Label>
          <p className="mt-1 text-base font-medium">Two nights in a mountain view suite</p>
          <p className="mt-0.5 text-sm text-muted-foreground">Looking for a reel and stories</p>
        </div>
      </Rise>

      <div>
        <Rise animated={animated} delay={200}>
          <Label>Creators who fit</Label>
        </Rise>
        <ul className="mt-2 grid gap-2 sm:grid-cols-3">
          {creators.map((c, i) => (
            <li key={c.initials}>
              <Rise
                animated={animated}
                delay={300 + i * 140}
                className="flex items-center gap-3 rounded-md bg-muted p-3"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-foreground text-sm font-medium text-background">
                  {c.initials}
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-medium">{c.niche}</span>
                  <span className="block text-xs text-brand">{i === 0 ? 'Invited' : 'Invite'}</span>
                </span>
              </Rise>
            </li>
          ))}
        </ul>
      </div>

      <Rise animated={animated} delay={800}>
        <Label>Collaboration progress</Label>
        <ol className="mt-3 grid grid-cols-4 gap-2">
          {steps.map((step, i) => (
            <li key={step} className="flex flex-col gap-2">
              <span className={cn('h-1 rounded-full', i < 2 ? 'bg-brand' : 'bg-border')} />
              <span className="flex items-center gap-1 text-xs leading-tight">
                {i < 2 && <Check aria-hidden="true" className="size-3.5 shrink-0 text-brand" />}
                {step}
              </span>
            </li>
          ))}
        </ol>
      </Rise>
    </div>
  )
}

const windows: Record<string, { title: string; Mock: (props: MockProps) => ReactNode }> = {
  'mi-social': { title: 'MI Social', Mock: SocialMock },
  'mi-venue-nexus': { title: 'MI Venue Nexus', Mock: VenueMock },
  'mi-iriscale': { title: 'MI IRISCALE', Mock: IriscaleMock },
  'mi-content': { title: 'MI Content', Mock: ContentMock },
}

export function ProductMockup({ id, animated }: { id: string; animated: boolean }) {
  const entry = windows[id]
  if (!entry) return null
  const { title, Mock } = entry
  return (
    <MockupWindow title={title}>
      <Mock animated={animated} />
    </MockupWindow>
  )
}
