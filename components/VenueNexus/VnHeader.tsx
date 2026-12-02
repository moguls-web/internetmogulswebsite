import Image from "next/image"
import Link from "next/link"
import { BtnPrimary, Wrap } from "./parts"

const links = [
  ["Events", "#events"],
  ["How it works", "#how"],
  ["Team view", "#daily"],
  ["FAQ", "#faq"],
]

export function VnHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-vn-line bg-white/90 backdrop-blur-md">
      <Wrap className="flex h-[68px] items-center justify-between gap-4">
        <Link href="/venue-nexus" aria-label="Venue Nexus home" className="flex items-center">
          <Image
            src="/venue-nexus/img/logo.png"
            alt="Venue Nexus by Internet Moguls"
            width={160}
            height={32}
            priority
            className="h-8 w-auto"
          />
        </Link>
        <nav aria-label="Primary" className="hidden gap-7 text-sm font-medium lg:flex">
          {links.map(([t, h]) => (
            <a key={h} href={h} className="relative py-1 text-vn-ink2 transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:bg-vn-red after:transition-transform hover:text-vn-ink hover:after:scale-x-100">
              {t}
            </a>
          ))}
        </nav>
        <BtnPrimary href="#demo" className="hidden !min-h-[42px] !px-[18px] !text-sm md:inline-flex">
          Book a demo
        </BtnPrimary>
      </Wrap>
    </header>
  )
}
