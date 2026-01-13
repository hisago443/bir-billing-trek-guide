import { Link } from 'react-router-dom'
import { SECTIONS } from '@/content/sections'
import { FOOTER_LINKS, SITE, type SiteLink } from '@/content/site'
import { SKYLINE } from '@/content/terrain/skyline'
import { useWeather } from '@/lib/weather'
import { compass, windWords } from '@/lib/wind'
import './footer.css'

/** Farthest range first, fading into the paper sky. */
const RANGES = ['footer-range-1', 'footer-range-2', 'footer-range-3', 'footer-range-4', 'footer-range-5'] as const

export function Footer() {
  return (
    <footer className="footer">
      <Skyline />
      <div className="bg-ink pb-32 text-white lg:pb-12">
        <div className="page-x">
          <p className="max-w-[46rem] text-lede leading-snug">
            <WindSentence /> That skyline is the real one, drawn from elevation data, standing on the landing field and looking north.
          </p>

          <nav aria-label="The five flags">
            <ul className="footer-verbs">
              {SECTIONS.map(section => (
                <li key={section.id} className={section.tone}>
                  <Link to={section.path} viewTransition className="footer-verb">
                    {section.verb}
                    <span className="sr-only">: {section.plain}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="grid gap-x-10 gap-y-9 border-t-2 border-white/25 pt-8 sm:grid-cols-3">
            {FOOTER_LINKS.map(group => (
              <LinkGroup key={group.title} {...group} />
            ))}
          </div>

          <SmallPrint />
        </div>
      </div>
    </footer>
  )
}

function Skyline() {
  return (
    <div className="footer-skyline" aria-hidden="true">
      <svg viewBox={`0 0 ${SKYLINE.width} ${SKYLINE.height}`} preserveAspectRatio="none">
        {SKYLINE.layers.map((path, i) => (
          <path key={RANGES[i]} d={path} className={RANGES[i]} />
        ))}
      </svg>
      <p
        className="footer-billing"
        style={{ left: `${(SKYLINE.billing.x / SKYLINE.width) * 100}%`, top: `${(SKYLINE.billing.y / SKYLINE.height) * 100}%` }}
      >
        Billing, 2,430 m
      </p>
    </div>
  )
}

function WindSentence() {
  const { weather } = useWeather()
  if (!weather) return null
  const { wind, from } = weather.now
  return (
    <>
      Up at Billing there is {windWords(wind)} from the {compass(from)} as you read this, {Math.round(wind)}{'\u00a0'}km/h.
    </>
  )
}

function LinkGroup({ title, links }: { title: string; links: readonly Omit<SiteLink, 'hint'>[] }) {
  return (
    <nav aria-label={title}>
      <h2 className="font-display text-sub">{title}</h2>
      <ul className="mt-2">
        {links.map(link => (
          <li key={link.to}>
            <Link to={link.to} viewTransition className="inline-block py-1.5 underline-offset-4 hover:underline">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}

function SmallPrint() {
  const { email, whatsapp, instagram } = SITE.contact
  return (
    <div className="narrow mt-10 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3 text-sm text-white/80">
      <p>
        <span lang="hi" className="font-display text-base font-bold text-white">
          {SITE.hindi}
        </span>{' '}
        {SITE.region}. In an emergency call <a href="tel:112" className="font-bold text-white underline">112</a>.
      </p>
      {(email || whatsapp || instagram) && (
        <ul className="flex flex-wrap gap-x-5">
          {email && <li><a href={`mailto:${email}`} className="underline">{email}</a></li>}
          {whatsapp && <li><a href={`https://wa.me/${whatsapp.replace(/\D/g, '')}`} className="underline">WhatsApp</a></li>}
          {instagram && <li><a href={`https://www.instagram.com/${instagram}`} className="underline">Instagram</a></li>}
        </ul>
      )}
    </div>
  )
}
