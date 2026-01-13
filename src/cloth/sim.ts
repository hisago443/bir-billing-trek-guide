/**
 * Verlet cloth for the string of flags.
 *
 * Units are CSS pixels and seconds. +x is right, +y is down, +z is towards the viewer.
 * Each flag is a small grid of points pinned along its top row to the cord.
 */

export interface Wind {
  /** Push along the screen, left to right. */
  x: number
  /** Push towards the viewer. */
  z: number
  /** 0 to 1: how irregular the air is. */
  gust: number
}

export interface Brush {
  x: number
  y: number
  vx: number
  vy: number
}

export type Cord = (x: number, t: number) => { y: number; z: number }

const COLS = 17
const ROWS = 21
const GRAVITY = 1500
const DRAG = 0.986
const SOLVER_PASSES = 7
const BRUSH_RADIUS = 130
/** Resistance to creasing. Higher keeps corners from folding right over the lettering. */
const BEND = 0.2
/** x, y, z, nx, ny, nz, u, v */
export const STRIDE = 8

export class Flag {
  readonly count = COLS * ROWS
  readonly vertices = new Float32Array(COLS * ROWS * STRIDE)

  private readonly pos = new Float32Array(COLS * ROWS * 3)
  private readonly old = new Float32Array(COLS * ROWS * 3)
  private readonly nor = new Float32Array(COLS * ROWS * 3)
  private readonly links: Uint16Array
  private readonly rest: Float32Array
  private readonly stiffness: Float32Array

