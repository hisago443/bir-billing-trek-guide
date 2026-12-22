import { FILMS, filmUrl, type FilmId } from '@/content/films'
import { PHOTOS, photoUrl } from '@/content/photos'
import { PhotoCredit } from './Photo'

/** A silent clip that waits to be asked: nothing downloads until someone presses play. */
export function Film({ id, ratio, className }: { id: FilmId; ratio: number; className?: string }) {
  const { file, still, caption } = FILMS[id]
  return (
    <figure className={className}>
      <div className="edge-to-edge">
        <video
          className="block w-full bg-paper-deep object-cover"
          style={{ aspectRatio: ratio, objectPosition: PHOTOS[still].focus }}
          src={filmUrl(file)}
          poster={photoUrl(still, 960)}
          aria-label={PHOTOS[still].alt}
          controls
          muted
          loop
          playsInline
          preload="none"
        />
      </div>
      <figcaption className="mt-3 text-sm leading-snug">
        {caption} <PhotoCredit id={still} kind="Film" />
      </figcaption>
    </figure>
  )
}
