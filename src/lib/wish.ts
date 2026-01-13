import type { FlagId } from '@/cloth/emblems'
import { SECTIONS } from '@/content/sections'

/** A wish travels in the address of the page, so it can be shared and nothing is stored on a server. */

export const WISH_LIMIT = 60

export function wishPath(words: string, cloth: FlagId): string {
  return `/flags?${new URLSearchParams({ wish: words.slice(0, WISH_LIMIT), cloth })}`
}

export interface Wish {
  words: string
  cloth: FlagId
}

/** Reads a wish from an address, ignoring anything that is not a flag colour or is too long. */
export function readWish(params: URLSearchParams): Wish | null {
  const words = (params.get('wish') ?? '').replace(/\s+/g, ' ').trim().slice(0, WISH_LIMIT)
  if (!words) return null
  const cloth = SECTIONS.find(section => section.id === params.get('cloth'))?.id ?? 'fly'
  return { words, cloth }
}
