'use client'

import Image from 'next/image'
import { useState } from 'react'
import { CalendarDays, Check, CheckCheck, ImageIcon, Palette, Pencil, Sparkles, TrendingUp } from 'lucide-react'

type QueuePost = {
  id: string
  image: string
  alt: string
  tag: string
  title: string
  caption: string
  when: string
}

const queue: QueuePost[] = [
  {
    id: 'diwali',
    image: '/mi-social/images/banquet.png',
    alt: 'Banquet hall decorated for Diwali',
    tag: 'Festival',
    title: 'Diwali soirée in the Grand Ballroom',
    caption: 'Lights, laughter and a table set for 200. Reserve your Diwali evening with us.',
    when: 'Sat 8 Nov, 7:30 PM',
  },
  {
    id: 'chef',
    image: '/mi-social/images/dining.png',
    alt: 'Plated signature dish',
    tag: 'Food & beverage',
    title: "Chef's table, this Friday",
    caption: 'Seven courses, one kitchen, twelve seats. Book before they are gone.',
    when: 'Fri 14 Nov, 12:00 PM',
  },
  {
    id: 'escape',
    image: '/mi-social/brand/coastal-house.webp',
    alt: 'Coastal villa terrace at golden hour',
    tag: 'Rooms',
    title: 'Two-night weekend escape',
    caption: 'Sea view, slow mornings and a late checkout. Your weekend starts here.',
    when: 'Sun 16 Nov, 6:00 PM',
  },
]

const week = [
  { day: 'Mon', image: null },
  { day: 'Tue', image: '/mi-social/images/mountain.png' },
  { day: 'Wed', image: null },
  { day: 'Thu', image: '/mi-social/images/heritage.png' },
  { day: 'Fri', image: '/mi-social/images/dining.png' },
  { day: 'Sat', image: '/mi-social/images/banquet.png' },
  { day: 'Sun', image: '/mi-social/brand/coastal-house.webp' },
]

const sidebar = [
  { icon: CalendarDays, label: 'Calendar' },
  { icon: CheckCheck, label: 'Approvals', active: true },
  { icon: Palette, label: 'Brand kit' },
  { icon: ImageIcon, label: 'Photo library' },
  { icon: TrendingUp, label: 'Insights' },
]

