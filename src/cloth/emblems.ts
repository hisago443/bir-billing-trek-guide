/**
 * Woodblock-style emblems, one per flag. Two colours only: ink, and the cloth showing through where
 * the block is carved away. They are plain SVG so the same art prints on the WebGL flags, in the
 * page, and in the favicon. ViewBox is always 0 0 400 400.
 */

export type FlagId = 'fly' | 'pray' | 'eat' | 'walk' | 'stay'

const f = (n: number) => Number(n.toFixed(1))

/** A gouge mark: a stroke that swells in the middle and tapers at both ends. */
function gouge(x1: number, y1: number, x2: number, y2: number, width: number, fill: string, bow = 0): string {
  const mx = (x1 + x2) / 2
  const my = (y1 + y2) / 2
  const len = Math.hypot(x2 - x1, y2 - y1) || 1
  const nx = -(y2 - y1) / len
  const ny = (x2 - x1) / len
  const a = width + bow
  const b = bow - width
  return `<path fill="${fill}" d="M${f(x1)} ${f(y1)}Q${f(mx + nx * a)} ${f(my + ny * a)} ${f(x2)} ${f(y2)}Q${f(mx + nx * b)} ${f(my + ny * b)} ${f(x1)} ${f(y1)}Z"/>`
}

const range = (n: number) => Array.from({ length: n }, (_, i) => i)
const line = (x1: number, y1: number, x2: number, y2: number, w: number, c: string) =>
  `<path d="M${f(x1)} ${f(y1)}L${f(x2)} ${f(y2)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" fill="none"/>`

/** Swirling cloud in the manner of thangka borders. */
function swirl(x: number, y: number, s: number, ink: string, flip = 1): string {
  const p = (dx: number, dy: number) => `${f(x + dx * s * flip)} ${f(y + dy * s)}`
  return `<path fill="none" stroke="${ink}" stroke-width="${f(7 * s)}" stroke-linecap="round" d="M${p(-62, 14)}C${p(-34, 26)} ${p(-6, 22)} ${p(6, 6)}C${p(18, -12)} ${p(2, -30)} ${p(-14, -22)}C${p(-26, -15)} ${p(-20, 0)} ${p(-9, -3)}M${p(4, 12)}C${p(22, 24)} ${p(46, 18)} ${p(48, 0)}C${p(50, -14)} ${p(34, -20)} ${p(28, -9)}"/>`
}

function deodar(x: number, base: number, h: number, ink: string, cloth: string): string {
  const tiers = 5
  const parts = range(tiers).map(i => {
    const top = base - h + (h * 0.8 * i) / tiers
    const w = h * (0.1 + 0.075 * i)
    const drop = h * 0.27
    return `<path fill="${ink}" d="M${f(x)} ${f(top)}Q${f(x + w * 0.4)} ${f(top + drop * 0.62)} ${f(x + w)} ${f(top + drop)}Q${f(x + w * 0.4)} ${f(top + drop * 0.86)} ${f(x)} ${f(top + drop * 0.94)}Q${f(x - w * 0.4)} ${f(top + drop * 0.86)} ${f(x - w)} ${f(top + drop)}Q${f(x - w * 0.4)} ${f(top + drop * 0.62)} ${f(x)} ${f(top)}Z"/>`
  })
  const cuts = range(3).map(i => gouge(x - h * 0.05, base - h * (0.52 - i * 0.16), x - h * (0.12 + i * 0.03), base - h * (0.42 - i * 0.15), 2, cloth))
  return `<rect x="${f(x - h * 0.025)}" y="${f(base - h * 0.12)}" width="${f(h * 0.05)}" height="${f(h * 0.12)}" fill="${ink}"/>${parts.join('')}${cuts.join('')}`
}

function ridge(points: [number, number][], floor: number, ink: string, cloth: string, cut = 7): string {
  const d = points.map(([x, y], i) => `${i ? 'L' : 'M'}${x} ${y}`).join('')
  const first = points[0]
  const last = points[points.length - 1]
  const body = `<path fill="${ink}" d="${d}L${last[0]} ${floor}L${first[0]} ${floor}Z"/>`
  const hatch = points
    .slice(1, -1)
    .filter((p, i, all) => p[1] < (all[i - 1]?.[1] ?? 999) && p[1] < (all[i + 1]?.[1] ?? 999))
    .map(([x, y]) =>
      range(cut)
        .map(i => {
          const y0 = y + 12 + i * ((floor - y) / (cut + 2))
          const spread = (y0 - y) * 0.62
          return gouge(x + 3 + i, y0, x + 6 + spread, y0 + 12 + i * 2.4, 2.6 + i * 0.25, cloth, -2)
        })
        .join(''),
    )
    .join('')
  return body + hatch
}

