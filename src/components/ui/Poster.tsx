import type { ReactNode } from 'react'
import type { FlagId } from '@/cloth/emblems'
import { sectionById } from '@/content/sections'
import type { PhotoId } from '@/content/photos'
import { Print } from './Photo'
import './poster.css'

interface PosterProps {
  id: FlagId
  photo: PhotoId
  /** One or two sentences that say what this section is really about. */
  children: ReactNode
  /** Bottom right on wide screens: a key fact, a live reading, an action. */
  aside?: ReactNode
}

/** The top of each section: the flag you clicked, at full size. */
export function Poster({ id, photo, children, aside }: PosterProps) {
  const section = sectionById(id)
  return (
    <section className={section.tone} aria-labelledby={`${id}-title`}>
      <div className="poster-cloth cloth frayed hemmed" style={{ viewTransitionName: `flag-${id}` }}>
        <div className="poster-frame">
          <div className="poster-intro">{children}</div>
          <div className="poster-art">
            <Print id={photo} sizes="(min-width: 1024px) 60vw, 100vw" priority fill className="absolute inset-0" credit="none" />
          </div>
          <h1 id={`${id}-title`} className="poster-word">
            {section.verb}
            <span className="sr-only">: {section.plain}</span>
          </h1>
          {aside && <div className="poster-aside">{aside}</div>}
        </div>
      </div>
    </section>
  )
}
