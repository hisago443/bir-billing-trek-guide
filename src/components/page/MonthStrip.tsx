import clsx from 'clsx'
import { MONTHS } from '@/content/months'
import { useBirTime } from '@/lib/clock'

/** Twelve months, with the good ones filled in. The words underneath say the same thing. */
export function MonthStrip({ months, children }: { months: readonly number[]; children: string }) {
  const { month } = useBirTime()
  return (
    <section>
      <h2 className="text-sub">When to go</h2>
      <ol aria-hidden="true" className="mt-3 grid grid-cols-12 gap-[3px]">
        {MONTHS.map((entry, i) => (
          <li
            key={entry.id}
            className={clsx(
              'data border-2 border-ink pb-1 pt-2 text-center leading-none',
              months.includes(i + 1) ? 'cloth' : 'text-ink-soft',
              i + 1 === month && 'shadow-[0_5px_0_rgb(var(--ink))]',
            )}
          >
            {entry.name[0]}
          </li>
        ))}
      </ol>
      <p className="mt-4 leading-snug">{children}</p>
    </section>
  )
}
