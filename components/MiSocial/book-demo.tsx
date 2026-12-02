import Image from 'next/image'
import { CalendarCheck, MessageCircle, Phone } from 'lucide-react'
import { DemoForm } from './demo-form'

const expectations = [
  'A live walkthrough with your own property photos',
  'A sample content calendar for your next month',
  'For groups: how brand guardrails and approvals work across units',
]

export function BookDemo() {
  return (
    <section id="demo" className="scroll-mt-16 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="grid overflow-hidden rounded-[1.65rem] border lg:grid-cols-2">
          <div className="relative flex flex-col gap-6 bg-ink p-8 text-ink-foreground md:p-12">
            <Image
              src="/mi-social/images/banquet.png"
              alt=""
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover opacity-25"
            />
            <div className="relative flex flex-col gap-6">
              <p className="text-sm font-bold uppercase tracking-widest text-primary">Book a demo</p>
              <h2 className="text-balance text-3xl font-extrabold leading-tight tracking-tight md:text-4xl">
                See next month&apos;s calendar for your hotel, in 30 minutes.
              </h2>
              <ul className="flex flex-col gap-3">
                {expectations.map((item) => (
                  <li key={item} className="flex items-start gap-3 leading-relaxed">
                    <CalendarCheck className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="flex flex-col gap-3 border-t border-ink-foreground/20 pt-6 text-sm">
                <p className="text-ink-muted">Prefer to talk now?</p>
                <a href="tel:+918826104440" className="flex items-center gap-2 font-semibold hover:underline">
                  <Phone className="size-4" aria-hidden="true" />
                  +91 88261 04440
                </a>
                <a
                  href="https://wa.me/918826104440?text=Hi%2C%20I%27d%20like%20a%20demo%20of%20mi%20social%20for%20my%20hotel."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 font-semibold hover:underline"
                >
                  <MessageCircle className="size-4" aria-hidden="true" />
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </div>
          <div className="bg-card p-8 md:p-12">
            <DemoForm />
          </div>
        </div>
      </div>
    </section>
  )
}
