/** What a first tandem flight is like, what it costs, who may not go. Checked against the sources below. */

export interface FlightStep {
  id: string
  title: string
  /** Share of the flight finished when this step is being read. 0 is still standing on the meadow. */
  flown: number
  text: string
}

export const FLIGHT_STEPS: readonly FlightStep[] = [
  {
    id: 'meadow',
    title: 'The meadow',
    flown: 0,
    text: 'First, a form. Read it, because it gives up your right to claim even if somebody was careless. Then look for two things: the operator’s licence and rates on display, and a licence number on your pilot’s suit. The rules require both.',
  },
  {
    id: 'wait',
    title: 'The wait',
    flown: 0,
    text: 'Nobody can tell you when. The pilot is watching the wind, and will go when the air is right rather than when the queue is long. There is tea. Drink it.',
  },
  {
    id: 'clips',
    title: 'Four things to touch',
    flown: 0,
    text: 'Helmet done up. Both leg straps. Chest strap. A clip on each side of you, closed. Put your hand on each one and say it out loud. Good pilots like a passenger who checks.',
  },
  {
    id: 'run',
    title: 'The run',
    flown: 0.05,
    text: 'Downhill, and keep going. The one classic mistake is sitting down too early. Run until your feet are running on nothing, and only then sit.',
  },
  {
    id: 'face',
    title: 'Big Face',
    flown: 0.3,
    text: 'That is what the pilots call this slope. If the sun has been on it, the air here is going up, and so are you: a few slow circles, higher than where you started. It goes quiet enough to have a conversation.',
  },
  {
    id: 'villages',
    title: 'Gharnala, Bari, Dhanadi',
    flown: 0.72,
    text: 'Three villages go by underneath, all terraces and rooftops and somebody’s washing. No spins, no stunts: aerobatics with a passenger are against the law here, whatever the video on the pilot’s phone shows.',
  },
  {
    id: 'field',
    title: 'The field at Keori',
    flown: 1,
    text: 'Stand up, or lift your legs. The pilot will say which, so listen for it. Then you are in a field at 1,410 metres, a kilometre lower than breakfast, grinning at strangers.',
  },
]

/** What the state's rules say, not what a pilot feels like that day. */
export const GROUNDED = [
  'under twelve',
  'under 30 kilos',
  'pregnant',
  'living with a heart condition, epilepsy, asthma or other lung trouble',
  'eight hours or less from your last drink',
] as const

export interface FlightPrice {
  minutes: number
  name: string
  duration: string
  price: string
  note: string
}

export const FLIGHT_PRICES: readonly FlightPrice[] = [
  { minutes: 18, name: 'The standard', duration: '15 to 20 minutes', price: '₹3,000–3,500', note: '₹3,000 is the fare the government notified and operators agreed to in January 2026.' },
  { minutes: 28, name: 'A bit longer', duration: '20 to 30 minutes', price: '₹4,000–4,200', note: 'More glide, or one good climb.' },
  { minutes: 42, name: 'Long', duration: '30 to 45 minutes', price: 'about ₹5,500', note: 'Needs a day with some lift in it.' },
  { minutes: 58, name: 'Thermalling', duration: '45 minutes to an hour', price: '₹6,000–7,500', note: 'Circling upwards on warm air. Not for a nervous stomach.' },
  { minutes: 120, name: 'Cross-country', duration: 'One to two hours', price: '₹9,500–15,000', note: 'Along the ridge and back. Two to three hours or more runs to about ₹25,000.' },
]

export const PRICE_QUESTIONS = [
  'May I see your licence and the approved rates?',
  'Who is flying me? Is that the name on the certificate?',
  'Where is the reserve parachute?',
  'What does your insurance pay me, and does it cover rescue?',
  'How many minutes in the air, and is the video extra?',
] as const

export const FLYING_CHECKED = '2026-12-22'

export const FLYING_SOURCES = [
  { label: 'Himachal Pradesh Aero Sports Rules, 2022', href: 'https://www.legitquest.com/act/himachal-pradesh-aero-sports-rules-2022/c83f' },
  { label: 'The Tribune', href: 'https://www.tribuneindia.com/news/himachal/ban-on-paragliding-in-bir-billing-from-july-15-to-september-15/' },
  { label: 'Cross Country magazine', href: 'https://xcmag.com/travel-guide/guide-to-bir-india/' },
] as const
