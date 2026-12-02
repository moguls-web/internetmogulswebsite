import Image from "next/image"
import Link from "next/link"
import { Wrap } from "./parts"

export function VnFooter() {
  return (
    <footer className="border-t border-vn-line bg-white py-8 text-[13px] text-vn-ink2">
      <Wrap className="flex flex-wrap items-center justify-between gap-3">
        <Link href="/venue-nexus" aria-label="Venue Nexus home" className="flex items-center">
          <Image
            src="/venue-nexus/img/logo.png"
            alt="Venue Nexus by Internet Moguls"
            width={160}
            height={32}
            className="h-8 w-auto"
          />
        </Link>
        <span>A product of Internet Moguls · New Delhi · Goa · Vancouver</span>
      </Wrap>
    </footer>
  )
}
