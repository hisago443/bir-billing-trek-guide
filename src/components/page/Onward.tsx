import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import type { FlagId } from '@/cloth/emblems'
import { Cord } from '@/components/ui/Cord'
import './onward.css'

export interface OnwardLink {
  to: string
  title: string
  hint: string
  tone: FlagId
}

interface OnwardProps {
  title?: string
  links: readonly OnwardLink[]
}

/** Where to go next: a few flags on a length of cord. Two to four links, last thing on a page. */
export function Onward({ title = 'Further along the line', links }: OnwardProps) {
  return (
    <nav aria-label={title} className="overflow-hidden pb-section pt-8">
      <h2 className="page-x mb-6 text-head">{title}</h2>
      <div className="onward" style={{ '--n': links.length } as CSSProperties}>
        <Cord sag={26} className="onward-cord" />
        <ul className="onward-flags">
          {links.map((link, i) => (
            <li key={link.to} className="sways" style={{ '--i': i } as CSSProperties}>
              <Link to={link.to} viewTransition className={`tone-${link.tone} onward-flag cloth frayed hemmed folds`}>
                <span className="font-display text-[clamp(1.6rem,2.6vw,2.6rem)] font-extrabold leading-[0.98]">{link.title}</span>
                <span className="narrow max-w-[22rem] leading-snug">{link.hint}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}
