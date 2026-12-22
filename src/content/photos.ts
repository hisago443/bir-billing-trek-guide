/**
 * Every photograph on the site, with the person who took it. Nothing here is generic mountain stock:
 * if a place cannot be confirmed from the photographer's own caption, the alt text does not claim it.
 */

/*
 * The files live in public/photos as <name>-<width>.webp, so the site does not lean on anyone else's
 * server. `link` and `licence` say where each one came from and what we owe for it.
 */

/** Which colour channel makes the cleanest woodblock. Blue turns a clear sky into bare cloth. */
export type InkChannel = 'luma' | 'red' | 'blue'

interface PrintTuning {
  channel?: InkChannel
  /** Above 1 leaves more cloth showing, below 1 lays down more ink. */
  level?: number
  /** CSS object-position for tight crops. */
  focus?: string
}

interface PhotoBase extends PrintTuning {
  alt: string
  by: string
  /** The photographer's page, or the file's own page on Commons. */
  link: string
  licence: string
  width: number
  height: number
}

export interface Photo extends PhotoBase {
  /** Where the licence text lives, for licences that ask to be linked. */
  licenceUrl?: string
}

const unsplash = (
  by: string,
  user: string,
  width: number,
  height: number,
  alt: string,
  tuning: PrintTuning = {},
): Photo => ({ by, link: `https://unsplash.com/@${user}`, licence: 'Unsplash licence', width, height, alt, ...tuning })

const pexels = (by: string, link: string, width: number, height: number, alt: string, tuning: PrintTuning = {}): Photo => ({
  by,
  link,
  licence: 'Pexels licence',
  width,
  height,
  alt,
  ...tuning,
})

/** A Creative Commons Attribution 2.0 photograph from Wikimedia Commons, which asks for the licence to be linked. */
const commons = (by: string, file: string, width: number, height: number, alt: string, tuning: PrintTuning = {}): Photo => ({
  by,
  link: `https://commons.wikimedia.org/wiki/File:${file}`,
  licence: 'CC BY 2.0',
  licenceUrl: 'https://creativecommons.org/licenses/by/2.0/',
  width,
  height,
  alt,
  ...tuning,
})

const KARKII = 'https://www.pexels.com/@itskarkii/'

