/* The body without its folds: a curve r(s), y(s) turned around the axis. s is the distance along the cloth from its middle.
   Every curve is a chain of directions, so the cloth keeps its length while one shape bends into the next. */
import { clamp, mix, smooth, NECK, SIDE, TAU } from './grid.mjs';
export const DS = .01, NS = 500, DEG = Math.PI / 180;
const arg = (name, d) => { const a = process.argv.find((s) => s.startsWith(name + '=')); return a ? +a.split('=')[1] : d; };
const DROOP = arg('droop', 1.2), CORE = arg('core', .395), HIGH = arg('high', 3.02), LIP = arg('lip', 1);
const at = (keys, s) => { let i = 0; while (i < keys.length - 2 && s > keys[i + 1][0]) i++; const [a, va] = keys[i], [b, vb] = keys[i + 1]; return mix(va, vb, clamp((s - a) / (b - a))); };
const table = (f) => Float64Array.from({ length: NS }, (_, i) => f(i * DS));
export function soften(t, w) { const r = Math.ceil(w * 2.5 / DS), out = new Float64Array(NS); for (let i = 0; i < NS; i++) { let n = 0, v = 0; for (let k = -r; k <= r; k++) { const g = Math.exp(-.5 * (k * DS / w) ** 2), j = i + k; v += g * (j < 0 ? 2 * t[0] - t[-j] : t[Math.min(NS - 1, j)]); n += g; } out[i] = v / n; } return out; }
export function chain(angle) { const r = new Float64Array(NS), y = new Float64Array(NS); for (let i = 1; i < NS; i++) { const a = (angle[i] + angle[i - 1]) / 2; r[i] = r[i - 1] + Math.cos(a) * DS; y[i] = y[i - 1] + Math.sin(a) * DS; } return { r, y, a: angle }; }

/* A smooth curve through points gives the rolled collar and the twisted core. */
function through(pts) {
  const out = []; const P = (i) => pts[clamp(i, 0, pts.length - 1)];
  for (let i = 0; i < pts.length - 1; i++) for (let k = 0; k < 40; k++) { const t = k / 40, [a, b, c, d] = [P(i - 1), P(i), P(i + 1), P(i + 2)]; out.push([0, 1].map((n) => .5 * (2 * b[n] + (c[n] - a[n]) * t + (2 * a[n] - 5 * b[n] + 4 * c[n] - d[n]) * t * t + (3 * b[n] - a[n] - 3 * c[n] + d[n]) * t * t * t))); }
  out.push(pts[pts.length - 1]); return out;
}
/* direction of that curve at each distance from the neck, without jumps of a full turn */
function directions(line, from) {
  const len = [0]; for (let i = 1; i < line.length; i++) len.push(len[i - 1] + Math.hypot(line[i][0] - line[i - 1][0], line[i][1] - line[i - 1][1]));
  const dir = []; for (let i = 1; i < line.length; i++) { let a = Math.atan2(line[i][1] - line[i - 1][1], line[i][0] - line[i - 1][0]); if (i > 1) while (a - dir[i - 2] > Math.PI) a -= TAU; if (i > 1) while (a - dir[i - 2] < -Math.PI) a += TAU; dir.push(a); }
  return { f: (s) => { const e = s - from; if (e <= 0) return dir[0]; let i = 0; while (i < dir.length - 1 && len[i + 1] < e) i++; return dir[i]; }, length: len[len.length - 1] };
}

const BALL = [[0, 0], [.40, 0], [1.02, 52], [1.50, 88], [2.10, 128], [2.38, 154], [2.47, 156]];
export const ballKeys = BALL;
// Held at the neck, the corners stand up like petals and bow outwards at their tips.
const droop = (a, b) => mix(a, b, DROOP);
export const flower = soften(table((s) => at([...BALL, [2.57, 118], [2.66, 84], [2.80, 78], [3.10, droop(67, 72)], [3.45, droop(56, 60)], [3.80, droop(48, 42)], [4.20, droop(38, 6)], [4.50, droop(32, -38)], [4.80, droop(26, -70)]], s) * DEG), .035);
const base = chain(flower), iN = Math.round(NECK / DS);
export const neck = { r: base.r[iN], y: base.y[iN] };
/* The collar: out from the cord, up, over in a soft roll, down on the inside, and from there up again as the core. */
const n = neck, L = LIP, ROLL = [[n.r, n.y], [n.r + .125 * L, n.y + .075], [n.r + .205 * L, n.y + .19], [n.r + .165 * L, n.y + .30], [n.r + .045, n.y + .345], [n.r - .065, n.y + .30], [n.r - .125, n.y + .20], [n.r - .165, n.y + .150], [CORE + .012, n.y + .205], [CORE + .002, n.y + .34], [CORE, n.y + .7], [CORE, HIGH - .36], [CORE - .012, HIGH - .18], [CORE - .075, HIGH - .05], [CORE - .20, HIGH]];
const roll = directions(through(ROLL), NECK);
export const rollLength = roll.length;
/* As soon as the hand closes, the corners are lifted: they still bow outwards, but less. */
const LIFT = arg('lift', .35), up = (a, b) => mix(a, b, LIFT);
export const lifted = soften(table((s) => (s < 3.10 ? flower[Math.round(s / DS)] / DEG : at([[3.10, up(68, 72)], [3.45, up(60.8, 66)], [3.80, up(40.8, 62)], [4.20, up(-.4, 56)], [4.50, up(-52, 50)], [4.80, up(-89, 44)]], s)) * DEG), .035);
/* The top of the core is a small dome. */
const DOME = arg('dome', 4.26), crown = (s) => 90 + 90 * clamp((s - DOME) / .52);
export const done = soften(table((s) => s < NECK ? flower[Math.round(s / DS)] : s > 3.70 ? crown(s) * DEG : roll.f(s)), .018);
/* Before the collar is pushed out, the cloth stands straight up from the neck as a slim column. */
const lean = (a) => soften(table((s) => (s < 2.50 ? at(BALL, s) : s < 3.52 ? at([[2.50, 156], [2.57, 118], [2.68, a], [3.12, a], [3.45, 90], [3.6, 90]], s) : crown(s)) * DEG), .035);
let lo = 90, hi = 130; for (let i = 0; i < 30; i++) { const m = (lo + hi) / 2; if (chain(lean(m)).r[360] > CORE) lo = m; else hi = m; }
export const column = lean((lo + hi) / 2);
if (process.argv[1]?.endsWith('curves.mjs')) {
  const f = chain(flower), d = chain(done), l = chain(column), p = (c, s) => `s ${s.toFixed(2)} r ${c.r[Math.round(s / DS)].toFixed(3)} y ${c.y[Math.round(s / DS)].toFixed(3)} a ${(c.a[Math.round(s / DS)] / DEG).toFixed(0)}`;
  console.log('neck', neck, 'roll length', rollLength); for (const s of [.4, .8, 1.2, 1.5, 1.8, 2.1, 2.3, 2.5, 2.6, 2.7, 2.9, 3.2, 3.45, 3.6, 4, 4.4, 4.78]) console.log(p(f, s), '|', p(l, s), '|', p(d, s)); console.log('widest', Math.max(...f.r.slice(0, 250)));
}
