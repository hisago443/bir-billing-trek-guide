import { Slip } from '@/components/page/Slip'

/** Applies to foreign nationals sleeping inside the Tibetan settlement. */
export function Permit({ className }: { className?: string }) {
  return (
    <Slip title="Not an Indian passport?" look="ink" className={className}>
      <p>
        Foreign nationals need a permit to stay overnight inside the Tibetan settlement. Ask the place you are booking whether its address counts, and
        ask before you pay.
      </p>
    </Slip>
  )
}
