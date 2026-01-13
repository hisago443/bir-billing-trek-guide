import type { PhotoId } from './photos'
import { TREK_BAN_LINE } from './notices'
import type { Source } from './sources'
import { WALK_SHAPES, type WalkShape } from './terrain/walkShapes'

/**
 * Nine walks, from an afternoon to a fortnight. Distances were measured on mapped trails and are often
 * shorter or longer than the ones that get copied from site to site; the text says so where it matters.
 */

export type Level = 1 | 2 | 3 | 4

/** How rough it is underfoot, which is a different question from how tired you will be. */
export const GROUND: Record<Level, string> = {
  1: 'Road or wide track',
  2: 'Rough path',
  3: 'Boulders and wet rock',
  4: 'Scree and snow',
}

export const LEGS: Record<Level, string> = {
  1: 'Easy',
  2: 'A proper walk',
  3: 'Steep and long',
  4: 'Day after day',
}

export interface WalkStop {
  km: number
  name: string
  altitude: number
}

export interface WalkStage {
  title: string
  km: number
  /** Walking time in words. */
  time: string
  sleep?: string
  text: string
}

export interface Walk {
  slug: string
  name: string
  /** Country like this. The caption says where it really is. */
  photo?: PhotoId
  /** Other spellings and names, so that search finds it. */
  aka: readonly string[]
  /** What sets it apart from the other eight, in one line. */
  line: string
  /** The working fact its page opens with. */
  opening: string
  body: readonly string[]
  from: string
  to: string
  /** One way, in kilometres. */
  km: number
  /** As people actually do it. */
  total: string
  time: string
  days: number
  top: number
  ground: Level
  legs: Level
  months: readonly number[]
  season: string
  stops: readonly WalkStop[]
  stages: readonly WalkStage[]
  /** What goes wrong here, most likely first. */
  careful: readonly string[]
  /** Registration, permits, fees in a normal season. */
  rules: string
  /** What is still a guess. */
  unsure?: string
  sources: readonly Source[]
}

export const WALKS_CHECKED = '2026-12-22'

const WAYWARD: Source = { label: 'Wayward Wayfarer', href: 'https://waywardwayfarer.com/trekking-in-bir-billing/' }
const LOCAL_ROADS: Source = { label: 'Travel Bir Billing', href: 'https://www.travelbirbilling.com/treks-bir-billing/' }
const DISTRICT_THAMSAR: Source = { label: 'Kangra district', href: 'https://hpkangra.nic.in/tourist-place/thamsar-pass-trek/' }
const CHECK_POSTS: Source = {
  label: 'The Tribune on check posts',
  href: 'https://www.tribuneindia.com/news/himachal/check-posts-set-up-at-10-entry-points-to-strengthen-safety-of-trekkers-in-kangra/',
}

const REGISTER = 'Everyone walking beyond Billing has to register at the Rajgundha check post. That has been compulsory since November 2025, and skipping it can bring legal trouble.'