export const PHOTOS = {
  tandemOverBir: unsplash('Arun Kashyap', 'himalayanghumantu0042', 3840, 2560, 'A tandem paraglider under an orange and blue wing, high above the green fields and rooftops of Bir.'),
  tandemRed: unsplash('Bir Billing India', 'birbilling', 3840, 2560, "A tandem pair hanging under a red wing against a white sky at Bir Billing.", { channel: 'luma', level: 0.85 }),
  wingLeaning: unsplash('Bir Billing India', 'birbilling', 3840, 2560, 'A pale blue tandem wing leaning into a turn against a white sky over Bir.', { level: 0.92, focus: '60% 40%' }),
  wingBanked: unsplash('Bir Billing India', 'birbilling', 3840, 2560, 'A tandem wing on its side in a steep turn, with the pilot swung out level beside it.', { level: 0.95 }),
  wingRedBlue: unsplash('Bir Billing India', 'birbilling', 2784, 1856, 'A red and blue tandem wing in a hazy sky, with a second glider far behind it.', { channel: 'red', level: 1 }),
  tandemDive: unsplash('Bir Billing India', 'birbilling', 3840, 2560, "A green and yellow tandem wing banked steeply in a turn over Bir.", { channel: 'red', level: 1.35 }),
  tandemYellow: unsplash('Bir Billing India', 'birbilling', 2784, 1856, "A yellow wing with sunlight on it and a dark storm sky behind, above the ridge at Billing.", { level: 1.5 }),
  threeWings: unsplash('Bir Billing India', 'birbilling', 2784, 1856, "Three paragliders in the air above the dark forested ridge at Billing.", { level: 1.3 }),
  wingAndRidge: unsplash('Bir Billing India', 'birbilling', 3840, 2560, "An orange wing turning in front of the forested front ridge above Bir.", { channel: 'blue', level: 0.95 }),
  wingOverForest: unsplash('Bir Billing India', 'birbilling', 3840, 2560, "A green and blue tandem wing passing in front of the ridge line and its radio mast.", { level: 1.1 }),
  wingPortrait: unsplash('Bir Billing India', 'birbilling', 1856, 2784, "A blue and green wing low against the forested slope below Billing.", { level: 1.5 }),
  twoWings: unsplash('Bir Billing India', 'birbilling', 2784, 1856, "Two paragliders, one much closer than the other, in a grey sky over Bir.", { level: 1.2 }),
  billingSign: unsplash('Mehul Kanzariya', 'mehul4795', 3024, 4032, "The blue Billing signpost in English and Hindi beside a windsock at the take-off.", { level: 1.1 }),
  billingDusk: unsplash('Mehul Kanzariya', 'mehul4795', 2160, 3840, "A single paraglider below the clouds at dusk, seen from the ridge at Billing."),
  landingGround: unsplash('Aditi Bhatt', 'aditibhatt', 3840, 2160, "People sitting on the grass of an open field in the evening while a paraglider comes down in the distance."),
  monasteryFlags: unsplash('Aadeep Rajput', 'cinesettlestudio', 3840, 5760, "Tall white and blue flags on poles in front of the tiered roof of Tsering Jong Monastery in Chaugan.", { level: 1.1 }),
  monasteryCorner: unsplash('Aadeep Rajput', 'cinesettlestudio', 3840, 5760, "The painted porch and columns of Tsering Jong Monastery, Chaugan.", { level: 1.1 }),
  monasteryEaves: unsplash('Aadeep Rajput', 'cinesettlestudio', 3840, 2560, "Looking up at the painted eaves and balconies of Tsering Jong Monastery, Chaugan.", { level: 1.15 }),
  monasteryShrine: unsplash('Aadeep Rajput', 'cinesettlestudio', 3840, 5760, "A small open pavilion with a gold roof at Tsering Jong Monastery, Chaugan.", { level: 1.1 }),
  monasteryMarigolds: unsplash('Aadeep Rajput', 'cinesettlestudio', 3840, 5760, "Marigolds and coloured flags in the garden of Tsering Jong Monastery, Chaugan.", { level: 1.1 }),
  monasteryTower: unsplash('Aadeep Rajput', 'cinesettlestudio', 3840, 5760, "The three-tiered tower of Tsering Jong Monastery above its garden wall, Chaugan.", { level: 1.1 }),
  monasteryStatue: unsplash('Aadeep Rajput', 'cinesettlestudio', 3840, 5760, "A seated statue under a metal canopy in front of Tsering Jong Monastery, Chaugan.", { level: 1.1 }),
  maniStones: unsplash('Aadeep Rajput', 'cinesettlestudio', 3840, 2560, "Mani stones carved and painted with Tibetan letters, piled against a wall in Chaugan.", { level: 1.4 }),
  elderMonk: unsplash('Aadeep Rajput', 'cinesettlestudio', 3840, 5760, "An older monk in maroon robes sitting on a monastery step in Chaugan.", { focus: '50% 22%' }),
  footballKick: unsplash('Aadeep Rajput', 'cinesettlestudio', 3840, 5760, "A boy in a white football kit kicking a ball in a monastery courtyard in Chaugan."),
  footballRun: unsplash('Aadeep Rajput', 'cinesettlestudio', 3840, 5760, "A boy running at a football in a monastery courtyard in Chaugan."),
  monkOnStep: unsplash('Aadeep Rajput', 'cinesettlestudio', 3840, 5760, "A young monk sitting on a low step in the sun in Chaugan."),
  monkByWall: unsplash('Aadeep Rajput', 'cinesettlestudio', 3840, 5760, "A young monk resting beside a large metal basin in Chaugan."),
  monkWalking: unsplash('Aadeep Rajput', 'cinesettlestudio', 3840, 5760, "A monk crossing the paved court between trimmed bushes at a monastery in Chaugan."),
  twoMonks: unsplash('Aadeep Rajput', 'cinesettlestudio', 3840, 5760, "Two monks in maroon standing on a terrace in Chaugan.", { focus: '50% 30%' }),
  monasteryRoofFlags: unsplash('Jack Sparrow', 'jack5parrow', 3840, 5760, "Prayer flags strung along the roof of a monastery in Bir under a deep blue sky.", { channel: 'blue', level: 1.35 }),
  monasteryFront: unsplash('Jack Sparrow', 'jack5parrow', 3840, 2560, "The symmetrical red and gold front of a monastery in Bir with a dharma wheel on its roof.", { channel: 'blue', level: 1.35 }),
  monasteryCourt: unsplash('Jack Sparrow', 'jack5parrow', 3840, 3203, "A monastery in Bir seen across its paved courtyard.", { channel: 'blue', level: 1.35 }),
  sherabling: unsplash('Aryan Raghav', 'iamaryan_raghav', 2122, 3769, "The red and ochre corner tower of Palpung Sherabling Monastery.", { level: 1.1 }),
  dhauladhar: unsplash('Abhinav', 'fujiguy_', 3840, 2398, "The Dhauladhar range under fresh snow, with a dark forested ridge in front.", { channel: 'blue', level: 1 }),
  dhauladharForest: unsplash('Kaustubh Raj', 'rajkaustubh32', 3840, 2880, "Forested valleys leading up to the snow line of the Dhauladhar.", { channel: 'blue', level: 1.2 }),
  dhauladharGold: unsplash('Naman Sood', 'pahadonkamauji', 3840, 5760, "A snow peak of the Dhauladhar seen between trees above a tea garden.", { channel: 'blue', level: 1.2 }),
  ridgeRock: unsplash('Shashank Verma', 'heyshashank', 3840, 2560, "A walker standing on a boulder and looking at the snow-streaked Dhauladhar.", { level: 1.1 }),
  goat: unsplash('Anisha Paul', '_nsh_pl_', 3840, 2880, "A long-haired black and white goat standing on a rock above a hazy valley.", { level: 1.2 }),
  mountainRoad: unsplash('Abhinav', 'fujiguy_', 3840, 5461, "A bend in a mountain road below forest and a snowy ridge in Kangra.", { level: 1.2 }),
  riverDeodar: unsplash('Rohan Bhuri', 'rohanbhuri', 3840, 2880, "A clear river running over boulders between deodar trees in the hills of Himachal Pradesh.", { level: 1 }),
  noodleSoup: unsplash('Paul', 'paul19977', 3840, 4800, "A bowl of noodle soup with plates of dumplings behind it.", { level: 1.1 }),
  glideAtSunset: unsplash('Rishabh Dharmani', 'rishabhdharmani', 3840, 2563, "A paraglider in silhouette against an orange evening sky and layered hills.", { level: 0.9 }),
  pilotOverRidge: pexels('itskarkii', KARKII, 4176, 2784, 'A solo pilot in sunglasses coming in to land, arms out, with a wooded ridge below.'),
  pilotLanding: pexels('itskarkii', KARKII, 2784, 4176, 'A solo pilot a few feet above the landing field at Bir, with cottages and tents behind.', { focus: '50% 30%' }),
  pilotDown: pexels('itskarkii', KARKII, 2784, 4176, 'A solo pilot sitting down on the dry grass of the landing field at Bir, lines still taut.', { focus: '50% 60%' }),
  landingPilot: pexels('itskarkii', KARKII, 1080, 1920, 'A solo pilot coming down towards the landing field at Bir, arms up, with a wooded ridge below.'),
  masroorDrone: pexels('Pexels', 'https://www.pexels.com/video/drone-footage-of-masroor-temple-in-india-3906287/', 1280, 720, 'The rock-cut temple at Masroor from the air, with fields and a wooded hill behind it.', { focus: '50% 60%' }),
  baijnathTemple: commons('Mario Micklisch', '9th_century_Baijnath_Temple_Himachal_Pradesh_India.jpg', 1280, 851, 'The carved stone tower of the Shiva temple at Baijnath against a clear blue sky, with a visitor in a white shawl below it.', { focus: '50% 70%' }),
  mcleodganjView: commons('E. B.', 'View_over_McLeod_Ganj,_Himachal_Pradesh.jpg', 1280, 851, 'Houses scattered among pine forest at McLeod Ganj, with a rocky peak showing through the cloud above.'),
  birFromAbove: commons('Fredi Bach', 'An_aerial_view_of_Bir,_Kangra_valley_sights_nature_culture_Himachal_Pradesh_India_2015.jpg', 1280, 719, 'Terraced fields, tin roofs and lanes at Bir, seen from a paraglider in April 2015.'),
} satisfies Record<string, Photo>

