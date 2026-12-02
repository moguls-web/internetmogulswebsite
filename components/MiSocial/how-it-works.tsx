import Image from 'next/image'

const steps = [
  {
    step: 'Plan',
    title: 'Give the month direction',
    body: 'Add your website and photos. mi social reads your property and builds a calendar around your goals, audience and season.',
    image: '/mi-social/brand/morning-table.webp',
    alt: 'A hotel breakfast table set in morning light',
  },
  {
    step: 'Create',
    title: 'Your photos, on-brand creatives',
    body: 'AI generates posts with your own photography and brand rules at the heart of it. More you, less generic.',
    image: '/mi-social/images/heritage.png',
    alt: 'A heritage hotel courtyard with sandstone arches and a pool',
  },
  {
    step: 'Approve',
    title: 'You make the final call',
    body: 'Review each creative, refine the details or request another take. Your brand stays in your hands.',
    image: '/mi-social/images/dining.png',
    alt: 'A plated dish at a hotel restaurant',
  },
  {
    step: 'Schedule',
    title: 'From approved to Instagram',
    body: 'Connect your Instagram Business account and schedule approved posts. Your calendar takes it from there.',
    image: '/mi-social/images/mountain.png',
    alt: 'A mountain hotel balcony at sunrise with tea on the table',
  },
]

export function HowItWorks() {
  return (
    <section id="how" className="scroll-mt-16 bg-muted py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="flex max-w-2xl flex-col gap-4">
          <p className="text-sm font-bold uppercase tracking-widest text-primary">How mi social works</p>
          <h2 className="text-balance text-3xl font-extrabold leading-tight tracking-tight md:text-4xl">
            From scattered photos to a considered month, in one workspace.
          </h2>
        </div>
        <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((item, i) => (
            <li key={item.step} className="flex flex-col overflow-hidden rounded-[1.35rem] bg-card">
              <div className="relative aspect-square">
                <Image src={item.image} alt={item.alt} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />
                <span className="absolute left-3 top-3 rounded-full bg-background px-3 py-1 text-xs font-bold">
                  Step {i + 1} · {item.step}
                </span>
              </div>
              <div className="flex flex-col gap-2 p-5">
                <h3 className="text-lg font-bold">{item.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{item.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
