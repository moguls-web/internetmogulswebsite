import { ArrowRight } from 'lucide-react'
import { GroupConsole } from '@/components/MiSocial/group-console'

const roles = [
  {
    who: 'Corporate',
    does: 'Locks the brand kit, sets approval rules and sees every property in one view.',
  },
  {
    who: 'Unit marketing',
    does: 'Creates posts, reels and offers inside the brand. Nothing leaves without a yes.',
  },
  {
    who: 'Agencies',
    does: 'Get their own login, work in the same templates and submit for approval like everyone else.',
  },
]

export function ChainSection() {
  return (
    <section id="chains" className="scroll-mt-16 bg-ink py-20 text-ink-foreground lg:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="flex max-w-2xl flex-col gap-5">
            <p className="text-sm font-bold uppercase tracking-widest text-primary">For hotel groups & corporate teams</p>
            <h2 className="text-balance text-3xl font-extrabold leading-tight tracking-tight md:text-5xl">
              One brand HQ for every property you run.
            </h2>
          </div>
          <div className="flex flex-col items-start gap-5 lg:max-w-sm">
            <p className="text-pretty text-lg leading-relaxed text-ink-muted">
              Stop chasing units and agencies for off-brand posts. Set the rules once, then review what matters.
            </p>
            <a
              href="#demo"
              className="inline-flex h-12 items-center gap-2 rounded-[0.75rem] bg-primary px-6 font-semibold text-primary-foreground transition duration-200 hover:bg-primary-hover shadow-[0_8px_20px_-8px_rgba(223,16,40,0.55)] motion-safe:hover:-translate-y-px motion-safe:active:translate-y-0 active:scale-[0.98]"
            >
              Book a portfolio demo
              <ArrowRight className="size-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-12">
          <GroupConsole />
          <p className="mt-3 text-sm text-ink-muted">Try it: pick a property, then request a rework or fill a calendar gap.</p>
        </div>

        <ul className="mt-10 grid gap-px overflow-hidden rounded-[1.65rem] border border-ink-foreground/15 bg-ink-foreground/15 md:grid-cols-3">
          {roles.map((role) => (
            <li key={role.who} className="flex flex-col gap-2 bg-ink p-6 lg:p-8">
              <h3 className="text-lg font-bold">{role.who}</h3>
              <p className="leading-relaxed text-ink-muted">{role.does}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
