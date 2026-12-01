'use client'

import { useState } from 'react'
import { productSelectOptions } from '@/lib/mi-products'

const DEMO_EMAIL = 'avijit@internetmoguls.com'

export function DemoForm({ initialProduct }: { initialProduct: string }) {
  const [product, setProduct] = useState(initialProduct)

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const productName =
      productSelectOptions.find((p) => p.id === data.get('product'))?.name ?? 'Moguls Intelligence'
    const subject = `MI demo request: ${productName}`
    const body = [
      `Name: ${data.get('name')}`,
      `Hotel: ${data.get('hotel')}`,
      `Role: ${data.get('role')}`,
      `Email: ${data.get('email')}`,
      `Phone: ${data.get('phone')}`,
      `Interested in: ${productName}`,
      '',
      `${data.get('message') ?? ''}`,
    ].join('\n')
    window.location.href = `mailto:${DEMO_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  const field =
    'min-h-12 w-full rounded-md border border-input bg-card px-4 text-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand'

  return (
    <form onSubmit={onSubmit} className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-medium">
          Your name
          <input name="name" required autoComplete="name" className={field} />
        </label>
        <label className="grid gap-2 text-sm font-medium">
          Hotel
          <input name="hotel" required className={field} />
        </label>
        <label className="grid gap-2 text-sm font-medium">
          Role
          <input name="role" placeholder="Owner, GM, Marketing head…" className={field} />
        </label>
        <label className="grid gap-2 text-sm font-medium">
          Work email
          <input name="email" type="email" required autoComplete="email" className={field} />
        </label>
        <label className="grid gap-2 text-sm font-medium">
          Phone
          <input name="phone" type="tel" autoComplete="tel" className={field} />
        </label>
        <label className="grid gap-2 text-sm font-medium">
          Interested in
          <select
            name="product"
            value={product}
            onChange={(e) => setProduct(e.target.value)}
            className={field}
          >
            <option value="all">All of Moguls Intelligence</option>
            {productSelectOptions.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        </label>
      </div>
      <label className="grid gap-2 text-sm font-medium">
        What would you like help with?
        <textarea name="message" rows={4} className={`${field} py-3`} />
      </label>
      <button
        type="submit"
        className="inline-flex min-h-12 items-center justify-center rounded-full bg-brand px-6 text-sm font-medium text-brand-foreground transition-colors hover:bg-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:w-fit"
      >
        Send demo request
      </button>
    </form>
  )
}
