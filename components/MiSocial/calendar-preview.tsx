import Image from 'next/image'

const weekdays = ['M', 'T', 'W', 'T', 'F', 'S', 'S']

const posts: Record<number, { src: string; label: string }> = {
  3: { src: '/mi-social/images/mountain.png', label: 'Room reveal' },
  6: { src: '/mi-social/images/dining.png', label: "Chef's table" },
  8: { src: '/mi-social/images/banquet.png', label: 'Diwali soirée' },
  12: { src: '/mi-social/brand/coastal-house.webp', label: 'Weekend escape' },
  15: { src: '/mi-social/images/heritage.png', label: 'Heritage walk' },
  19: { src: '/mi-social/brand/morning-table.webp', label: 'Breakfast ritual' },
  22: { src: '/mi-social/images/banquet.png', label: 'Wedding season' },
  26: { src: '/mi-social/images/dining.png', label: 'Sunday brunch' },
  29: { src: '/mi-social/images/mountain.png', label: 'Long weekend' },
}

const leadingBlanks = 6
const daysInMonth = 30

export function CalendarPreview() {
  const cells = [
    ...Array.from({ length: leadingBlanks }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ]

  return (
    <div className="rounded-[1.35rem] border bg-card p-4 shadow-2xl shadow-foreground/10">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-muted-foreground">Content calendar</p>
          <p className="text-sm font-bold">November 2026</p>
        </div>
        <span className="rounded-full bg-accent px-2.5 py-1 text-xs font-semibold text-accent-foreground">
          9 posts planned
        </span>
      </div>
      <div className="mt-3 grid grid-cols-7 gap-1 text-center">
        {weekdays.map((day, i) => (
          <span key={i} className="text-[10px] font-semibold text-muted-foreground">
            {day}
          </span>
        ))}
        {cells.map((day, i) => {
          if (day === null) return <span key={`blank-${i}`} aria-hidden="true" />
          const post = posts[day]
          return (
            <div
              key={day}
              className="relative aspect-square overflow-hidden rounded-[0.6rem] bg-muted"
              title={post?.label}
            >
              {post ? (
                <>
                  <Image src={post.src} alt="" fill sizes="48px" className="object-cover" />
                  <span className="absolute left-1 top-0.5 text-[9px] font-bold text-primary-foreground drop-shadow">
                    {day}
                  </span>
                </>
              ) : (
                <span className="absolute left-1 top-0.5 text-[9px] font-medium text-muted-foreground">
                  {day}
                </span>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
