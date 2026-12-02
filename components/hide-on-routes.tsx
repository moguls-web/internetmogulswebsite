"use client"

import type { ReactNode } from "react"
import { usePathname } from "next/navigation"

/** Renders children everywhere except on routes starting with any of `prefixes`. */
export function HideOnRoutes({
  prefixes,
  children,
}: {
  prefixes: string[]
  children: ReactNode
}) {
  const pathname = usePathname() ?? ""
  if (prefixes.some((p) => pathname === p || pathname.startsWith(p + "/"))) return null
  return <>{children}</>
}
