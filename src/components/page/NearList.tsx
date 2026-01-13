import { Link } from 'react-router-dom'
import { roughly, type Near } from '@/lib/nearby'

interface NearListProps<T> {
  title: string
  items: readonly Near<T>[]
  /** Section the pages live under: "/eat". */
  under: string
}

/** What else is close, in a straight line. */
export function NearList<T extends { slug: string; name: string }>({ title, items, under }: NearListProps<T>) {
  return (
    <section>
      <h2 className="text-sub">{title}</h2>
      <ul className="mt-3 border-b-2 border-ink">
        {items.map(({ item, km }) => (
          <li key={item.slug} className="border-t-2 border-ink">
            <Link to={`${under}/${item.slug}`} viewTransition className="flex items-baseline justify-between gap-4 pb-2 pt-2.5 leading-snug underline-offset-4 hover:underline">
              <span className="font-semibold">{item.name}</span>
              <span className="narrow whitespace-nowrap text-sm">{roughly(km)}</span>
            </Link>
          </li>
        ))}
      </ul>
      <p className="narrow mt-2 text-sm">In a straight line, which no lane here is.</p>
    </section>
  )
}
