import { Link } from 'react-router-dom'
import { Band, Head } from '@/components/page/Band'
import { cafeBySlug } from '@/content/cafes'
import { KITCHENS, MENU_WORDS, type Kitchen } from '@/content/words'

const ORDER = Object.keys(KITCHENS) as Kitchen[]

/** The menu, translated. */
export function Words() {
  return (
    <Band id="words" surface="cloth" aria-labelledby="words-title">
      <Head id="words-title" title="Words on the menu">
        <p>The cafés named are ones we know serve it. Others will too, so ask.</p>
      </Head>
      <div className="grid gap-x-12 gap-y-12 lg:grid-cols-3">
        {ORDER.map(kitchen => (
          <section key={kitchen}>
            <h3 className="mb-3 text-sub">{KITCHENS[kitchen]}</h3>
            <dl className="border-b-2 border-ink">
              {MENU_WORDS.filter(entry => entry.kitchen === kitchen).map(({ word, means, at }) => (
                <div key={word} className="border-t-2 border-ink pb-3 pt-3.5">
                  <dt className="font-display text-head font-bold">{word}</dt>
                  <dd className="mt-1 leading-snug">{means}</dd>
                  <dd className="narrow mt-1.5 text-sm font-semibold leading-snug">
                    {at.map((slug, i) => (
                      <span key={slug}>
                        {i > 0 && ', '}
                        <Link to={`/eat/${slug}`} viewTransition className="underline underline-offset-4 hover:decoration-2">
                          {cafeBySlug(slug)?.name}
                        </Link>
                      </span>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
      </div>
    </Band>
  )
}
