import clsx from 'clsx'

interface CordProps {
  /** How far the middle hangs below the ends, in pixels. */
  sag?: number
  className?: string
}

/** Two-ply cotton cord. Stretches to any width without the twist getting distorted. */
export function Cord({ sag = 0, className }: CordProps) {
  const height = sag + 10
  // A quadratic curve only dips half as far as its control point.
  const path = `M0 5Q50 ${5 + sag * 2} 100 5`
  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 100 ${height}`}
      preserveAspectRatio="none"
      className={clsx('pointer-events-none block w-full overflow-visible', className)}
      style={{ height }}
    >
      <path d={path} fill="none" stroke="rgb(var(--cord))" strokeWidth="6" vectorEffect="non-scaling-stroke" />
      <path d={path} fill="none" stroke="#efe6d3" strokeWidth="4" strokeDasharray="5 4" vectorEffect="non-scaling-stroke" />
    </svg>
  )
}
