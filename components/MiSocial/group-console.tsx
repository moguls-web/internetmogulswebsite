'use client'

import Image from 'next/image'
import { useState } from 'react'
import {
  BarChart3,
  Building2,
  Check,
  CheckCheck,
  Lock,
  Palette,
  RotateCcw,
  Sparkles,
  TriangleAlert,
  Users,
} from 'lucide-react'

type Status = 'on-track' | 'flagged' | 'review' | 'gap'
type Resolution = 'rework' | 'approved' | 'filled'

type Property = {
  id: string
  name: string
  city: string
  score: number | null
  status: Status
  image: string
  headline: string
  detail?: string
  issues?: string[]
}

const properties: Property[] = [
  {
    id: 'goa',
    name: 'Seaview Resort',
    city: 'Goa',
    score: 98,
    status: 'on-track',
    image: '/mi-social/brand/coastal-house.webp',
    headline: 'Two-night weekend escape',
    detail: 'Scheduled Sun 16 Nov, 6:00 PM',
  },
  {
    id: 'jaipur',
    name: 'Heritage Palace',
    city: 'Jaipur',
    score: 96,
    status: 'on-track',
    image: '/mi-social/images/heritage.png',
    headline: 'Palace Diwali dinner',
    detail: 'Scheduled Sat 8 Nov, 7:30 PM',
  },
  {
    id: 'ladakh',
    name: 'Sky Camp',
    city: 'Ladakh',
    score: 71,
    status: 'flagged',
    image: '/mi-social/images/mountain.png',
    headline: 'Sunrise camp offer',
    issues: ['Logo stretched', 'Font not in brand kit', 'Discount not approved'],
  },
  {
    id: 'udaipur',
    name: 'Lake Hotel',
    city: 'Udaipur',
    score: 88,
    status: 'review',
    image: '/mi-social/images/wedding.png',
    headline: 'Wedding season showcase',
    issues: ['Caption tone is too casual'],
  },
  {
    id: 'kochi',
    name: 'Backwater Retreat',
    city: 'Kochi',
    score: null,
    status: 'gap',
    image: '/mi-social/images/spa.png',
    headline: 'No posts planned for 9 days',
  },
  {
    id: 'mumbai',
    name: 'Business Hotel',
    city: 'Mumbai',
    score: 93,
    status: 'on-track',
    image: '/mi-social/images/new-year.png',
    headline: 'New Year’s Eve rooftop',
    detail: 'Scheduled Tue 30 Dec, 5:00 PM',
  },
]

const sidebar = [
  { icon: Building2, label: 'Portfolio', active: true },
  { icon: Palette, label: 'Brand rules' },
  { icon: CheckCheck, label: 'Approvals', badge: true },
  { icon: Users, label: 'Agencies' },
  { icon: BarChart3, label: 'Reports' },
]

const statusStyle: Record<Status | 'resolved', { label: string; className: string }> = {
  'on-track': { label: 'On track', className: 'bg-muted text-foreground/70' },
  flagged: { label: 'Off-brand', className: 'bg-primary text-primary-foreground' },
  review: { label: 'Needs review', className: 'bg-foreground text-background' },
  gap: { label: 'Calendar gap', className: 'border border-dashed border-foreground/40 text-muted-foreground' },
  resolved: { label: 'Resolved', className: 'bg-accent text-accent-foreground' },
}

