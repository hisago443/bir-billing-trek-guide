import { TREK_BAN, noticeState, type Notice, type NoticeState } from '@/content/notices'
import { birTime } from '@/lib/clock'
import { Slip } from './Slip'

const today = () => birTime().iso.slice(0, 10)

/** Where an order stands today, by the clock in Bir. */
export const noticeToday = (notice: Notice): NoticeState => noticeState(notice, today())

/** An official order, in ink. Says "ask first" once we can no longer vouch for it, then removes itself. */
export function NoticeSlip({ notice = TREK_BAN, className }: { notice?: Notice; className?: string }) {
  const state = noticeToday(notice)
  if (state === 'gone') return null
  return (
    <Slip title={state === 'in-force' ? notice.title : 'Ask before you set out'} look="ink" className={className}>
      <p>{state === 'in-force' ? notice.body : notice.unsure}</p>
      <p className="narrow text-sm">
        Reported by{' '}
        {notice.sources.map((source, i) => (
          <span key={source.href}>
            <a href={source.href} target="_blank" rel="noreferrer" className="underline underline-offset-2">
              {source.label}
            </a>
            {i < notice.sources.length - 2 ? ', ' : i === notice.sources.length - 2 ? ' and ' : '.'}
          </span>
        ))}
      </p>
    </Slip>
  )
}
