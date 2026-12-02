'use client'

import { useState, type FormEvent } from 'react'
import { CheckCircle2 } from 'lucide-react'

const DEMO_EMAIL = 'rajesh@internetmoguls.com'

const roles = ['Hotel owner', 'General manager', 'Corporate / brand marketing', 'Property marketing team', 'Agency']
const propertyCounts = ['1 property', '2–5 properties', '6–20 properties', '20+ properties']

const fieldClass =
  'h-11 w-full rounded-[0.75rem] border border-input bg-background px-3 text-sm outline-none transition-colors focus-visible:border-primary focus-visible:ring-3 focus-visible:ring-primary/20'

export function DemoForm() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const value = (key: string) => String(data.get(key) ?? '').trim()

    const body = [
      `Name: ${value('name')}`,
      `Email: ${value('email')}`,
      `Phone: ${value('phone')}`,
      `Hotel / group: ${value('hotel')}`,
      `Role: ${value('role')}`,
      `Properties: ${value('properties')}`,
      `City: ${value('city')}`,
    ].join('\n')

    const subject = `MI SOCIAL demo request: ${value('hotel')}`
    window.location.href = `mailto:${DEMO_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="flex h-full flex-col items-start justify-center gap-4" role="status">
        <CheckCircle2 className="size-10 text-primary" aria-hidden="true" />
        <h3 className="text-2xl font-extrabold">Almost there.</h3>
        <p className="leading-relaxed text-muted-foreground">
          Your email app should open with your details filled in. Hit send and our team will reach out within one
          business day to schedule your demo.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="text-sm font-semibold text-primary hover:underline"
        >
          Edit my details
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div className="flex flex-col gap-1">
        <h3 className="text-xl font-extrabold">Tell us about your hotel</h3>
        <p className="text-sm text-muted-foreground">Takes under a minute. No commitment.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Full name" htmlFor="name">
          <input id="name" name="name" required autoComplete="name" className={fieldClass} />
        </Field>
        <Field label="Work email" htmlFor="email">
          <input id="email" name="email" type="email" required autoComplete="email" className={fieldClass} />
        </Field>
        <Field label="Phone / WhatsApp" htmlFor="phone">
          <input id="phone" name="phone" type="tel" required autoComplete="tel" className={fieldClass} />
        </Field>
        <Field label="Hotel or group name" htmlFor="hotel">
          <input id="hotel" name="hotel" required autoComplete="organization" className={fieldClass} />
        </Field>
        <Field label="Your role" htmlFor="role">
          <select id="role" name="role" required defaultValue="" className={fieldClass}>
            <option value="" disabled>
              Select role
            </option>
            {roles.map((role) => (
              <option key={role}>{role}</option>
            ))}
          </select>
        </Field>
        <Field label="Number of properties" htmlFor="properties">
          <select id="properties" name="properties" required defaultValue="" className={fieldClass}>
            <option value="" disabled>
              Select
            </option>
            {propertyCounts.map((count) => (
              <option key={count}>{count}</option>
            ))}
          </select>
        </Field>
        <div className="sm:col-span-2">
          <Field label="City" htmlFor="city">
            <input id="city" name="city" autoComplete="address-level2" className={fieldClass} />
          </Field>
        </div>
      </div>
      <button
        type="submit"
        className="inline-flex h-12 items-center justify-center rounded-[0.75rem] bg-primary px-6 font-semibold text-primary-foreground transition duration-200 hover:bg-primary-hover shadow-[0_8px_20px_-8px_rgba(223,16,40,0.55)] motion-safe:hover:-translate-y-px motion-safe:active:translate-y-0 active:scale-[0.98]"
      >
        Book my demo
      </button>
    </form>
  )
}

function Field({ label, htmlFor, children }: { label: string; htmlFor: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={htmlFor} className="text-sm font-semibold">
        {label}
      </label>
      {children}
    </div>
  )
}
