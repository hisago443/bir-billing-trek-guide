import type { PhotoId } from './photos'
import type { Source } from './sources'

/** Monasteries and institutes around Bir that a stranger may visit, and how each one likes it done. */

export interface Monastery {
  slug: string
  name: string
  /** Other names and spellings, so that search finds it. */
  aka: readonly string[]
  kind: 'monastery' | 'institute'
  /** Which living tradition it belongs to, in words a visitor can use. */
  school: string
  where: string
  lat: number
  lon: number
  altitude: number
  /** What sets it apart from the others, in one line. */
  line: string
  /** The working fact its page opens with. */
  opening: string
  body: readonly string[]
  /** Things worth looking for, that you would otherwise walk past. */
  look: readonly string[]
  visit: { hours: string; cost: string; goingIn: string; onFoot: string }
  photo: PhotoId | null
  site?: string
  unsure?: string
  sources: readonly Source[]
}

export const MONASTERIES_CHECKED = '2026-12-22'

const RELIEF_BIR: Source = { label: 'Central Tibetan Relief Committee', href: 'https://centraltibetanreliefcommittee.net/index.php/bir-dege/' }
const RELIEF_CHAUNTRA: Source = { label: 'Central Tibetan Relief Committee', href: 'https://centraltibetanreliefcommittee.net/index.php/chuantra/' }

