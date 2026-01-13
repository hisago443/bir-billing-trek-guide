/**
 * The ground directly under a straight line from the upper take-off at Billing to the landing field
 * in Keori, in metres above sea level at 61 even steps. Height and length are at the same scale.
 *
 * Source: Terrain Tiles on AWS (SRTM and others), sampled at the coordinates mapped in OpenStreetMap.
 */

export const FLIGHT = {
  takeOff: 2441,
  landing: 1413,
  /** Straight-line distance over the ground, in metres. */
  distance: 3880,
  ground: [2441, 2415, 2382, 2347, 2311, 2279, 2250, 2223, 2189, 2165, 2159, 2153, 2133, 2098, 2034, 1958, 1907, 1862, 1833, 1782, 1745, 1718, 1695, 1674, 1665, 1662, 1661, 1659, 1656, 1660, 1671, 1667, 1641, 1608, 1582, 1567, 1555, 1545, 1535, 1532, 1524, 1515, 1507, 1500, 1492, 1485, 1485, 1484, 1482, 1478, 1473, 1468, 1461, 1456, 1448, 1441, 1434, 1428, 1423, 1417, 1413],
} as const
