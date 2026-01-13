import clsx from 'clsx'
import { useId, type CSSProperties } from 'react'
import './slider.css'

interface CordSliderProps {
  label: string
  hideLabel?: boolean
  min: number
  max: number
  step?: number
  value: number
  onChange: (value: number) => void
  /** Turns the number into words: 780 becomes "1:00 pm". */
  format: (value: number) => string
  className?: string
}

/** A small flag you pull along a cord. Underneath it is an ordinary range input. */
export function CordSlider({ label, hideLabel, min, max, step = 1, value, onChange, format, className }: CordSliderProps) {
  const id = useId()
  const share = (value - min) / (max - min)
  return (
    <div className={clsx('cord-slider', className)} style={{ '--share': share } as CSSProperties}>
      <label htmlFor={id} className={hideLabel ? 'sr-only' : 'label'}>
        {label}
      </label>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-valuetext={format(value)}
        onChange={event => onChange(Number(event.target.value))}
      />
      <output htmlFor={id} className="cord-slider-tag data">
        {format(value)}
      </output>
    </div>
  )
}
