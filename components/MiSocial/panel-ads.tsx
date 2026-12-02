'use client'

import Image from 'next/image'
import { useState } from 'react'
import { Megaphone } from 'lucide-react'

const goals = ['Bookings', 'Enquiries', 'Footfall']

const formatCompact = (n: number) => (n >= 100000 ? `${(n / 100000).toFixed(1)}L` : `${Math.round(n / 1000)}K`)

export function PanelAds() {
  const [goal, setGoal] = useState('Bookings')
  const [budget, setBudget] = useState(3000)
  const days = 7

  const reachLow = budget * days * 8
  const reachHigh = budget * days * 14
  const enquiriesLow = Math.round(reachLow / 4500)
  const enquiriesHigh = Math.round(reachHigh / 3200)

  return (
    <div className="grid gap-5 p-4 md:p-6 lg:grid-cols-[minmax(0,260px)_1fr]">
      <div className="flex flex-col overflow-hidden rounded-[1.05rem] border bg-card shadow-sm">
        <div className="flex items-center gap-2 p-3">
          <Image src="/mi-social/brand/mi-social-icon.png" alt="" width={32} height={32} className="size-8 rounded-full border" />
          <div className="leading-tight">
            <p className="text-sm font-bold">Seaview Resort, Goa</p>
            <p className="text-xs text-muted-foreground">Sponsored</p>
          </div>
        </div>
        <div className="relative aspect-square">
          <Image src="/mi-social/brand/coastal-house.webp" alt="Ad creative showing a coastal villa terrace" fill sizes="260px" className="object-cover" />
        </div>
        <div className="flex items-center justify-between gap-2 bg-muted p-3">
          <div className="leading-tight">
            <p className="text-xs text-muted-foreground">seaviewgoa.com</p>
            <p className="text-sm font-bold">Two nights by the sea</p>
          </div>
          <span className="rounded-[0.6rem] bg-foreground px-3 py-1.5 text-xs font-bold text-background">Book now</span>
        </div>
      </div>

      <div className="flex flex-col gap-5">
        <div className="flex items-center gap-2">
          <span className="flex size-8 items-center justify-center rounded-[0.75rem] bg-primary">
            <Megaphone className="size-4 text-primary-foreground" aria-hidden="true" />
          </span>
          <div>
            <p className="font-extrabold leading-tight">Boost this post</p>
            <p className="text-xs text-muted-foreground">Ad copy and creative are on-brand by default</p>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <p id="ad-goal" className="text-sm font-bold">
            Goal
          </p>
          <div role="group" aria-labelledby="ad-goal" className="flex flex-wrap gap-2">
            {goals.map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setGoal(g)}
                aria-pressed={goal === g}
                className={`h-9 rounded-full border px-4 text-sm font-semibold transition-colors ${
                  goal === g ? 'border-foreground bg-foreground text-background' : 'hover:bg-muted'
                }`}
              >
                {g}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-1">
          <p className="text-sm font-bold">Audience</p>
          <p className="text-sm text-muted-foreground">Couples and families, 25 to 45, within 300 km of Goa</p>
        </div>

        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <label htmlFor="ad-budget" className="text-sm font-bold">
              Daily budget
            </label>
            <span className="text-sm font-extrabold">₹{budget.toLocaleString('en-IN')} / day</span>
          </div>
          <input
            id="ad-budget"
            type="range"
            min={500}
            max={10000}
            step={500}
            value={budget}
            onChange={(e) => setBudget(Number(e.target.value))}
            className="w-full accent-primary"
          />
          <p className="text-xs text-muted-foreground">Runs for {days} days</p>
        </div>

        <dl className="grid grid-cols-2 gap-3" aria-live="polite">
          <div className="rounded-[1.05rem] bg-muted p-3">
            <dt className="text-xs font-semibold text-muted-foreground">Estimated reach</dt>
            <dd className="text-lg font-extrabold tracking-tight">
              {formatCompact(reachLow)} to {formatCompact(reachHigh)}
            </dd>
          </div>
          <div className="rounded-[1.05rem] bg-muted p-3">
            <dt className="text-xs font-semibold text-muted-foreground">Estimated {goal.toLowerCase()}</dt>
            <dd className="text-lg font-extrabold tracking-tight">
              {enquiriesLow} to {enquiriesHigh}
            </dd>
          </div>
        </dl>
        <p className="text-xs text-muted-foreground">Illustrative estimates. Actual results depend on your market and creative.</p>
      </div>
    </div>
  )
}
