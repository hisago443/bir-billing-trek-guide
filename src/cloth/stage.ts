import { ClothRenderer } from './renderer'
import { Flag, type Brush, type Cord, type Wind } from './sim'

/** Runs the string of flags: layout, the frame loop, the cord, wind and the visitor's hand. */

export interface StageLayout {
  width: number
  height: number
  /** Height of the cord at its left and right ends. */
  cordLeft: number
  cordRight: number
  sag: number
  flagWidth: number
  flagHeight: number
  /** Left edge of each flag. */
  lefts: readonly number[]
}

const STEP = 1 / 60
const MAX_STEPS_PER_FRAME = 4
const OVERHANG = 40
const CORD_SEGMENTS = 90
const CORD_RADIUS = 3.6
const CORD_STRIDE = 5
const UNFURL_STAGGER = 0.16
const UNFURL_START = 0.05
const SETTLE_STEPS = 180
const BRUSH_FADE = 0.82
const BRUSH_LIMIT = 1600
const SLOW_FRAME_MS = 26
const SLOW_SAMPLE = 50

export class ClothStage {
  private readonly renderer: ClothRenderer
  private flags: Flag[] = []
  private released: boolean[] = []
  private layoutNow: StageLayout | null = null
  private time = 0
  private born = 0
  private frame = 0
  private last = 0
  private carry = 0
  private wind: Wind
  private target: Wind
  private brush: Brush | null = null
  private brushAt = 0
  private dpr: number
  private slow = 0
  private seen = 0

  constructor(
    private readonly canvas: HTMLCanvasElement,
    prints: readonly HTMLCanvasElement[],
    wind: Wind,
    maxDpr: number,
  ) {
    this.renderer = new ClothRenderer(canvas)
    prints.forEach((print, i) => this.renderer.setTexture(i, print))
    this.wind = { ...wind }
    this.target = wind
    this.dpr = Math.min(maxDpr, window.devicePixelRatio || 1)
  }

  setPrint(index: number, print: HTMLCanvasElement): void {
    this.renderer.setTexture(index, print)
  }

  setWind(wind: Wind): void {
    this.target = wind
  }

  /** Lays the string out. `furled` starts the flags bunched on the cord so they drop open. */
  setLayout(layout: StageLayout, furled: boolean): void {
    this.layoutNow = layout
    this.renderer.resize(layout.width, layout.height, this.dpr)
    this.flags = layout.lefts.map(
      (left, i) => new Flag(left, layout.flagWidth, layout.flagHeight, i * 2.3 + 1, this.cord, furled ? UNFURL_START : 1),
    )
    this.released = this.flags.map(() => !furled)
    this.born = this.time
    if (!furled) this.settle(SETTLE_STEPS / 3)
  }

  start(): void {
    if (this.frame) return
    this.last = performance.now()
    this.frame = requestAnimationFrame(this.tick)
  }

  stop(): void {
    cancelAnimationFrame(this.frame)
    this.frame = 0
  }

  /** One finished picture and no animation, for people who ask for less motion. */
  still(): void {
    this.stop()
    this.released = this.flags.map(() => true)
    this.settle(SETTLE_STEPS)
    this.paint()
  }

  moveBrush(x: number, y: number): void {
    const now = performance.now()
    const dt = Math.max(8, now - this.brushAt) / 1000
    if (this.brush && dt < 0.12) {
      const clamp = (v: number) => Math.max(-BRUSH_LIMIT, Math.min(BRUSH_LIMIT, v))
      this.brush.vx = clamp((x - this.brush.x) / dt)
      this.brush.vy = clamp((y - this.brush.y) / dt)
      this.brush.x = x
      this.brush.y = y
    } else {
      this.brush = { x, y, vx: 0, vy: 0 }
    }
    this.brushAt = now
  }

  dispose(): void {
    this.stop()
    this.renderer.dispose()
  }

  private readonly cord: Cord = (x, t) => {
    const l = this.layoutNow
    if (!l) return { y: 0, z: 0 }
    const u = (x + OVERHANG) / (l.width + OVERHANG * 2)
    const line = l.cordLeft + (l.cordRight - l.cordLeft) * u
    return {
      y: line + 4 * l.sag * u * (1 - u) + Math.sin(t * 0.9 + u * 5) * 2.4,
      z: Math.sin(t * 0.7 + u * 4) * 9,
    }
  }

  private readonly tick = (now: number): void => {
    this.frame = requestAnimationFrame(this.tick)
    const elapsed = now - this.last
    this.last = now
    this.watchSpeed(elapsed)
    this.carry = Math.min(this.carry + elapsed / 1000, STEP * MAX_STEPS_PER_FRAME)
    while (this.carry >= STEP) {
      this.step()
      this.carry -= STEP
    }
    this.paint()
  }

  private step(): void {
    this.time += STEP
    const ease = 0.012
    this.wind.x += (this.target.x - this.wind.x) * ease
    this.wind.z += (this.target.z - this.wind.z) * ease
    this.wind.gust += (this.target.gust - this.wind.gust) * ease
    if (this.brush) {
      this.brush.vx *= BRUSH_FADE
      this.brush.vy *= BRUSH_FADE
    }
    this.flags.forEach((flag, i) => {
      if (!this.released[i]) this.released[i] = this.time - this.born > i * UNFURL_STAGGER
      if (this.released[i]) flag.step(STEP, this.time, this.wind, this.cord, this.brush)
    })
  }

  private settle(steps: number): void {
    for (let i = 0; i < steps; i++) {
      this.step()
      this.flags.forEach(flag => flag.publish())
    }
  }

  private paint(): void {
    if (this.layoutNow) this.renderer.draw(this.flags, this.cordMesh())
  }

  private cordMesh(): Float32Array {
    const span = this.canvas.clientWidth + OVERHANG * 2
    const mesh = new Float32Array(CORD_SEGMENTS * 2 * CORD_STRIDE)
    for (let i = 0; i < CORD_SEGMENTS; i++) {
      const x = -OVERHANG + (span * i) / (CORD_SEGMENTS - 1)
      const at = this.cord(x, this.time)
      mesh.set([x, at.y - CORD_RADIUS, at.z, x, -1, x, at.y + CORD_RADIUS, at.z, x, 1], i * 2 * CORD_STRIDE)
    }
    return mesh
  }

  /** On a struggling machine, give up sharpness before giving up movement. */
  private watchSpeed(elapsed: number): void {
    if (this.dpr <= 1 || elapsed > 400) return
    this.seen++
    if (elapsed > SLOW_FRAME_MS) this.slow++
    if (this.seen < SLOW_SAMPLE) return
    if (this.slow > SLOW_SAMPLE / 2 && this.layoutNow) {
      this.dpr = 1
      this.renderer.resize(this.layoutNow.width, this.layoutNow.height, 1)
    }
    this.seen = 0
    this.slow = 0
  }
}