  constructor(
    readonly left: number,
    readonly width: number,
    readonly height: number,
    private readonly seed: number,
    cord: Cord,
    /** 1 starts fully open; near 0 starts bunched on the cord so the flag drops open. */
    openness: number,
  ) {
    const dx = width / (COLS - 1)
    const dy = height / (ROWS - 1)
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const i = (r * COLS + c) * 3
        const x = left + c * dx
        const top = cord(x, 0)
        const crumple = (1 - openness) * r
        this.pos[i] = x + Math.sin(r * 1.9 + seed) * crumple * 0.9
        this.pos[i + 1] = top.y + r * dy * openness
        this.pos[i + 2] = top.z + Math.sin(c * 0.9 + r * 1.3 + seed) * (4 + crumple * 1.6)
        this.nor[i + 2] = 1
      }
    }
    this.old.set(this.pos)

    const links: number[] = []
    const rest: number[] = []
    const stiffness: number[] = []
    const join = (a: number, b: number, length: number, k: number) => {
      links.push(a, b)
      rest.push(length)
      stiffness.push(k)
    }
    const diagonal = Math.hypot(dx, dy)
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const i = r * COLS + c
        if (c < COLS - 1) join(i, i + 1, dx, 1)
        if (r < ROWS - 1) join(i, i + COLS, dy, 1)
        if (c < COLS - 1 && r < ROWS - 1) {
          join(i, i + COLS + 1, diagonal, 0.55)
          join(i + 1, i + COLS, diagonal, 0.55)
        }
        if (c < COLS - 2) join(i, i + 2, dx * 2, BEND)
        if (r < ROWS - 2) join(i, i + COLS * 2, dy * 2, BEND)
      }
    }
    this.links = new Uint16Array(links)
    this.rest = new Float32Array(rest)
    this.stiffness = new Float32Array(stiffness)
  }

  static indices(): Uint16Array {
    const out: number[] = []
    for (let r = 0; r < ROWS - 1; r++) {
      for (let c = 0; c < COLS - 1; c++) {
        const i = r * COLS + c
        out.push(i, i + COLS, i + 1, i + 1, i + COLS, i + COLS + 1)
      }
    }
    return new Uint16Array(out)
  }

  step(dt: number, t: number, wind: Wind, cord: Cord, brush: Brush | null): void {
    const { pos, old, nor, seed } = this
    const dt2 = dt * dt
    const dx = this.width / (COLS - 1)

    for (let c = 0; c < COLS; c++) {
      const i = c * 3
      const x = this.left + c * dx
      const at = cord(x, t)
      old[i] = pos[i] = x
      old[i + 1] = pos[i + 1] = at.y
      old[i + 2] = pos[i + 2] = at.z
    }

    for (let n = COLS; n < this.count; n++) {
      const i = n * 3
      const x = pos[i]
      const y = pos[i + 1]
      const z = pos[i + 2]

      // Travelling ripples: the phase moves with the wind, so folds run down-wind like real cloth.
      const travel = t * (1.4 + Math.abs(wind.x) * 0.0022)
      const ripple =
        Math.sin(x * 0.017 - travel * 3.1 + seed) * 0.5 +
        Math.sin(x * 0.009 + y * 0.013 - travel * 2.2 + seed * 1.7) * 0.42 +
        Math.sin(y * 0.024 - travel * 4.3 + x * 0.004 + seed * 0.6) * 0.3
      const swell = 0.62 + 0.38 * Math.sin(t * 0.63 + x * 0.0021) * Math.sin(t * 0.27 + seed)

      const wx = wind.x * (swell + ripple * wind.gust)
      const wy = -Math.abs(wind.x) * 0.16 * swell
      const wz = wind.z * swell + (Math.abs(wind.x) * 0.55 + 180) * ripple

      const nx = nor[i]
      const ny = nor[i + 1]
      const nz = nor[i + 2]
      const push = nx * wx + ny * wy + nz * wz

      let ax = nx * push * 2.1 + wx * 0.34
      let ay = ny * push * 2.1 + GRAVITY
      let az = nz * push * 2.1

      if (brush) {
        const bx = x - brush.x
        const by = y - brush.y
        const d2 = bx * bx + by * by
        if (d2 < BRUSH_RADIUS * BRUSH_RADIUS) {
          const near = 1 - Math.sqrt(d2) / BRUSH_RADIUS
          ax += brush.vx * near * 9
          ay += brush.vy * near * 6
          az -= Math.hypot(brush.vx, brush.vy) * near * 7
        }
      }

      const vx = (x - old[i]) * DRAG
      const vy = (y - old[i + 1]) * DRAG
      const vz = (z - old[i + 2]) * DRAG
      old[i] = x
      old[i + 1] = y
      old[i + 2] = z
      pos[i] = x + vx + ax * dt2
      pos[i + 1] = y + vy + ay * dt2
      pos[i + 2] = z + vz + az * dt2
    }

    this.solve()
  }

  /** Recomputes normals and fills the interleaved buffer the renderer uploads. */
  publish(): Float32Array {
    const { pos, nor, vertices } = this
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const n = r * COLS + c
        const l = (c > 0 ? n - 1 : n) * 3
        const e = (c < COLS - 1 ? n + 1 : n) * 3
        const u = (r > 0 ? n - COLS : n) * 3
        const d = (r < ROWS - 1 ? n + COLS : n) * 3
        const ax = pos[e] - pos[l]
        const ay = pos[e + 1] - pos[l + 1]
        const az = pos[e + 2] - pos[l + 2]
        const bx = pos[d] - pos[u]
        const by = pos[d + 1] - pos[u + 1]
        const bz = pos[d + 2] - pos[u + 2]
        let nx = ay * bz - az * by
        let ny = az * bx - ax * bz
        let nz = ax * by - ay * bx
        const len = Math.hypot(nx, ny, nz) || 1
        nx /= len
        ny /= len
        nz /= len
        const i = n * 3
        nor[i] = nx
        nor[i + 1] = ny
        nor[i + 2] = nz
        const v = n * STRIDE
        vertices[v] = pos[i]
        vertices[v + 1] = pos[i + 1]
        vertices[v + 2] = pos[i + 2]
        vertices[v + 3] = nx
        vertices[v + 4] = ny
        vertices[v + 5] = nz
        vertices[v + 6] = c / (COLS - 1)
        vertices[v + 7] = r / (ROWS - 1)
      }
    }
    return vertices
  }

  private solve(): void {
    const { pos, links, rest, stiffness } = this
    for (let pass = 0; pass < SOLVER_PASSES; pass++) {
      for (let k = 0; k < rest.length; k++) {
        const ai = links[k * 2]
        const bi = links[k * 2 + 1]
        const a = ai * 3
        const b = bi * 3
        const dx = pos[b] - pos[a]
        const dy = pos[b + 1] - pos[a + 1]
        const dz = pos[b + 2] - pos[a + 2]
        const d = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1e-6
        const pull = ((d - rest[k]) / d) * stiffness[k]
        const aFree = ai >= COLS
        const bFree = bi >= COLS
        if (!aFree && !bFree) continue
        const share = aFree && bFree ? 0.5 : 1
        if (aFree) {
          pos[a] += dx * pull * share
          pos[a + 1] += dy * pull * share
          pos[a + 2] += dz * pull * share
        }
        if (bFree) {
          pos[b] -= dx * pull * share
          pos[b + 1] -= dy * pull * share
          pos[b + 2] -= dz * pull * share
        }
      }
    }
  }
}
