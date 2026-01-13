import { Checked } from '@/components/page/Checked'
import { Meta } from '@/components/page/Meta'
import { Onward } from '@/components/page/Onward'
import { Poster } from '@/components/ui/Poster'
import { CAFES, CAFES_CHECKED } from '@/content/cafes'
import { OPEN_STREET_MAP } from '@/content/sources'
import { DaysOff } from './DaysOff'
import { OpenList } from './OpenList'
import { Words } from './Words'
import './eat.css'

export default function EatPage() {
  return (
    <>
      <Meta
        title="Eat: cafés and kitchens in Bir"
        description={`${CAFES.length} cafés and restaurants in Bir, which are open right now, which day each one shuts, and what siddu, thenthuk and laphing are.`}
      />
      <Poster id="eat" photo="noodleSoup">
        Tibetan noodles, hill buns, clay-oven pizza and South Indian filter coffee, all within half an hour’s walk. Nobody goes hungry here, except on
        a Wednesday, by accident.
      </Poster>
      <OpenList />
      <DaysOff />
      <Words />
      <div className="page-x py-section">
        <Checked on={CAFES_CHECKED} sources={[OPEN_STREET_MAP]}>
          Hours come from each café’s own site where it has one, then from maps and listings. Prices carry the year they were seen. Nobody paid to be here.
        </Checked>
      </div>
      <Onward
        links={[
          { to: '/walk', title: 'Walk it off', hint: 'Nine ways to earn the cheesecake.', tone: 'walk' },
          { to: '/stay', title: 'Sleep nearby', hint: 'Which part of Bir is closest to your breakfast.', tone: 'stay' },
          { to: '/today', title: 'Today in Bir', hint: 'Whether it is a day for the terrace or for the stove.', tone: 'fly' },
        ]}
      />
    </>
  )
}
