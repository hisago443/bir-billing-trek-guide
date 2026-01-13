import clsx from 'clsx'

interface LinesProps {
  items: readonly { label: string; value: string }[]
  className?: string
}

/** Small facts as ruled lines, label then value. For things too wordy for the big fact block. */
export function Lines({ items, className }: LinesProps) {
  return (
    <dl className={clsx('border-b-2 border-ink', className)}>
      {items.map(({ label, value }) => (
        <div key={label} className="grid gap-x-6 border-t-2 border-ink pb-2.5 pt-3 leading-snug sm:grid-cols-[8rem_1fr]">
          <dt className="narrow font-semibold">{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  )
}
