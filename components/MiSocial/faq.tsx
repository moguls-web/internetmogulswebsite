import { Plus } from 'lucide-react'

const faqs = [
  {
    q: 'How is MI SOCIAL different from generic AI content tools?',
    a: 'It is built only for hotels, by a team that has marketed and run hotels since 2009. Calendars are planned around rooms, F&B, weddings, events, destination and festive moments, not generic templates.',
  },
  {
    q: 'Will the content follow our brand guidelines?',
    a: 'Yes. Your logo rules, palette, voice, reference posts and photography guide every plan and creative. You review everything and can request a rework before accepting it.',
  },
  {
    q: 'We have multiple properties. Can corporate stay in control?',
    a: 'That is exactly what we designed for. Set the brand foundation once, let each unit plan local stories inside it, and approve before anything goes live. Book a portfolio demo to see it.',
  },
  {
    q: 'Do we need our own designer or agency?',
    a: 'No. MI SOCIAL creates from your own photos and brand direction. Many teams use it alongside their agency so everyone works from the same calendar and rules.',
  },
  {
    q: 'Can it post to Instagram automatically?',
    a: 'Yes. Connect an Instagram Business or Creator account and schedule approved feed images or carousels from your calendar. You decide what goes out and when.',
  },
  {
    q: 'Is our data private?',
    a: 'Each account has an isolated workspace. Your AI assistant works only within your photos, brand settings and saved work. 10 GB of storage is included.',
  },
]

export function Faq() {
  return (
    <section className="border-t py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 md:px-8 lg:grid-cols-3">
        <div className="flex flex-col gap-4">
          <h2 className="text-balance text-3xl font-extrabold leading-tight tracking-tight">Questions hoteliers ask us</h2>
          <p className="leading-relaxed text-muted-foreground">
            Still unsure?{' '}
            <a href="#demo" className="font-semibold text-primary hover:underline">
              Book a demo
            </a>{' '}
            and ask us directly.
          </p>
        </div>
        <div className="divide-y border-y lg:col-span-2">
          {faqs.map((item) => (
            <details key={item.q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold [&::-webkit-details-marker]:hidden">
                {item.q}
                <Plus className="size-5 shrink-0 text-primary transition-transform group-open:rotate-45" aria-hidden="true" />
              </summary>
              <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
