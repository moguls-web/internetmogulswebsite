import type { Metadata } from "next"
import { Manrope } from "next/font/google"
import "./mi-social.css"
import { NoHashScroll } from "@/components/no-hash-scroll"
import { SiteHeader } from "@/components/MiSocial/site-header"
import { Hero } from "@/components/MiSocial/hero"
import { TrustBar } from "@/components/MiSocial/trust-bar"
import { OwnerPain } from "@/components/MiSocial/owner-pain"
import { ChainSection } from "@/components/MiSocial/chain-section"
import { StandaloneLogic } from "@/components/MiSocial/standalone-logic"
import { FeatureSuite } from "@/components/MiSocial/feature-suite"
import { HowItWorks } from "@/components/MiSocial/how-it-works"
import { MogulsExperience } from "@/components/MiSocial/moguls-experience"
import { Results } from "@/components/MiSocial/results"
import { BookDemo } from "@/components/MiSocial/book-demo"
import { Faq } from "@/components/MiSocial/faq"
import { SiteFooter } from "@/components/MiSocial/site-footer"

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
})

export const metadata: Metadata = {
  title: "mi social for Hotels | AI social media calendar by Hotel Moguls",
  description:
    "mi social plans, creates and schedules a month of on-brand social content for hotels. Built by Internet Moguls, the hospitality-only team trusted by 800+ hoteliers since 2009. Book a demo.",
  icons: {
    icon: "/mi-social/brand/mi-social-icon.png",
    apple: "/mi-social/brand/mi-social-icon.png",
  },
}

export default function Page() {
  return (
    <div
      className={`mi-social ${manrope.variable} antialiased [&_:focus-visible]:outline-[3px] [&_:focus-visible]:outline-offset-2 [&_:focus-visible]:outline-primary`}
      style={{ fontFamily: "var(--font-manrope), 'Segoe UI', system-ui, sans-serif" }}
    >
      <NoHashScroll />
      <SiteHeader />
      <main>
        <Hero />
        <TrustBar />
        <OwnerPain />
        <ChainSection />
        <StandaloneLogic />
        <FeatureSuite />
        <HowItWorks />
        <MogulsExperience />
        <Results />
        <BookDemo />
        <Faq />
      </main>
      <SiteFooter />
    </div>
  )
}
