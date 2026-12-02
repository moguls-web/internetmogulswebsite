import type { Metadata } from "next"
import { Poppins } from "next/font/google"
import { NoHashScroll } from "@/components/no-hash-scroll"
import { VnHeader } from "@/components/VenueNexus/VnHeader"
import { VnFooter } from "@/components/VenueNexus/VnFooter"
import { VnHero } from "@/components/VenueNexus/VnHero"
import { VnProblem } from "@/components/VenueNexus/VnProblem"
import { VnEvents } from "@/components/VenueNexus/VnEvents"
import { VnJourney } from "@/components/VenueNexus/VnJourney"
import { VnDaily } from "@/components/VenueNexus/VnDaily"
import { VnConnections } from "@/components/VenueNexus/VnConnections"
import { VnCredibility } from "@/components/VenueNexus/VnCredibility"
import { VnFaq } from "@/components/VenueNexus/VnFaq"
import { VnFinalCta } from "@/components/VenueNexus/VnFinalCta"
import { VnMobileCta } from "@/components/VenueNexus/VnMobileCta"

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
})

export const metadata: Metadata = {
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
  title: "Venue Nexus — Turn event enquiries into bookings",
  description:
    "Venue Nexus helps hotels respond to event enquiries, book site visits and keep every opportunity moving — with Priya, the AI caller, and one clear sales view.",
}

export default function VenueNexusPage() {
  return (
    <main
      className={`${poppins.className} bg-white pb-[76px] leading-[1.55] text-vn-ink md:pb-0 [&_:focus-visible]:outline-[3px] [&_:focus-visible]:outline-offset-2 [&_:focus-visible]:outline-vn-ink`}
    >
      <NoHashScroll />
      <VnHeader />
      <VnHero />
      <VnProblem />
      <VnEvents />
      <VnJourney />
      <VnDaily />
      <VnConnections />
      <VnCredibility />
      <VnFaq />
      <VnFinalCta />
      <VnFooter />
      <VnMobileCta />
    </main>
  )
}
