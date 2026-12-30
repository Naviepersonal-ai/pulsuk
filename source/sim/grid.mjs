/* The mesh of the cloth: NA lines that run out from the middle and NR rings around it.
   Rings are circles up to the neck and slowly take the shape of the square after it. */
export const NA = 192, SIDE = 3.45, CORNER = .24, NECK = 2.60, ROUND_TO = 2.84, OUT = 26;
export const TAU = Math.PI * 2;
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const mix = (a, b, t) => a + (b - a) * t;
export const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };

const inner = [0];
for (let s = 0; s < ROUND_TO - .001;) { const d = s < 1.5 ? .125 : mix(.125, .052, smooth(1.5, 2.3, s)); s += d; inner.push(s); }
const fix = ROUND_TO / inner[inner.length - 1]; for (let j = 0; j < inner.length; j++) inner[j] *= fix;
export const INNER = inner, NR = inner.length + OUT;

/* distance from the middle to the hem in direction t: a square with rounded corners */
export function border(t) {
  let a = Math.abs(((t % (TAU / 4)) + TAU / 4) % (TAU / 4)); if (a > TAU / 8) a = TAU / 4 - a;       // 0 at the middle of a side, 45 degrees at a corner
  const c = SIDE - CORNER, y = SIDE * Math.tan(a);
  if (y <= c) return SIDE / Math.cos(a);
  const b = c * (Math.cos(a) + Math.sin(a)); return b + Math.sqrt(Math.max(0, b * b - 2 * c * c + CORNER * CORNER));
}
export const angleOf = (i) => i / NA * TAU;
export function ringS(j, t) { if (j < inner.length) return inner[j]; const f = (j - inner.length + 1) / OUT; return ROUND_TO + (border(t) - ROUND_TO) * f; }
