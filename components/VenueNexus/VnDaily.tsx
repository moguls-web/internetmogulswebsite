import type { ReactNode } from "react"
import { Dot, Eyebrow, Pill, Wrap } from "./parts"

const card = "rounded-2xl bg-white p-5"

function CardTitle({ children, small }: { children: ReactNode; small: string }) {
  return (
    <h3 className="mb-3 flex items-center justify-between gap-2.5 text-[15px] font-semibold">
      {children}
      <small className="text-xs font-medium text-vn-ink2">{small}</small>
    </h3>
  )
}

const rows = [
  { who: "Ananya & Rohan", sub: "Wedding · 350 guests · Feb", n: 82, ini: "NK", bg: "bg-vn-red", owner: "Neha", tone: "teal", act: "Site visit Sat" },
  { who: "Kapoor & Co", sub: "Product launch · 150 guests", n: 78, ini: "AR", bg: "bg-vn-ink", owner: "Arjun", tone: "violet", act: "Send quote" },
  { who: "Helix Pharma", sub: "Conference · 220 pax · Mar", n: 76, ini: "SM", bg: "bg-vn-wine", owner: "Sana", tone: "mari", act: "Call back 4 pm" },
  { who: "Sharma family", sub: "Room block · 25 rooms", n: 75, ini: "NK", bg: "bg-vn-red", owner: "Neha", tone: "coral", act: "Waiting 24h" },
] as const

const visits = [
  ["Thu", "04", "Helix Pharma", "Ballroom · 3:00 pm · Sana"],
  ["Sat", "06", "Ananya & Rohan", "Lawn + rooms · 11:00 am · Neha"],
  ["Sun", "07", "Kapoor & Co", "Exhibition hall · 1:00 pm · Arjun"],
]

const th = "px-2 pb-2 text-left text-[11px] font-semibold tracking-[0.06em] text-vn-ink2 uppercase"
const td = "border-t border-vn-line px-2 py-[11px] align-middle"

export function VnDaily() {
  return (
    <section id="daily" className="scroll-mt-[68px] py-16 lg:py-24" aria-labelledby="daily-title">
      <Wrap>
        <Eyebrow>The team&apos;s daily view</Eyebrow>
        <h2
          id="daily-title"
          className="mt-4 max-w-[20ch] text-[clamp(24px,3.2vw,36px)] leading-[1.15] font-bold tracking-[-0.022em] text-balance"
        >
          Open it at 9 am. Know exactly who to call.
        </h2>
        <div className="mt-6 flex flex-wrap gap-2">
          {[
            ["bg-vn-ink", "Owners: whole property, every source"],
            ["bg-vn-wine", "GMs: pipeline and visits"],
            ["bg-vn-red", "Sales: their own enquiries"],
          ].map(([c, t]) => (
            <span
              key={t}
              className="inline-flex items-center gap-1.5 rounded-full border border-vn-line bg-vn-soft px-3 py-1.5 text-[13px] font-medium text-vn-ink"
            >
              <Dot className={c} />
              {t}
            </span>
          ))}
        </div>

        <div className="mt-10 grid gap-4 rounded-3xl bg-vn-ink p-4 lg:grid-cols-[1.5fr_1fr] lg:p-5">
          <div className={card}>
            <CardTitle small="Booking chance 75+ and still open">Hot enquiries</CardTitle>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-[13.5px]">
                <thead>
                  <tr>
                    <th className={th}>Enquiry</th>
                    <th className={th}>Chance</th>
                    <th className={`${th} hidden sm:table-cell`}>Owner</th>
                    <th className={th}>Next action</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.who} className="hover:bg-[#FAFAFA]">
                      <td className={td}>
                        <span className="font-semibold">{r.who}</span>
                        <span className="block text-xs text-vn-ink2">{r.sub}</span>
                      </td>
                      <td className={td}>
                        <div className="flex items-center gap-2 font-semibold">
                          {r.n}
                          <span className="block h-1.5 w-11 overflow-hidden rounded-full bg-vn-soft">
                            <i className="block h-full bg-vn-red" style={{ width: `${r.n}%` }} />
                          </span>
                        </div>
                      </td>
                      <td className={`${td} hidden sm:table-cell`}>
                        <span
                          className={`mr-1.5 inline-grid size-[26px] place-items-center rounded-full align-middle text-[11px] font-bold text-white ${r.bg}`}
                        >
                          {r.ini}
                        </span>
                        {r.owner}
                      </td>
                      <td className={td}>
                        <Pill tone={r.tone}>{r.act}</Pill>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="grid gap-4">
            <div className={card}>
              <CardTitle small="This week">Upcoming site visits</CardTitle>
              <ul className="flex flex-col gap-2.5">
                {visits.map(([d, n, who, sub]) => (
                  <li key={who} className="flex items-center gap-3 text-[13.5px]">
                    <span className="w-[46px] flex-none rounded-[10px] bg-vn-soft py-1.5 text-center leading-[1.1]">
                      <small className="block text-[10px] text-vn-ink2 uppercase">{d}</small>
                      <b className="block text-[17px]">{n}</b>
                    </span>
                    <div>
                      <b>{who}</b>
                      <br />
                      <small className="text-vn-ink2">{sub}</small>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div className={card}>
              <CardTitle small="Open enquiries">Pipeline value</CardTitle>
              <div className="text-[26px] font-bold tracking-[-0.02em]">₹1.24 Cr</div>
              <div aria-hidden="true" className="my-3 mb-2.5 flex h-3 overflow-hidden rounded-full">
                <i style={{ width: "46%" }} className="bg-vn-red" />
                <i style={{ width: "22%" }} className="bg-vn-ink" />
                <i style={{ width: "18%" }} className="bg-vn-wine" />
                <i style={{ width: "14%" }} className="bg-vn-red" />
              </div>
              <div className="grid grid-cols-2 gap-1.5 text-xs text-vn-ink2">
                {[
                  ["bg-vn-red", "Weddings"],
                  ["bg-vn-ink", "Corporate"],
                  ["bg-vn-wine", "Room blocks"],
                  ["bg-vn-red", "Social"],
                ].map(([c, t]) => (
                  <span key={t} className="flex items-center gap-1.5">
                    <Dot className={c} />
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
        <p className="mt-3 text-xs text-vn-ink2">
          Example view with illustrative data. Your dashboard uses your own enquiries.
        </p>
      </Wrap>
    </section>
  )
}