function fly(ink: string, cloth: string): string {
  const cells = 15
  const top = (u: number): [number, number] => [40 + 320 * u, 186 - Math.sin(Math.PI * u) ** 0.8 * 140]
  const low = (u: number): [number, number] => [54 + 292 * u, 194 - Math.sin(Math.PI * u) ** 0.92 * 84]
  const steps = range(41).map(i => i / 40)
  const wing = `<path fill="${ink}" d="M${steps.map(u => top(u).map(f).join(' ')).join('L')}L${[...steps].reverse().map(u => low(u).map(f).join(' ')).join('L')}Z"/>`
  const ribs = range(cells - 1)
    .map(i => {
      const u = (i + 1) / cells
      const a = top(u)
      const b = low(u)
      return gouge(a[0], a[1] + 9, b[0], b[1] - 5, 2.7, cloth, (u - 0.5) * 9)
    })
    .join('')
  const intakes = range(cells)
    .map(i => {
      const u = (i + 0.5) / cells
      const b = low(u)
      return `<ellipse cx="${f(b[0])}" cy="${f(b[1] - 6)}" rx="5.2" ry="2.6" fill="${cloth}"/>`
    })
    .join('')
  const lines = [0.06, 0.16, 0.27, 0.38, 0.62, 0.73, 0.84, 0.94]
    .map(u => {
      const b = low(u)
      return line(b[0], b[1], u < 0.5 ? 189 : 213, 290, 2, ink)
    })
    .join('')
  const people = `<g fill="${ink}"><circle cx="193" cy="290" r="10.5"/><circle cx="212" cy="297" r="9.5"/><path d="M184 300q-7 22 2 38q12 9 27 6q14-4 12-24q-2-16-14-18q-14-5-27-2Z"/><path d="M212 338q22-2 38 10q7 5 2 9q-4 3-10-1q-14-9-32-8Z"/><path d="M198 342q20 4 32 20q4 6-1 9t-10-3q-10-14-26-18Z"/></g>${gouge(192, 306, 199, 336, 2, cloth)}`
  const sun = `<circle cx="70" cy="64" r="27" fill="${ink}"/>${range(12)
    .map(i => {
      const a = (i / 12) * Math.PI * 2
      return gouge(70 + Math.cos(a) * 34, 64 + Math.sin(a) * 34, 70 + Math.cos(a) * 49, 64 + Math.sin(a) * 49, 3.4, ink)
    })
    .join('')}${gouge(54, 58, 86, 70, 2.4, cloth)}`
  const land = ridge([[0, 372], [36, 346], [62, 358], [104, 318], [136, 350], [170, 362], [262, 372], [300, 340], [330, 356], [366, 312], [400, 344]], 400, ink, cloth, 4)
  return sun + swirl(338, 250, 0.72, ink) + wing + ribs + intakes + lines + people + land
}

