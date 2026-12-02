export const clients = [
  'Lemon Tree Hotels',
  'Fortune Hotels',
  'Suba Hotels',
  'Royal Tulip',
  'The Corinthians Pune',
  'Noor Mahal Palace',
  'The Grand Dragon Ladakh',
  'Santiam Estates',
  "Hotel Sandy's Tower",
  'Maharishi Ayurveda',
]

export function TrustBar() {
  return (
    <section aria-label="Hotels that trust our team" className="border-y bg-muted py-8">
      <p className="px-4 text-center text-sm font-medium text-muted-foreground">
        From the team behind Internet Moguls, trusted by{' '}
        <span className="font-bold text-foreground">1,900+ hotels</span> since 2009
      </p>
      <div className="relative mt-6 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <ul className="animate-marquee flex w-max gap-12">
          {[...clients, ...clients].map((client, i) => (
            <li
              key={`${client}-${i}`}
              aria-hidden={i >= clients.length}
              className="whitespace-nowrap text-lg font-extrabold tracking-tight text-foreground/60"
            >
              {client}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
