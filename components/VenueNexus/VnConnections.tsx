"use client"

import { useState, type ReactNode } from "react"
import { Eyebrow, Wrap } from "./parts"

const sources = [
  ["border-t-vn-wine", "Google Sheets", "Pulls in the enquiries your website and ad forms fill."],
  ["border-t-vn-ink", "Meta Ads", "Connects your ad account to see enquiries by campaign."],
  ["border-t-vn-red", "Google Ads", "Counts bookings against the campaign that brought them."],
  ["border-t-vn-wine", "WhatsApp", "Sends photos, menus, offers and follow-up reminders."],
  ["border-t-vn-red", "Priya AI calls", "Calls new and older enquiries in Hinglish or English."],
  ["border-t-vn-ink2", "Listing sites", "WedMeGood, JustDial and more, tagged by source."],
]

const ctl = "flex items-start gap-4 rounded-2xl border border-vn-line bg-white p-5"

function Icon({ bg, color, children }: { bg: string; color: string; children: ReactNode }) {
  return (
    <span
      aria-hidden="true"
      className={`grid size-11 flex-none place-items-center rounded-[12px] ${bg} ${color}`}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        className="size-5"
      >
        {children}
      </svg>
    </span>
  )
}

export function VnConnections() {
  const [on, setOn] = useState(true)

  return (
    <section className="bg-vn-soft py-16 lg:py-24" aria-labelledby="conn-title">
      <Wrap className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-14">
        <div>
          <Eyebrow>Connections</Eyebrow>
          <h2
            id="conn-title"
            className="mt-4 text-[clamp(24px,3.2vw,36px)] leading-[1.15] font-bold tracking-[-0.022em] text-balance"
          >
            Plugs into where your enquiries already are.
          </h2>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {sources.map(([c, t, d]) => (
              <div
                key={t}
                className={`flex flex-col gap-1.5 rounded-2xl border border-vn-line border-t-4 bg-white p-3.5 transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_-16px_rgba(17,17,17,0.35)] ${c}`}
              >
                <b className="text-sm font-semibold">{t}</b>
                <span className="text-[12.5px] leading-[1.45] text-vn-ink2">{d}</span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <Eyebrow>Control</Eyebrow>
          <h2 className="mt-4 text-[clamp(22px,2.6vw,30px)] leading-[1.15] font-bold tracking-[-0.022em] text-balance">
            Automatic, never out of your hands.
          </h2>
          <div className="mt-8 flex flex-col gap-4">
            <div className={ctl}>
              <button
                type="button"
                role="switch"
                aria-checked={on}
                aria-label="Automatic AI calls"
                onClick={() => setOn((v) => !v)}
                className={`relative mt-0.5 h-[26px] w-11 flex-none cursor-pointer rounded-full transition-colors ${
                  on ? "bg-vn-wine" : "bg-[#BDBDBD]"
                }`}
              >
                <span
                  className={`absolute top-[3px] size-5 rounded-full bg-white transition-[left] ${
                    on ? "left-[21px]" : "left-[3px]"
                  }`}
                />
              </button>
              <div>
                <h3 className="text-base font-semibold">You decide what runs on its own</h3>
                <p className="mt-0.5 text-sm text-vn-ink2">
                  Switch automatic AI calls and WhatsApp follow-ups on or off for each venue.
                </p>
              </div>
            </div>
            <div className={ctl}>
              <Icon bg="bg-[#EDEDED]" color="text-vn-ink">
                <circle cx="9" cy="8" r="3.5" />
                <path d="M2.5 20c.8-3.5 3.4-5.5 6.5-5.5s5.7 2 6.5 5.5" />
                <path d="M16 4.5a3.5 3.5 0 0 1 0 7M19 14.8c1.4.9 2.2 2.6 2.5 5.2" />
              </Icon>
              <div>
                <h3 className="text-base font-semibold">Each person sees what they need</h3>
                <p className="mt-0.5 text-sm text-vn-ink2">
                  Owners and managers see the whole venue. Sales staff see their own enquiries.
                </p>
              </div>
            </div>
            <div className={ctl}>
              <Icon bg="bg-[#F0F0F0]" color="text-vn-wine">
                <path d="M4 6h16M4 12h10M4 18h7" />
                <circle cx="18" cy="17" r="3" />
              </Icon>
              <div>
                <h3 className="text-base font-semibold">Every call leaves a trail</h3>
                <p className="mt-0.5 text-sm text-vn-ink2">
                  Outcomes, notes and next steps land on the enquiry, so anyone can pick up where
                  Priya left off.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Wrap>
    </section>
  )
}
