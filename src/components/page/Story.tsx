import type { ReactNode } from 'react'

interface StoryProps {
  body: readonly string[]
  /** What we could not settle. Said out loud, at the end of the text it belongs to. */
  unsure?: string
  /** Right-hand column on wide screens. */
  aside: ReactNode
  children?: ReactNode
}

/** The main text of a detail page, with its practical column beside it. */
export function Story({ body, unsure, aside, children }: StoryProps) {
  return (
    <div className="page-x grid gap-x-16 gap-y-12 py-section lg:grid-cols-12">
      <div className="lg:col-span-7">
        <div className="prose-bir max-w-[42rem]">
          {body.map(paragraph => (
            <p key={paragraph.slice(0, 40)}>{paragraph}</p>
          ))}
        </div>
        {unsure && (
          <p className="mt-8 max-w-[42rem] border-l-4 border-ink pl-5 leading-snug">
            <strong>What we are not sure of.</strong> {unsure}
          </p>
        )}
        {children}
      </div>
      <div className="space-y-8 lg:col-span-5">{aside}</div>
    </div>
  )
}

/** A short list with a heading, ruled like the rest of the site. */
export function Ticks({ title, items }: { title: string; items: readonly ReactNode[] }) {
  return (
    <section>
      <h2 className="text-sub">{title}</h2>
      <ul className="mt-3 border-b-2 border-ink">
        {items.map((item, i) => (
          <li key={i} className="border-t-2 border-ink pb-2 pt-2.5 leading-snug">
            {item}
          </li>
        ))}
      </ul>
    </section>
  )
}
