import clsx from 'clsx'

export interface Option<T extends string> {
  id: T
  label: string
}

interface ChoiceProps<T extends string> {
  /** Read out by screen readers; also shown when `showLegend` is set. */
  legend: string
  showLegend?: boolean
  name: string
  options: readonly Option<T>[]
  value: T
  onChange: (value: T) => void
  className?: string
}

/** Pick one of a few. Real radio buttons dressed as cloth labels. */
export function Choice<T extends string>({ legend, showLegend, name, options, value, onChange, className }: ChoiceProps<T>) {
  return (
    <fieldset className={className}>
      <legend className={showLegend ? 'label mb-2' : 'sr-only'}>{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map(option => (
          <label
            key={option.id}
            className={clsx(
              'narrow relative cursor-pointer rounded-[3px] px-4 pb-2 pt-2.5 font-bold leading-none transition-colors',
              'has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-offset-2',
              option.id === value ? 'bg-ink text-white' : 'shadow-[inset_0_0_0_2px_currentColor] hover:bg-ink/10',
            )}
          >
            <input type="radio" name={name} value={option.id} checked={option.id === value} onChange={() => onChange(option.id)} className="sr-only" />
            {option.label}
          </label>
        ))}
      </div>
    </fieldset>
  )
}
