import { Meta } from '@/components/page/Meta'
import { Snapshots } from '@/components/ui/Snapshots'
import { SITE } from '@/content/site'
import { Hero } from './Hero'
import { InShort } from './InShort'
import { JournalShelf } from './JournalShelf'
import { MapTeaser } from './MapTeaser'
import { EatPanel } from './panels/EatPanel'
import { FlyPanel } from './panels/FlyPanel'
import { PrayPanel } from './panels/PrayPanel'
import { StayPanel } from './panels/StayPanel'
import { WalkPanel } from './panels/WalkPanel'
import { TwoCloths } from './TwoCloths'
import { WishLine } from './WishLine'

export default function HomePage() {
  return (
    <>
      <Meta description={SITE.description} />
      <Hero />
      <InShort />
      <TwoCloths />
      <Snapshots className="page-x pb-section" ids={['landingGround', 'pilotLanding', 'elderMonk', 'dhauladhar']} />
      <div>
        <FlyPanel />
        <PrayPanel />
        <EatPanel />
        <WalkPanel />
        <StayPanel />
      </div>
      <MapTeaser />
      <JournalShelf />
      <WishLine />
    </>
  )
}
