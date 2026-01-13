import cottonUrl from '@/assets/cloth/cotton.webp'
import wearUrl from '@/assets/cloth/wear.webp'
import { emblemSvg, type FlagId } from './emblems'

/**
 * Prints flags onto canvases: cotton first, then one pass of black ink from a carved block.
 *
 * The small lines above the emblem sit where a prayer flag carries its text. Ours carry travel notes
 * rather than mantras, because these flags are buttons and prayers are not.
 */

export const PRINT_WIDTH = 640
export const PRINT_HEIGHT = 800
export const INK = '#10131f'

const HEM = 46
const FRAME = { edge: 40, top: HEM + 26, bottom: 48 }
const INNER_LEFT = FRAME.edge + 26
const INNER_WIDTH = PRINT_WIDTH - INNER_LEFT * 2
const DISPLAY = "'Eczar Variable', serif"
const LABEL = "'Anek Latin Variable', sans-serif"

export type Painter = (ink: CanvasRenderingContext2D) => void | Promise<void>

export interface SectionPrint {
  emblem: FlagId
  word: string
  notes: readonly string[]
  /** Leaves out the small lines and enlarges the rest, for flags shown at phone size. */
  compact: boolean
}

function mulberry(seed: number): () => number {
  let a = seed
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function createSheet(): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement('canvas')
  canvas.width = PRINT_WIDTH
  canvas.height = PRINT_HEIGHT
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('2D canvas is not available')
  return [canvas, ctx]
}

const images = new Map<string, Promise<HTMLImageElement>>()

function loadImage(src: string): Promise<HTMLImageElement> {
  const cached = images.get(src)
  if (cached) return cached
  const loading = new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image()
    img.onload = () => resolve(img)
    img.onerror = () => {
      images.delete(src)
      reject(new Error('A flag texture failed to load'))
    }
    img.src = src
  })
  images.set(src, loading)
  return loading
}

/** Neighbouring flags share one texture, so mirror it to stop the eye spotting the repeat. */
function drawTexture(ctx: CanvasRenderingContext2D, image: HTMLImageElement, seed: number): void {
  ctx.save()
  if (seed % 2 === 1) {
    ctx.translate(PRINT_WIDTH, 0)
    ctx.scale(-1, 1)
  }
  ctx.drawImage(image, 0, 0, PRINT_WIDTH, PRINT_HEIGHT)
  ctx.restore()
}

function stitchHem(ctx: CanvasRenderingContext2D): void {
  ctx.save()
  ctx.strokeStyle = 'rgba(255,255,255,0.78)'
  ctx.lineWidth = 3
  ctx.setLineDash([13, 9])
  ctx.beginPath()
  ctx.moveTo(6, HEM - 12)
  ctx.lineTo(PRINT_WIDTH - 6, HEM - 12)
  ctx.stroke()
  ctx.restore()
}

/** Cuts the raw edges: loose threads down the sides, a proper fray along the bottom. */
function fray(ctx: CanvasRenderingContext2D, random: () => number): void {
  ctx.save()
  ctx.globalCompositeOperation = 'destination-out'
  ctx.beginPath()
  for (let y = HEM; y < PRINT_HEIGHT; y += 2) {
    ctx.rect(0, y, random() * 4.5, 2)
    ctx.rect(PRINT_WIDTH - random() * 4.5, y, 5, 2)
  }
  for (let x = 0; x < PRINT_WIDTH; x += 3) {
    const cut = 3 + random() * 11 + (random() > 0.93 ? 12 : 0)
    ctx.rect(x, PRINT_HEIGHT - cut, 2.2, cut)
  }
  ctx.fill()
  ctx.restore()
}

export async function printCloth(cloth: string, seed: number, paint: Painter): Promise<HTMLCanvasElement> {
  const [cotton, wear] = await Promise.all([loadImage(cottonUrl), loadImage(wearUrl)])

  const [block, ink] = createSheet()
  ink.fillStyle = '#fff'
  ink.fillRect(0, 0, PRINT_WIDTH, PRINT_HEIGHT)
  ink.fillStyle = ink.strokeStyle = INK
  await paint(ink)
  ink.globalCompositeOperation = 'screen'
  drawTexture(ink, wear, seed)

  const [sheet, ctx] = createSheet()
  ctx.fillStyle = cloth
  ctx.fillRect(0, 0, PRINT_WIDTH, PRINT_HEIGHT)
  ctx.globalCompositeOperation = 'multiply'
  drawTexture(ctx, cotton, seed)
  ctx.drawImage(block, 0, 0)
  ctx.globalCompositeOperation = 'source-over'
  stitchHem(ctx)
  fray(ctx, mulberry(seed * 7919 + 13))
  return sheet
}

export function paintFrame(ink: CanvasRenderingContext2D): void {
  const { edge, top, bottom } = FRAME
  ink.lineWidth = 8
  ink.strokeRect(edge, top, PRINT_WIDTH - edge * 2, PRINT_HEIGHT - top - bottom)
  ink.lineWidth = 2.5
  ink.strokeRect(edge + 13, top + 13, PRINT_WIDTH - edge * 2 - 26, PRINT_HEIGHT - top - bottom - 26)
}

/** Spreads the words of one line across the full width, as carved text does. */
function justify(ink: CanvasRenderingContext2D, text: string, y: number): void {
  const words = text.split(' ')
  const widths = words.map(word => ink.measureText(word).width)
  const gap = (INNER_WIDTH - widths.reduce((sum, w) => sum + w, 0)) / Math.max(1, words.length - 1)
  let x = INNER_LEFT
  words.forEach((word, i) => {
    ink.fillText(word, x, y)
    x += widths[i] + gap
  })
}

function fitWord(ink: CanvasRenderingContext2D, word: string, y: number, max: number): void {
  const probe = 200
  ink.font = `800 ${probe}px ${DISPLAY}`
  const size = Math.min(max, (probe * INNER_WIDTH) / ink.measureText(word).width)
  ink.font = `800 ${size}px ${DISPLAY}`
  ink.textAlign = 'center'
  ink.fillText(word, PRINT_WIDTH / 2, y)
  ink.textAlign = 'left'
}

export function paintSection({ emblem, word, notes, compact }: SectionPrint): Painter {
  return async ink => {
    await Promise.all([
      document.fonts.load(`800 100px ${DISPLAY}`, word),
      document.fonts.load(`600 24px ${LABEL}`, 'a'),
    ])
    paintFrame(ink)
    const size = compact ? 400 : 338
    const art = await loadImage(`data:image/svg+xml;charset=utf-8,${encodeURIComponent(emblemSvg(emblem, INK, '#fff', 800))}`)
    ink.drawImage(art, (PRINT_WIDTH - size) / 2, compact ? 108 : FRAME.top + 88, size, size)
    if (!compact) {
      ink.font = `600 23px ${LABEL}`
      notes.slice(0, 2).forEach((note, i) => justify(ink, note, FRAME.top + 46 + i * 28))
    }
    fitWord(ink, word, PRINT_HEIGHT - (compact ? 108 : 116), compact ? 250 : 224)
  }
}
