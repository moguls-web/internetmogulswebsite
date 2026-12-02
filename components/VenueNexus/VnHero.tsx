import Image from "next/image"
import { BtnGhost, BtnPrimary, Dot, Eyebrow, Pill, Wrap } from "./parts"

const chips = ["Google Sheets", "Meta Ads", "Google Ads", "WhatsApp", "Listing sites"]

function Tile({
  src,
  alt,
  tag,
  className,
  priority,
}: {
  src: string
  alt: string
  tag: string
  className: string
  priority?: boolean
}) {
  return (
    <figure className={`group relative overflow-hidden rounded-2xl bg-vn-soft ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes="(min-width: 980px) 340px, 50vw"
        className="object-cover transition-transform duration-[400ms] group-hover:scale-[1.03]"
      />
      <span className="absolute top-2.5 left-2.5 rounded-full bg-white/90 px-2.5 py-[5px] text-xs font-semibold text-vn-ink backdrop-blur-sm">
        {tag}
      </span>
    </figure>
  )
}

const uiCard =
  "absolute z-[3] w-[min(260px,62vw)] rounded-2xl border border-vn-ink/10 bg-white px-3.5 py-3 text-[13px] leading-[1.4] shadow-[0_18px_40px_-14px_rgba(17,17,17,0.3)] ring-1 ring-white/60"

export function VnHero() {
  return (
    <section className="bg-[radial-gradient(900px_420px_at_85%_0%,#FCE5E6_0%,transparent_70%)] py-12 lg:py-16" aria-labelledby="hero-title">
      <Wrap className="grid items-center gap-11 lg:grid-cols-[1fr_1.08fr] lg:gap-14">
        <div>
          <Eyebrow>For hotel owners, GMs &amp; banquet sales</Eyebrow>
          <h1
            id="hero-title"
            className="mt-4 mb-4 text-[clamp(30px,4.2vw,46px)] leading-[1.12] font-bold tracking-[-0.022em] text-balance"
          >
            Every event deserves a full house
            <em className="block not-italic text-vn-red">and a fast follow-up.</em>
          </h1>
          <p className="max-w-[56ch] text-[15.5px] leading-[1.6] text-vn-ink2">
            From weddings and conferences to birthdays and group stays, Venue Nexus helps your hotel
            respond to enquiries, book site visits and keep every opportunity moving.
          </p>
          <div className="mt-[30px] flex flex-wrap gap-3">
            <BtnPrimary href="#demo">Book a demo</BtnPrimary>
            <BtnGhost href="#how">See how it works</BtnGhost>
          </div>
          <div className="mt-[34px] flex flex-wrap items-center gap-2 text-[13px] text-vn-ink2">
            <span>Enquiries from</span>
            {chips.map((c) => (
              <span
                key={c}
                className="inline-flex items-center rounded-full border border-vn-line bg-vn-soft px-3 py-1.5 text-[13px] font-medium text-vn-ink"
              >
                {c}
              </span>
            ))}
          </div>
        </div>

        <div className="relative grid grid-cols-[1.15fr_1fr] grid-rows-[150px_110px_130px] gap-3 sm:grid-rows-[180px_130px_150px] lg:grid-rows-[200px_140px_160px] lg:my-6">
          <Tile
            src="/venue-nexus/img/lawn.png"
            alt="Wedding celebration on a hotel lawn"
            tag="Wedding"
            priority
            className="[grid-row:1/3]"
          />
          <Tile
            src="/venue-nexus/img/conference.png"
            alt="Corporate conference in a hotel ballroom"
            tag="Conference"
            className="[grid-row:1/2]"
          />
          <Tile
            src="/venue-nexus/img/birthday.png"
            alt="Family birthday celebration in a banquet room"
            tag="Celebration"
            className="[grid-row:2/4]"
          />
          <Tile
            src="/venue-nexus/img/arrival.png"
            alt="Group of guests arriving at a resort lobby"
            tag="Group stay"
            className="[grid-row:3/4]"
          />

          <div
            className={`${uiCard} top-[44%] -left-2 lg:-left-10 motion-safe:animate-[vn-rise_0.7s_ease_both]`}
            aria-label="Example enquiry card"
          >
            <div className="flex items-center justify-between gap-2.5">
              <b className="font-semibold">Ananya &amp; Rohan</b>
              <Pill tone="coral">Hot · 82</Pill>
            </div>
            <small className="text-xs text-vn-ink2">Wedding · 350 guests · February · WedMeGood</small>
            <div className="mt-2 flex items-center gap-2 border-t border-dashed border-vn-line pt-2 text-xs">
              <Dot className="bg-vn-ink" />
              Next: Priya calls in about 5 min
            </div>
          </div>
          <div
            className={`${uiCard} -right-1.5 -bottom-[22px] lg:-right-6 motion-safe:animate-[vn-rise_0.7s_ease_0.25s_both]`}
            aria-label="Example site visit card"
          >
            <div className="flex items-center justify-between gap-2.5">
              <b className="font-semibold">Kapoor &amp; Co</b>
              <Pill tone="teal">Site visit</Pill>
            </div>
            <small className="text-xs text-vn-ink2">Product launch · 150 guests · Owner: Neha</small>
            <div className="mt-2 flex items-center gap-2 border-t border-dashed border-vn-line pt-2 text-xs">
              <Dot className="bg-vn-wine" />
              Saturday, 11:00 · Grand Ballroom
            </div>
          </div>
        </div>
      </Wrap>
    </section>
  )
}
