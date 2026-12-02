export type VnEvent = {
  id: string
  label: string
  accent: string
  on: string
  text: string
  img: string
  alt: string
  title: string
  sub: string
  name: string
  meta: string
  score: number
  facts: string[]
  steps: [string, string][]
}

const img = (f: string) => `/venue-nexus/img/${f}`

export const VN_EVENTS: VnEvent[] = [
  {
    id: "wed", label: "Weddings & receptions", accent: "#D7262E", on: "#FFFFFF", text: "#B81E25",
    img: img("lawn.png"), alt: "Wedding on a hotel lawn",
    title: "Weddings & receptions", sub: "High value, many decision-makers, fast-moving dates.",
    name: "Ananya & Rohan", meta: "Wedding · 350 guests · February · 70 rooms", score: 82,
    facts: ["Source: WedMeGood", "Lawn + ballroom", "Budget discussed", "2 functions"],
    steps: [
      ["Respond", "Priya calls within about five minutes, while the family is still comparing venues."],
      ["Qualify", "Date, guest count, functions and budget written on the enquiry."],
      ["Assign", "Owned by your wedding sales manager."],
      ["Visit", "Saturday lawn walkthrough booked and confirmed."],
      ["Follow up", "Photos and menus on WhatsApp, with a reminder to send the quote."],
    ],
  },
  {
    id: "conf", label: "Meetings & conferences", accent: "#111111", on: "#FFFFFF", text: "#111111",
    img: img("conference.png"), alt: "Conference in a hotel ballroom",
    title: "Meetings & conferences", sub: "Clear briefs, tight timelines, repeat business.",
    name: "Helix Pharma", meta: "Conference · 220 delegates · March · 2 days", score: 76,
    facts: ["Source: Google Ads", "Theatre + breakout", "AV needed", "40 rooms"],
    steps: [
      ["Respond", "Called back the same morning, not after the weekend."],
      ["Qualify", "Delegates, days, setup and room needs captured."],
      ["Assign", "Routed to your corporate sales lead."],
      ["Visit", "Ballroom recce booked for the event manager."],
      ["Follow up", "Proposal reminder set, with the next call already scheduled."],
    ],
  },
  {
    id: "off", label: "Corporate offsites", accent: "#9B1B22", on: "#FFFFFF", text: "#111111",
    img: img("offsite.png"), alt: "Team offsite on a resort lawn",
    title: "Corporate offsites", sub: "Rooms, meals and activities in one enquiry.",
    name: "Northwind Tech", meta: "Offsite · 60 people · April · 2 nights", score: 71,
    facts: ["Source: Meta Ads", "30 rooms", "Lawn workshop", "Team dinner"],
    steps: [
      ["Respond", "Priya confirms dates and headcount on the first call."],
      ["Qualify", "Rooms, meals and activity needs logged."],
      ["Assign", "Owned by the person who handles group bookings."],
      ["Visit", "Virtual or on-site tour arranged with HR."],
      ["Follow up", "Package details on WhatsApp, with a reminder before the deadline."],
    ],
  },
  {
    id: "bday", label: "Birthdays & celebrations", accent: "#D7262E", on: "#FFFFFF", text: "#9B1B22",
    img: img("birthday.png"), alt: "Birthday celebration in a banquet room",
    title: "Birthdays & social celebrations", sub: "Quick decisions, often within days.",
    name: "Mehta family", meta: "60th birthday · 120 guests · this month", score: 79,
    facts: ["Source: Walk-in", "Banquet room", "Veg menu", "Saturday night"],
    steps: [
      ["Respond", "Called while the family is still deciding this week."],
      ["Qualify", "Date, guests, menu and décor preferences noted."],
      ["Assign", "Owned by a banquet executive."],
      ["Visit", "Evening walkthrough booked at a time that suits them."],
      ["Follow up", "Menu options on WhatsApp and a nudge to confirm."],
    ],
  },
  {
    id: "launch", label: "Launches & exhibitions", accent: "#111111", on: "#FFFFFF", text: "#111111",
    img: img("launch.png"), alt: "Product launch in an exhibition hall",
    title: "Product launches & exhibitions", sub: "Brand teams that need answers on space and setup.",
    name: "Kapoor & Co", meta: "Product launch · 150 guests · JustDial", score: 78,
    facts: ["Source: JustDial", "Exhibition hall", "Stage + lighting", "Cocktails"],
    steps: [
      ["Respond", "Priya confirms the date and expected footfall."],
      ["Qualify", "Space, setup and F&B needs logged."],
      ["Assign", "Routed to corporate events."],
      ["Visit", "Hall walkthrough booked for the agency."],
      ["Follow up", "Quote reminder and next steps on the timeline."],
    ],
  },
  {
    id: "dine", label: "Private dining", accent: "#D7262E", on: "#FFFFFF", text: "#B81E25",
    img: img("dining.png"), alt: "Private dinner in a hotel restaurant",
    title: "Private dining & restaurant events", sub: "Small groups, high spend per guest.",
    name: "Iyer anniversary", meta: "Private dinner · 24 guests · Friday", score: 74,
    facts: ["Source: Website", "Private room", "Set menu", "Wine pairing"],
    steps: [
      ["Respond", "Called back before they book elsewhere."],
      ["Qualify", "Guests, menu style and budget per head noted."],
      ["Assign", "Owned by the restaurant manager."],
      ["Visit", "Tasting or table viewing scheduled."],
      ["Follow up", "Menu on WhatsApp and a confirmation reminder."],
    ],
  },
  {
    id: "group", label: "Group stays & room blocks", accent: "#9B1B22", on: "#FFFFFF", text: "#111111",
    img: img("arrival.png"), alt: "Group arriving at a resort lobby",
    title: "Group stays & room blocks", sub: "Room revenue that sits next to your event enquiries.",
    name: "Sharma family", meta: "Room block · 25 rooms · 3 nights · Walk-in", score: 75,
    facts: ["Source: Walk-in", "25 rooms", "Airport pickup", "Linked to wedding"],
    steps: [
      ["Respond", "Priya checks dates and room count."],
      ["Qualify", "Room types, nights and add-ons captured."],
      ["Assign", "Owned by reservations or group sales."],
      ["Visit", "Room viewing arranged if needed."],
      ["Follow up", "Rate reminder before the hold expires."],
    ],
  },
]
