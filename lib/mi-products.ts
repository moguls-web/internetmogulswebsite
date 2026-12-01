export type MiProduct = {
  id: string
  name: string
  anchor: string
  demoHref: string
  tagline: string
  headline: string
  problem: string
  helps: string
  support: string
  action: string
  image: string
  imageAlt: string
}

const demo = (id: string) => `/demo?product=${id}`

export const MI_OVERVIEW_HREF = '/home-demo#moguls-intelligence'
export const MI_SHOWCASE_HREF = '/home-demo#mi-products'
export const BOOK_A_CALL_HREF = '/Reach_Us#form-section'
export const GENERAL_DEMO_HREF = '/demo'

export const miProducts: MiProduct[] = [
  {
    id: 'mi-social',
    name: 'MI Social',
    anchor: '#mi-social',
    demoHref: demo('mi-social'),
    tagline: 'Social content from your own brand and photos',
    headline: 'Your hotel’s next post starts here.',
    problem: 'The content calendar stalls the week the team is stretched.',
    helps:
      'Turn your brand, property photos, and experiences into social content your team can review and make its own.',
    support: 'Brand-led drafts · Your photos · Team review',
    action: 'Request a Demo',
    image: '/images/mi-social.png',
    imageAlt: 'A hand holding a phone to photograph a hotel rooftop pool at golden hour',
  },
  {
    id: 'mi-venue-nexus',
    name: 'MI Venue Nexus',
    anchor: '#mi-venue-nexus',
    demoHref: demo('mi-venue-nexus'),
    tagline: 'Wedding, banquet, and MICE enquiries',
    headline: 'Give every banquet enquiry a better follow-up.',
    problem: 'Wedding, banquet, and MICE enquiries arrive, then go quiet.',
    helps:
      'Capture and qualify wedding, event, and MICE leads, then bring conversations, CRM, and follow-ups into one workflow.',
    support: 'Lead capture · Qualification · CRM · Follow-ups',
    action: 'Request a Demo',
    image: '/images/mi-venue-nexus.png',
    imageAlt: 'A hotel banquet hall set for a wedding with a floral mandap and chandeliers',
  },
  {
    id: 'mi-iriscale',
    name: 'MI IRISCALE',
    anchor: '#mi-iriscale',
    demoHref: demo('mi-iriscale'),
    tagline: 'Content and visibility in AI search',
    headline: 'Create content. Track how AI finds you.',
    problem: 'Travellers are asking AI tools where to stay, and you cannot see whether you appear.',
    helps:
      'Plan and create hotel content for answer engines and generative search, then track your visibility across AEO and GEO.',
    support: 'Content planning · AEO · GEO · Visibility tracking',
    action: 'Request a Demo',
    image: '/images/mi-iriscale.png',
    imageAlt: 'A whitewashed boutique beach resort in Goa at blue hour',
  },
  {
    id: 'mi-content',
    name: 'MI Content',
    anchor: '#mi-content',
    demoHref: demo('mi-content'),
    tagline: 'Creator collaborations around real stays',
    headline: 'Bring the right creators to your property.',
    problem: 'Creator collaborations run on scattered DMs and one-off favours.',
    helps:
      'Share what your hotel needs with a creator community, invite influencers, and build collaborations around real stays and experiences.',
    support: 'Creator community · Invitations · Real stays',
    action: 'Request a Demo',
    image: '/images/mi-content.png',
    imageAlt: 'A travel creator photographing mountain views from a hotel suite balcony',
  },
]

export const productSelectOptions = miProducts.map((p) => ({ id: p.id, name: p.name }))
