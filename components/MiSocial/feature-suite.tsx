'use client'

import { useState, type ComponentType } from 'react'
import { BarChart3, Clapperboard, Megaphone, PartyPopper, type LucideIcon } from 'lucide-react'
import { PanelReels } from '@/components/MiSocial/panel-reels'
import { PanelFestivals } from '@/components/MiSocial/panel-festivals'
import { PanelAds } from '@/components/MiSocial/panel-ads'
import { PanelAnalytics } from '@/components/MiSocial/panel-analytics'

type Feature = {
  id: string
  icon: LucideIcon
  title: string
  summary: string
  url: string
  Panel: ComponentType
}

const features: Feature[] = [
  {
    id: 'reels',
    icon: Clapperboard,
    title: 'Reels from your own photos',
    summary: 'Pick a moment. mi social cuts the reel, adds music and text, and ends on your brand card.',
    url: 'Reel studio',
    Panel: PanelReels,
  },
  {
    id: 'festivals',
    icon: PartyPopper,
    title: 'Festivals planned weeks ahead',
    summary: 'Diwali, wedding season, New Year. Posts, reels and ads drafted before the rush starts.',
    url: 'Festival radar',
    Panel: PanelFestivals,
  },
  {
    id: 'ads',
    icon: Megaphone,
    title: 'Ads from your best posts',
    summary: 'Boost a post to a local audience with copy and creative that already match your brand.',
    url: 'Boost',
    Panel: PanelAds,
  },
  {
    id: 'analytics',
    icon: BarChart3,
    title: 'Analytics that count enquiries',
    summary: 'See which posts, reels and ads brought bookings, not just likes.',
    url: 'Insights',
    Panel: PanelAnalytics,
  },
]

export function FeatureSuite() {
  const [activeId, setActiveId] = useState('reels')
  const active = features.find((f) => f.id === activeId) ?? features[0]
  const ActivePanel = active.Panel

  return (
    <section id="features" className="scroll-mt-16 bg-muted py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="flex max-w-3xl flex-col gap-5">
          <p className="text-sm font-bold uppercase tracking-widest text-primary">Inside the tool</p>
          <h2 className="text-balance text-3xl font-extrabold leading-tight tracking-tight md:text-5xl">
            Reels, festivals, ads and analytics. One login.
          </h2>
          <p className="text-pretty text-lg leading-relaxed text-muted-foreground">
            No separate video editor, ad agency or reporting deck. Everything your hotel posts, promotes and measures lives
            in one place.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-[minmax(0,360px)_1fr] lg:gap-8">
          <div role="tablist" aria-label="mi social features" aria-orientation="vertical" className="flex flex-col gap-3">
            {features.map((f) => {
              const Icon = f.icon
              const isActive = f.id === activeId
              return (
                <button
                  key={f.id}
                  id={`tab-${f.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls="feature-panel"
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => setActiveId(f.id)}
                  onKeyDown={(e) => {
                    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return
                    e.preventDefault()
                    const i = features.findIndex((x) => x.id === activeId)
                    const next = features[(i + (e.key === 'ArrowDown' ? 1 : features.length - 1)) % features.length]
                    setActiveId(next.id)
                    document.getElementById(`tab-${next.id}`)?.focus()
                  }}
                  className={`flex items-start gap-4 rounded-[1.35rem] border p-4 text-left transition-colors lg:p-5 ${
                    isActive ? 'border-foreground bg-card shadow-sm' : 'border-transparent hover:bg-card/60'
                  }`}
                >
                  <span
                    className={`flex size-10 shrink-0 items-center justify-center rounded-[1.05rem] ${
                      isActive ? 'bg-primary text-primary-foreground' : 'bg-card text-foreground'
                    }`}
                  >
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="flex flex-col gap-1">
                    <span className="text-lg font-bold leading-snug">{f.title}</span>
                    <span className={`text-pretty leading-relaxed text-muted-foreground ${isActive ? '' : 'max-lg:hidden'}`}>
                      {f.summary}
                    </span>
                  </span>
                </button>
              )
            })}
          </div>

          <div
            id="feature-panel"
            role="tabpanel"
            aria-labelledby={`tab-${active.id}`}
            className="overflow-hidden rounded-[1.35rem] border bg-card shadow-2xl shadow-foreground/10"
          >
            <div className="flex items-center gap-3 border-b bg-muted/60 px-4 py-3">
              <div className="flex gap-1.5" aria-hidden="true">
                <span className="size-3 rounded-full bg-border" />
                <span className="size-3 rounded-full bg-border" />
                <span className="size-3 rounded-full bg-border" />
              </div>
              <div className="mx-auto flex h-7 w-full max-w-sm items-center justify-center rounded-[0.6rem] bg-background px-3 text-xs font-medium text-muted-foreground">
                app.misocial.com / {active.url}
              </div>
              <div className="w-12 max-sm:hidden" aria-hidden="true" />
            </div>
            <ActivePanel />
          </div>
        </div>
      </div>
    </section>
  )
}
