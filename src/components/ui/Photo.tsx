import clsx from 'clsx'
import { useState, type CSSProperties } from 'react'
import { PHOTOS, photoSrcSet, photoUrl, type Photo as PhotoData, type PhotoId } from '@/content/photos'
import { LOAD_FIRST } from './loadFirst'

const FALLBACK_WIDTH = 960

interface ImageProps {
  id: PhotoId
  /** How wide the picture will be drawn, in the usual `sizes` syntax. */
  sizes: string
  priority?: boolean
  /** Set when the same words are printed beside the picture, so they are not read out twice. */
  silent?: boolean
}

interface PhotoProps extends ImageProps {
  className?: string
  /** width / height. Defaults to the photo's own shape. */
  ratio?: number
  /** Fills whatever box it is put in instead of keeping a shape. */
  fill?: boolean
  /** Where the photographer's name goes. Use "none" only when the same photo is credited beside it. */
  credit?: 'over' | 'below' | 'none'
}

/** A caller that positions the figure itself must not have that undone by our own `relative`. */
const isPlaced = (className = '') => className.split(' ').includes('absolute')

function useImage({ id, sizes, priority, silent }: ImageProps) {
  const [failed, setFailed] = useState(false)
  const [shown, setShown] = useState(false)
  const photo: PhotoData = PHOTOS[id]
  const image = !failed && (
    <img
      ref={el => {
        if (el?.complete && el.naturalWidth > 0) setShown(true)
      }}
      src={photoUrl(id, FALLBACK_WIDTH)}
      srcSet={photoSrcSet(id)}
      sizes={sizes}
      width={photo.width}
      height={photo.height}
      alt={silent ? '' : photo.alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      onLoad={() => setShown(true)}
      onError={() => setFailed(true)}
      className={clsx('photo-in absolute inset-0 h-full w-full object-cover', shown && 'is-shown')}
      style={{ objectPosition: photo.focus }}
      {...(priority ? LOAD_FIRST : {})}
    />
  )
  return { photo, image, failed }
}

/** A photograph in full colour. */
export function Photo({ className, ratio, fill, credit = 'over', ...rest }: PhotoProps) {
  const { photo, image, failed } = useImage(rest)
  return (
    <figure className={clsx(!isPlaced(className) && 'relative', className)}>
      <div
        className={clsx('relative overflow-hidden bg-paper-deep', fill && 'h-full')}
        style={fill ? undefined : { aspectRatio: ratio ?? photo.width / photo.height }}
      >
        {image}
        {failed && <p className="absolute inset-0 grid place-items-center p-6 text-center text-sm">{photo.alt}</p>}
        {credit === 'over' && <PhotoCredit id={rest.id} className="absolute bottom-0 right-0 bg-ink/60 px-2 py-1.5 text-white" />}
      </div>
      {credit === 'below' && <PhotoCredit id={rest.id} className="mt-2 block text-ink-soft" />}
    </figure>
  )
}

/** The same photograph cut into a woodblock and printed in ink on the current cloth. */
export function Print({ className, ratio, fill, credit = 'over', ...rest }: PhotoProps) {
  const { photo, image } = useImage(rest)
  const box = { aspectRatio: fill ? undefined : (ratio ?? photo.width / photo.height), '--level': photo.level ?? 1 } as CSSProperties
  return (
    <figure className={clsx(!isPlaced(className) && 'relative', className)}>
      <div className={clsx('print', fill && 'h-full')} data-channel={photo.channel ?? 'luma'} style={box}>
        {image}
      </div>
      {credit === 'over' && <PhotoCredit id={rest.id} className="absolute bottom-0 right-0 bg-cloth px-2 py-1.5 text-ink" />}
      {credit === 'below' && <PhotoCredit id={rest.id} className="mt-2 block" />}
    </figure>
  )
}

export function PhotoCredit({ id, kind = 'Photo', className }: { id: PhotoId; kind?: 'Photo' | 'Film'; className?: string }) {
  const photo: PhotoData = PHOTOS[id]
  const link = { target: '_blank', rel: 'noreferrer', className: 'hover:underline' }
  return (
    <span className={clsx('narrow text-xs leading-none', className)}>
      <a href={photo.link} {...link}>
        {kind}: {photo.by}
      </a>
      {photo.licenceUrl && (
        <>
          {', '}
          <a href={photo.licenceUrl} {...link}>
            {photo.licence}
          </a>
        </>
      )}
    </span>
  )
}
