import type { Section } from '@/content/sections'
import { Emblem } from '@/components/ui/Emblem'

/** A flag without the physics, for browsers that cannot run WebGL. Decorative: the link has the words. */
export function PaperFlag({ section }: { section: Section }) {
  return (
    <span aria-hidden="true" className={`${section.tone} cloth frayed hemmed flex h-full w-full flex-col items-center justify-end pb-[9%] text-ink`}>
      <Emblem id={section.id} className="w-1/2" />
      <span className="font-display text-[clamp(1.2rem,4.6vw,5rem)] font-extrabold leading-none">{section.verb}</span>
    </span>
  )
}
