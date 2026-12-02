import Image from 'next/image'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { CalendarPreview } from './calendar-preview'

const proofPoints = ['Built only for hotels', 'Your brand guidelines, enforced', 'Approve before anything goes live']

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-[radial-gradient(900px_420px_at_85%_-5%,#fff0f2_0%,transparent_70%)]">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 pb-16 pt-12 md:px-8 lg:grid-cols-12 lg:pb-24 lg:pt-20">
        <div className="flex flex-col gap-6 lg:col-span-5">
          <p className="inline-flex w-fit items-center gap-2 rounded-full border bg-muted px-3 py-1 text-xs font-semibold text-muted-foreground">
            <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
            AI social calendar for hotels, by Hotel Moguls
          </p>
          <h1 className="text-balance text-4xl font-extrabold leading-tight tracking-tight md:text-5xl ">
            Your hotel&apos;s social media. <span className="text-primary">A month ahead.</span> On brand.
          </h1>
          <p className="text-pretty text-lg leading-relaxed text-muted-foreground">
            MI SOCIAL turns your property photos into a full month of on-brand posts. Plan, create, approve and
            schedule in one place, so your GM can run the hotel and your brand team can finally relax.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href="#demo"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-[0.75rem] bg-primary px-6 font-semibold text-primary-foreground transition duration-200 hover:bg-primary-hover shadow-[0_8px_20px_-8px_rgba(223,16,40,0.55)] motion-safe:hover:-translate-y-px motion-safe:active:translate-y-0 active:scale-[0.98]"
            >
              Book a free demo
              <ArrowRight className="size-4" aria-hidden="true" />
            </a>
            <a
              href="#how"
              className="inline-flex h-12 items-center justify-center rounded-[0.75rem] border px-6 font-semibold transition-colors hover:bg-muted"
            >
              See how it works
            </a>
          </div>
          <ul className="flex flex-col gap-2 pt-2 text-sm text-muted-foreground">
            {proofPoints.map((point) => (
              <li key={point} className="flex items-center gap-2">
                <CheckCircle2 className="size-4 text-primary" aria-hidden="true" />
                {point}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative lg:col-span-7">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[1.65rem] shadow-[0_30px_60px_-30px_rgba(17,17,17,0.45)] lg:aspect-[16/11]">
            <Image
              src="/mi-social/brand/business-studio.webp"
              alt="A hotel marketer arranging property photos on a terrace table beside the pool and sea"
              fill
              priority
              sizes="(min-width: 1024px) 58vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="relative -mt-24 ml-auto w-[85%] max-w-sm sm:absolute sm:-bottom-8 sm:-left-6 sm:mt-0 sm:w-80">
            <CalendarPreview />
          </div>
          <div className="absolute right-4 top-4 hidden w-60 rounded-[1.35rem] border bg-card p-3 shadow-xl md:block">
            <div className="flex items-center gap-3">
              <div className="relative size-12 shrink-0 overflow-hidden rounded-[0.75rem]">
                <Image src="/mi-social/images/banquet.png" alt="" fill sizes="48px" className="object-cover" />
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-bold">Diwali soirée</p>
                <p className="text-xs text-muted-foreground">Sat, 8 Nov · 7:30 PM</p>
              </div>
            </div>
            <div className="mt-3 flex items-center justify-between rounded-[0.75rem] bg-accent px-3 py-2">
              <span className="text-xs font-semibold text-accent-foreground">Approved by Corporate</span>
              <CheckCircle2 className="size-4 text-primary" aria-hidden="true" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
