import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import type { FlagId } from '@/cloth/emblems'
import { sectionById } from '@/content/sections'
import './panels.css'

interface PanelProps {
  id: FlagId
  /** The sentence that says what is worth knowing about this flag. */
  lede: ReactNode
  /** Links under the lede. */
  actions: ReactNode
  /** Names the layout variant in panels.css. */
  children: ReactNode
}

/** One flag at full window size. On tall screens each slides over the last like cloth being stacked. */
export function Panel({ id, lede, actions, children }: PanelProps) {
  const section = sectionById(id)
  return (
    <article className={`panel panel-${id} tone-${id} cloth frayed hemmed`} aria-labelledby={`panel-${id}`}>
      <div className="panel-copy">
        <h2 id={`panel-${id}`} className="panel-word">
          <Link to={section.path} viewTransition className="rounded-sm">
            {section.verb}
            <span className="sr-only">: {section.plain}</span>
          </Link>
        </h2>
        <div className="panel-lede">{lede}</div>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">{actions}</div>
      </div>
      {children}
    </article>
  )
}