export function GroupConsole() {
  const [selectedId, setSelectedId] = useState('ladakh')
  const [resolved, setResolved] = useState<Record<string, Resolution>>({})

  const selected = properties.find((p) => p.id === selectedId) ?? properties[0]
  const resolution = resolved[selected.id]
  const unresolvedReviews = properties.filter((p) => (p.status === 'flagged' || p.status === 'review') && !resolved[p.id]).length
  const awaiting = 5 + unresolvedReviews

  const resolve = (id: string, value: Resolution) => setResolved((prev) => ({ ...prev, [id]: value }))
  const reset = (id: string) =>
    setResolved((prev) => {
      const next = { ...prev }
      delete next[id]
      return next
    })

  return (
    <div className="overflow-hidden rounded-[1.35rem] border bg-card text-card-foreground shadow-2xl shadow-black/40">
      <div className="flex items-center gap-3 border-b bg-muted/60 px-4 py-3">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="size-3 rounded-full bg-border" />
          <span className="size-3 rounded-full bg-border" />
          <span className="size-3 rounded-full bg-border" />
        </div>
        <div className="mx-auto flex h-7 w-full max-w-sm items-center justify-center rounded-[0.6rem] bg-background px-3 text-xs font-medium text-muted-foreground">
          app.misocial.com / Brand HQ / All 24 properties
        </div>
        <div className="w-12 max-sm:hidden" aria-hidden="true" />
      </div>

      <div className="grid lg:grid-cols-[200px_1fr]">
        <nav aria-label="Brand HQ navigation preview" className="hidden flex-col justify-between border-r bg-muted/40 p-3 lg:flex">
          <ul className="flex flex-col gap-1">
            {sidebar.map(({ icon: Icon, label, active, badge }) => (
              <li
                key={label}
                className={`flex items-center gap-3 rounded-[0.75rem] px-3 py-2.5 text-sm font-semibold ${
                  active ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground'
                }`}
              >
                <Icon className={`size-4 ${active ? 'text-primary' : ''}`} aria-hidden="true" />
                {label}
                {badge ? (
                  <span className="ml-auto rounded-full bg-primary px-2 py-0.5 text-xs font-bold text-primary-foreground">
                    {awaiting}
                  </span>
                ) : null}
              </li>
            ))}
          </ul>
          <div className="mt-6 rounded-[1.05rem] border bg-card p-3">
            <p className="flex items-center gap-1.5 text-xs font-bold">
              <Lock className="size-3.5 text-primary" aria-hidden="true" />
              Brand kit v4
            </p>
            <div className="mt-2 flex gap-1.5" aria-hidden="true">
              <span className="size-5 rounded-full bg-primary" />
              <span className="size-5 rounded-full bg-foreground" />
              <span className="size-5 rounded-full border bg-muted" />
            </div>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground">Locked. Units cannot edit logo, fonts or tone.</p>
          </div>
        </nav>

        <div className="flex flex-col gap-5 p-4 md:p-6">
          <dl className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {[
              { label: 'Properties', value: '24' },
              { label: 'On-brand score', value: '94%' },
              { label: 'Awaiting your review', value: String(awaiting), highlight: true },
              { label: 'Posted this week', value: '58' },
            ].map((tile) => (
              <div key={tile.label} className="rounded-[1.05rem] border p-3 md:p-4">
                <dt className="text-xs font-semibold text-muted-foreground">{tile.label}</dt>
                <dd
                  className={`mt-1 text-2xl font-extrabold tracking-tight ${tile.highlight ? 'text-primary' : ''}`}
                  aria-live={tile.highlight ? 'polite' : undefined}
                >
                  {tile.value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="grid gap-5 xl:grid-cols-[1fr_320px]">
            <div className="flex flex-col gap-2">
              <p className="text-sm font-bold">Properties</p>
              <ul className="flex flex-col gap-2">
                {properties.map((p) => {
                  const isSelected = p.id === selected.id
                  const status = resolved[p.id] ? statusStyle.resolved : statusStyle[p.status]
                  const score = p.score
                  return (
                    <li key={p.id}>
                      <button
                        type="button"
                        onClick={() => setSelectedId(p.id)}
                        aria-pressed={isSelected}
                        className={`flex w-full items-center gap-3 rounded-[1.05rem] border p-2.5 text-left transition-colors hover:bg-muted/60 ${
                          isSelected ? 'border-foreground bg-muted/60' : ''
                        }`}
                      >
                        <span className="relative size-11 shrink-0 overflow-hidden rounded-[0.75rem]">
                          <Image src={p.image} alt="" fill sizes="44px" className="object-cover" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-sm font-bold">{p.name}</span>
                          <span className="block text-xs text-muted-foreground">{p.city}</span>
                        </span>
                        <span className="hidden w-28 shrink-0 flex-col gap-1 sm:flex">
                          <span className="flex justify-between text-xs font-semibold text-muted-foreground">
                            Brand score
                            <span className="text-foreground">{score === null ? '–' : score}</span>
                          </span>
                          <span className="h-1.5 overflow-hidden rounded-full bg-muted" aria-hidden="true">
                            <span
                              className={`block h-full rounded-full ${score !== null && score < 80 ? 'bg-primary' : 'bg-foreground'}`}
                              style={{ width: `${score ?? 0}%` }}
                            />
                          </span>
                        </span>
                        <span className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-bold ${status.className}`}>
                          {status.label}
                        </span>
                      </button>
                    </li>
                  )
                })}
              </ul>
            </div>

            <aside className="flex flex-col gap-3 rounded-[1.05rem] border p-4" aria-label={`Details for ${selected.name}`} aria-live="polite">
              <div>
                <p className="text-xs font-semibold text-muted-foreground">
                  {selected.name}, {selected.city}
                </p>
                <p className="text-base font-extrabold leading-snug">{selected.headline}</p>
              </div>

              {selected.status === 'gap' ? (
                resolution === 'filled' ? (
                  <ResolvedNote text={`6 posts drafted for ${selected.city}. Awaiting the unit's yes.`} onUndo={() => reset(selected.id)} />
                ) : (
                  <>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      This unit has gone quiet. Fill the next two weeks with on-brand posts in one click.
                    </p>
                    <button
                      type="button"
                      onClick={() => resolve(selected.id, 'filled')}
                      className="inline-flex h-10 items-center justify-center gap-2 rounded-[0.75rem] bg-primary px-4 text-sm font-bold text-primary-foreground transition duration-200 hover:bg-primary-hover shadow-[0_8px_20px_-8px_rgba(223,16,40,0.55)] motion-safe:hover:-translate-y-px motion-safe:active:translate-y-0 active:scale-[0.98]"
                    >
                      <Sparkles className="size-4" aria-hidden="true" />
                      Fill with mi social
                    </button>
                  </>
                )
              ) : selected.issues ? (
                resolution ? (
                  <ResolvedNote
                    text={
                      resolution === 'rework'
                        ? `Sent back to ${selected.city} with notes.`
                        : `Approved for ${selected.city}. Scheduled to post.`
                    }
                    onUndo={() => reset(selected.id)}
                  />
                ) : (
                  <>
                    <div className="relative aspect-[16/10] overflow-hidden rounded-[0.75rem]">
                      <Image src={selected.image} alt={`Draft post from ${selected.name}`} fill sizes="320px" className="object-cover" />
                    </div>
                    <ul className="flex flex-col gap-1.5">
                      {selected.issues.map((issue) => (
                        <li key={issue} className="flex items-center gap-2 text-sm font-medium">
                          <TriangleAlert className="size-4 shrink-0 text-primary" aria-hidden="true" />
                          {issue}
                        </li>
                      ))}
                    </ul>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => resolve(selected.id, 'rework')}
                        className="inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-[0.75rem] bg-foreground px-3 text-sm font-bold text-background transition-colors hover:bg-foreground/90"
                      >
                        <RotateCcw className="size-4" aria-hidden="true" />
                        Request rework
                      </button>
                      <button
                        type="button"
                        onClick={() => resolve(selected.id, 'approved')}
                        className="inline-flex h-10 flex-1 items-center justify-center rounded-[0.75rem] border px-3 text-sm font-semibold transition-colors hover:bg-muted"
                      >
                        Approve anyway
                      </button>
                    </div>
                  </>
                )
              ) : (
                <>
                  <div className="relative aspect-[16/10] overflow-hidden rounded-[0.75rem]">
                    <Image src={selected.image} alt={`Upcoming post from ${selected.name}`} fill sizes="320px" className="object-cover" />
                  </div>
                  <p className="flex items-center gap-2 text-sm font-medium">
                    <Check className="size-4 shrink-0 text-primary" aria-hidden="true" />
                    Nothing needs your attention
                  </p>
                  <p className="text-xs font-semibold text-muted-foreground">{selected.detail}</p>
                </>
              )}
            </aside>
          </div>
        </div>
      </div>
    </div>
  )
}

function ResolvedNote({ text, onUndo }: { text: string; onUndo: () => void }) {
  return (
    <div className="flex flex-col gap-3 rounded-[0.75rem] bg-accent p-3">
      <p className="flex items-start gap-2 text-sm font-semibold text-accent-foreground">
        <Check className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
        {text}
      </p>
      <button type="button" onClick={onUndo} className="self-start text-xs font-bold text-accent-foreground underline underline-offset-2">
        Undo
      </button>
    </div>
  )
}
