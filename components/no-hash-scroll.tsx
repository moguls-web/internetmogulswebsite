"use client"

import { useEffect } from "react"

/**
 * Smooth-scrolls to in-page anchors (href="#id") without adding "#id" to the URL.
 * Mount once per page; it handles every `a[href^="#"]` click on that page.
 */
export function NoHashScroll() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const link = (e.target as Element | null)?.closest?.('a[href^="#"]') as HTMLAnchorElement | null
      if (!link) return
      const id = decodeURIComponent((link.getAttribute("href") ?? "").slice(1))
      // next/link handles hash clicks itself (and pushes the hash to the URL), so intercept
      // in the capture phase, before React sees the event.
      e.preventDefault()
      e.stopPropagation()
      if (!id || id === "top") {
        window.scrollTo({ top: 0, behavior: "smooth" })
        return
      }
      const target = document.getElementById(id)
      if (!target) return
      target.scrollIntoView({ behavior: "smooth", block: "start" })
      // keep keyboard/screen-reader focus in sync with the scroll
      if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1")
      target.focus({ preventScroll: true })
    }
    document.addEventListener("click", onClick, true)
    return () => document.removeEventListener("click", onClick, true)
  }, [])

  return null
}
