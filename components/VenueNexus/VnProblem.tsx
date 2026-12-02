import type { ReactNode } from "react"
import { Eyebrow, Wrap } from "./parts"

const line = "flex items-center gap-2.5 rounded-[9px] bg-[#303030] px-2.5 py-[9px]"
const alert = "bg-vn-red/20 text-[#FFB3B6]"
const right = "ml-auto text-xs text-[#B8B8B8]"

function Card({ scene, title, text }: { scene: ReactNode; title: string; text: string }) {
  return (
    <article className="flex flex-col gap-5 rounded-2xl border border-white/10 bg-[#1C1C1C] p-6 transition duration-300 hover:-translate-y-1 hover:border-white/20">
      <div
        aria-hidden="true"
        className="flex min-h-[132px] flex-col gap-2 rounded-[12px] border border-white/5 bg-[#262626] p-3.5 text-[13px]"
      >
        {scene}
      </div>
      <h3 className="text-[19px] leading-[1.15] font-semibold">{title}</h3>
      <p className="text-sm text-[#C7C7C7]">{text}</p>
    </article>
  )
}

const cell = "overflow-hidden border-b border-[#262626] bg-[#303030] px-2 py-[7px] text-ellipsis whitespace-nowrap"
const hl = "!bg-vn-red/20 !text-[#FF8A90]"

export function VnProblem() {
  return (
    <section className="bg-vn-ink py-16 text-white lg:py-24" aria-labelledby="problem-title">
      <Wrap>
        <Eyebrow className="text-[#B8B8B8]">Sound familiar?</Eyebrow>
        <h2
          id="problem-title"
          className="mt-4 max-w-[20ch] text-[clamp(24px,3.2vw,36px)] leading-[1.15] font-bold tracking-[-0.022em] text-balance"
        >
          The ads are working. The follow-up isn&apos;t.
        </h2>
        <div className="mt-10 grid gap-4 min-[860px]:grid-cols-3">
          <Card
            title="Missed during a busy function"
            text="Your team is running tonight's event. The couple calling about theirs hears nothing back."
            scene={
              <>
                <div className={`${line} ${alert}`}>
                  Missed call · +91 98xxx 21<span className={right}>8:42 pm</span>
                </div>
                <div className={`${line} ${alert}`}>
                  Missed call · +91 99xxx 07<span className={right}>8:57 pm</span>
                </div>
                <div className={line}>
                  Sangeet in progress · Hall A<span className={right}>All hands</span>
                </div>
              </>
            }
          />
          <Card
            title="Left in a spreadsheet"
            text="A 400-guest wedding sits at row 214. Nobody owns it, so nobody calls."
            scene={
              <div className="grid grid-cols-[44px_1fr_70px] overflow-hidden rounded-[9px] text-xs">
                <div className={cell}>#212</div><div className={cell}>Mehta · 120 guests</div><div className={cell}>12 Oct</div>
                <div className={cell}>#213</div><div className={cell}>Offsite · 60 pax</div><div className={cell}>13 Oct</div>
                <div className={`${cell} ${hl}`}>#214</div><div className={`${cell} ${hl}`}>Wedding · 400 guests</div><div className={`${cell} ${hl}`}>9 days ago</div>
                <div className={cell}>#215</div><div className={cell}>Birthday · 80</div><div className={cell}>15 Oct</div>
              </div>
            }
          />
          <Card
            title="A site visit, then silence"
            text="They loved the lawn. No one followed up, and the date went to the venue down the road."
            scene={
              <>
                <div className={line}>
                  Site visit · Sharma family<span className={right}>Tue</span>
                </div>
                <div className={line}>
                  Quote sent?<span className={right}>—</span>
                </div>
                <div className={`${line} ${alert}`}>
                  Last contact<span className={right}>11 days</span>
                </div>
              </>
            }
          />
        </div>
      </Wrap>
    </section>
  )
}
