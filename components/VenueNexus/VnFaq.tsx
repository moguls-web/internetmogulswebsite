import { Eyebrow, Wrap } from "./parts"

const faqs = [
  ["What is Venue Nexus?", "A sales system for hotels, banquet halls and event venues. It turns every event enquiry into a tracked opportunity with an owner and a next step, helps your team call and follow up, and shows which sources bring bookings."],
  ["Who is Priya?", "Priya is the AI caller inside Venue Nexus. She phones new enquiries, asks about the date, guest count and budget, books site visits and writes the outcome on the enquiry. She speaks Hinglish or English."],
  ["Where do enquiries come from?", "From the Google Sheets your website and ad forms fill, CSV imports and enquiries you add by hand. Each one is tagged by source — such as WedMeGood, JustDial, Google, Meta, referral or direct. Venue Nexus doesn't generate enquiries; it makes sure none of yours are wasted."],
  ["Is it only for weddings?", "No. It handles weddings, corporate events, conferences, birthdays and social events, product launches and room blocks."],
  ["Can my team manage multiple event types?", "Yes. Every enquiry is tagged by event type and owner, so one team can run weddings, corporate events and room blocks side by side. Owners and managers see everything; sales staff see their own enquiries. You can add more properties as you grow."],
  ["How do I get started?", "Book a demo with the team, or create an account. New accounts are reviewed before Priya's calls and WhatsApp messages start."],
]

export function VnFaq() {
  return (
    <section id="faq" className="scroll-mt-[68px] bg-vn-soft py-16 lg:py-24" aria-labelledby="faq-title">
      <Wrap className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
        <div>
          <Eyebrow>FAQ</Eyebrow>
          <h2
            id="faq-title"
            className="mt-4 text-[clamp(24px,3.2vw,36px)] leading-[1.15] font-bold tracking-[-0.022em] text-balance"
          >
            Questions? Answers.
          </h2>
          <p className="mt-4 max-w-[56ch] text-[15.5px] leading-[1.6] text-vn-ink2">
            Still unsure? Call the team on{" "}
            <a href="tel:+918826104440" className="underline">
              +91 88261 04440
            </a>
            .
          </p>
        </div>
        <div>
          {faqs.map(([q, a], i) => (
            <details key={q} open={i === 0} className="group border-b border-vn-line">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-[17px] font-semibold transition-colors hover:text-vn-red [&::-webkit-details-marker]:hidden">
                {q}
                <span className="grid size-[30px] flex-none place-items-center rounded-full bg-white text-lg font-medium transition-transform group-open:rotate-45 group-open:bg-vn-red group-open:text-white">
                  +
                </span>
              </summary>
              <p className="max-w-[62ch] pb-5 text-[15px] text-vn-ink2">{a}</p>
            </details>
          ))}
        </div>
      </Wrap>
    </section>
  )
}