function pray(ink: string, cloth: string): string {
  const block = (y: number, w: number, h: number) => `<rect x="${200 - w / 2}" y="${y}" width="${w}" height="${h}" fill="${ink}"/>`
  const base = block(352, 236, 26) + block(330, 200, 19) + block(311, 170, 16) + block(295, 142, 13)
  const cuts = range(11).map(i => gouge(96 + i * 21, 358, 90 + i * 21, 372, 2.4, cloth)).join('')
  const dome = `<path fill="${ink}" d="M140 291C118 244 122 204 152 194H248C278 204 282 244 260 291Z"/>`
  const niche = `<path fill="${cloth}" d="M178 283V240Q200 214 222 240V283Z"/><path fill="${ink}" d="M187 283V246Q200 230 213 246V283Z"/><circle cx="200" cy="258" r="6" fill="${cloth}"/><path fill="${cloth}" d="M190 279q10-16 20 0Z"/>`
  const domeCuts = range(4).map(i => gouge(150 + i * 5, 206 + i * 5, 144 + i * 7, 268, 2.2, cloth, 6) + gouge(250 - i * 5, 206 + i * 5, 256 - i * 7, 268, 2.2, cloth, -6)).join('')
  const harmika = block(168, 58, 22) + `<path d="M182 179h36" stroke="${cloth}" stroke-width="4"/>`
  const rings = range(11).map(i => { const w = 48 - i * 3.3; return `<rect x="${f(200 - w / 2)}" y="${f(159 - i * 8.6)}" width="${f(w)}" height="6.4" rx="3" fill="${ink}"/>` }).join('')
  const crown = `<path fill="${ink}" d="M174 62Q200 42 226 62L220 70H180Z"/><path fill="${ink}" d="M180 38a20 20 0 0 0 40 0a24 24 0 0 1 -40 0Z"/><circle cx="200" cy="26" r="11" fill="${ink}"/>`
  // The strings run past the 400-unit block, down to the ground, for places that let them overflow.
  const string = (dir: 1 | -1) => {
    const from = [14, 66] as const
    const sag = [130, 262] as const
    const to = [330, 384] as const
    const along = (t: number, axis: 0 | 1) => (1 - t) ** 2 * from[axis] + 2 * t * (1 - t) * sag[axis] + t * t * to[axis]
    const flags = range(13).map(i => 0.09 + i * 0.07)
    const cord = `<path d="M${200 + dir * from[0]} ${from[1]}Q${200 + dir * sag[0]} ${sag[1]} ${200 + dir * to[0]} ${to[1]}" stroke="${ink}" stroke-width="2.6" fill="none"/>`
    return cord + flags.map((t, i) => {
      const x = 200 + dir * along(t, 0)
      const y = along(t, 1)
      return `<path fill="${ink}" d="M${f(x - 9)} ${f(y - 5 * dir)}L${f(x + 9)} ${f(y + 6 * dir)}L${f(x + 6 + (i % 2) * 5)} ${f(y + 25 + 6 * dir)}L${f(x - 13 + (i % 2) * 4)} ${f(y + 25 - 6 * dir)}Z"/>` + gouge(x - 6, y + 9 - 3 * dir, x + 4, y + 9 + 3 * dir, 1.5, cloth) + gouge(x - 7, y + 16 - 3 * dir, x + 3, y + 16 + 3 * dir, 1.5, cloth)
    }).join('')
  }
  return string(-1) + string(1) + base + cuts + dome + domeCuts + niche + harmika + rings + crown
}

function eat(ink: string, cloth: string): string {
  const bowl = `<path fill="${ink}" d="M58 218H342C340 300 286 346 238 350V364H162V350C114 346 60 300 58 218Z"/>`
  const rim = `<ellipse cx="200" cy="218" rx="150" ry="31" fill="${ink}"/><ellipse cx="200" cy="217" rx="133" ry="22" fill="${cloth}"/>`
  const noodles = range(6).map(i => `<path fill="none" stroke="${ink}" stroke-width="5.5" stroke-linecap="round" d="M${84 + i * 9} ${213 + (i % 3) * 5}C${120 + i * 14} ${196 + i * 3} ${150 + i * 12} ${236 - i * 2} ${196 + i * 9} ${213 + (i % 2) * 6}S${270 + i * 5} ${204 + i * 3} ${312 - i * 7} ${218 - (i % 3) * 3}"/>`).join('')
  const band = `<path d="M74 262Q200 296 326 262" stroke="${cloth}" stroke-width="4" fill="none"/><path d="M96 302Q200 330 304 302" stroke="${cloth}" stroke-width="4" fill="none"/>` + range(9).map(i => {
    const x = 98 + i * 25.5
    const y = 283 + Math.sin(((i + 0.5) / 9) * Math.PI) * 15
    return `<path fill="${cloth}" d="M${f(x)} ${f(y - 10)}l9 10l-9 10l-9-10Z"/><circle cx="${f(x)}" cy="${f(y)}" r="3" fill="${ink}"/>`
  }).join('')
  const sticks = `<path stroke="${ink}" stroke-width="9" stroke-linecap="round" d="M236 214L372 92M262 218L388 116"/><path stroke="${cloth}" stroke-width="2.4" d="M318 142L332 129M334 158L347 148"/>`
  const steam = swirl(126, 144, 0.92, ink) + swirl(196, 92, 1.02, ink) + swirl(112, 62, 0.72, ink)
  return steam + sticks + bowl + band + rim + noodles
}

