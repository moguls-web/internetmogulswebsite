"use client"

import { useState, type ReactNode } from "react"
import { Dot, Eyebrow, Pill, Wrap } from "./parts"

const Head = ({ title, pill }: { title: string; pill: ReactNode }) => (
  <div className="flex items-center justify-between gap-2.5">
    <h4 className="text-[15px] font-semibold">{title}</h4>
    {pill}
  </div>
)

const KV = ({ items }: { items: [string, string][] }) => (
  <div className="grid grid-cols-2 gap-2">
    {items.map(([k, v]) => (
      <div key={k} className="rounded-[10px] bg-vn-soft px-3 py-2.5 text-xs text-vn-ink2">
        {k}
        <b className="block text-[15px] font-semibold text-vn-ink">{v}</b>
      </div>
    ))}
  </div>
)

const Timeline = ({ items }: { items: [string, string][] }) => (
  <ul className="flex flex-col gap-2.5 text-[13px]">
    {items.map(([c, t]) => (
      <li key={t} className="flex items-start gap-2.5">
        <Dot className={`mt-1.5 ${c === "t" ? "bg-vn-wine" : "bg-vn-red"}`} />
        {t}
      </li>
    ))}
  </ul>
)

const Note = ({ children }: { children: ReactNode }) => (
  <p className="text-xs text-vn-ink2">{children}</p>
)

const bubble = "max-w-[88%] rounded-2xl px-[13px] py-2.5 text-[13.5px] leading-[1.45]"
const ai = `${bubble} rounded-bl-[4px] bg-[#EDEDED] text-vn-ink`
const guest = `${bubble} ml-auto rounded-br-[4px] bg-vn-soft`

const JOURNEY: { t: string; d: string; s: ReactNode }[] = [
  {
    t: "Enquiry arrives",
    d: "A wedding enquiry lands from WedMeGood into your Google Sheet. Venue Nexus picks it up and tags it.",
    s: (
      <>
        <Head title="New enquiry" pill={<Pill tone="coral">New</Pill>} />
        <KV items={[["Name", "Ananya & Rohan"], ["Event", "Wedding"], ["Guests", "350"], ["Source", "WedMeGood"]]} />
        <Timeline
          items={[
            ["t", "Pulled from Google Sheet · 7:02 pm"],
            ["t", "Source, event type and guest count tagged"],
            ["m", "24-hour clock started"],
          ]}
        />
      </>
    ),
  },
  {
    t: "Priya calls",
    d: "About five minutes later, Priya rings the family in Hinglish or English.",
    s: (
      <>
        <Head title="Priya · AI call" pill={<Pill tone="violet">Live · 2:14</Pill>} />
        <div className={ai}>Namaste! This is Priya from the hotel. You enquired about a wedding in February — is now a good time?</div>
        <div className={guest}>Yes! We&apos;re looking at the 14th, around 350 guests.</div>
        <div className={ai}>Lovely. Would you need rooms for family as well?</div>
        <div className={guest}>Around 70 rooms, two nights.</div>
      </>
    ),
  },
  {
    t: "Requirements captured",
    d: "Date, guests, rooms and budget are written on the enquiry with a booking chance.",
    s: (
      <>
        <Head title="Call notes" pill={<Pill tone="coral">Booking chance 82</Pill>} />
        <KV items={[["Date", "14 February"], ["Guests", "350"], ["Rooms", "70 · 2 nights"], ["Functions", "Sangeet + wedding"]]} />
        <Note>Budget discussed · Prefers lawn for the wedding, ballroom for sangeet.</Note>
      </>
    ),
  },
  {
    t: "Site visit arranged",
    d: "Priya offers slots and books the visit. Your sales manager owns it from here.",
    s: (
      <>
        <Head title="Site visit" pill={<Pill tone="teal">Confirmed</Pill>} />
        <KV items={[["When", "Sat, 11:00 am"], ["Where", "Lawn + rooms"], ["Owner", "Neha K."], ["Guests visiting", "4"]]} />
        <Timeline items={[["t", "Owner assigned and notified"], ["t", "WhatsApp confirmation sent to the family"]]} />
      </>
    ),
  },
  {
    t: "Team follows up",
    d: "Photos, menus and the quote go out on WhatsApp, each step with a reminder and an owner.",
    s: (
      <>
        <Head title="Follow-ups" pill={<Pill tone="mari">2 due</Pill>} />
        <Timeline
          items={[
            ["t", "Lawn photos and menus sent on WhatsApp · Sat 2:10 pm"],
            ["m", "Send quote · due Mon · Neha"],
            ["m", "Call to discuss décor · due Wed · Neha"],
          ]}
        />
        <Note>If a follow-up is missed, the enquiry is flagged at the top of the list.</Note>
      </>
    ),
  },
  {
    t: "Booking tracked",
    d: "The booking is counted against its source and campaign, so you see what each rupee of ads brings in.",
    s: (
      <>
        <Head title="Booking" pill={<Pill tone="teal">Booked</Pill>} />
        <KV items={[["Event", "Wedding · 14 Feb"], ["Source", "WedMeGood"], ["Owner", "Neha K."], ["Status", "Tentative → Confirmed"]]} />
        <Note>Revenue is added to your source and campaign reports automatically.</Note>
      </>
    ),
  },
]

