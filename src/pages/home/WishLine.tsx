import clsx from 'clsx'
import { useState, type CSSProperties, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import type { FlagId } from '@/cloth/emblems'
import { ActionButton } from '@/components/ui/Action'
import { Cord } from '@/components/ui/Cord'
import { Emblem } from '@/components/ui/Emblem'
import { SECTIONS } from '@/content/sections'
import { WISH_LIMIT, wishPath } from '@/lib/wish'
import './wish-line.css'

const EXAMPLE = 'Dry socks and a north wind'

/** Pick a cloth, write on it, and carry it over to the page where it hangs in the real wind. */
export function WishLine() {
  const [cloth, setCloth] = useState<FlagId>('eat')
  const [wish, setWish] = useState('')
  const navigate = useNavigate()

  const hang = (event: FormEvent) => {
    event.preventDefault()
    navigate(wishPath(wish.trim() || EXAMPLE, cloth), { viewTransition: true })
  }

  return (
    <section aria-labelledby="wish-line" className="overflow-hidden pb-section pt-section">
      <div className="page-x grid gap-x-12 gap-y-5 lg:grid-cols-12">
        <h2 id="wish-line" className="text-title lg:col-span-7">
          Leave a few words here. The wind reads them until they fade.
        </h2>
        <p className="max-w-measure text-lede leading-snug lg:col-span-5 lg:pt-2">
          You do not have to be Buddhist to hang a flag. You are only asked to wish well to more people than yourself.
        </p>
      </div>

      <div className="wish-line">
        <Cord sag={30} className="absolute inset-x-0 top-0 z-[1]" />
        <ul className="wish-flags">
          {SECTIONS.map((section, i) => {
            const picked = section.id === cloth
            return (
              <li key={section.id} className="sways" style={{ '--i': i } as CSSProperties}>
                <button
                  type="button"
                  aria-pressed={picked}
                  aria-label={`Write on the ${section.colour} flag`}
                  onClick={() => setCloth(section.id)}
                  className={clsx(section.tone, 'wish-flag cloth frayed hemmed folds')}
                >
                  {picked ? <span className="wish-words">{wish || EXAMPLE}</span> : <Emblem id={section.id} className="w-3/5" />}
                </button>
              </li>
            )
          })}
        </ul>
      </div>

      <form onSubmit={hang} className="page-x mt-10 flex flex-col gap-3 sm:flex-row sm:items-end">
        <label className="grid flex-1 gap-2">
          <span className="label">Your words</span>
          <input
            value={wish}
            onChange={event => setWish(event.target.value)}
            maxLength={WISH_LIMIT}
            placeholder={EXAMPLE}
            autoComplete="off"
            className="wish-input"
          />
        </label>
        <ActionButton type="submit" className="sm:mb-1">
          Hang it
        </ActionButton>
      </form>
    </section>
  )
}