export type PhotoId = keyof typeof PHOTOS

/** The hero photograph at 36 by 24 pixels, shown blurred until the real one arrives. */
export const HERO_PREVIEW =
  'data:image/webp;base64,UklGRsAAAABXRUJQVlA4ILQAAADQBQCdASokABgAPuFepk2opSOiNVgMARAcCWQAnTmNvmAIJH4GbtRrzys9PvPi+veUWDb102AwAP6wfJHX6P2+I40kBloNQEmcpTCaSmjnERYfS0/QSUM+BbtPZGgtuucSZucoqNs7gY6wMlGCRtkRqwtZ/wMNmlc7Of4TtkN9JuiRRXhRhpLaQ1BhsRMSGPBIuaekRu8tfBgt2lWdHRjqnLAPJ3e9p62nqMqHFjqjT9SYAAA='

const WIDTHS = [480, 960, 1600, 2560] as const

/** Only the hero photograph is ever drawn wide enough to need the full 4K. */
const HERO_WIDTH = 3840

type PhotoWidth = (typeof WIDTHS)[number] | typeof HERO_WIDTH

export function photoUrl(id: PhotoId, width: PhotoWidth): string {
  return `${import.meta.env.BASE_URL}photos/${id}-${width}.webp`
}

/** Stops at the original's own width: a file named wider than that is no sharper. */
export function photoSrcSet(id: PhotoId): string {
  const full = PHOTOS[id].width
  const widths: PhotoWidth[] = WIDTHS.filter((w, i) => i === 0 || WIDTHS[i - 1] < full)
  if (id === 'tandemOverBir') widths.push(HERO_WIDTH)
  return widths.map(w => `${photoUrl(id, w)} ${Math.min(w, full)}w`).join(', ')
}
