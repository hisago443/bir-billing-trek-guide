/**
 * One path leaves Bir and keeps going: up to Billing, along the ridge to Rajgundha, up the Uhl valley,
 * over Thamsar Pass and down to Bara Bhangal. Kilometres walked against metres above the sea.
 *
 * Sources: trails from OpenStreetMap contributors (ODbL), heights from Terrain Tiles on AWS.
 */
export const LONG_PATH = {
  length: 48.3,
  points: [
    [0.0, 1553], [0.3, 1679], [1.4, 2038], [2.5, 2321], [3.8, 2481], [5.5, 2596], [6.7, 2642], [7.2, 2645], [8.5, 2733], [9.4, 2734], [10.0, 2713], [10.7, 2651], [11.2, 2635], [11.8, 2580], [12.8, 2529], [15.8, 2525], [16.7, 2559], [18.8, 2757], [19.3, 2741], [20.0, 2676], [20.9, 2699], [21.7, 2872], [22.6, 2941], [23.9, 2990], [25.4, 3123], [26.3, 3254], [27.5, 3341], [29.2, 3523], [29.8, 3657], [30.5, 3894], [31.6, 4148], [32.7, 4502], [34.0, 4692], [35.0, 4570], [35.8, 4424], [36.5, 4347], [37.3, 4327], [38.0, 4269], [40.0, 3990], [41.9, 3578], [42.9, 3471], [45.3, 3050], [46.2, 2816], [47.1, 2529], [47.3, 2521], [47.7, 2544], [48.3, 2510],
  ],
} as const

/** Height of the path a given number of kilometres from Bir. */
export function heightAt(km: number): number {
  const { points } = LONG_PATH
  const next = points.findIndex(([at]) => at >= km)
  if (next <= 0) return points[next === 0 ? 0 : points.length - 1][1]
  const [x0, y0] = points[next - 1]
  const [x1, y1] = points[next]
  return y0 + ((y1 - y0) * (km - x0)) / (x1 - x0)
}
