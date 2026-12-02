"use client"

import { useRef, useState, type CSSProperties, type KeyboardEvent } from "react"
import Image from "next/image"
import { VN_EVENTS } from "@/lib/venue-nexus"
import { BtnPrimary, Eyebrow, Wrap } from "./parts"

export function VnEvents() {
  const [i, setI] = useState(0)
  const [swap, setSwap] = useState(0)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const e = VN_EVENTS[i]

  const select = (n: number) => {
    setI(n)
    setSwap((s) => s + 1)
  }

  const onKey = (ev: KeyboardEvent, idx: number) => {
    if (ev.key !== "ArrowRight" && ev.key !== "ArrowLeft") return
    ev.preventDefault()
    const n = (idx + (ev.key === "ArrowRight" ? 1 : -1) + VN_EVENTS.length) % VN_EVENTS.length
    select(n)
    tabRefs.current[n]?.focus()
  }

  const fade = "motion-safe:animate-[vn-fade_0.35s_ease_both]"

  return (
    <section id="events" className="scroll-mt-[68px] py-16 lg:py-24" aria-labelledby="events-title">
      <Wrap>
        <Eyebrow>Events your hotel sells</Eyebrow>
        <h2
          id="events-title"
          className="mt-4 max-w-[18ch] text-[clamp(24px,3.2vw,36px)] leading-[1.15] font-bold tracking-[-0.022em] text-balance"
        >
          One sales desk for every kind of event.
        </h2>

        <div
          role="tablist"
          aria-label="Event types"
          className="mt-10 flex gap-2 overflow-x-auto px-0.5 pt-1 pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {VN_EVENTS.map((ev, idx) => {
            const active = idx === i
            return (
              <button
                key={ev.id}
                ref={(el) => {
                  tabRefs.current[idx] = el
                }}
                id={`tab-${ev.id}`}
                role="tab"
                type="button"
                aria-controls="panel"
                aria-selected={active}
                tabIndex={active ? 0 : -1}
                onClick={() => select(idx)}
                onKeyDown={(k) => onKey(k, idx)}
                style={
                  active
                    ? { background: ev.accent, borderColor: ev.accent, color: ev.on }
                    : undefined
                }
                className="inline-flex flex-none cursor-pointer items-center gap-2 rounded-full border-[1.5px] border-vn-line bg-white px-4 py-[11px] text-sm font-medium text-vn-ink transition hover:border-vn-ink"
              >
                <span
                  aria-hidden="true"
                  className="size-2 rounded-full"
                  style={{ background: active ? ev.on : ev.accent }}
                />
                {ev.label}
              </button>
            )
          })}
        </div>

        <div
          id="panel"
          role="tabpanel"
          tabIndex={0}
          aria-labelledby={`tab-${e.id}`}
          style={{ "--accent": e.accent, "--accent-text": e.text } as CSSProperties}
          className="mt-3 grid overflow-hidden rounded-3xl border border-vn-line bg-vn-soft lg:grid-cols-[1.05fr_1fr]"
        >
          <div className="relative min-h-[300px]">
            <Image
              key={`img-${swap}`}
              src={e.img}
              alt={e.alt}
              fill
              sizes="(min-width: 960px) 600px, 100vw"
              className={`object-cover ${swap ? fade : ""}`}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-vn-ink/0 from-45% to-vn-ink/80" />
            <div className="absolute right-[22px] bottom-5 left-[22px] z-[2] text-white">
              <h3 className="text-[clamp(20px,2.4vw,26px)] leading-[1.15] font-bold">{e.title}</h3>
              <p className="mt-1 text-sm opacity-90">{e.sub}</p>
            </div>
          </div>

          <div key={`body-${swap}`} className={`flex flex-col gap-5 p-6 lg:p-8 ${swap ? fade : ""}`}>
            <div className="rounded-2xl border border-vn-line border-t-[5px] border-t-(--accent) bg-white p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h4 className="text-[17px] font-semibold">{e.name}</h4>
                  <p className="mt-0.5 text-sm text-vn-ink2">{e.meta}</p>
                </div>
                <div className="text-right text-xs leading-[1.2] text-vn-ink2">
                  Booking chance
                  <b className="block text-2xl font-bold text-vn-ink">{e.score}</b>
                </div>
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {e.facts.map((f) => (
                  <span key={f} className="rounded-[8px] bg-vn-soft px-2.5 py-[5px] text-xs font-medium">
                    {f}
                  </span>
                ))}
              </div>
            </div>

            <ol className="flex flex-col gap-0.5">
              {e.steps.map(([k, v]) => (
                <li
                  key={k}
                  className="grid grid-cols-[92px_1fr] gap-3 border-b border-vn-line py-2.5 text-sm last:border-b-0"
                >
                  <b className="font-semibold text-(--accent-text)">{k}</b>
                  <span>{v}</span>
                </li>
              ))}
            </ol>
            <BtnPrimary href="#demo" className="self-start">
              Book a demo
            </BtnPrimary>
          </div>
        </div>
      </Wrap>
    </section>
  )
}
