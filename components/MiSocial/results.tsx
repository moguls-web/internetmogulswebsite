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
  { name: 'Mr. Vikramjit Singh', hotel: 'Lemon Tree Hotels' },
  { name: 'Mrs. Divya Agha', hotel: 'Fortune Hotels' },
  { name: 'Mr. Mansur Mehta', hotel: 'Suba Hotels' },
  { name: 'Mr. Rameshvar Shah', hotel: 'Royal Tulip, Chitwan' },
  { name: 'Mr. Arun Arora', hotel: 'The Corinthians Pune' },
  { name: 'Mr. Danish Din', hotel: 'The Grand Dragon Ladakh' },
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
            Selected Internet Moguls growth stories. The same hospitality thinking now powers every mi social calendar.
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

        <div className="mt-14">
          <h3 className="text-lg font-bold">Hoteliers who work with our team</h3>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {voices.map((voice) => (
              <li key={voice.name} className="flex items-center gap-4 rounded-[1.05rem] border bg-card p-4">
                <span
                  className="flex size-11 shrink-0 items-center justify-center rounded-full bg-accent text-sm font-bold text-accent-foreground"
                  aria-hidden="true"
                >
                  {voice.name
                    .replace(/^(Mr|Mrs|Ms)\.\s/, '')
                    .split(' ')
                    .map((part) => part[0])
                    .join('')}
                </span>
                <div className="flex flex-col">
                  <span className="font-bold">{voice.name}</span>
                  <span className="text-sm text-muted-foreground">{voice.hotel}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