export const MONASTERIES: readonly Monastery[] = [
  {
    slug: 'chokling',
    name: 'Chokling Monastery',
    aka: ['Pema Ewam Chögar Gyurme Ling', 'Chokling Gompa', 'Neten Chokling'],
    kind: 'monastery',
    school: 'Nyingma, the oldest of the main Tibetan schools',
    where: 'In the middle of the Tibetan Colony',
    lat: 32.037,
    lon: 76.71218,
    altitude: 1409,
    line: 'The one in the middle of everything, with a big white stupa people walk round every morning.',
    opening: 'Come early. Before the shops open, older people walk round the stupa here, clockwise, at the pace of a conversation. You can join in. Nobody will mind and nobody will make a fuss of you.',
    body: [
      'Its full name is Pema Ewam Chögar Gyurme Ling. The Third Neten Chokling built it after he and his people settled here, and died in a road accident in 1973. It is now the monastery of his reincarnation, the Fourth, who grew up to act in one film and direct another.',
      'That first film was The Cup, shot largely in and around these buildings in the late nineties with the monks playing themselves. If the courtyard looks familiar, that is why.',
    ],
    look: ['The morning circuit round the stupa, always clockwise', 'The courtyard from the film', 'Butter lamps, if any are lit'],
    visit: {
      hours: 'None are published. Mornings are the safest bet.',
      cost: 'Free. There is a donation box.',
      goingIn: 'Shoes off at the shrine hall. If there are prayers on, sit at the back.',
      onFoot: 'A minute from the colony’s taxi square, ten from the landing field.',
    },
    photo: 'monasteryFront',
    unsure: 'The photographer says only “a monastery in Bir” for this picture. We think it is Chokling and would like somebody local to tell us.',
    sources: [
      { label: 'Rigpa Wiki', href: 'https://www.rigpawiki.org/index.php?title=Pema_Ewam_Ch%C3%B6gar_Gyurme_Ling_Monastery' },
      RELIEF_CHAUNTRA,
    ],
  },
  {
    slug: 'palpung-sherabling',
    name: 'Palpung Sherabling',
    aka: ['Sherabling Monastery', 'Sherab Ling', 'Tai Situ monastery', 'Bhattu'],
    kind: 'monastery',
    school: 'Karma Kagyu',
    where: 'In pine forest at Upper Bhattu, about seven kilometres from the landing field by road',
    lat: 32.05167,
    lon: 76.68944,
    altitude: 1336,
    line: 'A small town of monks in a pine forest, with masked dances once a year.',
    opening: 'There are rooms for more than five hundred monks out here among the trees. If you arrive at prayer time you hear it before you see it: long horns, then drums.',
    body: [
      'In 1975 families from Derge and Nangchen who had ended up in Bir offered the Tai Situpa a piece of forest. He drew the plans himself. It is now his seat in India: three shrine halls, six smaller shrine rooms, and cabins in the trees for people on long retreats.',
      'In the main hall there is a very tall golden statue of Maitreya, the Buddha who has not come yet. And there are the dances. They fall just before Losar, over two days: the first in robes, the second in masks, with the dancers coming out from behind a printed yellow curtain into the courtyard.',
    ],
    look: ['Maitreya, seated as if about to stand up', 'Flags strung between the pines, not between the buildings', 'The tiny café, with cake and ginger, lemon and honey tea'],
    visit: {
      hours: 'None are published. Visitors report about nine to half past four.',
      cost: 'Free.',
      goingIn: 'Shoes off, shoulders and knees covered, phone silent. Ask before any photograph indoors.',
      onFoot: 'An hour to an hour and a half through fields and forest from the colony.',
    },
    photo: 'sherabling',
    site: 'https://www.palpung.org/english/monastery/sherabling/',
    unsure: 'Our dates for the 2027 dances, 4 to 6 February, are worked out from the calendar and not confirmed by the monastery.',
    sources: [{ label: 'Palpung', href: 'https://www.palpung.org/english/monastery/sherabling/' }, RELIEF_BIR],
  },
  {
    slug: 'deer-park',
    name: 'Deer Park Institute',
    aka: ['Deer Park', 'Deerpark'],
    kind: 'institute',
    school: 'Not a monastery, and open to every tradition',
    where: 'Chaugan, on the edge of the Tibetan Colony',
    lat: 32.03976,
    lon: 76.71498,
    altitude: 1447,
    line: 'A place to study: meditation, philosophy, Sanskrit, painting. Courses are free and need booking.',
    opening: 'A monastic college moved out in 2004. Two years later its empty classrooms became this: courses in Buddhist thought, classical Indian ideas, art and ecology, open to anybody who writes ahead.',
    body: [
      'It was founded by Dzongsar Khyentse Rinpoche, who also makes films under the name Khyentse Norbu. The teaching is free, with a donation asked for. Rooms go first to people on a course or a quiet retreat of their own, with a minimum stay of three to five nights.',
      'The campus is vegetarian and dry. It is a school in session, so you need permission to go into the halls, the shrine rooms and the kitchen.',
    ],
    look: ['The schedule, before you book anything else in Bir', 'The notice board at the office'],
    visit: {
      hours: 'Office hours. Write first.',
      cost: 'Courses are free, with a donation requested.',
      goingIn: 'Ask at the office. No alcohol, smoking or meat on the campus.',
      onFoot: 'Ten minutes uphill from the colony.',
    },
    photo: null,
    site: 'https://www.deerpark.in/',
    sources: [
      { label: 'Deer Park Institute', href: 'https://www.deerpark.in/history/' },
      { label: 'its FAQ', href: 'https://deerpark.in/faq/' },
    ],
  },
  {
    slug: 'nyingyang',
    name: 'Nyingyang Monastery',
    aka: ['Nyingmapa Buddhist Charitable Institute', 'Nyingma monastery', 'Rigo Tulku'],
    kind: 'monastery',
    school: 'Nyingma',
    where: 'On the main lane of the colony, towards Chaugan',
    lat: 32.03632,
    lon: 76.71545,
    altitude: 1419,
    line: 'Two hundred residents on the main lane, and far fewer visitors than its neighbour.',
    opening: 'You will walk past it on the way to breakfast. About two hundred people live and study behind that gate, and have since 1980.',
    body: [
      'Its formal name is the Nyingmapa Buddhist Charitable Institute, founded at Chaugan in 1980 under Rigo Tulku Rinpoche. It keeps to itself, which is most of its charm.',
      'If the gate is open, go in quietly, walk round clockwise, and leave the living quarters alone.',
    ],
    look: ['The change in noise when you step in from the lane'],
    visit: {
      hours: 'None are published.',
      cost: 'Free.',
      goingIn: 'If the gate is open. Ask anyone in robes.',
      onFoot: 'Three minutes from the colony’s taxi square.',
    },
    photo: null,
    sources: [RELIEF_BIR],
  },
  {
    slug: 'dirru',
    name: 'Pal Sakya Dirru',
    aka: ['Dirru Monastery', 'Sakya monastery', 'Dhirru'],
    kind: 'monastery',
    school: 'Sakya',
    where: 'At the top of the Tibetan Colony',
    lat: 32.03758,
    lon: 76.71519,
    altitude: 1431,
    line: 'The blue walls at the top of the colony.',
    opening: 'Look for the blue walls. This is the colony’s Sakya monastery, small, and registered here since 1982.',
    body: [
      'With Chokling, Nyingyang, Sherabling and a Drikung Kagyu monastery nearby, it means you can meet four living schools of Tibetan Buddhism in one slow day without needing a car for most of it.',
      'They differ in lineage and practice far more than in anything you will notice from the doorway. If you want to know how, ask somebody. Most monks enjoy a real question.',
    ],
    look: ['The colour of the walls against the snow line behind them'],
    visit: { hours: 'None are published.', cost: 'Free.', goingIn: 'Quietly, and shoes off for the hall.', onFoot: 'Five minutes uphill from Chokling.' },
    photo: null,
    sources: [RELIEF_BIR],
  },
  {
    slug: 'dzongsar',
    name: 'Dzongsar Institute, Chauntra',
    aka: ['Dzongsar Khyentse Chökyi Lodrö Institute', 'Dzongsar Shedra', 'DKCLI', 'Chauntra monastery'],
    kind: 'institute',
    school: 'Non-sectarian: it teaches monks from every school',
    where: 'Chauntra, just over the district line, about five kilometres from Chaugan',
    lat: 32.00628,
    lon: 76.73755,
    altitude: 1207,
    line: 'A university for monks, where the exam is an argument with clapping.',
    opening: 'Philosophy is examined out loud here. One monk sits, another stands over him, and every point lands with a stamp and a clap.',
    body: [
      'The institute began in Sikkim in 1982, moved to Bir a few years later and has taught from this campus since November 2004. About 530 people live here, from every school of Tibetan Buddhism.',
      'It is a working college. In the daytime you are normally welcome in the courtyard and the temple. Classrooms and living quarters are private, and on some days so is everything.',
    ],
    look: ['Debate in the courtyard, when classes are on', 'The size of the main temple, from the road'],
    visit: {
      hours: 'Daytime. They can turn visitors away on teaching days.',
      cost: 'Free.',
      goingIn: 'Courtyard and temple only, unless somebody asks you further.',
      onFoot: 'Take a taxi or a scooter: it is about five kilometres.',
    },
    photo: null,
    site: 'https://khyentsefoundation.org/kf-projects/dzongsar-khyentse-chokyi-lodro-institute/',
    unsure: 'The institute publishes no rules for visitors, so treat this as a guide and the person at the gate as the rule.',
    sources: [{ label: 'Khyentse Foundation', href: 'https://khyentsefoundation.org/kf-projects/dzongsar-khyentse-chokyi-lodro-institute/' }, RELIEF_BIR],
  },
  {
    slug: 'dharmalaya',
    name: 'Dharmalaya Institute',
    aka: ['Dharmalaya', 'Didi Contractor', 'mud house institute'],
    kind: 'institute',
    school: 'Not a monastery: a charity for sustainable living',
    where: 'Above Bir, near Ghornala village',
    lat: 32.05785,
    lon: 76.71164,
    altitude: 1610,
    line: 'Mud, bamboo and slate, built by hand to a design by Didi Contractor.',
    opening: 'The building is the lesson. It is made of earth from the site, to a design by Didi Contractor, who spent the second half of a long life showing Kangra how good its own houses were.',
    body: [
      'The institute teaches earth building, organic growing and quiet, usually in that order. Programmes run from a few days to a few weeks.',
      'It is not a place to turn up at. Visits are by appointment, on weekdays before lunch, and there is a free public tour every Wednesday.',
    ],
    look: ['Earth walls, up close', 'How much can be built without cement'],
    visit: {
      hours: '11:00 to 12:30, Monday to Friday, by appointment. Free public tour on Wednesdays.',
      cost: 'Wednesday is free. Private tours ask at least ₹500 as a donation.',
      goingIn: 'Write about a week ahead. Closed at weekends and on public holidays.',
      onFoot: 'About an hour uphill from the colony. Follow the directions they send you.',
    },
    photo: null,
    site: 'https://dharmalaya.in/about/visiting-dharmalaya-institute/',
    sources: [{ label: 'Dharmalaya Institute', href: 'https://dharmalaya.in/about/visiting-dharmalaya-institute/' }],
  },
  {
    slug: 'tashi-jong',
    name: 'Tashi Jong',
    aka: ['Khampagar Monastery', 'Tashijong', 'Khamtrul Rinpoche'],
    kind: 'monastery',
    school: 'Drukpa Kagyu',
    where: 'About 17 kilometres west, on the way to Palampur',
    lat: 32.07524,
    lon: 76.62539,
    altitude: 1035,
    line: 'A craft village and monastery whose oldest yogis have not cut their hair in decades.',
    opening: 'The senior yogis here are called togdens. They wear white, keep their matted hair wound on top of their heads, and have given most of their lives to practice.',
    body: [
      'Khampagar Monastery is headed by the Khamtrul Rinpoche and sits in a small settlement of its own off the Palampur road, so it combines well with a day in the tea gardens or at Andretta.',
      'Its sacred dances come in the second Tibetan month, in practice around the last week of March, and outsiders may watch.',
    ],
    look: ['White robes among the maroon', 'The dances, if you can be here at the end of March'],
    visit: {
      hours: 'None are published.',
      cost: 'Free.',
      goingIn: 'As anywhere: shoes off, clockwise, ask before photographs.',
      onFoot: 'Half an hour or so by taxi.',
    },
    photo: null,
    unsure: 'No dates for the 2027 dances have been announced, and 2027 has an extra second month in the Tibetan calendar. Ask the monastery.',
    sources: [
      { label: 'Phayul', href: 'https://www.phayul.com/2007/03/31/16126/' },
      { label: 'Taragarh Palace', href: 'https://taragarhpalace.com/tashijong-monastery-23-march-31-march-lama-dance/' },
    ],
  },
]

export function monasteryBySlug(slug: string | undefined): Monastery | undefined {
  return MONASTERIES.find(place => place.slug === slug)
}

/** Said once, here, so that every page asks the same things of people in the same words. */
export const MANNERS = [
  { do: 'Walk clockwise', why: 'Round stupas, mani walls and shrine halls. The holy thing stays on your right.' },
  { do: 'Shoes off', why: 'Before any shrine hall. Shoulders and knees covered.' },
  { do: 'Mind your feet', why: 'Do not point them at an altar, a teacher or an image. Tuck them under you.' },
  { do: 'Books stay up', why: 'Never on the floor, never under your bag, never stepped over.' },
  { do: 'Ask, then photograph', why: 'People first. Inside a shrine hall or during prayers, only if you are told you may.' },
  { do: 'Sit at the back', why: 'If prayers are on, come in quietly, sit down, and stay until there is a natural pause.' },
] as const
