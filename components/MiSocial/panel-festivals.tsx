'use client'

import Image from 'next/image'
import { useState } from 'react'
import { Check, Sparkles } from 'lucide-react'

const festivals = [
  { id: 'diwali', name: 'Diwali', date: 'Sat 8 Nov', in: '9 days', image: '/mi-social/images/banquet.png', assets: 'Reel, 3 posts, 1 ad', planned: true },
  { id: 'wedding', name: 'Wedding season', date: 'From 15 Nov', in: '17 days', image: '/mi-social/images/wedding.png', assets: 'Reel, 4 posts, 1 ad', planned: false },
  { id: 'christmas', name: 'Christmas', date: 'Thu 25 Dec', in: '56 days', image: '/mi-social/images/dining.png', assets: 'Reel, 3 posts, 1 ad', planned: false },
  { id: 'nye', name: 'New Year’s Eve', date: 'Wed 31 Dec', in: '62 days', image: '/mi-social/images/new-year.png', assets: 'Reel, 3 posts, 2 ads', planned: false },
  { id: 'valentine', name: 'Valentine’s Day', date: 'Sat 14 Feb', in: '77 days', image: '/mi-social/images/spa.png', assets: 'Reel, 2 posts, 1 ad', planned: false },
]

export function PanelFestivals() {
  const [planned, setPlanned] = useState<string[]>(festivals.filter((f) => f.planned).map((f) => f.id))
  const toggle = (id: string) => setPlanned((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
  const planAll = () => setPlanned(festivals.map((f) => f.id))

  return (
    <div className="flex flex-col gap-4 p-4 md:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground">
            <Sparkles className="size-3.5 text-primary" aria-hidden="true" />
            Festival radar
          </p>
          <p className="text-lg font-extrabold tracking-tight" aria-live="polite">
            {planned.length} of {festivals.length} moments planned
          </p>
        </div>
        <button
          type="button"
          onClick={planAll}
          disabled={planned.length === festivals.length}
          className="inline-flex h-10 items-center rounded-[0.75rem] bg-primary px-4 text-sm font-bold text-primary-foreground transition duration-200 hover:bg-primary-hover disabled:bg-muted disabled:text-muted-foreground shadow-[0_8px_20px_-8px_rgba(223,16,40,0.55)] motion-safe:hover:-translate-y-px motion-safe:active:translate-y-0 active:scale-[0.98]"
        >
          Plan everything
        </button>
      </div>

      <ul className="flex flex-col gap-2.5">
        {festivals.map((f) => {
          const isPlanned = planned.includes(f.id)
          return (
            <li key={f.id} className="flex items-center gap-3 rounded-[1.05rem] border p-2.5">
              <div className="relative size-16 shrink-0 overflow-hidden rounded-[0.75rem] sm:size-20">
                <Image src={f.image} alt="" fill sizes="80px" className="object-cover" />
              </div>
              <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                <div className="flex flex-wrap items-center gap-x-2">
                  <p className="font-bold">{f.name}</p>
                  <span className="rounded-full bg-accent px-2 py-0.5 text-xs font-semibold text-accent-foreground">in {f.in}</span>
                </div>
                <p className="text-xs font-medium text-muted-foreground">{f.date}</p>
                <p className="text-sm text-muted-foreground">{f.assets}</p>
              </div>
              <button
                type="button"
                onClick={() => toggle(f.id)}
                aria-pressed={isPlanned}
                className={`inline-flex h-9 shrink-0 items-center gap-1.5 rounded-[0.75rem] px-3 text-sm font-bold transition-colors ${
                  isPlanned ? 'bg-accent text-accent-foreground' : 'bg-foreground text-background hover:bg-foreground/90'
                }`}
              >
                {isPlanned ? <Check className="size-4" aria-hidden="true" /> : null}
                {isPlanned ? 'Planned' : 'Plan it'}
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
