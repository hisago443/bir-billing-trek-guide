import type { ReactNode } from 'react'
import './ask.css'

export interface Question {
  ask: string
  answer: ReactNode
}

/** Questions people actually ask, folded shut. Native details elements, so they work without script. */
export function Ask({ items }: { items: readonly Question[] }) {
  return (
    <div className="border-b-2 border-current">
      {items.map(item => (
        <details key={item.ask} className="ask border-t-2 border-current">
          <summary className="ask-line">
            <h3 className="text-sub">{item.ask}</h3>
            <span aria-hidden="true" className="ask-mark" />
          </summary>
          <div className="max-w-measure space-y-3 pb-7 pr-10">{item.answer}</div>
        </details>
      ))}
    </div>
  )
}
