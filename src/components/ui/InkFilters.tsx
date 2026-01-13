/** SVG filters used by print.css. Rendered once per page; each reduces a photo to one channel. */

const CHANNELS = {
  'ink-luma': '.3 .59 .11 0 0',
  'ink-red': '1 0 0 0 0',
  'ink-blue': '0 0 1 0 0',
} as const

export function InkFilters() {
  return (
    <svg width="0" height="0" aria-hidden="true" className="absolute">
      {Object.entries(CHANNELS).map(([id, row]) => (
        <filter key={id} id={id} colorInterpolationFilters="sRGB">
          <feColorMatrix type="matrix" values={`${row} ${row} ${row} 0 0 0 1 0`} />
        </filter>
      ))}
    </svg>
  )
}
