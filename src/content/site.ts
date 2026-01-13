/** Things only the owner can fill in, plus links that appear in more than one place. */

export const SITE = {
  name: 'Bir Billing',
  hindi: 'बीड़ बिलिंग',
  tagline: 'A village that runs on wind',
  description:
    'A plain-spoken guide to Bir and Billing in Himachal Pradesh: tandem flights, monasteries, cafés, treks and where to sleep, with the live wind at take-off.',
  region: 'Kangra district, Himachal Pradesh, India',
  /** Leave a field as null and it disappears from the page. */
  contact: {
    email: null as string | null,
    whatsapp: null as string | null,
    instagram: null as string | null,
  },
} as const

export interface SiteLink {
  to: string
  label: string
  hint: string
}

/** Everything that is not one of the five flags. */
export const GUIDE_LINKS: readonly SiteLink[] = [
  { to: '/plan', label: 'Plan a trip', hint: 'Build your days, one flag each' },
  { to: '/getting-here', label: 'Getting here', hint: 'Bus, train, taxi, plane' },
  { to: '/when-to-go', label: 'When to go', hint: 'Month by month, honestly' },
  { to: '/know-before-you-go', label: 'Before you go', hint: 'Cash, signal, manners, health' },
  { to: '/today', label: 'Today in Bir', hint: 'Live wind and what it is good for' },
  { to: '/map', label: 'Map', hint: 'Drawn from real contours' },
  { to: '/places', label: 'Places nearby', hint: 'Barot, Baijnath, Rajgundha and more' },
  { to: '/journal', label: 'Journal', hint: 'Longer reads' },
  { to: '/flags', label: 'Hang a flag', hint: 'Leave a wish on the line' },
]

/** The footer says where things are, in the words people would use to ask for them. */
export const FOOTER_LINKS = [
  {
    title: 'Before you come',
    links: [
      { to: '/when-to-go', label: 'When to go' },
      { to: '/getting-here', label: 'Getting here' },
      { to: '/know-before-you-go', label: 'Before you go' },
      { to: '/plan', label: 'Plan your days' },
    ],
  },
  {
    title: 'While you are here',
    links: [
      { to: '/today', label: 'Today in Bir' },
      { to: '/map', label: 'Map' },
      { to: '/places', label: 'Places nearby' },
      { to: '/fly/safety', label: 'Flying safely' },
    ],
  },
  {
    title: 'When you miss it',
    links: [
      { to: '/journal', label: 'Journal' },
      { to: '/flags', label: 'Hang a flag' },
      { to: '/credits', label: 'Sources and photographers' },
      { to: '/privacy', label: 'Privacy' },
    ],
  },
] as const
