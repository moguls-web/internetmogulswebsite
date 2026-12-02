import Image from 'next/image'
import { Award } from 'lucide-react'

const stats = [
  { value: '2009', label: 'Growing hotels since' },
  { value: '800+', label: 'Hotel owners served' },
  { value: '1,900+', label: 'Hotels trust us worldwide' },
  { value: '100+', label: 'Hospitality-only team' },
]

const awards = [
  'Best Digital Marketing Agency for Hospitality, 2023',
  'E4M Maverick Gold, Best Hotel Microsite, 2023',
  'Agency of the Year, North India Travel Awards',
]

const ownHotels = [
  {
    name: 'Hotel Ajanta',
    place: 'New Delhi · since 1971',
    note: 'TripAdvisor Travellers’ Choice',
    image: '/mi-social/images/heritage.png',
  },
  {
    name: 'The Tamarind',
    place: 'North Goa',
    note: 'Condé Nast Traveller Top Pick',
    image: '/mi-social/brand/coastal-house.webp',
  },
]

export function MogulsExperience() {
  return (
    <section id="experience" className="scroll-mt-16 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col gap-6">
            <p className="text-sm font-bold uppercase tracking-widest text-primary">Built by hoteliers, for hoteliers</p>
            <h2 className="text-balance text-3xl font-extrabold leading-tight tracking-tight md:text-4xl">
              mi social comes from 16 years of selling rooms, not software.
            </h2>
            <p className="text-pretty text-lg leading-relaxed text-muted-foreground">
              Hotel Moguls is built by Internet Moguls, India&apos;s hospitality-only digital agency. We have planned
              content calendars for luxury resorts, business chains, heritage palaces and mountain lodges. mi social
              puts that playbook into your hands.
            </p>
            <figure className="flex flex-col gap-4 border-l-2 border-primary pl-6">
              <blockquote className="text-pretty text-lg font-medium leading-relaxed">
                &ldquo;My father is a hotelier. We built two of India&apos;s most loved boutique hotels. In 2009, I
                searched for an agency that truly understood hotels. I found none. So I built Internet Moguls.&rdquo;
              </blockquote>
              <figcaption className="text-sm text-muted-foreground">
                <span className="font-bold text-foreground">Avijit Arya</span>, Founder, Internet Moguls
              </figcaption>
            </figure>
            <ul className="flex flex-col gap-3">
              {awards.map((award) => (
                <li key={award} className="flex items-center gap-3 text-sm font-medium">
                  <Award className="size-5 shrink-0 text-primary" aria-hidden="true" />
                  {award}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-6">
            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-[1.35rem] border bg-border">
              {stats.map((stat) => (
                <div key={stat.label} className="flex flex-col-reverse gap-1 bg-card p-6">
                  <dt className="text-sm text-muted-foreground">{stat.label}</dt>
                  <dd className="text-3xl font-extrabold tracking-tight md:text-4xl">{stat.value}</dd>
                </div>
              ))}
            </dl>
            <div className="flex flex-col gap-3">
              <p className="text-sm font-semibold">We don&apos;t just market hotels. We run them.</p>
              <ul className="grid gap-4 sm:grid-cols-2">
                {ownHotels.map((hotel) => (
                  <li key={hotel.name} className="relative aspect-[4/5] overflow-hidden rounded-[1.35rem]">
                    <Image
                      src={hotel.image}
                      alt={`${hotel.name}, ${hotel.place}`}
                      fill
                      sizes="(min-width: 640px) 25vw, 100vw"
                      className="object-cover"
                    />
                    <div className="absolute inset-x-0 bottom-0 flex flex-col gap-0.5 bg-gradient-to-t from-ink/90 to-transparent p-5 pt-16 text-ink-foreground">
                      <span className="text-lg font-bold">{hotel.name}</span>
                      <span className="text-sm text-ink-muted">{hotel.place}</span>
                      <span className="text-xs font-semibold">{hotel.note}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
