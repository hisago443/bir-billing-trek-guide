/** The words on a Bir menu that nobody explains, and which of our cafés cook the thing. */

export type Kitchen = 'hill' | 'tibetan' | 'elsewhere'

export const KITCHENS: Record<Kitchen, string> = {
  hill: 'From these hills',
  tibetan: 'From Tibet',
  elsewhere: 'From further off',
}

export interface MenuWord {
  word: string
  kitchen: Kitchen
  means: string
  /** Slugs of cafés whose menus are known to have it. Not everyone who does. */
  at: readonly string[]
}

export const MENU_WORDS: readonly MenuWord[] = [
  { word: 'Siddu', kitchen: 'hill', means: 'A wheat bun, stuffed and steamed. The one to try first.', at: ['northern-cafe', 'ara-cafe', 'buransh'] },
  { word: 'Madra', kitchen: 'hill', means: 'Chickpeas or beans in a yoghurt gravy.', at: ['northern-cafe', 'ara-cafe'] },
  { word: 'Dham', kitchen: 'hill', means: 'The set feast of a hill wedding, served on leaf plates. Here it comes as one thali.', at: ['ara-cafe'] },
  { word: 'Babru', kitchen: 'hill', means: 'Fried bread stuffed with black gram.', at: ['ara-cafe', 'buransh'] },
  { word: 'Sepu badi', kitchen: 'hill', means: 'Lentil dumplings in spinach.', at: ['northern-cafe'] },
  { word: 'Buransh', kitchen: 'hill', means: 'Rhododendron. The petals are pressed into a sharp pink juice.', at: ['buransh'] },
  { word: 'Momos', kitchen: 'tibetan', means: 'Dumplings, steamed or fried. You will not have to look hard.', at: ['ram-bahadur', 'silver-linings', 'emaho'] },
  { word: 'Thukpa', kitchen: 'tibetan', means: 'Soup with long noodles.', at: ['ram-bahadur', 'emaho'] },
  { word: 'Thenthuk', kitchen: 'tibetan', means: 'Soup with flat noodles, pulled by hand and torn into the pot.', at: ['emaho'] },
  { word: 'Tingmo', kitchen: 'tibetan', means: 'Steamed bread, for mopping.', at: ['emaho', 'nyingma-restaurant'] },
  { word: 'Shabaley', kitchen: 'tibetan', means: 'A fried pie with meat in it.', at: ['emaho'] },
  { word: 'Shapta', kitchen: 'tibetan', means: 'Sliced meat, fried quickly.', at: ['nyingma-restaurant'] },
  { word: 'Laphing', kitchen: 'tibetan', means: 'Cold, slippery mung-bean noodles in chilli and vinegar.', at: ['ram-bahadur'] },
  { word: 'Ema datshi', kitchen: 'elsewhere', means: 'Bhutanese. Chillies stewed in cheese, with the chilli as the vegetable.', at: ['nyingma-restaurant'] },
  { word: 'Appe', kitchen: 'elsewhere', means: 'South Indian. Small round dumplings.', at: ['avvas'] },
  { word: 'Rasam', kitchen: 'elsewhere', means: 'South Indian. A hot, peppery broth.', at: ['avvas'] },
]
