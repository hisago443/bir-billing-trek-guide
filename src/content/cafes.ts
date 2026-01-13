import { week, type WeekHours } from '@/lib/hours'
import type { AreaId } from './areas'

/**
 * Cafés that could be confirmed as open in December 2026. Hours come from the café's own site where
 * there is one, then OpenStreetMap, then map listings. They shift with the seasons.
 */

export interface Cafe {
  slug: string
  name: string
  area: AreaId
  /** Directions a person would give. */
  where: string
  lat: number
  lon: number
  hours: WeekHours
  /** Set when sources disagree or the hours are old. */
  hoursNote?: string
  /** The line that tells it apart from the café next door. */
  line: string
  body: readonly string[]
  order: readonly string[]
  price?: string
  diet?: string
  site?: string
  instagram?: string
}

export const CAFES_CHECKED = '2026-12-22'

export const CAFES: readonly Cafe[] = [
  {
    slug: 'garden-cafe',
    name: 'Garden Cafe',
    area: 'colony',
    where: 'Dege Division, on the Chaugan side of the Tibetan Colony',
    lat: 32.0337785,
    lon: 76.7184007,
    hours: week('09:00', '20:30', { wed: null }),
    line: 'The long breakfast, eaten outdoors.',
    body: [
      'A garden at the Dege Division end of the Colony, set up for people who are in no hurry. Order fruit pancakes, claim an outdoor table and find out how long one pot of tea can last.',
      'Wraps and pasta take over later in the day. Older guides call it vegetarian; there is chicken on the menu.',
    ],
    order: ['Fruit pancakes', 'The big breakfast', 'Wraps', 'Pasta'],
    price: 'About ₹1,000 for two in 2024',
    diet: 'Vegetarian and meat',
  },
  {
    slug: 'june-16',
    name: 'June 16 Cafe',
    area: 'landing',
    where: 'Suja, on the landing-field road beside the goSTOPS hostel',
    lat: 32.0405541,
    lon: 76.7112281,
    hours: week('09:00', '20:30', { wed: null }),
    hoursNote: 'One map says it opens on Wednesdays too. Ring ahead or have a second plan.',
    line: 'Cake first, gliders second.',
    body: [
      'Two floors and some outdoor tables, about 300 metres from the landing field. The kitchen is vegetarian with eggs, and vegans get a proper choice rather than a salad.',
      'Regulars come for the blueberry cheesecake. We could not find out for certain where the name comes from, so ask them.',
    ],
    order: ['Blueberry cheesecake', 'Pancakes', 'Breakfast plates'],
    price: 'Roughly ₹200 to ₹400 a head',
    diet: 'Vegetarian with eggs, plenty vegan',
    site: 'https://m.facebook.com/June16cafe/',
    instagram: 'https://www.instagram.com/june16cafe_/',
  },
  {
    slug: 'northern-cafe',
    name: 'The Northern Cafe',
    area: 'landing',
    where: 'On the hillside above the landing field, five minutes up a footpath',
    lat: 32.0429512,
    lon: 76.7121436,
    hours: week('10:00', '21:30'),
    line: 'Hill food, with the sunset thrown in.',
    body: [
      'A mud-and-wood house in the old pahadi style, on the slope above the landing field. The kitchen does Himachali dishes: siddu, a steamed and stuffed wheat bun; madra, chickpeas or beans in yoghurt gravy; and sepu badi, lentil dumplings in spinach.',
      'Most people climb up for the view, and reviews of the food are mixed. The path is narrow and will not take a wheelchair.',
    ],
    order: ['Siddu', 'Madra', 'Sepu badi'],
    site: 'https://feelalivecamps.com/',
    instagram: 'https://www.instagram.com/thenortherncafe/',
  },
  {
    slug: 'silver-linings',
    name: 'Silver Linings Cafe',
    area: 'landing',
    where: 'Suja, at the edge of the landing field',
    lat: 32.0445734,
    lon: 76.7084482,
    hours: week('09:00', '19:00', { wed: null }),
    line: 'A mud cottage where the wings come down.',
    body: [
      'A mud-and-wood cottage with a garden, right beside the landing field. It calls itself the first mud café in Bir and keeps single-use plastic off the premises.',
      'The menu is short and the prices are printed on their own website, which is rarer here than it should be: breakfasts from ₹80, coffee from ₹80, momos from ₹100, pizza from ₹220.',
    ],
    order: ['Banoffee pie, ₹180', 'Lentil burger, ₹120', 'Momos, ₹100 to ₹180'],
    price: 'Breakfast ₹80 to ₹150, pizza ₹220 to ₹270',
    site: 'https://www.silverliningscafe.site/',
  },
  {
    slug: 'vairagi',
    name: 'Vairagi Cafe',
    area: 'colony',
    where: 'Tibetan Colony market, near Chokling Monastery',
    lat: 32.037225,
    lon: 76.713535,
    hours: week('08:00', '22:00', { tue: null }),
    line: 'Open early, open late, and serious about butter chicken.',
    body: [
      'Upstairs seats over the Colony market, a short walk from Chokling Monastery. The menu goes from dal makhani and butter chicken to momos and shakes without changing its expression.',
      'It opens at eight, before most places here have found the light switch. The nut cake comes with ice cream.',
    ],
    order: ['Dal makhani', 'Butter chicken', 'Nut cake with ice cream'],
    diet: 'Vegetarian and meat',
  },
  {
    slug: 'avvas',
    name: 'AVVAs Cafe',
    area: 'landing',
    where: 'Suja, on Bir Colony Road, opposite Silver Linings',
    lat: 32.0443855,
    lon: 76.7088033,
    hours: week('09:00', '22:00', { thu: ['12:00', '22:00'] }),
    line: 'Filter coffee and dosas, a very long way from the south.',
    body: [
      'A South Indian kitchen at the foot of the Himalaya. The name comes from a Telugu word for mother, and it opened in 2018 with five tables.',
      'Dosas, idlis, appe (small round dumplings) and filter coffee are the reason to come. The rasam, a hot peppery broth, is free, and on a January evening that is worth knowing.',
    ],
    order: ['Dosa', 'Appe', 'Filter coffee', 'The free rasam'],
    price: 'Dishes were ₹120 to ₹200 in 2022',
    diet: 'Mostly vegetarian, some chicken',
    site: 'http://avvas.co.in/',
    instagram: 'https://www.instagram.com/avvas_cafe_in/',
  },
  {
    slug: 'emaho',
    name: 'Emaho Cafe',
    area: 'colony',
    where: 'Tibetan Colony market',
    lat: 32.0363751,
    lon: 76.7144622,
    hours: week('09:00', '22:00'),
    hoursNote: 'These hours are from 2024 and have not been confirmed since.',
    line: 'A small Tibetan kitchen with the whole noodle family.',
    body: [
      'Thukpa has long noodles, thenthuk has hand-pulled ones torn into the pot, and both turn up here with momos, shabaley (a fried meat pie) and tingmo (steamed bread for mopping).',
      'Black tea comes free. Opinions on the cooking are split, so order the soup and make up your own mind.',
    ],
    order: ['Thenthuk', 'Shabaley', 'Tingmo'],
    price: 'About ₹700 for two in 2024',
  },
  {
    slug: 'nyingma-restaurant',
    name: 'Nyingma Restaurant',
    area: 'colony',
    where: 'Tibetan Colony, beside the Nyingma Peace Guest House',
    lat: 32.035379,
    lon: 76.714786,
    hours: week('09:00', '21:00', { tue: null, wed: ['12:00', '21:00'] }),
    line: 'Chillies as a vegetable, courtesy of Bhutan.',
    body: [
      'A Tibetan restaurant with a few Bhutanese dishes, chiefly ema datshi: chillies stewed in cheese, where the chilli is the vegetable and not the seasoning. Have it with tingmo, the steamed bread, and something to drink.',
      'Pork shapta, a quick fry of sliced meat, and spicy momos are the other regular orders.',
    ],
    order: ['Ema datshi', 'Tingmo', 'Pork shapta', 'Warm brownie'],
    diet: 'Vegetarian and meat',
  },
  {
    slug: 'musafir',
    name: 'Musafir Cafe',
    area: 'landing',
    where: 'Suja, a few minutes north of the landing field',
    lat: 32.045052,
    lon: 76.709202,
    hours: week('08:30', '21:00'),
    line: 'Parathas under thatch, and the odd sing-along.',
    body: [
      'Thatched huts and bamboo seats near the landing field, open since 2017 and careful about plastic. The stuffed parathas and masala chai suit a cold morning before a flight.',
      'Bir’s Musicathon, a gathering of travelling musicians, began here in 2019.',
    ],
    order: ['Stuffed paratha', 'Masala chai'],
    price: 'Roughly ₹200 to ₹400 a head',
  },
  {
    slug: 'ara-cafe',
    name: 'Ara Cafe',
    area: 'upper',
    where: 'At Parvatah, on the way to Upper Bir, opposite the senior secondary school',
    lat: 32.044069,
    lon: 76.723342,
    hours: week('11:00', '19:00', { mon: null }),
    hoursNote: 'Breakfast is served separately, from 8 to 10 am.',
    line: 'Where to eat what Himachal eats.',
    body: [
      'The café of a four-room house well away from the landing-field strip, cooking partly from its own garden. This is the place for a dham, the set feast that is served on leaf plates at hill weddings, brought down here to one thali.',
      'There is siddu, madra and babru too, babru being a fried bread stuffed with black gram. Then hot chocolate.',
    ],
    order: ['Himachali dham thali', 'Babru', 'Hot chocolate'],
    site: 'http://parvatah.com/dining/',
    instagram: 'https://www.instagram.com/parvatah/',
  },
  {
    slug: 'cloud-door',
    name: 'Cafe Cloud Door',
    area: 'chaugan',
    where: 'Chaugan Chowk',
    lat: 32.0320106,
    lon: 76.721631,
    hours: week('09:30', '20:30', { wed: null }),
    line: 'Clay-oven pizza, and a biryani for whoever disagrees.',
    body: [
      'A family restaurant with outdoor tables at the crossroads. The pizza comes from a clay oven and the mutton biryani does not, which settles most arguments about where to eat.',
    ],
    order: ['Clay-oven pizza', 'Mutton biryani'],
    price: 'About ₹800 for two in 2024',
    diet: 'Vegetarian and meat',
  },
  {
    slug: 'buransh',
    name: 'Cafe Buransh',
    area: 'landing',
    where: 'At the landing field',
    lat: 32.0430804,
    lon: 76.70775,
    hours: week('09:00', '21:00'),
    hoursNote: 'These hours are from 2024. In winter expect an earlier finish.',
    line: 'Trout, and juice made from a tree in flower.',
    body: [
      'Buransh is the rhododendron that turns these hills red in spring, and its petals are pressed into a sharp pink juice. This one-storey café with a terrace is named after it and pours it.',
      'The rest of the menu stays local: siddu, babru and trout, with gliders landing in front of you.',
    ],
    order: ['Rhododendron juice', 'Trout', 'Siddu'],
    price: 'About ₹800 for two in 2024',
    diet: 'Vegetarian and fish',
  },
  {
    slug: 'bhoomi',
    name: 'Bhoomi Cafe & Bakery',
    area: 'colony',
    where: 'Tibetan Colony, below the Zhim Zhim Guest House',
    lat: 32.037419,
    lon: 76.7126785,
    hours: week('09:00', '17:00', { mon: null }),
    line: 'Sourdough on weekdays, doughnuts on Sunday.',
    body: [
      'A vegetarian and vegan bakery run entirely by women, facing Chokling Monastery. The bread is sourdough and the bowls lean towards East Asia.',
      'Doughnuts happen on Sundays only. It closes at five, so treat it as breakfast or lunch.',
    ],
    order: ['Sourdough toast', 'A rice bowl', 'Sunday doughnuts'],
    price: 'About ₹950 for two in 2024',
    diet: 'Vegetarian and vegan',
    instagram: 'https://www.instagram.com/bhoomi.cafe/',
  },
  {
    slug: 'pahadee-coffee',
    name: 'Pahadee Coffee Roasters',
    area: 'chaugan',
    where: 'On the road between the Tibetan Colony and Chaugan',
    lat: 32.0331939,
    lon: 76.7186792,
    hours: week('09:00', '17:00', { thu: null }),
    line: 'The beans are roasted downstairs from your cup.',
    body: [
      'A roastery with a café upstairs. They roast their own beans and sell them by the bag, so this is also the answer to what to take home for the friend who watered your plants.',
      'Vegetarian and vegan food, tables inside and out. Shuts at five.',
    ],
    order: ['Whatever was roasted this week', 'A bag for the road, ₹580 and up'],
    diet: 'Vegetarian, some vegan',
    site: 'https://pahadee.coffee/',
    instagram: 'https://www.instagram.com/pahadeecoffee/',
  },
  {
    slug: 'ram-bahadur',
    name: 'Ram Bahadur Cafe',
    area: 'colony',
    where: 'At the start of the Tibetan Colony market, near the private bus stand',
    lat: 32.0356535,
    lon: 76.7153852,
    hours: week('08:00', '21:30'),
    line: 'No view, no fuss, very good value.',
    body: [
      'A plain room by the bus stand that has fed the Colony cheaply for the better part of twenty years. Momos, thukpa and chowmein are what everyone orders.',
      'Try the laphing as well: cold, slippery mung-bean noodles in chilli and vinegar. If you have just climbed off the night bus, start here.',
    ],
    order: ['Momos', 'Thukpa', 'Laphing'],
    price: 'No printed prices; regulars call it cheap',
  },
  {
    slug: 'ilaka',
    name: 'Cafe Ilaka',
    area: 'landing',
    where: 'Suja, opposite the landing-field parking',
    lat: 32.041293,
    lon: 76.710149,
    hours: week('10:30', '23:00'),
    line: 'The last kitchen awake.',
    body: [
      'Floor cushions under a roof opposite the landing-field car park. The pizza has a wholewheat base, and there are momos, coffee and hot chocolate.',
      'It is listed as open until eleven, which in Bir is the middle of the night. Recent reviews grumble a little about price and speed.',
    ],
    order: ['Wholewheat pizza', 'Hot chocolate'],
  },
]

export function cafeBySlug(slug: string | undefined): Cafe | undefined {
  return CAFES.find(cafe => cafe.slug === slug)
}
