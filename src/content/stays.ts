import type { AreaId } from './areas'

/**
 * Places to sleep that could be confirmed as open in December 2026. Prices are starting rates seen
 * that week, and Christmas costs more. "low" is what one night costs the cheapest way in.
 */

export type StayKind = 'hostel' | 'guesthouse' | 'homestay' | 'boutique' | 'camp' | 'resort'

export const STAY_KINDS: Record<StayKind, string> = {
  hostel: 'Hostel',
  guesthouse: 'Guesthouse',
  homestay: 'Homestay',
  boutique: 'Small house',
  camp: 'Camp',
  resort: 'Resort',
}

export interface Stay {
  slug: string
  name: string
  kind: StayKind
  area: AreaId
  where: string
  lat: number
  lon: number
  altitude: number
  /** Rupees for the cheapest bed or room, or null when nobody publishes one. */
  low: number | null
  /** What that lowest price buys. */
  lowBuys?: string
  price: string
  line: string
  body: readonly string[]
  good: readonly string[]
  /** What to ask before you pay. */
  ask: string
  /** Inside the Tibetan settlement, where foreign nationals need a permit to stay overnight. */
  permit?: boolean
  site?: string
  instagram?: string
}

export const STAYS_CHECKED = '2026-12-22'

export const STAYS: readonly Stay[] = [
  {
    slug: 'gostops-landing-site',
    name: 'goSTOPS Bir',
    kind: 'hostel',
    area: 'landing',
    where: 'Suja, next to June 16 Cafe',
    lat: 32.040351,
    lon: 76.710955,
    altitude: 1418,
    low: 629,
    lowBuys: 'a dorm bed',
    price: 'Dorm beds ₹629 to ₹700, balcony rooms ₹4,990 to ₹5,290, before tax',
    line: 'The cheapest bed with its price printed in rupees.',
    body: [
      'Dorms and balcony rooms around a shared garden, 300 metres from the landing field. In the evening there is a bonfire, and the best cheesecake in Bir is next door.',
      'The jump from a dorm bed to a private room is steep here. If you want a door that locks, compare the guesthouses in the Colony first.',
    ],
    good: ['Dorm beds', 'Garden and bonfire', 'Five minutes from the landing field'],
    ask: 'Whether tax is included, and how close the bonfire is to your window.',
    site: 'https://gostops.com/stay/Bir/bir2-hostel',
  },
  {
    slug: 'the-hosteller',
    name: 'The Hosteller Bir',
    kind: 'hostel',
    area: 'colony',
    where: 'Between the Tibetan Colony and Chaugan, two minutes from the Colony bus stop',
    lat: 32.036112,
    lon: 76.716662,
    altitude: 1426,
    low: 650,
    lowBuys: 'a dorm bed',
    price: 'From about ₹650 for a dorm bed and ₹1,800 for a room (listed at €6.04 and €17)',
    line: 'Two minutes from the night bus, with a rooftop to recover on.',
    body: [
      'A 43-guest hostel with dorms, private rooms, a rooftop, a small library and a proper place to work. Adults only, and it says itself that it is not the place for families.',
      'The chain has a second house called Bam Bir on the Joginder Nagar side. Check which one you are booking.',
    ],
    good: ['Desks and a library', 'Rooftop', 'Close to the bus stop'],
    ask: 'If you hold a foreign passport, whether this address counts as inside the Tibetan settlement.',
    site: 'https://www.thehosteller.com/hostels/the-hosteller-bir',
  },
  {
    slug: 'zostel-plus',
    name: 'Zostel Plus Bir',
    kind: 'hostel',
    area: 'upper',
    where: 'Bir Khas, on the slope between the Colony and Upper Bir',
    lat: 32.0429694,
    lon: 76.7179168,
    altitude: 1490,
    low: 700,
    lowBuys: 'a dorm bed',
    price: 'From about ₹700 for a dorm bed and ₹1,150 for a room (listed at €6.65 and €10.76)',
    line: 'Come alone, leave with people to split a jeep with.',
    body: [
      'The main Zostel, half way up the hill, with a café and a deck in the trees that faces the sunset. Groups are capped at four, which keeps the common room in one piece.',
      'Adults only, and no alcohol.',
    ],
    good: ['Tree deck at sunset', 'Easy to meet people', 'Café and parking'],
    ask: 'How steep the walk back from dinner is. It is uphill.',
    site: 'https://www.zostel.com/zostel/bir/bir-20-birh138/',
  },
  {
    slug: 'chokling-arthouse',
    name: 'Chokling ArtHouse',
    kind: 'guesthouse',
    area: 'colony',
    where: 'In the grounds of Chokling Monastery',
    lat: 32.036169,
    lon: 76.712365,
    altitude: 1404,
    low: 1342,
    lowBuys: 'a double room',
    price: 'Doubles ₹1,342 to ₹3,287, depending on who you book through',
    line: 'Sleep in the monastery grounds, wake to the horns.',
    body: [
      'Thirty-five rooms inside the grounds of a working monastery, with a café and a terrace. There are dorm beds, doubles and family rooms, and breakfast costs extra.',
      'You pay cash on arrival. One booking site says no children while another sells family rooms, so ask if you are bringing any.',
    ],
    good: ['Monastery setting', 'Dorms and doubles', 'Café downstairs'],
    ask: 'Whether children are welcome, and what time prayers start.',
    permit: true,
  },
  {
    slug: 'zhim-zhim',
    name: 'Zhim Zhim Guest House',
    kind: 'guesthouse',
    area: 'colony',
    where: 'Tibetan Colony, above Bhoomi Cafe & Bakery',
    lat: 32.0375895,
    lon: 76.7131736,
    altitude: 1420,
    low: null,
    price: 'No current rate published. It was ₹700 to ₹1,000 back in 2018.',
    line: 'A plain room with a balcony, upstairs from the bakery.',
    body: [
      'Simple rooms with their own bathrooms and balconies, a restaurant and a terrace. It has very few online reviews, which in this street says more about the owners’ priorities than about the rooms.',
      'The sourdough is downstairs.',
    ],
    good: ['Balconies', 'Restaurant', 'Next to Chokling Monastery'],
    ask: 'The price, since nobody prints it, and whether there is a heater in winter.',
    permit: true,
  },
  {
    slug: 'colonels-resort',
    name: 'The Colonel’s Resort',
    kind: 'resort',
    area: 'chaugan',
    where: 'Chaugan, just north of the crossroads',
    lat: 32.0342032,
    lon: 76.7247141,
    altitude: 1436,
    low: null,
    price: 'They quote when you ask',
    line: 'A retired officer, a tea garden and breakfast.',
    body: [
      'About twenty rooms and some group tents on an old tea estate, run by a retired army officer and his wife. The estate still has its own tea garden, and breakfast is included.',
      'On the state register you will find it as Col. Retreat & Resorts.',
    ],
    good: ['Tea garden', 'Family-run', 'Tents for groups'],
    ask: 'For the rate in writing, and which building your room is in.',
    site: 'https://colonelsresort.com/',
    instagram: 'https://www.instagram.com/thecolonelsresort/',
  },
  {
    slug: 'parvatah',
    name: 'Parvatah',
    kind: 'boutique',
    area: 'upper',
    where: 'On the way to Upper Bir, opposite the senior secondary school',
    lat: 32.0438099,
    lon: 76.7238795,
    altitude: 1545,
    low: 6500,
    lowBuys: 'a double room',
    price: 'About ₹6,500 plus tax',
    line: 'Four rooms named after peaks, and dham downstairs.',
    body: [
      'A house of four rooms, each named after a Himalayan peak and furnished with crafts from the region. The windows look over farmland, hills or tea.',
      'You eat at Ara Cafe in the same house, which happens to be the best place in Bir to try Himachali food.',
    ],
    good: ['Hill crafts', 'Himachali kitchen', 'Away from the crowds'],
    ask: 'Which room has the view you want. There are only four.',
    site: 'http://parvatah.com/',
    instagram: 'https://www.instagram.com/parvatah/',
  },
  {
    slug: 'avvas-stays',
    name: 'AVVAs Stays',
    kind: 'boutique',
    area: 'upper',
    where: 'Three separate houses in Bir; they send the location when you book',
    lat: 32.0443,
    lon: 76.7185,
    altitude: 1500,
    low: null,
    price: 'Rates show once you pick dates on their site',
    line: 'Three small houses from the people who make the dosas.',
    body: [
      'The Jungalow is a farmhouse with four rooms. The Winter Courtyard is stone and pinewood around a courtyard. The Attic Library is a cottage with its own kitchen, for people who came to read.',
      'All three are run by the AVVAs Cafe team, with vegetarian home cooking.',
    ],
    good: ['Whole-house stays', 'Vegetarian meals', 'Good for a long week'],
    ask: 'Which of the three you are booking, and how far it is from the road.',
    site: 'https://avvasstays.co.in/',
    instagram: 'https://www.instagram.com/avvas_stays/',
  },
  {
    slug: 'bhawani-homestay',
    name: 'Bhawani Home Stay',
    kind: 'homestay',
    area: 'upper',
    where: 'Upper Bir',
    lat: 32.0470107,
    lon: 76.7234892,
    altitude: 1567,
    low: null,
    price: 'The state register says ₹600 a day, but carries no date',
    line: 'A family’s top floor, with the take-off in the window.',
    body: [
      'Three rooms in the old village, on the state tourism register. A current Airbnb listing for what looks like the same house offers the top floor: two bedrooms, balconies and a terrace that faces both the valley and the take-off.',
    ],
    good: ['Quiet village lane', 'Valley and take-off views', 'State-registered'],
    ask: 'Today’s price, and whether dinner is included.',
  },
  {
    slug: 'camp-oak-view',
    name: 'Camp Oak View',
    kind: 'camp',
    area: 'ghornala',
    where: 'Ghornala, in the forest above Keori, about 5 km from the landing field',
    lat: 32.0584046,
    lon: 76.7135355,
    altitude: 1654,
    low: 2700,
    lowBuys: 'a raised tent for two, with breakfast',
    price: 'Raised tents about ₹2,700 with breakfast, cottages and glass-fronted rooms ₹3,500 to ₹5,800, plus tax',
    line: 'Tents on stilts among oak, deodar and rhododendron.',
    body: [
      'A forest camp with raised tents (machaans, after the old hunting platforms), wooden cottages and rooms with a glass front. In spring the rhododendrons around it turn red.',
      'Its own website quotes more than one price for the same tent. Take a screenshot.',
    ],
    good: ['In the forest', 'Glass-fronted rooms', 'State-registered'],
    ask: 'Which meals are included, and whether the last stretch is drivable that week.',
    site: 'https://campoakview.com',
  },
  {
    slug: 'griffons',
    name: 'Griffon’s',
    kind: 'camp',
    area: 'billing',
    where: 'Billing, five minutes on foot from the take-off',
    lat: 32.056838,
    lon: 76.745286,
    altitude: 2357,
    low: 800,
    lowBuys: 'a place in a shared tent',
    price: 'Tents ₹800 a head shared or ₹1,200 alone, cottage rooms ₹4,000 to ₹5,500 for two',
    line: 'Wake up at the launch, before the jeeps.',
    body: [
      'A café, a cottage and a campsite for up to 24 people, 900 metres higher than your friends in Bir. On clear nights the stars do most of the entertaining, and at eight in the morning you are already where everyone else is driving to.',
      'Nobody says whether it stays open through snow. Ask before you go up between December and March.',
    ],
    good: ['Five minutes from take-off', 'Stars', 'Café with a view of the launch'],
    ask: 'Whether the road is open, and how warm the sleeping bags are.',
    site: 'https://griffonscafe.in/',
    instagram: 'https://www.instagram.com/griffonscafe/',
  },
  {
    slug: 'zostel-homes-rajgundha',
    name: 'Zostel Homes Rajgundha',
    kind: 'homestay',
    area: 'rajgundha',
    where: 'Rajgundha village, over the ridge from Billing',
    lat: 32.0953,
    lon: 76.7643,
    altitude: 2500,
    low: null,
    price: 'Not published on its page',
    line: 'Private rooms, with ten kilometres of ridge between you and anything loud.',
    body: [
      'A small lodge in the Rajgundha valley with a common room, a café and a bar. You can walk to Palachak and Hanuman Garh from the door, and it sits on the route to the Thamsar Pass.',
      'The page leaves out the price, how to get there and when it shuts for snow. Ask all three.',
    ],
    good: ['Walks from the door', 'Rooms, not tents', 'On the Thamsar route'],
    ask: 'Whether the track is open, and when they shut for the snow.',
    site: 'https://book.zostel.com/destination/WHAFN/stay/RJGB809',
  },
]

export function stayBySlug(slug: string | undefined): Stay | undefined {
  return STAYS.find(stay => stay.slug === slug)
}
