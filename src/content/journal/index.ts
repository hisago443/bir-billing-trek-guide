import type { FlagId } from '@/cloth/emblems'
import type { PhotoId } from '@/content/photos'

/** The list of long reads. Each one's text lives in its own file next to this one, loaded on demand. */

export interface Article {
  slug: string
  title: string
  /** One sentence that would make you read it on a bus. */
  standfirst: string
  tone: FlagId
  photo: PhotoId
  minutes: number
}

export const ARTICLES: readonly Article[] = [
  {
    slug: 'the-cup',
    title: 'The monks who rented a television',
    standfirst: 'A lama made a feature film about football in a Bir monastery, with the monks playing the monks. It went to Cannes.',
    tone: 'pray',
    photo: 'footballKick',
    minutes: 6,
  },
  {
    slug: 'the-slow-train',
    title: 'The slowest way to Bir',
    standfirst: 'A railway from 1929, on rails 76 centimetres apart, that lost a bridge for almost four years and came back.',
    tone: 'walk',
    photo: 'riverDeodar',
    minutes: 6,
  },
  {
    slug: 'what-a-flag-is-for',
    title: 'What a flag is for',
    standfirst: 'It is not a wish, it is not decoration, and it is supposed to fall apart.',
    tone: 'fly',
    photo: 'monasteryRoofFlags',
    minutes: 5,
  },
  {
    slug: 'forty-three-pilots',
    title: 'Forty-three pilots and one meadow',
    standfirst: 'In 1982 somebody chose a hill to hang-glide from. Two years later there were pilots from thirteen countries on it.',
    tone: 'fly',
    photo: 'billingDusk',
    minutes: 7,
  },
  {
    slug: 'how-to-eat-a-dham',
    title: 'How to sit down to a dham',
    standfirst: 'Lunch for four hundred, on the floor, on leaves, cooked by men who started the night before.',
    tone: 'eat',
    photo: 'noodleSoup',
    minutes: 5,
  },
  {
    slug: 'the-year-the-tea-stopped',
    title: 'The year the tea stopped',
    standfirst: 'On 4 April 1905 the Kangra valley shook, and an industry left. The bushes stayed.',
    tone: 'stay',
    photo: 'dhauladharGold',
    minutes: 6,
  },
  {
    slug: 'over-thamsar',
    title: 'Over Thamsar with a thousand sheep',
    standfirst: 'Every summer the Gaddi shepherds walk their flocks across a pass nearly as high as Mont Blanc.',
    tone: 'walk',
    photo: 'goat',
    minutes: 7,
  },
  {
    slug: 'two-brothers-and-a-temple',
    title: 'Two brothers and a temple',
    standfirst: 'Baijnath has stood since 1204, and we know who paid for it, because they had it carved on the wall.',
    tone: 'stay',
    photo: 'ridgeRock',
    minutes: 5,
  },
]

export function articleBySlug(slug: string): Article | undefined {
  return ARTICLES.find(article => article.slug === slug)
}