export const WALKS: readonly Walk[] = [
  {
    slug: 'sherabling',
    name: 'Through the pines to Sherabling',
    photo: 'sherabling',
    aka: ['Palpung Sherabling walk', 'Bhattu', 'Bir to Sherabling'],
    line: 'Level lanes, then pine forest, then a monastery the size of a small town.',
    opening: 'The one to pick when the high paths are shut. It never goes above 1,440 metres, and there is ginger tea at the far end.',
    body: [
      'You leave the Tibetan Colony on almost level ground, cross fields and village lanes near Bhattu, drop into the pines and climb a little to finish. The monastery spreads over three south-facing ridges with flags strung between the trees, and if you arrive at prayer time you will hear the horns before you see the roof.',
      'Give it an hour to an hour and a half each way and two hours there. One hostel tells its guests not to walk it, probably because parts of the way are road with no footpath. Go early, or for the last hour of sun, and take a taxi home if the light is going.',
    ],
    from: 'Tibetan Colony',
    to: 'Palpung Sherabling',
    km: 4.3,
    total: '8.6 km there and back',
    time: 'Three hours of walking',
    days: 1,
    top: 1440,
    ground: 1,
    legs: 1,
    months: [1, 2, 3, 4, 5, 6, 9, 10, 11, 12],
    season: 'All year, apart from the wettest weeks of July and August.',
    stops: [
      { km: 0, name: 'Tibetan Colony', altitude: 1412 },
      { km: 2.8, name: 'Into the pines', altitude: 1343 },
      { km: 4.3, name: 'Sherabling', altitude: 1336 },
    ],
    stages: [
      { title: 'Out and back', km: 8.6, time: 'About three hours', text: 'Walk clockwise round the stupas and shrine halls when you get there, and ask before photographing anybody at prayer.' },
    ],
    careful: [
      'Several paths meet in the forest, so carry an offline map.',
      'It is dark under the trees well before it is dark outside them.',
      'Monkeys. They are interested in your bag, not in you.',
    ],
    rules: 'No permit, no fee, and well below the winter closure line.',
    sources: [
      { label: 'The Moonshine', href: 'https://www.themoonshine.in/post/palpung-sherabling-monastery-where-stillness-finds-you' },
      { label: 'goSTOPS', href: 'https://gostops.com/stay/Bir/itinerary/sherablingmonasterybir' },
    ],
  },
  {
    slug: 'gunehar-waterfall',
    name: 'The Gunehar waterfall',
    aka: ['Bangoru waterfall', 'Bangrou', 'Banghoru', 'Hidden waterfall'],
    line: 'Short, wet and more of a scramble than anyone tells you.',
    opening: 'Everybody calls this one easy. The last half kilometre is boulders in a stream bed, and some people finish it barefoot.',
    body: [
      'A lane from Gunehar climbs the side valley to a parking place where local women sell tea, momos and siddu. Past the last stall the path gets rough, then becomes the stream. The fall comes down in several steps at the end of it. Nobody has measured it properly, so ignore anyone who tells you how tall it is.',
      'From the parking place it is half an hour to an hour each way. From the Bir landing field on foot it is nearer two hours each way, and a nice two hours at that. Confident older children manage it. Toddlers and new trainers do not.',
    ],
    from: 'Gunehar village',
    to: 'Foot of the fall',
    km: 2.4,
    total: '4.9 km there and back',
    time: 'Two and a half hours, with time to sit',
    days: 1,
    top: 1750,
    ground: 3,
    legs: 1,
    months: [3, 4, 5, 6, 9, 10, 11],
    season: 'March to June, then mid-September to November. It is fullest in the monsoon, which is exactly when to leave it alone.',
    stops: [
      { km: 0, name: 'Gunehar', altitude: 1542 },
      { km: 1.6, name: 'End of the lane, and the stalls', altitude: 1659 },
      { km: 2.4, name: 'The fall', altitude: 1750 },
    ],
    stages: [
      { title: 'Up the stream', km: 4.9, time: 'Two and a half hours', text: 'Guides wait at the parking place. Two visitors, two years apart, both paid about ₹500 for a small group, there and back.' },
    ],
    careful: [
      'Wet boulders and smooth rock. A slip is the likeliest accident.',
      'The stream rises fast. Do not go during rain or just after it.',
      'No waymarks. One group took a wrong turn and ended up needing a rope.',
      'Leave swimming under the fall to somebody else.',
    ],
    rules: 'No permit or entry fee that we could find.',
    unsure: 'Two falls within a hundred metres of each other share four or five names between them. We treat them as one outing.',
    sources: [
      WAYWARD,
      { label: 'Local Guides Connect', href: 'https://www.localguidesconnect.com/t/hidden-trek-to-the-bangoru-waterfall/488345' },
      { label: 'Foodravel', href: 'https://www.foodravel.com/bangoru-waterfall-bir/' },
    ],
  },
  {
    slug: 'bir-to-billing',
    name: 'Bir to Billing, straight up',
    photo: 'billingSign',
    aka: ['jungle trail', 'Billing on foot', 'vertical kilometre'],
    line: 'A thousand metres of climb in five kilometres. Then you fly down, or your knees do.',
    opening: 'The road to Billing takes fourteen kilometres of bends. The path takes under three, and does not bother with bends.',
    body: [
      'The first couple of kilometres are village lanes up to the checkpost. Then a path leaves the road and goes directly up a spur through rhododendron forest, crossing the tarmac four times on the way so that you can reconsider. In March and April the trees are in flower.',
      'There is a race up it. The record for the forest section is just under forty-six minutes; most visitors want two and a half to four hours for the whole thing, and should carry all their own water. You come out on the open meadow with the wings laid out, which is a much better way to arrive than by taxi.',
    ],
    from: 'Landing field, Chaugan',
    to: 'Billing take-off',
    km: 5.1,
    total: '5.1 km up, about 10 if you also walk down',
    time: 'Two and a half to four hours up',
    days: 1,
    top: 2380,
    ground: 2,
    legs: 3,
    months: [3, 4, 5, 6, 9, 10, 11],
    season: 'March to June and mid-September to November. Snow can lie at the top from December to February.',
    stops: [
      { km: 0, name: 'Landing field', altitude: 1387 },
      { km: 2.2, name: 'Checkpost, and the forest path', altitude: 1571 },
      { km: 5.1, name: 'Billing', altitude: 2380 },
    ],
    stages: [
      { title: 'Lanes, then forest', km: 5.1, time: 'Two and a half to four hours', text: 'Ride down in a shared taxi, fly down with a pilot, or allow about two hours on foot and expect to feel it on the stairs tomorrow.' },
    ],
    careful: [
      'Loose rock under deep leaf litter, worse going down than up.',
      'Taxis and pilot jeeps take the bends briskly. Look before each crossing.',
      'No waymarks where the path meets the road again.',
      'Slippery after rain, and snowy earlier than you would think.',
    ],
    rules: 'No permit or registration. The top is just under the winter closure line.',
    sources: [
      { label: 'Fastest Known Time', href: 'https://fastestknowntime.com/route/bir-billing-india' },
      { label: 'ITRA race profile', href: 'https://itra.run/Races/RaceDetails/120932' },
      WAYWARD,
    ],
  },
  {
    slug: 'billing-to-rajgundha',
    name: 'Over Chhina Pass to Rajgundha',
    photo: 'dhauladharForest',
    aka: ['Rajgundha trek', 'Raj Gundha', 'Channa Pass', 'China Pass', 'Chaina Pass', 'Rajgundha valley'],
    line: 'An easy ridge walk to a potato village, on a road that jeeps also use.',
    opening: 'You may have read that Rajgundha can only be reached on foot. It has a road. You will be sharing it.',
    body: [
      'The track climbs gently along a wooded ridge to Chhina Pass, where a stall sells tea and noodles in season, then drops to a scatter of houses, potato terraces and guesthouses above the Uhl river. Somebody who lived here for months called it more of a walk than a trek, and that is fair.',
      'What you go for is the far end. The Kangra plain disappears behind you at the pass, the valley ahead has almost no phone signal, and the evening is very quiet. Stay two nights and use the day between for Palachak.',
    ],
    from: 'Billing',
    to: 'Rajgundha',
    km: 10.5,
    total: '21 km there and back over two days',
    time: 'Four to five hours each way',
    days: 2,
    top: 2750,
    ground: 1,
    legs: 2,
    months: [4, 5, 6, 9, 10, 11],
    season: 'April to June and mid-September to November. Snow normally shuts the track from December to March.',
    stops: [
      { km: 0, name: 'Billing', altitude: 2380 },
      { km: 6.7, name: 'Chhina Pass', altitude: 2732 },
      { km: 10.5, name: 'Rajgundha', altitude: 2497 },
    ],
    stages: [
      { title: 'Billing to Rajgundha', km: 10.5, time: 'Four to five hours', sleep: 'Rajgundha, 2,500 m: guesthouses, a hostel, camps', text: 'Nearly seven kilometres of gradual climb to the pass, tea if the stall is up, then four down to the village.' },
      { title: 'And back', km: 10.5, time: 'Four to five hours', text: 'It starts with 235 metres of climb. You can also ride out when the track is open, or carry on to Barot.' },
    ],
    careful: [
      'Cars, motorbikes and jeeps on blind bends. Dust in the dry months, mud in the wet ones.',
      'Landslides in the monsoon. Snow from December, and sometimes from early October.',
      'Do not count on a phone signal after Billing.',
      'Travelling alone, women especially: stay where there are other guests and independent reviews, and tell somebody your plan.',
    ],
    rules: REGISTER,
    sources: [
      { label: 'Kangra district', href: 'https://hpkangra.nic.in/?p=34403' },
      { label: 'Zostel', href: 'https://www.zostel.com/blog/guide-to-rajgundha-valley' },
      { label: 'Ultra Journeys', href: 'https://ultrajourneys.org/21-billing-chhina-pass-2727-rajgundha/' },
      CHECK_POSTS,
      WAYWARD,
    ],
  },
  {
    slug: 'hanumangarh',
    name: 'Hanumangarh ridge',
    photo: 'threeWings',
    aka: ['Hanuman Garh', 'Hanumangarh fort', 'Hanuman temple'],
    line: 'The nearest real summit, with a very small temple on it.',
    opening: 'The name means Hanuman’s fort. There is no fort. There is a ridge, a steep last pull and a view in every direction.',
    body: [
      'Follow the Rajgundha track to Chhina Pass, then leave it for a path that rolls up and down a wooded crest for two kilometres. The final six hundred metres climb more than two hundred, and then there is nothing left above you but the temple bell.',
      'One operator says three hours up and two down. Another says seven to eight hours for the day. Plan on the longer one, or have a taxi take you to the pass, which cuts the walk to about five kilometres there and back.',
    ],
    from: 'Billing',
    to: 'Hanumangarh top',
    km: 9.25,
    total: '18.5 km there and back',
    time: 'Seven to eight hours',
    days: 1,
    top: 3071,
    ground: 2,
    legs: 3,
    months: [4, 5, 6, 9, 10, 11],
    season: 'April to June and mid-September to November.',
    stops: [
      { km: 0, name: 'Billing', altitude: 2380 },
      { km: 6.7, name: 'Chhina Pass', altitude: 2732 },
      { km: 9.25, name: 'Hanumangarh', altitude: 3071 },
    ],
    stages: [
      { title: 'A long day out', km: 18.5, time: 'Seven to eight hours', text: 'Two to three hours to the pass, an hour and a half along the ridge and up, then home the same way. Start early.' },
    ],
    careful: [
      'The last stretch is properly steep.',
      'Hardly anywhere to find water on the ridge.',
      'Easy to lose the path in cloud or fresh snow.',
      'The operator who guides it will not camp up there, because of the animals.',
    ],
    rules: 'We found no permit for it. The path leaves the Rajgundha road before the check post, so ask at Billing whether to register.',
    sources: [LOCAL_ROADS, WAYWARD],
  },
  {
    slug: 'palachak',
    name: 'Rajgundha to the Palachak meadow',
    photo: 'goat',
    aka: ['Plachak', 'Palachak Lake', 'Palachak trek'],
    line: 'Oak forest, a river, vultures overhead. No lake, whatever you have read.',
    opening: 'There is no Palachak Lake. There is something nearly as good: a herders’ meadow beside the Uhl, with a shrine to the god of the valley.',
    body: [
      'A wide track leads to Kukkargundha, then a path rolls through oak above the river until the trees open out. In 2021 a couple lived there in a mud house from March to October and cooked for anybody who walked in before lunch. Do not count on that; do bring lunch.',
      'Griffon vultures and buzzards are regulars. So are flocks on the move, with guard dogs that take the job seriously. Stop, wait, and let the shepherd call them.',
    ],
    from: 'Rajgundha',
    to: 'Palachak meadow',
    km: 7.6,
    total: '15.2 km there and back',
    time: 'Six to seven hours, with lunch',
    days: 1,
    top: 2770,
    ground: 2,
    legs: 2,
    months: [4, 5, 6, 9, 10, 11],
    season: 'April to June and mid-September to early November.',
    stops: [
      { km: 0, name: 'Rajgundha', altitude: 2497 },
      { km: 1.9, name: 'Kukkargundha', altitude: 2527 },
      { km: 7.6, name: 'Palachak', altitude: 2682 },
    ],
    stages: [
      { title: 'A day from Rajgundha', km: 15.2, time: 'Six to seven hours', text: 'Three to four hours out and slightly less back. From Billing, put a night at Rajgundha on either side and call it three days.' },
    ],
    careful: [
      'Bridges on the upper Uhl have washed away in monsoon floods, most recently in 2023 and 2025.',
      'No village and no signal you can rely on after Kukkargundha.',
      'Shepherds’ dogs near flocks.',
      'Fresh snow is possible from early October.',
    ],
    rules: REGISTER,
    sources: [
      WAYWARD,
      { label: 'The Tribune', href: 'https://www.tribuneindia.com/news/himachal/bara-bhangal-valley-cut-off-following-bridge-collapse-514313' },
      CHECK_POSTS,
    ],
  },
  {
    slug: 'rajgundha-to-barot',
    name: 'Out the back door to Barot',
    photo: 'riverDeodar',
    aka: ['Bada Gran', 'Badagran', 'Baragaran', 'Bara Gram', 'Barot trek', 'Kukkargundha'],
    line: 'Two hours of forest and one bridge, then a bus to a trout river.',
    opening: 'The quiet way to leave Rajgundha: down through deodar to a bridge, up the other side, and out by a valley most visitors never see.',
    body: [
      'Only the first five kilometres are really a walk. The way drops from Kukkargundha to the Uhl, crosses it, and climbs to the vegetable terraces of Bada Gran, where the road from Barot runs out. From there most people take the bus or a taxi for the last seventeen kilometres.',
      'You can walk those too. It is nearly all downhill past Kothi Kohar, and it is a road.',
    ],
    from: 'Rajgundha',
    to: 'Barot',
    km: 21.7,
    total: '4.7 km on foot, then 17 by bus',
    time: 'Two hours to the road, six to seven for the lot',
    days: 1,
    top: 2530,
    ground: 2,
    legs: 2,
    months: [4, 5, 6, 9, 10, 11],
    season: 'April to June and mid-September to November. Snow closes the upper valley in midwinter.',
    stops: [
      { km: 0, name: 'Rajgundha', altitude: 2497 },
      { km: 2.3, name: 'Bridge over the Uhl', altitude: 2399 },
      { km: 4.7, name: 'Bada Gran, and the bus', altitude: 2409 },
      { km: 21.7, name: 'Barot', altitude: 1810 },
    ],
    stages: [
      { title: 'Rajgundha to Barot', km: 21.7, time: 'Two hours on foot, then a bus', sleep: 'Barot, 1,810 m', text: 'Barot back to Bir is about fifty kilometres by road, which takes two hours or a little more.' },
    ],
    careful: [
      'A steep, slippery drop to the river and a climb out again.',
      'Use the maintained bridge. An older metal one upstream is mapped as closed.',
      'The river is cold and fast. Do not wade it.',
    ],
    rules: REGISTER,
    unsure: 'Whether vehicles can cross between Rajgundha and Bada Gran depends on whom you ask. Ask on the day.',
    sources: [
      { label: 'Camp Oak View', href: 'https://www.campoakview.com/tours/safari-rajgundha-barot/' },
      { label: 'Zostel', href: 'https://www.zostel.com/blog/guide-to-rajgundha-valley' },
    ],
  },
  {
    slug: 'thamsar-pass',
    name: 'Thamsar Pass',
    photo: 'ridgeRock',
    aka: ['Thamsar trek', 'Thamsar lake', 'Panihartu', 'Panhartu', 'Jhodi'],
    line: 'Six days up a shepherds’ route to a lake and a gap in the sky.',
    opening: 'Not a longer version of the village walks. The night before the pass you sleep at 3,570 metres, and then you climb another thousand and a bit before lunch.',
    body: [
      'Two days of forest and river meadow lead to Jhodi. Above it the valley opens into boulders, grass and old snow. From the camp at Panihartu it is a long climb in the dark, past the herders’ huts at Bhedpal and a small lake at about 4,550 metres, to a notch in the Dhauladhar with more lakes on the other side. These are the lakes people hope to find at Palachak.',
      'Published heights for the pass run from 4,665 to 4,890 metres. Satellite data says about 4,720, so that is what our drawing uses. The district allows two to three hours from Panihartu to the top. We would plan on five or six.',
    ],
    from: 'Billing',
    to: 'Thamsar Pass',
    km: 32.1,
    total: '64 km there and back, 43 if you drive to Rajgundha',
    time: 'Six days',
    days: 6,
    top: 4720,
    ground: 4,
    legs: 4,
    months: [6, 9, 10],
    season: 'The second half of June if you accept snow, September for the driest trail. Heavy snow came in the first week of October in both 2025 and 2026.',
    stops: [
      { km: 0, name: 'Billing', altitude: 2380 },
      { km: 10.5, name: 'Rajgundha', altitude: 2497 },
      { km: 18.1, name: 'Palachak', altitude: 2682 },
      { km: 26.8, name: 'Panihartu', altitude: 3569 },
      { km: 32.1, name: 'Thamsar Pass', altitude: 4720 },
    ],
    stages: [
      { title: 'Billing to Rajgundha', km: 10.5, time: 'Four to five hours', sleep: 'Rajgundha, 2,500 m', text: 'On the jeep track over Chhina Pass, or drive it when it is open. Register at the check post.' },
      { title: 'Rajgundha to Palachak', km: 7.6, time: 'Three to four hours', sleep: 'Palachak, 2,680 m', text: 'Strong walkers go on another four kilometres to Jhodi at 3,050 metres, which is also kinder to your head later.' },
      { title: 'Palachak to Panihartu', km: 8.7, time: 'Five to seven hours', sleep: 'Panihartu, 3,570 m', text: 'Almost nine hundred metres of climb. If you came straight from Palachak, take an extra night here before the pass.' },
      { title: 'The pass, and back down', km: 10.4, time: 'Nine to eleven hours', sleep: 'Panihartu, 3,570 m', text: 'Leave before dawn. Climb 1,150 metres past Bhedpal and the lake. Turn round by late morning if cloud is building, however close it looks.' },
      { title: 'Panihartu to Rajgundha', km: 16.3, time: 'Six to seven hours', sleep: 'Rajgundha, 2,500 m', text: 'Mostly downhill, and suddenly there are trees.' },
      { title: 'Rajgundha to Billing', km: 10.5, time: 'Four to five hours', text: 'On foot, or in a vehicle if the track is open.' },
    ],
    careful: [
      'Altitude. Your sleeping height jumps by nearly nine hundred metres the night before the pass.',
      'Snowfields, loose scree and slippery slabs on the steep southern side.',
      'Bridges on the upper Uhl collapsed in June 2023 and again in August 2025.',
      'Sudden snow from early October.',
      'No phone network. In October 2026 five walkers went silent for days and a search was started. They were fine. Their families were not.',
    ],
    rules: `${REGISTER} The district also says forest or sanctuary entry permits are needed and that organisers usually arrange them. Ask the forest office before you go.`,
    sources: [
      DISTRICT_THAMSAR,
      { label: 'Ultra Journeys', href: 'https://ultrajourneys.org/22-rajgundha-thamsar-4748-bara-bangal/' },
      { label: 'Amar Ujala', href: 'https://www.amarujala.com/himachal-pradesh/dharamshala/five-trekkers-missing-bara-bangal-thamsar-pass-himachal-2026-10-08' },
      CHECK_POSTS,
    ],
  },
  {
    slug: 'bara-bhangal',
    name: 'Bara Bhangal, and out to Manali',
    photo: 'dhauladhar',
    aka: ['Bada Bhangal', 'Bara Bangal', 'Kalihani Pass', 'Kalihen', 'Bir to Manali trek'],
    line: 'Twelve days, two high passes and a village that spends half the year alone.',
    opening: 'Six hundred people are on the rolls at Bara Bhangal. In winter about twenty stay. The rest are down in Bir, and may well have served you tea.',
    body: [
      'After Thamsar the path falls 2,200 metres to two hamlets on the upper Ravi. There is a school, a dispensary and a forest rest house that keeps a record of every outside visitor. There is no road and no phone network. The village’s grain goes in by mule once a year. It also grows very good apples, which it eats itself, because there is no way to send them anywhere.',
      'The way on to Manali climbs back above 3,500 metres, stays there for four days and crosses Kalihani, which is higher than Thamsar. This is an expedition through somebody’s home. Take a local guide, a cook or a mule team, and spare days.',
    ],
    from: 'Billing',
    to: 'Riayara, above Manali',
    km: 97.4,
    total: '97 km through to the Manali side',
    time: 'Twelve days',
    days: 12,
    top: 4820,
    ground: 4,
    legs: 4,
    months: [6, 9],
    season: 'Late June or September. Two passes above 4,700 metres and no quick way back leave little room for luck.',
    stops: [
      { km: 0, name: 'Billing', altitude: 2380 },
      { km: 10.5, name: 'Rajgundha', altitude: 2497 },
      { km: 31.6, name: 'Thamsar Pass', altitude: 4720 },
      { km: 45.6, name: 'Bara Bhangal', altitude: 2505 },
      { km: 71, name: 'Devi ki Marhi', altitude: 3858 },
      { km: 79.5, name: 'Kalihani Pass', altitude: 4820 },
      { km: 97.4, name: 'Riayara', altitude: 2368 },
    ],
    stages: [
      { title: 'Billing to Rajgundha', km: 10.5, time: 'Four to five hours', sleep: 'Rajgundha, 2,500 m', text: 'The jeep track. Register at the check post.' },
      { title: 'Rajgundha to Jhodi', km: 11.8, time: 'Five to seven hours', sleep: 'Jhodi, 3,050 m', text: 'By Kukkargundha and Palachak.' },
      { title: 'Jhodi to Panihartu', km: 4.5, time: 'Three to four hours', sleep: 'Panihartu, 3,570 m', text: 'Short on purpose. Your body is catching up.' },
      { title: 'Over Thamsar to Marhu', km: 10.3, time: 'Ten to twelve hours', sleep: 'Marhu, about 4,020 m', text: 'Up 1,150 metres, over, and down past the northern lakes. The hardest day of the first half.' },
      { title: 'Marhu to Bara Bhangal', km: 8.5, time: 'About five hours', sleep: 'Bara Bhangal, 2,500 m', text: 'Fifteen hundred metres of steep descent to the forest rest house.' },
      { title: 'A day in the village', km: 0, time: 'None', sleep: 'Bara Bhangal, 2,500 m', text: 'Rest, buy what there is, and ask about snow on Kalihani before you commit to it.' },
      { title: 'Up to Sunni Thach', km: 8.3, time: 'Five to six hours', sleep: 'Sunni Thach, 3,500 m', text: 'A thousand metres back up. Camp names from here are the ones on the map; guides use others.' },
      { title: 'Sunni Thach to Lumba Padh', km: 9.7, time: 'Five to six hours', sleep: 'Lumba Padh, 3,530 m', text: 'Up and down between 3,290 and 3,880 metres.' },
      { title: 'Lumba Padh to Devi ki Marhi', km: 7.4, time: 'Four to six hours', sleep: 'Devi ki Marhi, 3,860 m', text: 'By way of Garhthala.' },
      { title: 'Over Kalihani', km: 11.9, time: 'Ten to twelve hours', sleep: 'Sanghor, about 3,960 m', text: 'Up 960 metres to 4,820 and down 860, often on snow.' },
      { title: 'Across the high meadows', km: 8.4, time: 'Five to six hours', sleep: 'Meadow camp, about 3,500 m', text: 'The Kullu side at last, and grass.' },
      { title: 'Down to Riayara', km: 6.2, time: 'Three to four hours', text: 'Nearly 1,200 metres of descent to a road, and a taxi to Manali.' },
    ],
    careful: [
      'Two high passes, with snow, scree and very long crossing days.',
      'Altitude sickness with days between you and a road.',
      'In August and September 2025 the route was cut and more than a hundred shepherds were stranded.',
      'The other way out, down the gorge towards Holi, is narrow, exposed and prone to landslips.',
      'No network. A day’s delay looks like a disappearance to people at home. Agree a date before which nobody worries.',
    ],
    rules: `${REGISTER} Permits for the sanctuary on the Thamsar side, and by one operator’s account from the Kullu side too. Sign the book at the rest house.`,
    unsure: 'Camp names and distances after Bara Bhangal are matched from the map and may differ from what your guide calls them.',
    sources: [
      { label: 'The Tribune, “Kangra’s remotest village”', href: 'https://www.tribuneindia.com/news/archive/society/in-kangra-s-remotest-village-828817' },
      { label: 'The Tribune on the stranded shepherds', href: 'https://www.tribuneindia.com/news/himachal/over-100-gaddi-shepherds-await-rescue-in-bara-bhangal' },
      { label: 'Bikat Adventures', href: 'https://www.bikatadventures.com/Home/Itinerary/bara-bhangal-trek' },
      DISTRICT_THAMSAR,
    ],
  },
]

export function walkBySlug(slug: string | undefined): Walk | undefined {
  return WALKS.find(walk => walk.slug === slug)
}

export function walkShape(walk: Walk): WalkShape {
  const shapes: Record<string, WalkShape> = WALK_SHAPES
  return shapes[walk.slug]
}

/** Does the winter order close this one? */
export const isAboveBanLine = (walk: Walk): boolean => walk.top >= TREK_BAN_LINE
