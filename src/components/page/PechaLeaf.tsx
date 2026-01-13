import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { Photo } from '@/components/ui/Photo'
import type { Article } from '@/content/journal'
import './pecha.css'

/**
 * A journal article as one leaf of a pecha: the long, unbound pages Tibetan books are printed on.
 * Leaves lie in a loose pile, and the one you point at slides out.
 */
export function PechaLeaf({ article, index = 0 }: { article: Article; index?: number }) {
  return (
    <li className={`pecha tone-${article.tone}`} style={{ '--i': index } as CSSProperties}>
      <Link to={`/journal/${article.slug}`} viewTransition className="pecha-leaf">
        <Photo id={article.photo} sizes="12rem" fill credit="none" className="pecha-picture" />
        <span className="pecha-text">
          <span className="font-display text-[clamp(1.55rem,2.9vw,2.9rem)] font-extrabold leading-none">{article.title}</span>
          <span className="mt-2 block max-w-[44rem] leading-snug">{article.standfirst}</span>
        </span>
        <span className="pecha-margin narrow">{article.minutes} minutes</span>
      </Link>
    </li>
  )
}