export function VnJourney() {
  const [i, setI] = useState(0)

  return (
    <section id="how" className="scroll-mt-[68px] bg-vn-soft py-16 lg:py-24" aria-labelledby="how-title">
      <Wrap>
        <Eyebrow>From enquiry to booking</Eyebrow>
        <h2
          id="how-title"
          className="mt-4 max-w-[20ch] text-[clamp(24px,3.2vw,36px)] leading-[1.15] font-bold tracking-[-0.022em] text-balance"
        >
          One wedding enquiry, followed all the way.
        </h2>

        <div className="mt-10 grid items-start gap-7 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
          <ol className="flex flex-col gap-2">
            {JOURNEY.map((j, k) => {
              const on = k === i
              return (
                <li key={j.t}>
                  <button
                    type="button"
                    aria-pressed={on}
                    onClick={() => setI(k)}
                    className={`flex w-full cursor-pointer items-start gap-3.5 rounded-2xl px-4 py-3.5 text-left transition ${
                      on
                        ? "bg-white shadow-[0_8px_24px_-16px_rgba(17,17,17,0.35),inset_0_0_0_1px_#E6E6E6]"
                        : "hover:bg-white/55"
                    }`}
                  >
                    <span
                      className={`grid size-[30px] flex-none place-items-center rounded-full text-[13px] font-bold ${
                        on ? "bg-vn-wine text-white" : "bg-white text-vn-ink shadow-[inset_0_0_0_1.5px_#E6E6E6]"
                      }`}
                    >
                      {k + 1}
                    </span>
                    <span>
                      <h3 className="text-base font-semibold">{j.t}</h3>
                      {on && <p className="mt-[3px] text-sm text-vn-ink2">{j.d}</p>}
                    </span>
                  </button>
                </li>
              )
            })}
          </ol>

          <div className="rounded-3xl bg-vn-ink p-3.5 lg:sticky lg:top-[90px]" aria-live="polite">
            <div aria-hidden="true" className="flex items-center gap-1.5 px-1.5 pt-1 pb-3 text-xs text-[#B8B8B8]">
              <i className="size-[9px] rounded-full bg-[#4D4D4D]" />
              <i className="size-[9px] rounded-full bg-[#4D4D4D]" />
              <i className="size-[9px] rounded-full bg-[#4D4D4D]" />
              <span className="ml-auto">Venue Nexus · Enquiry #VN-2481</span>
            </div>
            <div className="flex min-h-[360px] flex-col gap-3 rounded-2xl bg-white p-5">
              {JOURNEY[i].s}
            </div>
          </div>
        </div>
      </Wrap>
    </section>
  )
}
