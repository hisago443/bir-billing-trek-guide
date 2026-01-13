import { Link } from 'react-router-dom'
import { PechaLeaf } from '@/components/page/PechaLeaf'
import { ARTICLES } from '@/content/journal'

const ON_HOME = 3

/** Three long reads, wrapped in red cloth the way a monastery library wraps its books. */
export function JournalShelf() {
  return (
    <section aria-labelledby="journal-shelf" className="tone-eat cloth py-section">
      <div className="page-x">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-x-10 gap-y-4 lg:mb-10">
          <h2 id="journal-shelf" className="max-w-[42rem] text-title">
            Something for the eleventh hour of the bus
          </h2>
          <Link to="/journal" viewTransition className="link mb-2 decoration-ink">
            All {ARTICLES.length} long reads
          </Link>
        </div>
        <ul>
          {ARTICLES.slice(0, ON_HOME).map((article, i) => (
            <PechaLeaf key={article.slug} article={article} index={i} />
          ))}
        </ul>
      </div>
    </section>
  )
}
