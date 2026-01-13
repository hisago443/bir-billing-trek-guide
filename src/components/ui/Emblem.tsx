import { emblemMarkup, type FlagId } from '@/cloth/emblems'

interface EmblemProps {
  id: FlagId
  /** Colour showing through the carved parts. Defaults to the current cloth. */
  cloth?: string
  className?: string
}

/** The woodblock mark for a section. Always decorative; the text next to it carries the meaning. */
export function Emblem({ id, cloth = 'rgb(var(--cloth))', className }: EmblemProps) {
  return (
    <svg
      viewBox="0 0 400 400"
      aria-hidden="true"
      className={className}
      // Static art from our own module, never user input.
      dangerouslySetInnerHTML={{ __html: emblemMarkup(id, 'currentColor', cloth) }}
    />
  )
}
