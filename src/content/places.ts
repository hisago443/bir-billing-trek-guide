import type { FlagId } from '@/cloth/emblems'
import type { FilmId } from './films'
import type { PhotoId } from './photos'
import type { Source } from './sources'

/** Everywhere worth leaving Bir for, by how much of your day it takes. */

/** An hour or two, a day, or a night away. */
export type TimeNeeded = 'morning' | 'day' | 'night'

export interface Place {
  slug: string
  name: string
  aka: readonly string[]
  tone: FlagId
  lat: number
  lon: number
  altitude: number
  /** From Chaugan by road, in kilometres. */
  km: number
  drive: string
  needs: TimeNeeded
  /** What sets it apart, in one line. */
  line: string
  opening: string
  body: readonly string[]
  /** Practical facts, in the order you need them. */
  facts: readonly { label: string; value: string; note?: string }[]
  /** Who should not bother. */
  skipIf: string
  season: string
  photo: PhotoId | null
  film?: FilmId
  site?: string
  unsure?: string
  sources: readonly Source[]
}

export const PLACES_CHECKED = '2026-12-22'

const DISTRICT = 'https://hpkangra.nic.in/tourist-place/'

export const PLACES: readonly Place[] = [
  {
    slug: 'gunehar',
    name: 'Gunehar',
    aka: ['Gunehr', 'Gunehad'],
    tone: 'walk',
    lat: 32.0391,
    lon: 76.7394,
    altitude: 1550,
    km: 3,
    drive: 'Ten minutes, or forty on foot',
    needs: 'morning',
    line: 'A farming village one stream east of Bir, which was an art gallery for two summers.',
    opening: 'In 2013 and again in 2016 a festival handed Gunehar’s empty shops to artists and asked them to move in. The noisiest one was a One Rupee Cinema, permanently full of children.',
    body: [
      'The festival has not been back since and there is no art walk, whatever you have read. What there is: slate roofs, terraces, a lane that ends at a waterfall, and an evening light that explains why the artists came.',
    ],
    facts: [
      { label: 'Good for', value: 'A slow morning', note: 'With the waterfall, half a day.' },
      { label: 'Costs', value: 'Nothing' },
      { label: 'Eat', value: 'Tea and siddu at the stalls', note: 'At the end of the lane, in season.' },
    ],
    skipIf: 'you need something to happen.',
    season: 'All year. The waterfall path is for dry weather only.',
    photo: null,
    sources: [
      { label: 'The Wire', href: 'https://m.thewire.in/article/the-arts/how-artists-are-transforming-a-remote-kangra-village' },
      { label: 'The Tribune', href: 'https://www.tribuneindia.com/news/archive/features/a-village-for-canvas-770505' },
    ],
  },
  {
    slug: 'baijnath',
    name: 'Baijnath',
    aka: ['Baijnath temple', 'Vaidyanath', 'Kiragrama', 'Baijnath Paprola'],
    tone: 'stay',
    lat: 32.05075,
    lon: 76.64566,
    altitude: 1004,
    km: 12,
    drive: 'About 25 to 30 minutes',
    needs: 'morning',
    line: 'A working stone temple from 1204 that names its sponsors on the wall.',
    opening: 'Two merchant brothers, Ahuka and Manyuka, paid for this temple in 1204, and had that carved inside it so there would be no confusion later. There has been none.',
    body: [
      'Shiva is worshipped here as Vaidyanath, lord of physicians, and it is not a museum: people come to pray every day. The style is the tall, curved north Indian one, with a balconied hall in front and the Binwa river below. It was repaired in the late 1700s and came through the earthquake of 1905 damaged but upright.',
      'Go in the morning, give it an hour, and look at the outside walls before you go in. The long inscriptions in the hall are in Sanskrit, mostly in Sharada script.',
    ],
    facts: [
      { label: 'Entry', value: 'Free' },
      { label: 'Hours', value: 'Early morning to evening', note: 'None are officially published, and some visitors report an afternoon closure.' },
      { label: 'Wear', value: 'Something modest', note: 'Shoes come off at the entrance.' },
      { label: 'Also there', value: 'The toy train', note: 'Baijnath Paprola and Baijnath Mandir both have stops.' },
    ],
    skipIf: 'you only have one clear morning in Bir. Fly first; the temple has waited since 1204.',
    season: 'All year. Maha Shivaratri, on 6 March 2027, is its biggest night.',
    photo: 'baijnathTemple',
    sources: [
      { label: 'Kangra district', href: `${DISTRICT}shiv-temple-baijnath/` },
      { label: 'Live History India', href: 'https://www.livehistoryindia.com/story/amazing-india/baijnath-temple-the-lord-of-physicians' },
      { label: 'The Tribune', href: 'https://www.tribuneindia.com/news/himachal/tracking-heritage-baijnath-temple-famous-baijnath-shiva-temple-gives-insight-into-history-of-kangra-608561/' },
    ],
  },
  {
    slug: 'billing-meadow',
    name: 'Billing',
    aka: ['Billing meadow', 'Billing take-off', 'Billing top'],
    tone: 'fly',
    lat: 32.05843,
    lon: 76.74463,
    altitude: 2410,
    km: 14,
    drive: '40 to 45 minutes of bends',
    needs: 'morning',
    line: 'A sloping meadow with a windsock, tea stalls and a queue of people about to run off it.',
    opening: 'You do not have to fly to come up here. Bring a jacket, buy a tea, sit above the launch and watch strangers discover what their legs do.',
    body: [
      'There are two take-offs, a lower and an upper, about two hundred metres apart. On a good autumn day wings go off every few minutes from mid-morning. By late afternoon it empties, the light goes gold, and it gets cold faster than you expect.',
      'Several paths and one jeep road start here for Rajgundha and the ridge.',
    ],
    facts: [
      { label: 'By shared taxi', value: 'With a tandem flight, usually included' },
      { label: 'On foot', value: 'Two and a half to four hours', note: 'A thousand metres of climb from the landing field.' },
      { label: 'Colder than Bir by', value: 'About 6 °C' },
    ],
    skipIf: 'the cloud is sitting on the ridge. You will see the inside of it.',
    season: 'Best in October and November. Snow is likely from December to February.',
    photo: 'billingSign',
    sources: [{ label: 'Cross Country magazine', href: 'https://xcmag.com/travel-guide/guide-to-bir-india/' }],
  },
  {
    slug: 'andretta',
    name: 'Andretta',
    aka: ['Andretta Pottery', 'Norah Richards', 'Sobha Singh Art Gallery', 'Mem-da-pind'],
    tone: 'eat',
    lat: 32.0374,
    lon: 76.57161,
    altitude: 980,
    km: 22,
    drive: 'About 45 minutes',
    needs: 'day',
    line: 'A potters’ village that began with an Irish actress and a mud house.',
    opening: 'Norah Richards came here in the 1920s, built a house out of mud and put on plays. The villagers called the place Mem-da-pind, the lady’s village. Painters followed, then potters.',
    body: [
      'Andretta Pottery was started in 1983 by Mansimran “Mini” Singh and his wife Mary, and is known for its glazed slipware. The painter Sobha Singh lived here until he died in 1986, and a gallery keeps his work.',
      'It is small and quiet, and pairs well with Palampur, or with lunch at whichever tea estate you like the look of.',
    ],
    facts: [
      { label: 'Pottery', value: 'Ring before you go', note: 'Listings say ten to five. Its own website was down when we checked.' },
      { label: 'Gallery', value: 'Sobha Singh Art Gallery' },
      { label: 'One day a year', value: '29 October', note: 'Students perform at Norah Richards’s house.' },
    ],
    skipIf: 'you are not even slightly tempted by a mug.',
    season: 'All year.',
    photo: null,
    unsure: 'Whether the pottery takes walk-in visitors in winter.',
    sources: [
      { label: 'Live History India', href: 'https://www.livehistoryindia.com/story/places/andretta' },
      { label: 'Refuje', href: 'https://refuje.com/blog/palampur-travel-guide-tea-capital' },
    ],
  },
  {
    slug: 'palampur',
    name: 'Palampur',
    aka: ['Palampur tea gardens', 'Wah Tea Estate', 'Neugal', 'Saurabh Van Vihar'],
    tone: 'walk',
    lat: 32.10955,
    lon: 76.53595,
    altitude: 1262,
    km: 28,
    drive: 'About an hour',
    needs: 'day',
    line: 'Tea, properly explained, with the whole white wall of the Dhauladhar behind it.',
    opening: 'For a tea tour, come here. The co-operative factory in Bir stopped working years ago, though some websites will still sell you a ticket to it.',
    body: [
      'Wah Tea Estate, a few kilometres south of town, walks you through leaf, factory and cup in forty-five minutes. The co-operative factory in Palampur itself is still running, and if the staff agree you can usually watch for nothing. Leaf is picked from April to October; in winter the bushes are cut back flat and there is less to see.',
      'Saurabh Van Vihar, a park beside the Neugal stream, is named for Captain Saurabh Kalia, a local officer killed in the Kargil war of 1999.',
    ],
    facts: [
      { label: 'Tea tour', value: '₹300 a person', note: 'At Wah, hourly from ten to five, tasting included. December 2026 price.' },
      { label: 'The name', value: 'Palum, plenty of water' },
      { label: 'Best months', value: 'April to October', note: 'That is when there is leaf to see.' },
    ],
    skipIf: 'you take it black, from a sachet.',
    season: 'April to October for tea. Clear winter days for the mountains.',
    photo: 'dhauladharGold',
    site: 'https://hpkangra.nic.in/tourist-place/palampur-tea-garden/',
    sources: [
      { label: 'Kangra district', href: `${DISTRICT}palampur-tea-garden/` },
      { label: 'Saurabh Van Vihar', href: `${DISTRICT}saurabh-van-vihar/` },
    ],
  },
  {
    slug: 'barot-valley',
    name: 'Barot',
    aka: ['Barot valley', 'Uhl river', 'Shanan', 'Chhota Bhangal', 'trout'],
    tone: 'fly',
    lat: 32.03773,
    lon: 76.84521,
    altitude: 1810,
    km: 51,
    drive: 'At least two hours',
    needs: 'night',
    line: 'A cold river full of trout, and the end of a line that used to be hauled up by rope.',
    opening: 'It looks close on the map. It is over the ridge, so the road goes all the way round: fifty kilometres and two hours at the very least. Stay the night.',
    body: [
      'Barot was built in the 1920s and 30s to send the Uhl river through a tunnel to the Shanan power house at Joginder Nagar, which has been making electricity since 1932. The trolley line that carried the pipes up the mountain, winched on ropes, is mostly abandoned now, with the winches rusting among the weeds.',
      'What is left is a small, cool, green place with a river running through it. You can fish for trout with a licence, except from 1 November to the end of February, when the trout are busy.',
    ],
    facts: [
      { label: 'The usual road', value: '50 km, two hours plus', note: 'By Joginder Nagar and Ghatasani.' },
      { label: 'The high road', value: '38 km, three hours', note: 'Over Billing. Opened in March 2025, closed by snow, and rough. Ask a local driver.' },
      { label: 'Taxi there and back', value: 'About ₹2,800', note: 'Listed price, 2026.' },
      { label: 'Fishing', value: 'March to October', note: 'You need a licence.' },
    ],
    skipIf: 'you only have two days.',
    season: 'March to June and September to November.',
    photo: 'riverDeodar',
    unsure: 'Whether the high road is open to ordinary cars this season.',
    sources: [
      { label: 'The Tribune on the new road', href: 'https://www.tribuneindia.com/news/himachal/bir-barot-road-opens-will-boost-tourism-in-chhota-bhangal-valley/' },
      { label: 'The Tribune on Shanan', href: 'https://www.tribuneindia.com/news/himachal/shanan-power-house-from-engineering-marvel-to-crumbling-relic/' },
    ],
  },
  {
    slug: 'rajgundha',
    name: 'Rajgundha',
    aka: ['Raj Gundha', 'Rajgundha valley', 'Kukkargundha'],
    tone: 'walk',
    lat: 32.09109,
    lon: 76.76612,
    altitude: 2500,
    km: 25,
    drive: 'One and a half to two hours, on a rough track',
    needs: 'night',
    line: 'Potato terraces, silence and very little phone signal.',
    opening: 'The road here was first cut around 1960, after the Chief Minister of Punjab came to look. Then it fell apart for about sixty years, which may be why the place is still so quiet.',
    body: [
      'Vehicles came back around 2022. You can now ride over from Billing in the dry months, or walk it in four or five hours, which is still the better way to arrive. There are guesthouses, a hostel and camps among the potato terraces.',
      'In winter most families take their cattle down to Bir and the villages below it, and snow closes the track behind them.',
    ],
    facts: [
      { label: 'By track', value: 'April to November', note: 'Taxi, motorbike or jeep from Bir. Landslides can shut it in the monsoon.' },
      { label: 'On foot', value: '10.5 km from Billing', note: 'Over Chhina Pass.' },
      { label: 'Register', value: 'At the check post', note: 'Compulsory since November 2025.' },
    ],
    skipIf: 'you have a work call.',
    season: 'April to June and mid-September to November.',
    photo: null,
    sources: [
      { label: 'Kangra district', href: 'https://hpkangra.nic.in/?p=34403' },
      { label: 'Zostel', href: 'https://www.zostel.com/blog/guide-to-rajgundha-valley' },
    ],
  },
  {
    slug: 'kangra-fort',
    name: 'Kangra Fort',
    aka: ['Nagarkot', 'Kangra Qila', 'Brajeshwari temple', 'Kangra town'],
    tone: 'eat',
    lat: 32.08687,
    lon: 76.25446,
    altitude: 690,
    km: 65,
    drive: 'Two hours or more',
    needs: 'day',
    line: 'Raided in 1009, ruined in 1905, and still the best view in the lower valley.',
    opening: 'Mahmud of Ghazni robbed it in 1009. The Mughals took it. The British held it. What finished it was the earthquake on the morning of 4 April 1905.',
    body: [
      'It was the stronghold of the Katoch kings, on a spur between two rivers. You go up through one gate after another until there is nothing left but sky and very large broken stones.',
      'Allow an hour and a half, and shoes with some grip. It works well on the way to or from the airport, which is quite near.',
    ],
    facts: [
      { label: 'Tickets', value: 'Check at the gate', note: 'Published prices disagree. Carry photo ID.' },
      { label: 'Combine with', value: 'Kangra airport', note: 'Or the Brajeshwari temple in town.' },
    ],
    skipIf: 'it is noon in May.',
    season: 'October to March, or early on a spring morning.',
    photo: null,
    sources: [{ label: 'Kangra district', href: `${DISTRICT}kangra-fort/` }],
  },
  {
    slug: 'mcleodganj',
    name: 'McLeod Ganj',
    aka: ['McLeodganj', 'Dharamshala', 'Dharamsala', 'Tibet Museum', 'Norbulingka', 'Tsuglagkhang'],
    tone: 'pray',
    lat: 32.23527,
    lon: 76.32624,
    altitude: 1745,
    km: 69,
    drive: 'Two and a half to three hours',
    needs: 'night',
    line: 'The other Tibetan town: bigger, steeper, busier, with the Dalai Lama’s temple in it.',
    opening: 'The Tibetan administration in exile moved here in May 1960, and the world has been turning up ever since. If Bir is the village, this is the capital.',
    body: [
      'Dharamshala is the lower town and McLeod Ganj the upper; they are different places at different heights with a steep road between them. The Tibet Museum is in the Gangchen Kyishong complex between the two, not by the main temple where older guides put it.',
      'On the way, the Norbulingka Institute at Sidhpur trains people in thangka painting, woodcarving and metalwork, and you can watch them at it except on Sundays and second Saturdays.',
    ],
    facts: [
      { label: 'Tibet Museum', value: '9 to 5, shut 1 to 2', note: 'Closed on Saturdays and listed holidays.' },
      { label: 'Norbulingka', value: '59 km from Bir', note: 'Studios close on Sundays and second Saturdays.' },
      { label: 'By bus', value: 'Three to four hours', note: 'Usually with a change at Palampur or Baijnath.' },
    ],
    skipIf: 'you came to Bir to get away from traffic.',
    season: 'March to June and September to November.',
    photo: 'mcleodganjView',
    sources: [
      { label: 'The Tibet Museum', href: 'https://tibetmuseum.org/your-visit/' },
      { label: 'Norbulingka Institute', href: 'https://norbulingka.org/pages/establishments-norbulingka-institute' },
    ],
  },
  {
    slug: 'masroor',
    name: 'Masroor',
    aka: ['Masrur', 'Masroor rock-cut temples', 'Himalayan Ellora'],
    tone: 'stay',
    lat: 32.07275,
    lon: 76.13726,
    altitude: 750,
    km: 110,
    drive: 'About three hours each way',
    needs: 'day',
    line: 'An eighth-century temple carved out of one hill, from the top down, and never finished.',
    opening: 'Nobody built Masroor. They took one sandstone ridge and removed everything that was not a temple. Then, some time in the 700s, they stopped, and we do not know why.',
    body: [
      'It looks like a cluster of shrines and is really one design, reflected in a square pool cut in front of it. Local legend gives it to the Pandavas. Scholars give it to an unknown king with a great deal of ambition.',
      'Three hours each way is a lot. Go if you like stone, have a whole day, and can start early.',
    ],
    facts: [
      { label: 'From Bir', value: '100 to 113 km', note: 'Depending on the road. The district puts it 42 km from Dharamshala.' },
      { label: 'Tickets', value: 'Check at the gate', note: 'Published prices disagree.' },
    ],
    skipIf: 'you get carsick.',
    season: 'October to March.',
    photo: 'masroorDrone',
    film: 'masroor',
    sources: [{ label: 'Kangra district', href: `${DISTRICT}masroor-temple/` }],
  },
]

export function placeBySlug(slug: string | undefined): Place | undefined {
  return PLACES.find(place => place.slug === slug)
}
