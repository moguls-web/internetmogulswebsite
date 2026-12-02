import Image from "next/image"
import { Eyebrow, Wrap } from "./parts"

const facts = [
  ["2009", "Founded in New Delhi"],
  ["1900+", "Hotels worldwide"],
  ["100+", "Hospitality-only team"],
]

const awards = [
  ["2023", "Best Digital Marketing Agency for Hospitality — India Travel Awards"],
  ["2023", "E4M Maverick Gold Award — Best Website/Microsite"],
  ["2017", "Agency of the Year — North India Travel Awards"],
]

const cases = [
  ["+21.32%", "more wedding enquiries", "Noor Mahal, Karnal"],
  ["+438%", "increase in revenue", "Moksha Himalaya Spa Resort"],
  ["59%", "more direct booking revenue", "Celebrity Resort"],
  ["₹14.7L+", "direct bookings from Google Ads", "Hard Rock Hotel"],
]

const voices = [
  { name: "Mr. Vikramjit Singh", hotel: "Lemon Tree Hotels", image: "/VikramjitSingh.jpg" },
  { name: "Mrs. Divya Agha", hotel: "Fortune Hotels", image: "/Divya-Agha.jpg" },
  { name: "Mr. Mansur Mehta", hotel: "Suba Hotels", image: "/MansurMehta.jpg" },
  { name: "Mr. Rameshvar Shah", hotel: "Royal Tulip, Chitwan", image: "/Rameshvar-Shah.jpg" },
  { name: "Mr. Arun Arora", hotel: "The Corinthians Pune", image: "/ArunArora.jpg" },
  { name: "Mr. Danish Din", hotel: "The Grand Dragon Ladakh", image: "/DanishDin.jpg" },
]

export function VnCredibility() {
  return (
    <section className="py-16 lg:py-24" aria-labelledby="cred-title">
      <Wrap className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
        <div>
          <Eyebrow>Who&apos;s behind it</Eyebrow>
          <h2
            id="cred-title"
            className="mt-4 text-[clamp(24px,3.2vw,36px)] leading-[1.15] font-bold tracking-[-0.022em] text-balance"
          >
            Built on 16 years of hotel marketing.
          </h2>
          <p className="mt-4 max-w-[56ch] text-[15.5px] leading-[1.6] text-vn-ink2">
            Venue Nexus comes from Internet Moguls, the hospitality-only digital marketing agency
            founded in New Delhi in 2009. It brings years of hotel and banquet campaigns into one
            system for event sales.
          </p>
          <div className="mt-8 grid grid-cols-3 gap-3">
            {facts.map(([b, s]) => (
              <div key={b} className="rounded-2xl border border-vn-line bg-vn-soft p-3.5 transition duration-300 hover:bg-white hover:shadow-[0_12px_28px_-18px_rgba(17,17,17,0.35)]">
                <b className="block text-[22px] font-bold tracking-[-0.02em]">{b}</b>
                <span className="block text-[12.5px] leading-[1.35] text-vn-ink2">{s}</span>
              </div>
            ))}
          </div>
          <div className="mt-6 flex items-center gap-3.5 text-sm text-vn-ink2">
            <span
              aria-hidden="true"
              className="grid size-11 place-items-center rounded-full bg-vn-ink text-[15px] font-bold text-white"
            >
              AA
            </span>
            <div>
              <b className="block text-vn-ink">Avi Arya</b>
              Founder &amp; Chief Mogul, Internet Moguls
            </div>
          </div>
          <ul className="mt-6 flex flex-col gap-2 text-sm" aria-label="Recognition for Internet Moguls">
            {awards.map(([y, t]) => (
              <li key={t} className="flex gap-2.5">
                <span className="w-10 flex-none font-semibold text-vn-ink">{y}</span>
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-3xl border border-white/10 bg-vn-ink p-6 text-white">
          <span className="inline-flex rounded-full bg-vn-red px-[11px] py-[5px] text-xs font-semibold text-white">
            Internet Moguls marketing results
          </span>
          <h3 className="mt-4 mb-5 text-xl leading-[1.15] font-semibold">
            What the team behind Venue Nexus has delivered for hotels.
          </h3>
          <div className="grid grid-cols-2 gap-3">
            {cases.map(([b, s, c]) => (
              <div key={b} className="rounded-2xl border border-white/10 bg-[#1C1C1C] p-3.5 transition duration-300 hover:border-vn-red/60">
                <b className="block text-[22px] font-bold tracking-[-0.02em] text-vn-red">{b}</b>
                <span className="block text-[13px] text-[#D4D4D4]">{s}</span>
                <small className="text-xs text-[#A3A3A3]">{c}</small>
              </div>
            ))}
          </div>
          <p className="mt-4 border-t border-[#303030] pt-3.5 text-[13px] text-[#C7C7C7]">
            These figures are from Internet Moguls&apos; marketing work, as published on{" "}
            <a
              href="https://www.internetmoguls.com"
              target="_blank"
              rel="noopener"
              className="text-white underline"
            >
              internetmoguls.com
            </a>
            . They are not Venue Nexus product results.
          </p>
        </div>
      </Wrap>

      <Wrap className="mt-16 border-t border-vn-line pt-12">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Eyebrow>Trusted leadership</Eyebrow>
            <h3 className="mt-2 text-2xl font-bold tracking-[-0.02em] text-vn-ink">
              Hoteliers who work with our team
            </h3>
          </div>
          <p className="text-sm text-vn-ink2">Hospitality leaders across India &amp; South Asia</p>
        </div>

        <ul className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {voices.map((voice) => (
            <li
              key={voice.name}
              className="group flex flex-col overflow-hidden rounded-2xl border border-vn-line bg-white transition-shadow duration-300 hover:shadow-[0_12px_28px_-18px_rgba(17,17,17,0.35)]"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-vn-soft">
                <Image
                  src={voice.image}
                  alt={voice.name}
                  fill
                  sizes="(min-width: 1024px) 16vw, (min-width: 640px) 33vw, 50vw"
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col justify-center p-3.5">
                <span className="text-sm font-bold leading-snug text-vn-ink">{voice.name}</span>
                <span className="mt-0.5 text-xs leading-snug text-vn-ink2">{voice.hotel}</span>
              </div>
            </li>
          ))}
        </ul>
      </Wrap>
    </section>
  )
}
