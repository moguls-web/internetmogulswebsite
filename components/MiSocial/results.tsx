import Image from 'next/image'

const stories = [
  {
    type: 'Luxury wedding & MICE resort',
    metric: '438%',
    metricLabel: 'revenue growth',
    details: ['309% rise in website bookings', '253% growth in room nights'],
  },
  {
    type: 'Premium business & leisure chain',
    metric: '150%',
    metricLabel: 'growth in bookings',
    details: ['70% conversion rate boost', 'Significant drop in OTA dependency'],
  },
  {
    type: 'Noor Mahal Palace, Karnal',
    metric: '21%',
    metricLabel: 'enquiry growth',
    details: ['17% more calls', 'High-intent wedding leads from the brand website'],
  },
]

const voices = [
  { name: 'Mr. Vikramjit Singh', hotel: 'Lemon Tree Hotels', image: '/VikramjitSingh.jpg' },
  { name: 'Mrs. Divya Agha', hotel: 'Fortune Hotels', image: '/Divya-Agha.jpg' },
  { name: 'Mr. Mansur Mehta', hotel: 'Suba Hotels', image: '/MansurMehta.jpg' },
  { name: 'Mr. Rameshvar Shah', hotel: 'Royal Tulip, Chitwan', image: '/Rameshvar-Shah.jpg' },
  { name: 'Mr. Arun Arora', hotel: 'The Corinthians Pune', image: '/ArunArora.jpg' },
  { name: 'Mr. Danish Din', hotel: 'The Grand Dragon Ladakh', image: '/DanishDin.jpg' },
]

export function Results() {
  return (
    <section className="bg-muted py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="flex max-w-2xl flex-col gap-4">
          <p className="text-sm font-bold uppercase tracking-widest text-primary">Results our team has delivered</p>
          <h2 className="text-balance text-3xl font-extrabold leading-tight tracking-tight md:text-4xl">
            Content that shows up on the balance sheet.
          </h2>
          <p className="text-pretty leading-relaxed text-muted-foreground">
            Selected Internet Moguls growth stories. The same hospitality thinking now powers every MI SOCIAL calendar.
          </p>
        </div>

        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {stories.map((story) => (
            <li key={story.type} className="flex flex-col gap-4 rounded-[1.35rem] bg-card p-6 lg:p-8">
              <span className="text-sm font-semibold text-muted-foreground">{story.type}</span>
              <p className="flex items-baseline gap-2">
                <span className="text-5xl font-extrabold tracking-tight text-primary">{story.metric}</span>
                <span className="font-semibold">{story.metricLabel}</span>
              </p>
              <ul className="flex flex-col gap-1.5 border-t pt-4 text-sm text-muted-foreground">
                {story.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>

        <div className="mt-16 border-t pt-12">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-primary">Trusted leadership</p>
              <h3 className="mt-1 text-2xl font-extrabold tracking-tight">Hoteliers who work with our team</h3>
            </div>
            <p className="text-sm text-muted-foreground">Hospitality leaders across India &amp; South Asia</p>
          </div>

          <ul className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {voices.map((voice) => (
              <li
                key={voice.name}
                className="group flex flex-col overflow-hidden rounded-[1.25rem] border bg-card transition-shadow hover:shadow-md"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-muted">
                  <Image
                    src={voice.image}
                    alt={voice.name}
                    fill
                    sizes="(min-width: 1024px) 16vw, (min-width: 640px) 33vw, 50vw"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-center p-3.5">
                  <span className="text-sm font-bold leading-snug">{voice.name}</span>
                  <span className="mt-0.5 text-xs text-muted-foreground leading-snug">{voice.hotel}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
