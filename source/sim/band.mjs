/* The cord needs room: three turns of it lie round the neck. Cloth that would cover them or stick through them is pressed down
   (the pleats of the ball) or lifted (the collar), softly, so it bulges over the cord as it would under tension. */
import * as G from './grid.mjs';
const { NA, NR, NECK } = G, WAYS = 96, ring = G.INNER.findIndex((v) => v > NECK - .02);
export function girdle(pos) {
  let y = 0; for (let i = 0; i < NA; i++) y += pos[(ring * NA + i) * 3 + 1]; y /= NA; const line = new Float64Array(WAYS).fill(.3);
  for (let k = (ring - 1) * NA; k < (ring + 2) * NA; k++) { const x = pos[k * 3], z = pos[k * 3 + 2], i = (Math.round(Math.atan2(x, z) / G.TAU * WAYS) + WAYS) % WAYS; line[i] = Math.max(line[i], Math.hypot(x, z)); }
  for (let n = 0; n < 60; n++) for (let i = 0; i < WAYS; i++) line[i] = Math.max(line[i], (line[(i + 1) % WAYS] + line[(i + WAYS - 1) % WAYS]) / 2 * .99786);
  return { y, at: (t) => { const u = ((t / G.TAU * WAYS) % WAYS + WAYS) % WAYS, i = Math.floor(u); return G.mix(line[i % WAYS], line[(i + 1) % WAYS], u - i); } };
}
const soft = (x, w) => x < -w ? 0 : x > w ? x : (x + w) * (x + w) / (4 * w);
/* pos: one moment, k: how much of it (0 to 1), high: half the height that the cord takes, back: tells how much was moved */
export function band(pos, k, high = .085, wide = .03, loose = .085, slope = .2) {
  const { y, at } = girdle(pos); let most = 0, count = 0;
  for (let j = 8; j < NR; j++) for (let i = 0; i < NA; i++) {
    const s = G.ringS(j, G.angleOf(i)), below = 1 - G.smooth(NECK - .10, NECK - .01, s), above = G.smooth(NECK + .01, NECK + .10, s) * (1 - G.smooth(3.45, 3.70, s)); if (!below && !above) continue;
    const o = (j * NA + i) * 3, r = Math.hypot(pos[o], pos[o + 2]), L = at(Math.atan2(pos[o], pos[o + 2])), a = G.smooth(L - .02, L + .025, r); if (!a) continue;
    // On the ball the pleats keep some of their height, and the shoulder falls away from the cord. Otherwise it would look cut off.
    const h = pos[o + 1] - y, far = Math.max(0, r - L), d = below ? -below * soft(h + high * a + slope * far * Math.exp(-far * 2.2), G.mix(wide, loose, G.smooth(.02, .16, far))) : above * soft(high * a - h, wide); if (!d) continue;
    pos[o + 1] += d * a * k; if (Math.abs(d * a) > .004) count++; most = Math.max(most, Math.abs(d * a));
  }
  return { most, count };
}
