import type { ReactNode } from "react"
import Link from "next/link"

export function Wrap({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-[min(1200px,calc(100%-40px))] ${className}`}>{children}</div>
}

export function Eyebrow({
  children,
  className = "text-vn-ink2",
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <span
      className={`inline-flex items-center gap-2 text-xs font-semibold tracking-[0.09em] uppercase ${className}`}
    >
      <i aria-hidden="true" className="size-2 rounded-full bg-vn-red" />
      {children}
    </span>
  )
}

const btnBase =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-[15px] font-semibold transition duration-200 hover:-translate-y-px active:translate-y-0 active:scale-[0.98]"

export function BtnPrimary({
  href,
  children,
  className = "",
}: {
  href: string
  children: ReactNode
  className?: string
}) {
  return (
    <Link
      href={href}
      className={`${btnBase} bg-vn-red text-white shadow-[0_6px_18px_-6px_rgba(215,38,46,0.5)] hover:bg-vn-red-dark ${className}`}
    >
      {children}
    </Link>
  )
}

export function BtnGhost({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className={`${btnBase} text-vn-ink shadow-[inset_0_0_0_1.5px_#111111] hover:bg-vn-soft`}
    >
      {children}
    </Link>
  )
}

const pillTone = {
  coral: "bg-[#FCE5E6] text-[#A3141C]",
  teal: "bg-[#F0F0F0] text-vn-ink",
  violet: "bg-[#EDEDED] text-vn-ink",
  mari: "bg-[#FCE5E6] text-vn-wine",
} as const

export function Pill({
  tone,
  children,
}: {
  tone: keyof typeof pillTone
  children: ReactNode
}) {
  return (
    <span
      className={`inline-flex items-center gap-[5px] rounded-full px-[9px] py-[3px] text-[11px] font-semibold ${pillTone[tone]}`}
    >
      {children}
    </span>
  )
}

export function Dot({ className = "" }: { className?: string }) {
  return <span className={`inline-block size-2 flex-none rounded-full ${className}`} />
}
