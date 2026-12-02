"use client"

import { useState, type FormEvent } from "react"
import Image from "next/image"
import { Eyebrow, Wrap } from "./parts"

type Errors = Partial<Record<"name" | "hotel" | "contact" | "volume", string>>

const input =
  "min-h-12 rounded-[12px] border-[1.5px] border-vn-line bg-white px-3.5 text-[15px] text-vn-ink transition focus:border-vn-ink focus:shadow-[0_0_0_3px_#EDEDED] focus:outline-none aria-invalid:border-vn-red"

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string
  label: string
  error?: string
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={`f-${id}`} className="text-[13px] font-semibold">
        {label}
      </label>
      {children}
      {error && (
        <span id={`e-${id}`} className="text-[12.5px] text-vn-red-dark">
          {error}
        </span>
      )}
    </div>
  )
}

export function VnFinalCta() {
  const [errors, setErrors] = useState<Errors>({})
  const [done, setDone] = useState(false)

  const onSubmit = (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault()
    const f = new FormData(ev.currentTarget)
    const v = (k: string) => String(f.get(k) ?? "").trim()
    const contact = v("contact")
    const next: Errors = {}
    if (!v("name")) next.name = "Please enter your name."
    if (!v("hotel")) next.hotel = "Please enter your hotel or property."
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact) && !/^\+?[\d\s-]{8,}$/.test(contact))
      next.contact = "Enter a valid work email or phone number."
    if (!v("volume")) next.volume = "Please choose a range."
    setErrors(next)
    if (Object.keys(next).length) {
      const first = (["name", "hotel", "contact", "volume"] as const).find((k) => next[k])
      ev.currentTarget.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
      return
    }
    setDone(true)
  }

  const aria = (id: keyof Errors) => ({
    id: `f-${id}`,
    name: id,
    "aria-invalid": !!errors[id],
    "aria-describedby": errors[id] ? `e-${id}` : undefined,
  })

  return (
    <section id="demo" className="relative scroll-mt-[68px] overflow-hidden text-white" aria-labelledby="demo-title">
      <div className="absolute inset-0" aria-hidden="true">
        <Image src="/venue-nexus/img/banquet.png" alt="" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-vn-ink/80" />
      </div>
      <Wrap className="relative grid items-center gap-9 py-16 lg:py-24 lg:grid-cols-2 lg:gap-14">
        <div>
          <Eyebrow className="text-[#E6E6E6]">Your next booking starts here</Eyebrow>
          <h2
            id="demo-title"
            className="mt-4 text-[clamp(26px,3.6vw,40px)] leading-[1.15] font-bold tracking-[-0.022em] text-balance"
          >
            Make room for more dates.
          </h2>
          <p className="mt-4 max-w-[56ch] text-[15.5px] leading-[1.6] text-[#E6E6E6]">
            See how your enquiries would flow through Venue Nexus — from the first call to the
            booking on your calendar.
          </p>
          <p className="mt-6 text-sm text-[#D4D4D4]">
            Prefer to talk?{" "}
            <a href="tel:+918826104440" className="font-semibold text-white">
              +91 88261 04440
            </a>{" "}
            · New Delhi · Goa · Vancouver
          </p>
        </div>

        <form
          noValidate
          onSubmit={onSubmit}
          className="flex flex-col gap-4 rounded-3xl bg-white p-6 lg:p-8 text-vn-ink shadow-[0_24px_48px_-20px_rgba(0,0,0,0.45)]"
        >
          {done ? (
            <div role="status" className="px-2.5 py-[30px] text-center">
              <h3 className="text-[22px] font-bold">Thank you.</h3>
              <p className="mt-2 text-[15px] text-vn-ink2">
                The Venue Nexus team will be in touch shortly to schedule your demo.
              </p>
            </div>
          ) : (
            <>
              <h3 className="text-xl font-bold">Book a demo</h3>
              <Field id="name" error={errors.name} label="Your name">
                <input {...aria("name")} autoComplete="name" required className={input} />
              </Field>
              <Field id="hotel" error={errors.hotel} label="Hotel or property">
                <input {...aria("hotel")} autoComplete="organization" required className={input} />
              </Field>
              <Field id="contact" error={errors.contact} label="Work email or phone">
                <input {...aria("contact")} autoComplete="email" required className={input} />
              </Field>
              <Field id="volume" error={errors.volume} label="Monthly event enquiries (approx.)">
                <select {...aria("volume")} required defaultValue="" className={input}>
                  <option value="">Select a range</option>
                  <option>Under 50</option>
                  <option>50–150</option>
                  <option>150–400</option>
                  <option>400+</option>
                </select>
              </Field>
              <button
                type="submit"
                className="mt-1 inline-flex min-h-12 w-full cursor-pointer items-center justify-center rounded-full bg-vn-red px-6 text-[15px] font-semibold text-white shadow-[0_6px_18px_-6px_rgba(215,38,46,0.5)] transition hover:-translate-y-px hover:bg-vn-red-dark"
              >
                Book a demo
              </button>
              <p className="text-xs text-vn-ink2">The team will reach out to schedule a walkthrough.</p>
            </>
          )}
        </form>
      </Wrap>
    </section>
  )
}
