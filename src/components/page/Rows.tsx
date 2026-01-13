import clsx from 'clsx'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import type { FlagId } from '@/cloth/emblems'
import './rows.css'

/** A list of places or pages as wide rows. The section's cloth unrolls behind the one you point at. */
export function Rows({ children, className }: { children: ReactNode; className?: string }) {
  return <ul className={clsx('border-b-2 border-current', className)}>{children}</ul>
}

interface RowProps {
  to: string
  title: ReactNode
  /** The one line that tells this place apart from its neighbours. */
  line?: ReactNode
  /** Condensed facts at the right: height, hours, days. */
  data?: ReactNode
  tone?: FlagId
  /** Greys the row out, for places that are shut right now. */
  dim?: boolean
}

export function Row({ to, title, line, data, tone, dim }: RowProps) {
  return (
    <li className={clsx(tone && `tone-${tone}`)}>
      <Link to={to} viewTransition className={clsx('row', dim && 'row-dim')}>
        <span className="row-title">{title}</span>
        {line && <span className="row-line">{line}</span>}
        {data && <span className="row-data data">{data}</span>}
      </Link>
    </li>
  )
}
