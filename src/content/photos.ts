/**
 * Every photograph on the site, with the person who took it. Nothing here is generic mountain stock:
 * if a place cannot be confirmed from the photographer's own caption, the alt text does not claim it.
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

export interface UnsplashPhoto extends PhotoBase {
  source: 'unsplash'
  /** The part after "photo-" in an Unsplash image address. */
  ref: string
}

export type Photo = UnsplashPhoto

const unsplash = (
  ref: string,
  by: string,
  user: string,
  width: number,
  height: number,
  alt: string,
  tuning: PrintTuning = {},
): UnsplashPhoto => ({
  source: 'unsplash',
  ref,
  by,
  link: `https://unsplash.com/@${user}`,
  licence: 'Unsplash licence',
  width,
  height,
  alt,
  ...tuning,
})

export const PHOTOS = {
  tandemOverBir: unsplash('1620720970374-5b7e67e1e610', 'Arun Kashyap', 'himalayanghumantu0042', 3000, 2000, 'A tandem paraglider under an orange and blue wing, high above the green fields and rooftops of Bir.'),
  tandemRed: unsplash('1786620202145-2f03e44132e4', 'Bir Billing India', 'birbilling', 3000, 2000, "A tandem pair hanging under a red wing against a white sky at Bir Billing.", { channel: 'luma', level: 0.85 }),
  wingLeaning: unsplash('1786620202630-1b384723e761', 'Bir Billing India', 'birbilling', 3000, 2000, 'A pale blue tandem wing leaning into a turn against a white sky over Bir.', { level: 0.92, focus: '60% 40%' }),
  wingBanked: unsplash('1786620202170-769bb231570a', 'Bir Billing India', 'birbilling', 3000, 2000, 'A tandem wing on its side in a steep turn, with the pilot swung out level beside it.', { level: 0.95 }),
  wingRedBlue: unsplash('1786620201600-d35ca25585cf', 'Bir Billing India', 'birbilling', 3000, 2000, 'A red and blue tandem wing in a hazy sky, with a second glider far behind it.', { channel: 'red', level: 1 }),
  tandemDive: unsplash('1786620201995-11859a4b10d6', 'Bir Billing India', 'birbilling', 3000, 2000, "A green and yellow tandem wing banked steeply in a turn over Bir.", { channel: 'red', level: 1.35 }),
  tandemYellow: unsplash('1786620201267-ffcb869d3935', 'Bir Billing India', 'birbilling', 3000, 2000, "A yellow wing with sunlight on it and a dark storm sky behind, above the ridge at Billing.", { level: 1.5 }),
  threeWings: unsplash('1786620202158-0ad02e073561', 'Bir Billing India', 'birbilling', 3000, 2000, "Three paragliders in the air above the dark forested ridge at Billing.", { level: 1.3 }),
  wingAndRidge: unsplash('1769963608179-5f576be8a4f4', 'Bir Billing India', 'birbilling', 3000, 2000, "An orange wing turning in front of the forested front ridge above Bir.", { channel: 'blue', level: 0.95 }),
  wingOverForest: unsplash('1786620202233-46771c9f9a58', 'Bir Billing India', 'birbilling', 3000, 2000, "A green and blue tandem wing passing in front of the ridge line and its radio mast.", { level: 1.1 }),
  wingPortrait: unsplash('1786620201376-ef13275caa10', 'Bir Billing India', 'birbilling', 3000, 4500, "A blue and green wing low against the forested slope below Billing.", { level: 1.5 }),
  twoWings: unsplash('1786620201915-c2a07a25ec4b', 'Bir Billing India', 'birbilling', 3000, 2000, "Two paragliders, one much closer than the other, in a grey sky over Bir.", { level: 1.2 }),
  billingSign: unsplash('1702374018905-a89f8a133272', 'Mehul Kanzariya', 'mehul4795', 3000, 4000, "The blue Billing signpost in English and Hindi beside a windsock at the take-off.", { level: 1.1 }),
  billingDusk: unsplash('1702374134718-3f2a04c7e441', 'Mehul Kanzariya', 'mehul4795', 3000, 5336, "A single paraglider below the clouds at dusk, seen from the ridge at Billing."),
  landingGround: unsplash('1687693656699-44f0e8f2afbc', 'Aditi Bhatt', 'aditibhatt', 3000, 1686, "People sitting on the grass of an open field in the evening while a paraglider comes down in the distance."),
  monasteryFlags: unsplash('1683195167548-af4c3acf2a6b', 'Aadeep Rajput', 'cinesettlestudio', 3000, 4500, "Tall white and blue flags on poles in front of the tiered roof of Tsering Jong Monastery in Chaugan.", { level: 1.1 }),
  monasteryCorner: unsplash('1683195169345-c2038aec1e53', 'Aadeep Rajput', 'cinesettlestudio', 3000, 4500, "The painted porch and columns of Tsering Jong Monastery, Chaugan.", { level: 1.1 }),
  monasteryEaves: unsplash('1683195169273-538cbff2c9ca', 'Aadeep Rajput', 'cinesettlestudio', 3000, 2000, "Looking up at the painted eaves and balconies of Tsering Jong Monastery, Chaugan.", { level: 1.15 }),
  monasteryShrine: unsplash('1683195169167-32a682edd2cf', 'Aadeep Rajput', 'cinesettlestudio', 3000, 4500, "A small open pavilion with a gold roof at Tsering Jong Monastery, Chaugan.", { level: 1.1 }),
  monasteryMarigolds: unsplash('1683195169229-7384b71ec462', 'Aadeep Rajput', 'cinesettlestudio', 3000, 4500, "Marigolds and coloured flags in the garden of Tsering Jong Monastery, Chaugan.", { level: 1.1 }),
  monasteryTower: unsplash('1683195167657-358c09297f35', 'Aadeep Rajput', 'cinesettlestudio', 3000, 4500, "The three-tiered tower of Tsering Jong Monastery above its garden wall, Chaugan.", { level: 1.1 }),
  monasteryStatue: unsplash('1683195167483-f62e9e743105', 'Aadeep Rajput', 'cinesettlestudio', 3000, 4500, "A seated statue under a metal canopy in front of Tsering Jong Monastery, Chaugan.", { level: 1.1 }),
  maniStones: unsplash('1683195169308-b33264c479fa', 'Aadeep Rajput', 'cinesettlestudio', 3000, 2000, "Mani stones carved and painted with Tibetan letters, piled against a wall in Chaugan.", { level: 1.4 }),
  elderMonk: unsplash('1684939777038-436727c685d3', 'Aadeep Rajput', 'cinesettlestudio', 3000, 4500, "An older monk in maroon robes sitting on a monastery step in Chaugan."),
  footballKick: unsplash('1684939777037-6d39f2d93ecb', 'Aadeep Rajput', 'cinesettlestudio', 3000, 4500, "A boy in a white football kit kicking a ball in a monastery courtyard in Chaugan."),
  footballRun: unsplash('1684939777039-f1ea2961c282', 'Aadeep Rajput', 'cinesettlestudio', 3000, 4500, "A boy running at a football in a monastery courtyard in Chaugan."),
  monkOnStep: unsplash('1684939775298-ba9339af7d9e', 'Aadeep Rajput', 'cinesettlestudio', 3000, 4500, "A young monk sitting on a low step in the sun in Chaugan."),
  monkByWall: unsplash('1684939775800-42b3e550d83f', 'Aadeep Rajput', 'cinesettlestudio', 3000, 4500, "A young monk resting beside a large metal basin in Chaugan."),
  monkWalking: unsplash('1684939777280-73e42f47a667', 'Aadeep Rajput', 'cinesettlestudio', 3000, 4500, "A monk crossing the paved court between trimmed bushes at a monastery in Chaugan."),
  twoMonks: unsplash('1684939775344-f67d9528e904', 'Aadeep Rajput', 'cinesettlestudio', 3000, 4500, "Two monks in maroon standing on a terrace in Chaugan."),
  monasteryRoofFlags: unsplash('1769017714025-4e5572d3815f', 'Jack Sparrow', 'jack5parrow', 3000, 4500, "Prayer flags strung along the roof of a monastery in Bir under a deep blue sky.", { channel: 'blue', level: 1.35 }),
  monasteryFront: unsplash('1769017714007-ba86c1a4fbca', 'Jack Sparrow', 'jack5parrow', 3000, 2000, "The symmetrical red and gold front of a monastery in Bir with a dharma wheel on its roof.", { channel: 'blue', level: 1.35 }),
  monasteryCourt: unsplash('1769017715710-48fdb8d82fd5', 'Jack Sparrow', 'jack5parrow', 3000, 2500, "A monastery in Bir seen across its paved courtyard.", { channel: 'blue', level: 1.35 }),
  sherabling: unsplash('1706940056152-8e433e7a614a', 'Aryan Raghav', 'iamaryan_raghav', 3000, 5329, "The red and ochre corner tower of Palpung Sherabling Monastery.", { level: 1.1 }),
  dhauladhar: unsplash('1637896175022-7165f16fb523', 'Abhinav', 'fujiguy_', 3000, 1871, "The Dhauladhar range under fresh snow, with a dark forested ridge in front.", { channel: 'blue', level: 1 }),
  dhauladharForest: unsplash('1638207849715-47f02645474a', 'Kaustubh Raj', 'rajkaustubh32', 3000, 2250, "Forested valleys leading up to the snow line of the Dhauladhar.", { channel: 'blue', level: 1.2 }),
  dhauladharGold: unsplash('1627625335607-60187d590493', 'Naman Sood', 'pahadonkamauji', 3000, 4500, "A snow peak of the Dhauladhar seen between trees above a tea garden.", { channel: 'blue', level: 1.2 }),
  ridgeRock: unsplash('1654414885585-51e8c4ad9f7b', 'Shashank Verma', 'heyshashank', 3000, 2000, "A walker standing on a boulder and looking at the snow-streaked Dhauladhar.", { level: 1.1 }),
  goat: unsplash('1710432892437-26476c2faf45', 'Anisha Paul', '_nsh_pl_', 3000, 2250, "A long-haired black and white goat standing on a rock above a hazy valley.", { level: 1.2 }),
  mountainRoad: unsplash('1638160492527-0355ae34571f', 'Abhinav', 'fujiguy_', 3000, 4264, "A bend in a mountain road below forest and a snowy ridge in Kangra.", { level: 1.2 }),
  riverDeodar: unsplash('1611523658822-385aa008324c', 'Rohan Bhuri', 'rohanbhuri', 3000, 2250, "A clear river running over boulders between deodar trees in the hills of Himachal Pradesh.", { level: 1 }),
  noodleSoup: unsplash('1628410040883-c412c8d9a0f9', 'Paul', 'paul19977', 3000, 3750, "A bowl of noodle soup with plates of dumplings behind it.", { level: 1.1 }),
  glideAtSunset: unsplash('1669474643381-9c99377886ed', 'Rishabh Dharmani', 'rishabhdharmani', 3000, 2000, "A paraglider in silhouette against an orange evening sky and layered hills.", { level: 0.9 }),
} satisfies Record<string, Photo>

export type PhotoId = keyof typeof PHOTOS

/** The hero photograph at 36 by 24 pixels, shown blurred until the real one arrives. */
export const HERO_PREVIEW =
  'data:image/webp;base64,UklGRsAAAABXRUJQVlA4ILQAAADQBQCdASokABgAPuFepk2opSOiNVgMARAcCWQAnTmNvmAIJH4GbtRrzys9PvPi+veUWDb102AwAP6wfJHX6P2+I40kBloNQEmcpTCaSmjnERYfS0/QSUM+BbtPZGgtuucSZucoqNs7gY6wMlGCRtkRqwtZ/wMNmlc7Of4TtkN9JuiRRXhRhpLaQ1BhsRMSGPBIuaekRu8tfBgt2lWdHRjqnLAPJ3e9p62nqMqHFjqjT9SYAAA='

const WIDTHS = [480, 800, 1200, 1700, 2400] as const

export function photoUrl(photo: Photo, width: number): string {
  return `https://images.unsplash.com/photo-${photo.ref}?w=${width}&q=76&auto=format&fit=crop`
}

export function photoSrcSet(photo: Photo): string {
  return WIDTHS.map(w => `${photoUrl(photo, w)} ${w}w`).join(', ')
}
