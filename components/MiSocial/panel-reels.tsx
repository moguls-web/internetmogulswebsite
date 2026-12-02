'use client'

import Image from 'next/image'
import { useState } from 'react'
import { Music2, Play, Send } from 'lucide-react'

const styles = [
  { id: 'cinematic', label: 'Cinematic', line: 'An evening worth the journey' },
  { id: 'festive', label: 'Festive', line: 'Celebrate Diwali with us' },
  { id: 'quick', label: 'Quick tour', line: 'Take a look inside' },
]

const phones = [
  { image: '/mi-social/images/wedding.png', alt: 'Wedding mandap reel frame', time: '0:04' },
  { image: '/mi-social/images/banquet.png', alt: 'Banquet hall reel frame', time: '0:09', main: true },
  { image: '/mi-social/images/new-year.png', alt: 'Rooftop party reel frame', time: '0:13' },
]

const timeline = ['/mi-social/images/banquet.png', '/mi-social/images/dining.png', '/mi-social/images/wedding.png', '/mi-social/images/heritage.png', '/mi-social/images/new-year.png', '/mi-social/images/spa.png']

export function PanelReels() {
  const [styleId, setStyleId] = useState('festive')
  const line = styles.find((s) => s.id === styleId)?.line ?? ''

  return (
    <div className="flex flex-col gap-5 p-4 md:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-muted-foreground">Reel studio</p>
          <p className="text-lg font-extrabold tracking-tight">Diwali soirée, 15 sec</p>
        </div>
        <div role="group" aria-label="Reel style" className="flex gap-1 rounded-[0.75rem] bg-muted p-1">
          {styles.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setStyleId(s.id)}
              aria-pressed={styleId === s.id}
              className={`h-8 rounded-[0.6rem] px-3 text-sm font-semibold transition-colors ${
                styleId === s.id ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-end justify-center gap-3 rounded-[1.35rem] bg-muted/60 px-3 py-6 sm:gap-5">
        {phones.map((phone) => (
          <div
            key={phone.image}
            className={`relative aspect-[9/16] overflow-hidden rounded-[1.5rem] border-4 border-foreground bg-foreground ${
              phone.main ? 'w-[38%] max-w-48' : 'w-[28%] max-w-36 opacity-90'
            }`}
          >
            <Image src={phone.image} alt={phone.alt} fill sizes="200px" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/20" aria-hidden="true" />
            <span className="absolute left-2 top-2 right-2 h-0.5 rounded-full bg-white/40" aria-hidden="true">
              <span className="block h-full w-1/2 rounded-full bg-white" />
            </span>
            {phone.main ? (
              <>
                <span className="absolute left-1/2 top-1/2 flex size-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/90">
                  <Play className="size-4 fill-foreground text-foreground" aria-hidden="true" />
                </span>
                <div className="absolute inset-x-2 bottom-2 flex flex-col gap-2">
                  <p className="text-pretty text-sm font-extrabold leading-tight text-white">{line}</p>
                  <span className="self-start rounded-full bg-primary px-3 py-1 text-xs font-bold text-primary-foreground">
                    Book now
                  </span>
                </div>
              </>
            ) : (
              <span className="absolute bottom-2 left-2 rounded bg-black/60 px-1.5 py-0.5 text-xs font-semibold text-white">
                {phone.time}
              </span>
            )}
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-2">
        <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Auto-cut from your photo library</p>
        <ul className="grid grid-cols-6 gap-1.5">
          {timeline.map((src, i) => (
            <li key={src} className={`relative aspect-square overflow-hidden rounded-[0.6rem] ${i === 1 ? 'ring-2 ring-primary ring-offset-2' : ''}`}>
              <Image src={src} alt="" fill sizes="80px" className="object-cover" />
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t pt-4">
        <p className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
          <Music2 className="size-4 text-primary" aria-hidden="true" />
          Licensed festive track, 9:16, brand end card
        </p>
        <span className="inline-flex h-10 items-center gap-2 rounded-[0.75rem] bg-primary px-4 text-sm font-bold text-primary-foreground shadow-[0_8px_20px_-8px_rgba(223,16,40,0.55)] motion-safe:hover:-translate-y-px motion-safe:active:translate-y-0 active:scale-[0.98]">
          <Send className="size-4" aria-hidden="true" />
          Send for approval
        </span>
      </div>
    </div>
  )
}
