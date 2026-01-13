import type { PhotoId } from './photos'

/** Short silent clips. The still doubles as the poster and carries the credit. */
interface FilmData {
  file: string
  still: PhotoId
  caption: string
}

export const FILMS = {
  landing: {
    file: 'landing.mp4',
    still: 'landingPilot',
    caption: 'What landing looks like when it goes well: a solo pilot comes down on the field at Bir.',
  },
  masroor: {
    file: 'masroor.mp4',
    still: 'masroorDrone',
    caption: 'Masroor from the air. The whole temple is one piece of hill.',
  },
} satisfies Record<string, FilmData>

export type FilmId = keyof typeof FILMS

export const filmUrl = (file: string) => `${import.meta.env.BASE_URL}film/${file}`
