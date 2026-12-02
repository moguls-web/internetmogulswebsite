import { ArrowRight, CalendarClock, Camera, TrendingUp } from 'lucide-react'
import { GmDashboard } from '@/components/MiSocial/gm-dashboard'

const fixes = [
  {
    icon: Camera,
    before: 'Best moments stay on a phone',
    now: 'Upload once. AI turns photos into posts.',
  },
  {
    icon: CalendarClock,
    before: 'Festivals sneak up on you',
    now: 'Festival radar drafts three weeks ahead.',
  },
  {
    icon: TrendingUp,
    before: 'Likes, but no bookings',
    now: 'Every post tied to rooms, F&B or events.',
  },
]

export function OwnerPain() {
  return (
    <section id="owners" className="scroll-mt-20 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="flex max-w-2xl flex-col gap-4">
            <p className="text-sm font-bold uppercase tracking-widest text-primary">For owners & general managers</p>
            <h2 className="text-balance text-4xl font-extrabold leading-[1.05] tracking-tight md:text-5xl">
              Nobody has posted since Tuesday. Open this instead.
            </h2>
          </div>
          <div className="flex flex-col gap-3 md:items-end">
            <p className="max-w-sm text-balance text-lg leading-relaxed text-muted-foreground md:text-right">
              Your month is already planned and written. You just say yes.
            </p>
            <a
              href="#demo"
              className="inline-flex h-12 w-fit items-center gap-2 rounded-[1.05rem] bg-primary px-6 font-bold text-primary-foreground transition duration-200 hover:bg-primary/90 shadow-[0_8px_20px_-8px_rgba(223,16,40,0.55)] motion-safe:hover:-translate-y-px motion-safe:active:translate-y-0 active:scale-[0.98]"
            >
              See it on your hotel
              <ArrowRight className="size-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-10">
          <GmDashboard />
        </div>

        <ul className="mt-6 grid gap-4 md:grid-cols-3">
          {fixes.map(({ icon: Icon, before, now }) => (
            <li key={before} className="flex items-start gap-4 rounded-[1.35rem] border bg-card p-5 transition duration-300 motion-safe:hover:-translate-y-0.5 hover:shadow-lg">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-[1.05rem] bg-primary/10 text-primary">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <div className="flex flex-col gap-1">
                <p className="text-sm font-medium text-muted-foreground line-through decoration-muted-foreground/50">
                  {before}
                </p>
                <p className="font-bold leading-snug">{now}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
