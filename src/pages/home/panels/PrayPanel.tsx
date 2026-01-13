import { Link } from 'react-router-dom'
import { Kora } from '@/components/live/Kora'
import { ActionLink } from '@/components/ui/Action'
import { Panel } from './Panel'

export function PrayPanel() {
  return (
    <Panel
      id="pray"
      lede="Tibetan families bought this slope in the 1960s, part of it old tea garden, and built a life on it. Four schools of Tibetan Buddhism now live within a few kilometres of each other. Come in the morning, take your shoes off, ask before you point a camera at anyone."
      actions={
        <>
          <ActionLink to="/pray">Monasteries and manners</ActionLink>
          <Link to="/pray#year" viewTransition className="link">
            Festival dates
          </Link>
        </>
      }
    >
      <div className="flex flex-col items-center gap-6 lg:h-full lg:justify-between">
        <Kora className="w-full max-w-[min(34rem,58svh)]" />
        <p className="max-w-[30rem] text-center font-display text-sub">Walk round it clockwise, so that it stays on your right.</p>
      </div>
    </Panel>
  )
}
