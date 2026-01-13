import type { FlagId } from '@/cloth/emblems'
import type { Source } from './sources'

/**
 * The year as it is actually lived around Bir. Several of these move with the moon, so every date
 * carries how sure we are of it.
 */

export type Certainty = 'fixed' | 'worked out' | 'ask first'

export interface Festival {
  id: string
  name: string
  /** 1 to 12, where it sits on the wheel of the year. */
  month: number
  /** As you would say it. */
  when: string
  /** ISO dates of the next one, when there is something definite to say. */
  next?: { from: string; to: string }
  certainty: Certainty
  where: string
  /** Address on this site, when the place has a page. */
  to?: string
  tone: FlagId
  line: string
  text: string
  sources: readonly Source[]
}

export const FESTIVALS_CHECKED = '2026-12-22'

const DISTRICT: Source = { label: 'Kangra district', href: 'https://hpkangra.nic.in/fair-and-festivals/' }
const CALENDAR: Source = { label: 'Tibetan calendar for 2027', href: 'https://zangli.org/en/2027/' }

export const FESTIVALS: readonly Festival[] = [
  {
    id: 'makar-sankranti',
    name: 'Butter for the goddess',
    month: 1,
    when: 'Mid-January, for seven days',
    certainty: 'worked out',
    where: 'Brajeshwari temple, Kangra town',
    tone: 'stay',
    line: 'Sculptures made of butter, in the coldest week of the year.',
    text: 'Makar Sankranti, when the sun turns north, brings a seven-day fair to the Brajeshwari temple in Kangra. The offering is butter, sculpted.',
    sources: [DISTRICT],
  },
  {
    id: 'sherabling-dances',
    name: 'The masked dances',
    month: 2,
    when: 'The two or three days before Losar',
    next: { from: '2027-02-04', to: '2027-02-06' },
    certainty: 'worked out',
    where: 'Palpung Sherabling',
    to: '/pray/palpung-sherabling',
    tone: 'pray',
    line: 'Robes on the first day, masks on the second. Arrive on New Year’s Day and you have missed it.',
    text: 'Cham is prayer, danced. Monks step out from behind a printed curtain into the courtyard, some of them as skeletons, and the old year is seen off. These dates come from the calendar, not from the monastery, so ask before you book a train.',
    sources: [{ label: 'Palpung', href: 'https://www.palpung.org/english/monastery/sherabling/utility/main_monastery/1f_5.asp' }, CALENDAR],
  },
  {
    id: 'losar',
    name: 'Losar',
    month: 2,
    when: 'Sunday 7 February 2027',
    next: { from: '2027-02-07', to: '2027-02-09' },
    certainty: 'fixed',
    where: 'All over the Tibetan Colony',
    tone: 'pray',
    line: 'New year, new flags, and a plate of fried khapse in every house.',
    text: 'Tibetan New Year in Bir is a family affair and quieter than in McLeod Ganj: prayers, juniper smoke, biscuits, and a fresh line of flags on every roof. Expect some shops and cafés to be shut. If you are offered something to eat, eat it.',
    sources: [CALENDAR, { label: 'The Moonshine', href: 'https://www.themoonshine.in/post/losar-in-bir-a-quiet-tibetan-new-year-rooted-in-prayer-and-community' }],
  },
  {
    id: 'shivaratri',
    name: 'Maha Shivaratri',
    month: 3,
    when: 'Saturday 6 March 2027, and the days around it',
    next: { from: '2027-03-06', to: '2027-03-06' },
    certainty: 'fixed',
    where: 'Baijnath temple',
    to: '/places/baijnath',
    tone: 'stay',
    line: 'The great night of Shiva, at a temple that has kept it since 1204.',
    text: 'Baijnath puts on a state fair for it; in 2026 it ran five days. Expect a queue, a crowd, music, and most of the valley. The programme for 2027 had not been announced when we checked.',
    sources: [{ label: 'The Tribune', href: 'https://www.tribuneindia.com/news/himachal/baijnath-gears-up-for-state-level-shivratri-festival-from-feb-15/' }, DISTRICT],
  },
  {
    id: 'tashi-jong-dances',
    name: 'The lama dances',
    month: 3,
    when: 'Around the last week of March',
    certainty: 'ask first',
    where: 'Tashi Jong',
    to: '/pray/tashi-jong',
    tone: 'pray',
    line: 'A whole week of sacred dance, seventeen kilometres down the road.',
    text: 'They came in the last week of March in the years we could check. 2027 has an extra month in the Tibetan calendar, which may move them, so ring first.',
    sources: [{ label: 'Taragarh Palace', href: 'https://taragarhpalace.com/tashijong-monastery-23-march-31-march-lama-dance/' }],
  },
  {
    id: 'saka-dawa',
    name: 'Saka Dawa',
    month: 6,
    when: 'Friday 18 June 2027',
    next: { from: '2027-06-18', to: '2027-06-18' },
    certainty: 'fixed',
    where: 'Every monastery',
    to: '/pray',
    tone: 'pray',
    line: 'The Buddha’s birth, awakening and passing, all on one full moon.',
    text: 'People walk the circuits all day, give generously, and mostly eat no meat. A good day to walk with them and a poor one to haggle.',
    sources: [CALENDAR],
  },
  {
    id: 'haryali',
    name: 'Haryali',
    month: 7,
    when: 'Mid-July',
    certainty: 'worked out',
    where: 'Village homes all over Kangra',
    tone: 'walk',
    line: 'Grain sown in a basket indoors, to ask for a kind monsoon.',
    text: 'Families sow a handful of grain in a basket and watch how it comes up. It happens at home, so you will hear about it more than see it.',
    sources: [DISTRICT],
  },
  {
    id: 'sair',
    name: 'Sair',
    month: 9,
    when: 'September or October',
    certainty: 'worked out',
    where: 'Villages across the valley',
    tone: 'walk',
    line: 'Thanks for surviving the rains.',
    text: 'The end of the monsoon, marked with the first of the harvest. The sky clears within a week or two and the wings come out again from 16 September.',
    sources: [DISTRICT],
  },
  {
    id: 'dussehra',
    name: 'The night nothing burns',
    month: 10,
    when: 'October',
    certainty: 'worked out',
    where: 'Baijnath',
    to: '/places/baijnath',
    tone: 'eat',
    line: 'Everywhere else burns the demon king. Baijnath will not.',
    text: 'On Dussehra most of north India sets fire to a giant Ravana. In Baijnath he is remembered as a great devotee of Shiva, so there is no effigy and no fire.',
    sources: [{ label: 'Outlook', href: 'https://www.outlookindia.com/national/no-dussehra-at-baijnaththe-town-known-as-abode-of-lord-shiva' }],
  },
  {
    id: 'norah-richards',
    name: 'Norah Richards’s birthday',
    month: 10,
    when: '29 October',
    certainty: 'worked out',
    where: 'Andretta',
    to: '/places/andretta',
    tone: 'fly',
    line: 'Students still perform at the mud house of an Irish actress.',
    text: 'She moved to Andretta in the 1920s and put on plays with the village. Theatre students still come and perform there on her birthday.',
    sources: [{ label: 'Live History India', href: 'https://www.livehistoryindia.com/story/places/andretta' }],
  },
]