export function GmDashboard() {
  const [approved, setApproved] = useState<string[]>([])
  const pending = queue.length - approved.length

  const approve = (id: string) => setApproved((prev) => (prev.includes(id) ? prev : [...prev, id]))
  const approveAll = () => setApproved(queue.map((post) => post.id))

  return (
    <div className="overflow-hidden rounded-[1.35rem] border bg-card shadow-2xl shadow-foreground/10">
      <div className="flex items-center gap-3 border-b bg-muted/60 px-4 py-3">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="size-3 rounded-full bg-border" />
          <span className="size-3 rounded-full bg-border" />
          <span className="size-3 rounded-full bg-border" />
        </div>
        <div className="mx-auto flex h-7 w-full max-w-sm items-center justify-center rounded-[0.6rem] bg-background px-3 text-xs font-medium text-muted-foreground">
          app.misocial.com / Seaview Resort, Goa
        </div>
        <div className="w-12 max-sm:hidden" aria-hidden="true" />
      </div>

      <div className="grid lg:grid-cols-[200px_1fr]">
        <nav aria-label="Product navigation preview" className="hidden border-r bg-muted/40 p-3 lg:block">
          <ul className="flex flex-col gap-1">
            {sidebar.map(({ icon: Icon, label, active }) => (
              <li
                key={label}
                className={`flex items-center gap-3 rounded-[0.75rem] px-3 py-2.5 text-sm font-semibold ${
                  active ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground'
                }`}
              >
                <Icon className={`size-4 ${active ? 'text-primary' : ''}`} aria-hidden="true" />
                {label}
                {active && pending > 0 ? (
                  <span className="ml-auto rounded-full bg-primary px-2 py-0.5 text-xs font-bold text-primary-foreground">
                    {pending}
                  </span>
                ) : null}
              </li>
            ))}
          </ul>
        </nav>

        <div className="grid gap-6 p-4 md:p-6 xl:grid-cols-[1fr_280px]">
          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div aria-live="polite">
                <p className="text-sm font-medium text-muted-foreground">Good morning, Rohan</p>
                <h3 className="text-xl font-extrabold tracking-tight">
                  {pending > 0 ? `${pending} ${pending === 1 ? 'post is' : 'posts are'} waiting for your yes` : "You're all caught up"}
                </h3>
              </div>
              <button
                type="button"
                onClick={approveAll}
                disabled={pending === 0}
                className="inline-flex h-10 items-center gap-2 rounded-[0.75rem] bg-primary px-4 text-sm font-bold text-primary-foreground transition duration-200 hover:bg-primary/90 disabled:bg-muted disabled:text-muted-foreground shadow-[0_8px_20px_-8px_rgba(223,16,40,0.55)] motion-safe:hover:-translate-y-px motion-safe:active:translate-y-0 active:scale-[0.98]"
              >
                <CheckCheck className="size-4" aria-hidden="true" />
                Approve all
              </button>
            </div>

            <ul className="flex flex-col gap-3">
              {queue.map((post) => {
                const isApproved = approved.includes(post.id)
                return (
                  <li
                    key={post.id}
                    className={`flex flex-col gap-4 rounded-[1.05rem] border p-3 transition-colors sm:flex-row sm:items-center ${
                      isApproved ? 'bg-muted/50' : 'bg-card'
                    }`}
                  >
                    <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden rounded-[0.75rem] sm:aspect-square sm:w-28">
                      <Image src={post.image} alt={post.alt} fill sizes="(min-width: 640px) 112px, 100vw" className="object-cover" />
                    </div>
                    <div className="flex min-w-0 flex-1 flex-col gap-1">
                      <div className="flex items-center gap-2">
                        <span className="rounded-full bg-accent px-2 py-0.5 text-xs font-semibold text-accent-foreground">
                          {post.tag}
                        </span>
                        <span className="flex items-center gap-1 text-xs font-medium text-muted-foreground">
                          <Sparkles className="size-3" aria-hidden="true" />
                          Written by mi social
                        </span>
                      </div>
                      <p className="font-bold leading-snug">{post.title}</p>
                      <p className="text-sm leading-relaxed text-muted-foreground">{post.caption}</p>
                      <p className="text-xs font-semibold text-foreground/70">{post.when}</p>
                    </div>
                    <div className="flex shrink-0 gap-2 sm:flex-col">
                      <button
                        type="button"
                        onClick={() => approve(post.id)}
                        aria-pressed={isApproved}
                        className={`inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-[0.75rem] px-4 text-sm font-bold transition-colors sm:w-32 sm:flex-none ${
                          isApproved
                            ? 'bg-accent text-accent-foreground'
                            : 'bg-foreground text-background hover:bg-foreground/90'
                        }`}
                      >
                        {isApproved ? <Check className="size-4" aria-hidden="true" /> : null}
                        {isApproved ? 'Approved' : 'Approve'}
                      </button>
                      <button
                        type="button"
                        className="inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-[0.75rem] border px-4 text-sm font-semibold text-foreground transition-colors hover:bg-muted sm:w-32 sm:flex-none"
                      >
                        <Pencil className="size-4" aria-hidden="true" />
                        Edit
                      </button>
                    </div>
                  </li>
                )
              })}
            </ul>
          </div>

          <aside className="flex flex-col gap-4" aria-label="Week ahead and festival radar">
            <div className="rounded-[1.05rem] border p-4">
              <p className="text-sm font-bold">Week ahead</p>
              <ul className="mt-3 grid grid-cols-7 gap-1">
                {week.map(({ day, image }) => (
                  <li key={day} className="flex flex-col items-center gap-1">
                    <div className="relative aspect-square w-full overflow-hidden rounded-[0.6rem] bg-muted">
                      {image ? <Image src={image} alt="" fill sizes="48px" className="object-cover" /> : null}
                    </div>
                    <span className="text-xs font-medium text-muted-foreground">{day}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-[1.05rem] bg-foreground p-4 text-background">
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-background/70">
                <Sparkles className="size-3.5 text-primary" aria-hidden="true" />
                Festival radar
              </p>
              <p className="mt-2 text-lg font-extrabold leading-tight">Diwali in 9 days</p>
              <p className="mt-1 text-sm leading-relaxed text-background/70">3 posts drafted, 1 waiting for you.</p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}
