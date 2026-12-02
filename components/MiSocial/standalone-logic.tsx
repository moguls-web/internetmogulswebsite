import Image from 'next/image'

const mix = [
  { label: 'Rooms & stays', share: 30 },
  { label: 'Food & beverage', share: 20 },
  { label: 'Weddings & events', share: 15 },
  { label: 'Destination & local', share: 15 },
  { label: 'Festivals & moments', share: 10 },
  { label: 'Offers & packages', share: 10 },
]

const week = [
  { day: 'Mon', title: 'Room reveal', note: 'Inspire the weekend planner', image: '/mi-social/images/mountain.png' },
  { day: 'Wed', title: 'Chef’s table', note: 'Drive restaurant covers', image: '/mi-social/images/dining.png' },
  { day: 'Fri', title: 'Weekend offer', note: 'Convert intent into bookings', image: '/mi-social/brand/coastal-house.webp' },
  { day: 'Sun', title: 'Local guide', note: 'Sell the destination, not just the room', image: '/mi-social/images/heritage.png' },
]

const moments = ['Wedding season', 'Diwali', 'Christmas & New Year', 'Long weekends', 'Valentine’s', 'Summer holidays']

export function StandaloneLogic() {
  return (
    <section className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col gap-5">
            <p className="text-sm font-bold uppercase tracking-widest text-primary">For standalone properties</p>
            <h2 className="text-balance text-3xl font-extrabold leading-tight tracking-tight md:text-4xl">
              Posting isn&apos;t random. There&apos;s a logic to a month that sells.
            </h2>
            <p className="text-pretty text-lg leading-relaxed text-muted-foreground">
              Most independent hotels post when they remember, and post the same pool photo again. A good calendar
              balances what you sell, when guests plan, and which moments matter in your market. mi social builds
              that logic in for you.
            </p>

            <div className="mt-4 flex flex-col gap-4 rounded-[1.35rem] border bg-muted p-6">
              <h3 className="font-bold">A balanced monthly content mix</h3>
              <div className="flex h-3 overflow-hidden rounded-full" aria-hidden="true">
                {mix.map((item, i) => (
                  <span
                    key={item.label}
                    className="h-full bg-primary"
                    style={{ width: `${item.share}%`, opacity: 1 - i * 0.14 }}
                  />
                ))}
              </div>
              <ul className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
                {mix.map((item, i) => (
                  <li key={item.label} className="flex items-center justify-between gap-2">
                    <span className="flex items-center gap-2">
                      <span
                        className="size-2.5 rounded-full bg-primary"
                        style={{ opacity: 1 - i * 0.14 }}
                        aria-hidden="true"
                      />
                      {item.label}
                    </span>
                    <span className="font-semibold text-muted-foreground">{item.share}%</span>
                  </li>
                ))}
              </ul>
              <p className="text-xs text-muted-foreground">Illustrative mix. mi social adapts it to your property and goals.</p>
            </div>

            <div className="flex flex-col gap-3">
              <h3 className="font-bold">Moments planned before they arrive</h3>
              <ul className="flex flex-wrap gap-2">
                {moments.map((moment) => (
                  <li key={moment} className="rounded-full border px-3 py-1.5 text-sm font-medium">
                    {moment}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <p className="text-sm font-semibold text-muted-foreground">A sample week, planned by mi social</p>
            <ol className="flex flex-col gap-4">
              {week.map((item) => (
                <li key={item.day} className="flex items-center gap-4 rounded-[1.35rem] border bg-card p-3">
                  <div className="relative size-20 shrink-0 overflow-hidden rounded-[1.05rem] sm:size-24">
                    <Image src={item.image} alt="" fill sizes="96px" className="object-cover" />
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col gap-1">
                    <span className="text-xs font-bold uppercase tracking-widest text-primary">{item.day}</span>
                    <span className="text-lg font-bold">{item.title}</span>
                    <span className="text-sm text-muted-foreground">{item.note}</span>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
