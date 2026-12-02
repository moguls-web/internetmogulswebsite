'use client'

import Image from 'next/image'
import { useState } from 'react'
import { TrendingUp } from 'lucide-react'

const ranges = {
  '30d': {
    label: 'Last 30 days',
    stats: [
      { label: 'Reach', value: '2.4L', delta: '+18%' },
      { label: 'Engagement', value: '6.2%', delta: '+1.4 pts' },
      { label: 'Booking enquiries', value: '148', delta: '+31%' },
    ],
    bars: [42, 55, 48, 63, 71, 66, 84, 92],
  },
  '90d': {
    label: 'Last 90 days',
    stats: [
      { label: 'Reach', value: '6.9L', delta: '+24%' },
      { label: 'Engagement', value: '5.8%', delta: '+0.9 pts' },
      { label: 'Booking enquiries', value: '412', delta: '+38%' },
    ],
    bars: [30, 38, 44, 41, 58, 67, 75, 88],
  },
} as const

type RangeKey = keyof typeof ranges

const topPosts = [
  { image: '/mi-social/images/banquet.png', title: 'Diwali soirée reel', meta: 'Reel · 42K reach', result: '19 enquiries' },
  { image: '/mi-social/images/dining.png', title: 'Chef’s table carousel', meta: 'Post · 18K reach', result: '11 enquiries' },
  { image: '/mi-social/brand/coastal-house.webp', title: 'Weekend escape offer', meta: 'Ad · 61K reach', result: '27 enquiries' },
]

export function PanelAnalytics() {
  const [range, setRange] = useState<RangeKey>('30d')
  const data = ranges[range]

  return (
    <div className="flex flex-col gap-5 p-4 md:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-muted-foreground">Insights · Seaview Resort</p>
          <p className="text-lg font-extrabold tracking-tight">{data.label}</p>
        </div>
        <div role="group" aria-label="Date range" className="flex gap-1 rounded-[0.75rem] bg-muted p-1">
          {(Object.keys(ranges) as RangeKey[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setRange(key)}
              aria-pressed={range === key}
              className={`h-8 rounded-[0.6rem] px-3 text-sm font-semibold transition-colors ${
                range === key ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {key === '30d' ? '30 days' : '90 days'}
            </button>
          ))}
        </div>
      </div>

      <dl className="grid grid-cols-3 gap-3" aria-live="polite">
        {data.stats.map((s) => (
          <div key={s.label} className="rounded-[1.05rem] border p-3">
            <dt className="text-xs font-semibold text-muted-foreground">{s.label}</dt>
            <dd className="mt-1 text-xl font-extrabold tracking-tight md:text-2xl">{s.value}</dd>
            <p className="mt-0.5 flex items-center gap-1 text-xs font-bold text-primary">
              <TrendingUp className="size-3" aria-hidden="true" />
              {s.delta}
            </p>
          </div>
        ))}
      </dl>

      <div className="flex flex-col gap-2 rounded-[1.05rem] border p-4">
        <p className="text-sm font-bold">Weekly reach</p>
        <div
          role="img"
          aria-label={`Weekly reach rising over eight weeks, from ${data.bars[0]} to ${data.bars[data.bars.length - 1]} thousand`}
          className="flex h-28 items-end gap-2"
        >
          {data.bars.map((h, i) => (
            <span
              key={i}
              className={`flex-1 rounded-t-md transition-all ${i === data.bars.length - 1 ? 'bg-primary' : 'bg-foreground/15'}`}
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
        <div className="flex justify-between text-xs font-medium text-muted-foreground" aria-hidden="true">
          <span>Week 1</span>
          <span>Week 8</span>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <p className="text-sm font-bold">What drove enquiries</p>
        <ul className="flex flex-col gap-2">
          {topPosts.map((post) => (
            <li key={post.title} className="flex items-center gap-3 rounded-[1.05rem] border p-2">
              <div className="relative size-12 shrink-0 overflow-hidden rounded-[0.75rem]">
                <Image src={post.image} alt="" fill sizes="48px" className="object-cover" />
              </div>
              <div className="min-w-0 flex-1 leading-tight">
                <p className="truncate text-sm font-bold">{post.title}</p>
                <p className="text-xs text-muted-foreground">{post.meta}</p>
              </div>
              <span className="shrink-0 rounded-full bg-accent px-2.5 py-1 text-xs font-bold text-accent-foreground">{post.result}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
