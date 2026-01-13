/** Where a fact came from, for the small print under it. */
export interface Source {
  label: string
  href: string
}

export const OPEN_STREET_MAP: Source = { label: 'OpenStreetMap contributors', href: 'https://www.openstreetmap.org/copyright' }