function walk(ink: string, cloth: string): string {
  const sun = `<circle cx="306" cy="76" r="30" fill="none" stroke="${ink}" stroke-width="8"/><circle cx="306" cy="76" r="13" fill="${ink}"/>`
  const far = ridge([[0, 262], [44, 206], [72, 226], [146, 92], [184, 148], [206, 128], [262, 214], [296, 182], [344, 236], [400, 196]], 330, ink, cloth, 9)
  const snow = `<path fill="${cloth}" d="M146 104L123 146L139 138L147 156L158 140L171 147Z"/>`
  const ground = `<path fill="${ink}" d="M0 318Q90 292 190 316T400 306V400H0Z"/>`
  const path = `<path fill="${cloth}" d="M150 400C166 370 262 372 250 348C242 332 164 336 176 318C180 311 196 309 208 306L214 311C204 315 197 317 197 322C200 332 282 326 290 350C296 374 226 378 214 400Z"/>`
  const blades = range(13).map(i => gouge(12 + i * 30, 392 - (i % 3) * 13, 20 + i * 30, 376 - (i % 3) * 13, 2.2, cloth)).filter((_, i) => i < 4 || i > 9).join('')
  return sun + far + snow + ground + path + blades + deodar(58, 356, 128, ink, cloth) + deodar(342, 366, 152, ink, cloth) + deodar(98, 372, 92, ink, cloth)
}

function stay(ink: string, cloth: string): string {
  const moon = `<path fill="${ink}" d="M330 34a34 34 0 1 0 22 60a42 42 0 0 1 -22 -60Z"/>`
  const stars = [[72, 66], [128, 34], [212, 48], [264, 84], [40, 118]].map(([x, y]) => gouge(x - 9, y, x + 9, y, 3, ink) + gouge(x, y - 9, x, y + 9, 3, ink)).join('')
  const roof = `<path fill="${ink}" d="M200 96L370 200L352 214H48L30 200Z"/>`
  const slates = range(5).map(r => range(5 + r * 2).map(i => {
    const n = 5 + r * 2
    const y = 128 + r * 17
    const half = 38 + r * 27
    const x = 200 - half + (i + 0.5) * ((half * 2) / n)
    return `<path d="M${f(x - 8)} ${y}q8 11 16 0" fill="none" stroke="${cloth}" stroke-width="3"/>`
  }).join('')).join('')
  const walls = `<rect x="66" y="214" width="268" height="152" fill="${ink}"/>`
  const upper = [92, 156, 220, 284].map(x => `<path fill="${cloth}" d="M${x - 15} 256V236q15-14 30 0V256Z"/><path d="M${x} 230v26" stroke="${ink}" stroke-width="3"/>`).join('')
  const rail = `<rect x="46" y="262" width="308" height="8" fill="${cloth}"/><rect x="46" y="266" width="308" height="26" fill="${ink}"/>` + range(19).map(i => `<rect x="${54 + i * 16}" y="272" width="7" height="15" fill="${cloth}"/>`).join('')
  const lower = `<path fill="${cloth}" d="M178 366V318q22-20 44 0V366Z"/><path d="M200 308V366" stroke="${ink}" stroke-width="3"/><rect x="92" y="312" width="44" height="32" fill="${cloth}"/><rect x="264" y="312" width="44" height="32" fill="${cloth}"/><path d="M114 312v32M92 328h44M286 312v32M264 328h44" stroke="${ink}" stroke-width="3"/>`
  const step = `<rect x="34" y="366" width="332" height="14" fill="${ink}"/><rect x="14" y="384" width="372" height="8" fill="${ink}"/>`
  const smoke = swirl(292, 128, 0.5, ink, -1)
  return moon + stars + smoke + roof + slates + walls + upper + rail + lower + step
}

const DRAW: Record<FlagId, (ink: string, cloth: string) => string> = { fly, pray, eat, walk, stay }

export function emblemMarkup(id: FlagId, ink: string, cloth: string): string {
  return DRAW[id](ink, cloth)
}

export function emblemSvg(id: FlagId, ink: string, cloth: string, size = 400): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 400 400">${emblemMarkup(id, ink, cloth)}</svg>`
}
