import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { SITE } from '@/content/site'

interface MetaProps {
  /** Page name only; the site name is added. Leave out on the home page. */
  title?: string
  description: string
  /** Schema.org data for search engines. */
  schema?: Record<string, unknown>
}

const SCHEMA_ID = 'page-schema'

function setMeta(selector: string, value: string): void {
  document.head.querySelector<HTMLMetaElement>(selector)?.setAttribute('content', value)
}

/** Sets the tab title, description, canonical address and structured data for the current page. */
export function Meta({ title, description, schema }: MetaProps) {
  const { pathname } = useLocation()
  const fullTitle = title ? `${title} | ${SITE.name}` : `${SITE.name}: ${SITE.tagline.toLowerCase()}`
  const schemaJson = schema ? JSON.stringify({ '@context': 'https://schema.org', ...schema }) : null

  useEffect(() => {
    document.title = fullTitle
    const address = window.location.origin + pathname
    setMeta('meta[name="description"]', description)
    setMeta('meta[property="og:title"]', fullTitle)
    setMeta('meta[property="og:description"]', description)
    setMeta('meta[property="og:url"]', address)
    document.head.querySelector('link[rel="canonical"]')?.setAttribute('href', address)
  }, [fullTitle, description, pathname])

  useEffect(() => {
    if (!schemaJson) return
    const tag = document.createElement('script')
    tag.type = 'application/ld+json'
    tag.id = SCHEMA_ID
    tag.textContent = schemaJson
    document.head.append(tag)
    return () => tag.remove()
  }, [schemaJson])

  return null
}
