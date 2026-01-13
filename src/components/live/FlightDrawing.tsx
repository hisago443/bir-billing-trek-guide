import { airLength, airPath, gliderAt, groundPath, surfaceAt, surfacePath, VIEW, VIEW_HEIGHT } from './flightPath'

interface FlightDrawingProps {
  /** How much of the flight has happened, 0 to 1. */
  progress: number
  className?: string
  /** "slice" fills the box and lets the hill run off the edge; "meet" always shows the whole flight. */
  fit?: 'slice' | 'meet'
  /** Writes the names of the slopes and villages into the hill. Only for large drawings. */
  names?: boolean
}

const GROUND = groundPath(-2000)
const STITCH = { length: 34, gap: 22, width: 9 }

/** What lies under the flight line, by distance out from the launch. */
const PLACES = [
  { name: 'Big Face', x: 640 },
  { name: 'Gharnala, Bari', x: 2660 },
  { name: 'Keori', x: 3480 },
] as const
const NAME_DEPTH = 78

/** Rough gouge marks under the surface, following the slope, so the hill reads as carved. */
const CARVING = [46, 92, 150, 220, 300].map((depth, row) => ({ depth, dash: `${150 + row * 70} ${90 + row * 46} ${60 + row * 30} ${120 + row * 34}` }))

/** The flight from Billing to Keori, side on and to scale. The line behind the glider is sewn as it goes. */
export function FlightDrawing({ progress, className, fit = 'meet', names = false }: FlightDrawingProps) {
  const glider = gliderAt(progress)
  const flown = Math.min(1, Math.max(0, progress)) * airLength
  return (
    <svg
      viewBox={`-60 0 ${VIEW.width + 120} ${VIEW_HEIGHT}`}
      preserveAspectRatio={`xMidYMax ${fit}`}
      aria-hidden="true"
      className={className}
      style={{ overflow: 'visible' }}
    >
      <defs>
        <mask id="sewn" maskUnits="userSpaceOnUse" x="-200" y="-400" width={VIEW.width + 400} height={VIEW_HEIGHT + 800}>
          <path d={airPath} fill="none" stroke="#fff" strokeWidth="60" strokeDasharray={`${flown} ${airLength + 200}`} />
        </mask>
      </defs>
      <path d={GROUND} fill="rgb(var(--ink))" />
      <g fill="none" stroke="rgb(var(--cloth))" strokeWidth="5" strokeLinecap="round" opacity="0.5">
        {CARVING.map(({ depth, dash }) => (
          <path key={depth} d={surfacePath} strokeDasharray={dash} strokeDashoffset={depth * 7} transform={`translate(0 ${depth})`} />
        ))}
      </g>
      {names && (
        <g className="font-sans font-bold" fill="#fff" fontSize="58" textAnchor="middle" style={{ fontStretch: '80%' }}>
          {PLACES.map(({ name, x }) => (
            <g key={name} transform={`translate(${VIEW.width - x} ${surfaceAt(x)})`}>
              <path d={`M0 -26V${NAME_DEPTH - 52}`} stroke="#fff" strokeWidth="7" />
              <text y={NAME_DEPTH + 12} stroke="rgb(var(--ink))" strokeWidth="26" paintOrder="stroke">
                {name}
              </text>
            </g>
          ))}
        </g>
      )}
      <path
        d={airPath}
        fill="none"
        stroke="rgb(var(--ink))"
        strokeWidth={STITCH.width}
        strokeDasharray={`${STITCH.length} ${STITCH.gap}`}
        mask="url(#sewn)"
      />
      <g transform={`translate(${glider.x} ${glider.y}) scale(${glider.heading} 1)`}>
        <Glider />
      </g>
    </svg>
  )
}

/** A tandem, side on, its pilot at the origin. Drawn far larger than life or it would be a full stop. */
function Glider() {
  return (
    <g fill="rgb(var(--ink))" stroke="rgb(var(--ink))">
      <path d="M-96 -150C-70 -214 56 -226 104 -152C60 -186 -50 -184 -96 -150Z" strokeWidth="6" strokeLinejoin="round" />
      <path d="M-88 -154L0 -10M-34 -180L0 -10M30 -184L0 -10M96 -156L0 -10" strokeWidth="3" fill="none" />
      <circle cx="-4" cy="-10" r="13" stroke="none" />
      <circle cx="17" cy="-2" r="12" stroke="none" />
      <path d="M-20 2Q-24 32 4 34L52 38L56 28L24 20L20 4Z" stroke="none" />
    </g>
  )
}
