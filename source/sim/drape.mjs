/* A cloth simulation that is run once, offline: node drape.mjs OUT.bin
   A square of satin lies flat, is drawn up around the grain, tied, twisted into a core, and pushed down so that a collar rolls out.
   The guide curves (curves.mjs) say where the cloth as a whole goes. The folds, their number and their form come from the cloth itself:
   it is too wide for the smaller circle, it resists bending, it touches itself and the ball. */
import { writeFileSync } from 'node:fs';
import * as G from './grid.mjs'; import * as C from './curves.mjs';
const { NA, NR, NECK, SIDE, TAU, clamp, mix, smooth } = G, { DS, NS } = C;
const arg = (name, d) => { const a = process.argv.find((s) => s.startsWith(name + '=')); return a ? +a.split('=')[1] : d; };
const OUT = process.argv[2] || 'frames.bin';
const FRAMES_G = arg('fg', 50), FRAMES_W = arg('fw', 44), FRAMES_T = arg('ft', 6), SUB = arg('sub', 60);
const B1 = arg('b1', .4), B2 = arg('b2', .2), B4 = arg('b4', 0), B7 = arg('b7', 0), K_BEND_S = arg('bends', .3), K_PULL = arg('pull', .012), SEED = arg('seed', 5), D = arg('d', .042), PLEATS = arg('pleats', 17), GRAV = arg('grav', .00001);

function seeded(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const rnd = seeded(SEED);
const N = NA * NR, id = (i, j) => ((i + NA) % NA) + j * NA;
const S = new Float64Array(N), TH = new Float64Array(N), FX = new Float64Array(N), FZ = new Float64Array(N);
for (let j = 0; j < NR; j++) for (let i = 0; i < NA; i++) { const k = id(i, j), t = G.angleOf(i), s = G.ringS(j, t); S[k] = s; TH[k] = t; FX[k] = s * Math.cos(t); FZ[k] = s * Math.sin(t); }

/* ---- how much wider than its circle the cloth is, at the end */
const keyed = (keys) => (s) => { let i = 0; while (i < keys.length - 2 && s > keys[i + 1][0]) i++; const [a, va] = keys[i], [b, vb] = keys[i + 1]; const t = clamp((s - a) / (b - a)); return mix(va, vb, t * t * (3 - 2 * t)); };
const LOW = arg('low', .02), TOP = arg('top', 1.7), RUFF = arg('ruff', 1.9);
const spareFlower = keyed([[0, 1], [.95, 1], [1.5, 1.05 + LOW], [2.0, 1.26 + LOW * 2], [2.6, 2.15], [3.0, 2.2], [3.45, RUFF + .2], [4.2, RUFF - .3], [4.8, RUFF - .5]]);
const spareDone = keyed([[0, 1], [.95, 1], [1.5, 1.05 + LOW], [2.0, 1.26 + LOW * 2], [2.6, 2.15], [2.85, 1.80], [3.1, TOP], [3.35, TOP + .1], [3.7, 1.25], [4.8, 1.25]]);

const flowerCurve = C.chain(C.flower), doneCurve = C.chain(C.done);
const ZIP = arg('zip', .26), HAND = arg('hand', .26), PUSH = arg('push', .52), TURN = arg('turn', .24), TURNED = arg('turned', .90), TIP = arg('tip', .3), TIPS = arg('tips', 4.42), zip = new Float64Array(NS), TWIST = arg('twist', .85) * TAU, SWIRL = arg('swirl', .24), TW0 = arg('tw0', 3.3), TW1 = arg('tw1', 1.3);

/* ---- the state of the guides at a moment q: 0..1 gather, 1..2 twist into a core with a collar, 2..2.2 the cord pulls tight */
const guide = { r: null, y: null, c: new Float64Array(NS), sn: new Float64Array(NS), ease: new Float64Array(NS), fold: new Float64Array(NS), swirl: new Float64Array(NS), w: 0, g: 0, cord: 9, inner: .2 };
function setGuide(q) {
  const g = clamp(q), w = clamp(q - 1), tie = clamp((q - 2) / .2), p = Math.pow(g, .85);
  const ang = new Float64Array(NS);
  // The hand closes round the cloth just above the ball and twists it, from the neck upwards. Then it pushes the column down, and the collar rolls out.
  for (let i = 0; i < NS; i++) {
    const s = i * DS, lift = smooth(0, .20, w), from = ZIP * clamp((s - 2.6) / 2.0), z = smooth(from, from + HAND, w), out = smooth(PUSH, PUSH + .42, w);
    zip[i] = z; ang[i] = w > 0 ? mix(mix(mix(C.flower[i], C.lifted[i], lift), C.column[i], z), C.done[i], out) : C.flower[i] * p;
  }
  const c = C.chain(ang); guide.r = c.r; guide.y = c.y; guide.g = g; guide.w = w; guide.tie = tie;
  for (let i = 0; i < NS; i++) {
    const s = Math.max(.01, i * DS); guide.c[i] = Math.cos(ang[i]); guide.sn[i] = Math.sin(ang[i]);
    const spare = 1 + (mix(spareFlower(s), spareDone(s), smooth(0, .8, w)) - 1) * smooth(0, .85, g);
    const want = spare * c.r[i] / s; guide.ease[i] = want > 1 ? 1 : want; if (want > .9) { const t = clamp((want - .9) / .2); guide.ease[i] = .9 + .1 * (1 - (1 - t) * (1 - t)); }
    const sp = guide.ease[i] * s / Math.max(.05, c.r[i]), m = mix(M1, M2, smooth(EARLY, EARLY + .55, s)), wave = TAU * c.r[i] / m; guide.fold[i] = Math.min(.24, wave / 2 * Math.sqrt(Math.max(0, sp * sp - 1)));
    guide.swirl[i] = SWIRL * p * smooth(.9, NECK, s) + .10 * smooth(0, .6, w) * smooth(1.6, NECK, s) + TWIST * smooth(TURN, TURNED, w) * clamp((s - TW0) / TW1);
  }
  guide.cord = g < 1 ? 9 : mix(mix(.70, .62, smooth(0, .5, w)), TIGHT, tie); guide.rope = Math.max(.55 * smooth(.3, .9, w), smooth(0, .7, tie));
}

/* ---- where the hands lay the folds: broad ones that begin low on the ball, and one more between most of them near the neck.
   They are uneven on purpose. The cloth then settles into its own form around them. */
const TIGHT = arg('tight', .54), FOLLOW = arg('follow', .05), EARLY = arg('early', 1.90), BROAD = arg('broad', .05), FINE = arg('fine', .035), M3 = arg('m3', 22);
const M1 = arg('m1', 9), M2 = arg('m2', 15), KP = arg('kp', .05), KPW = arg('kpw', .02);
const wander = (M, n) => Array.from({ length: n }, (_, i) => [i + 1, rnd() * TAU, M * (.13 + .10 * rnd()) / Math.sqrt(i + 1)]);
const w1 = wander(M1, 5), w2 = wander(M2, 7), size1 = wander(1, 5), size2 = wander(1, 6), w3 = wander(M3, 7), size3 = wander(1, 9), size4 = wander(1, 7);
const phase = (M, list, t, more) => { let v = M * t; for (const [k, f, a] of list) v += a * more * Math.sin(k * t + f) / k; return v; };
const UNEVEN = arg('uneven', 2.6), SLANT = arg('slant', 1.0), LUMP = arg('lump', .010);
const uneven = (list, t) => { let v = 0; for (const [k, f, a] of list) v += a * Math.sin((k + 1) * t + f); return clamp(1 + UNEVEN * v, .35, 1.6); };
const ridge = (p) => { const x = Math.abs(Math.sin(p / 2)); return (Math.sqrt(x * x + .03) - .1732) / .8417; };       // round on top, narrow between
const R1 = new Float64Array(N0()), R2 = new Float64Array(N0()), R3 = new Float64Array(N0()); function N0() { return NA * NR; }
for (let k = 0; k < NA * NR; k++) { const t = TH[k], s2 = S[k], more = mix(.7, 1.25, smooth(1.2, 2.8, s2)); R1[k] = ridge(phase(M1, w1, t + .05 * Math.sin(s2 * 2.1), more)) * uneven(size1, t); R2[k] = ridge(phase(M2, w2, t + SLANT * smooth(2.5, 3.4, s2) * .30, more)) * uneven(size2, t + s2 * .35); }
// Fine pleats: each has its own length, so they end at different heights.
for (let k = 0; k < NA * NR; k++) if (S[k] < NECK) { const t = TH[k], long = uneven(size3, t), from = mix(2.20, 1.45, clamp((long - .35) / 1.25)); R3[k] = (ridge(phase(M3, w3, t, 1)) - .35) * uneven(size4, t) * smooth(from, from + .5, S[k]) * (1 - smooth(2.44, 2.58, S[k])); }
/* Grain presses through the cloth a little. */
const lumps = Array.from({ length: 170 }, () => { const u = rnd(), a = rnd() * TAU, s = .55 + 1.75 * Math.sqrt(u); return [Math.cos(a) * s, Math.sin(a) * s, .10 + .09 * rnd(), .4 + .6 * rnd()]; }), LU = new Float64Array(NA * NR);
for (let k = 0; k < NA * NR; k++) if (S[k] < 2.45) { let v = 0; for (const [x, z, w, a] of lumps) { const d = ((FX[k] - x) ** 2 + (FZ[k] - z) ** 2) / (w * w); if (d < 9) v += a * Math.exp(-d / 2); } LU[k] = LUMP * Math.min(1.6, v) * (1 - smooth(2.0, 2.45, S[k])); }

/* ---- constraints */
const E = []; // [a, b, flat length, kind]
const len0 = (a, b) => Math.hypot(FX[a] - FX[b], FZ[a] - FZ[b]);
const ringPairs = [], radial = [], shear = [];
for (let j = 1; j < NR; j++) for (let i = 0; i < NA; i++) {
  const k = id(i, j), r = id(i + 1, j); ringPairs.push([k, r, len0(k, r)]);
  if (j < NR - 1) { const u = id(i, j + 1), v = id(i + 1, j + 1); radial.push([k, u, len0(k, u)]); shear.push([k, v, 0], [r, u, 0]); }
}
const pack = (list) => ({ n: list.length, a: Int32Array.from(list, (e) => e[0]), b: Int32Array.from(list, (e) => e[1]), l: Float64Array.from(list, (e) => e[2]) });
const cRing = pack(ringPairs), cRad = pack(radial), cShear = pack(shear), restRing = new Float64Array(cRing.n), restShear = new Float64Array(cShear.n);
const lookup = (t, s) => { const f = s / DS, i = Math.min(NS - 2, f | 0); return t[i] + (t[i + 1] - t[i]) * (f - i); };
/* The cloth is eased in where it is gathered: rest lengths across the folds are shorter there. */
function setRest() {
  for (let e = 0; e < cRing.n; e++) restRing[e] = cRing.l[e] * lookup(guide.ease, (S[cRing.a[e]] + S[cRing.b[e]]) / 2);
  for (let e = 0; e < cShear.n; e++) {
    const a = cShear.a[e], b = cShear.b[e], s = (S[a] + S[b]) / 2, t = Math.atan2((FZ[a] + FZ[b]) / 2, (FX[a] + FX[b]) / 2), dx = FX[b] - FX[a], dz = FZ[b] - FZ[a], cr = Math.cos(t), sr = Math.sin(t);
    const rad = dx * cr + dz * sr, tan = (-dx * sr + dz * cr) * lookup(guide.ease, s); restShear[e] = Math.hypot(rad, tan);
  }
}

/* ---- the moving points */
const px = new Float64Array(N), py = new Float64Array(N), pz = new Float64Array(N), qx = new Float64Array(N), qy = new Float64Array(N), qz = new Float64Array(N), nx = new Float64Array(N), ny = new Float64Array(N), nz = new Float64Array(N);
const waves = Array.from({ length: 9 }, () => [PLEATS - 4 + Math.floor(rnd() * 9), rnd() * TAU, .5 + rnd()]), broad = Array.from({ length: 5 }, (_, i) => [i + 2, rnd() * TAU, rnd()]);
const bump = (t) => { let v = 0; for (const [m, f, a] of waves) v += a * Math.cos(m * t + f); return v / 4; };
for (let k = 0; k < N; k++) {
  const s = S[k], t = TH[k]; px[k] = FX[k]; pz[k] = FZ[k];
  let low = 0; for (const [m, f, a] of broad) low += a * Math.cos(m * t + f + s * .9);
  py[k] = .012 + .010 * smooth(.9, 2.6, s) * (1 + bump(t)) + .012 * smooth(1.2, 3.4, s) * (1 + low / 2) + .02 * Math.pow(smooth(3.6, 4.8, s), 2);
}
qx.set(px); qy.set(py); qz.set(pz);
const flat = { x: px.slice(), y: py.slice(), z: pz.slice() };

function normals() {
  for (let j = 1; j < NR; j++) for (let i = 0; i < NA; i++) {
    const k = id(i, j), l = id(i - 1, j), r = id(i + 1, j), d = id(i, j - 1), u = id(i, Math.min(NR - 1, j + 1));
    const ax = px[r] - px[l], ay = py[r] - py[l], az = pz[r] - pz[l], bx = px[u] - px[d], by = py[u] - py[d], bz = pz[u] - pz[d];
    let x = by * az - bz * ay, y = bz * ax - bx * az, z = bx * ay - by * ax; const n = Math.hypot(x, y, z) || 1; nx[k] = -x / n; ny[k] = -y / n; nz[k] = -z / n;
  }
}
function pull(c, rest, k) {
  const { n, a, b } = c;
  for (let e = 0; e < n; e++) {
    const i = a[e], j = b[e]; const dx = px[j] - px[i], dy = py[j] - py[i], dz = pz[j] - pz[i], d = Math.sqrt(dx * dx + dy * dy + dz * dz) + 1e-9, f = k * .5 * (d - rest[e]) / d;
    px[i] += dx * f; py[i] += dy * f; pz[i] += dz * f; px[j] -= dx * f; py[j] -= dy * f; pz[j] -= dz * f;
  }
}
/* Bending: a point is drawn to the middle between its neighbours, but only at right angles to the cloth. */
function bendRing(step, k0) {
  for (let j = 4; j < NR; j++) for (let i = 0; i < NA; i++) {
    const k = id(i, j), a = id(i - step, j), b = id(i + step, j), c = (px[a] + px[b]) / 2 - px[k], d = (py[a] + py[b]) / 2 - py[k], e = (pz[a] + pz[b]) / 2 - pz[k];
    const f = k0 * (c * nx[k] + d * ny[k] + e * nz[k]) / 1.5, x = nx[k] * f, y = ny[k] * f, z = nz[k] * f;
    px[k] += x; py[k] += y; pz[k] += z; px[a] -= x / 2; py[a] -= y / 2; pz[a] -= z / 2; px[b] -= x / 2; py[b] -= y / 2; pz[b] -= z / 2;
  }
}
function bendRadial(k0) {
  for (let j = 3; j < NR - 1; j++) for (let i = 0; i < NA; i++) {
    const k = id(i, j), a = id(i, j - 1), b = id(i, j + 1), h1 = S[k] - S[a], h2 = S[b] - S[k], u = h2 / (h1 + h2), v = 1 - u;
    const c = px[a] * u + px[b] * v - px[k], d = py[a] * u + py[b] * v - py[k], e = pz[a] * u + pz[b] * v - pz[k], f = k0 * (c * nx[k] + d * ny[k] + e * nz[k]) / (1 + u * u + v * v), x = nx[k] * f, y = ny[k] * f, z = nz[k] * f;
    px[k] += x; py[k] += y; pz[k] += z; px[a] -= x * u; py[a] -= y * u; pz[a] -= z * u; px[b] -= x * v; py[b] -= y * v; pz[b] -= z * v;
  }
}

/* In the core the four corners of the square lie beside each other like the strands of a rope. */
const EAR = new Float64Array(N), EARC = new Float64Array(N);
for (let k = 0; k < N; k++) { const s = S[k], q = Math.floor(TH[k] / (TAU / 4)), mid = (q + .5) * TAU / 4; EARC[k] = mid; const w = s > SIDE ? TAU / 8 - Math.acos(SIDE / s) : TAU / 8; EAR[k] = clamp((TH[k] - mid) / Math.max(w, .02), -1.15, 1.15); }

function guides() {
  const { g, w, cord } = guide, wd = smooth(0, .8, w);
  for (let j = 1; j < NR; j++) for (let i = 0; i < NA; i++) {
    const k = id(i, j), s = S[k], f = s / DS, t0 = Math.min(NS - 2, f | 0), u = f - t0;
    let r = guide.r[t0] + (guide.r[t0 + 1] - guide.r[t0]) * u; const y = guide.y[t0] + (guide.y[t0 + 1] - guide.y[t0]) * u, tc = guide.c[t0], ts = guide.sn[t0];
    let az = TH[k] + guide.swirl[t0] + (guide.swirl[t0 + 1] - guide.swirl[t0]) * u;
    const inCore = zip[t0] * smooth(3.40, 3.62, s);
    let kn = K_PULL, kt = .02, ka = .004;
    if (s < 1.0) { kn = .2; kt = .2; ka = .1; }
    if (s > NECK + .06) { kn = mix(.004, .02, wd); kt = mix(.01, .03, wd); ka = mix(.003, .006, wd); }
    if (w > 0 && s > 3.0) { const k = FOLLOW * smooth(0, .06, w) * smooth(3.0, 3.5, s); kt = Math.max(kt, k); ka = Math.max(ka, k); }   // the corners turn with the hand
    if (s >= 1.0) kn = Math.max(kn, mix(KP, KPW, smooth(.1, .9, w) * smooth(2.35, 2.75, s)));
    if (inCore > 0) { const e = EAR[k]; az = mix(az, EARC[k] + e * .98 + guide.swirl[t0] + (guide.swirl[t0 + 1] - guide.swirl[t0]) * u, inCore); r *= mix(1, (.52 + .60 * Math.cos(clamp(e, -1, 1) * 1.45)) * (1 - TIP * smooth(TIPS, 4.76, s)), inCore); kn = mix(kn, .16, inCore); kt = mix(kt, .16, inCore); ka = mix(ka, .16, inCore); }
    let x = px[k], z = pz[k], rho = Math.sqrt(x * x + z * z) + 1e-9, h = py[k];
    // folds: they stand on the ball, hang inwards from the cord at the neck, and lie on both sides of the line in the collar
    const near = smooth(EARLY, EARLY + .55, s), A = (s < NECK ? mix(Math.min(BROAD, guide.fold[t0]), guide.fold[t0], smooth(1.95, 2.5, s)) : guide.fold[t0]) * (1 - inCore) * mix(1, .55, smooth(3.6, 4.5, s)), wave = mix(R1[k], R2[k] * .82 + R1[k] * .22, near), sit = s < NECK ? smooth(2.05, NECK, s) : mix(1, .5, smooth(NECK, NECK + .22, s));
    // many small pleats below the cord, which die out on the shoulder of the ball
    const off = A * (wave - sit) + FINE * g * g * smooth(.4, 1, g) * R3[k];
    const dr = rho - r - off * ts, dy = h - y + off * tc; let dn = dr * ts - dy * tc; const dt = dr * tc + dy * ts;
    // The ball of grain carries the cloth from inside. Near the neck there is room between the folds.
    const room = inCore > .5 ? 9 : s < NECK ? .34 * smooth(2.02, 2.55, s) * g : 9;
    let mn = -dn * kn; const depth = dn + off - LU[k] * g; if (depth < -room) mn = -depth - room;
    let mt = -dt * kt;
    let nr = rho + mn * ts + mt * tc, nyy = h - mn * tc + mt * ts;
    if (s > NECK - .05 && s < NECK + .07 && nr > cord) nr = mix(nr, cord, .6);
    if (s > 2.2 && s < 3.3 && nr < .22) nr = .22;
    // The cord needs its place: two turns, one above the other, and the cloth swells round them.
    if (guide.rope > 0 && s > 2.0 && s < 3.1 && Math.abs(s - NECK) > .06) { const a = (nr - (cord + .032)) / .052, b = (nyy - C.neck.y) / .088, d2 = a * a + b * b, big = guide.rope * guide.rope; if (d2 < big && d2 > 1e-6) { const k = Math.sqrt(big / d2); nr = cord + .032 + a * k * .052; nyy = C.neck.y + b * k * .088; } }
    // The handle stands in the middle of the collar.
    if (w > .2 && s > NECK + .08 && s < 3.38 && nyy > guide.y[Math.round(3.45 / DS)] - .02) { const lim = mix(.24, .41, smooth(.2, .7, w)); if (nr < lim) nr = mix(nr, lim, .5); }
    if (nyy < .012) nyy = .012;
    let da = Math.atan2(z, x) - az; da -= TAU * Math.round(da / TAU); const m = -da * ka, cs = Math.cos(m), sn = Math.sin(m), sc = nr / rho; const X = (x * cs - z * sn) * sc, Z = (x * sn + z * cs) * sc;
    px[k] = X; pz[k] = Z; py[k] = nyy;
  }
  for (let i = 0; i < NA; i++) { px[i] = 0; py[i] = .012; pz[i] = 0; }
}

/* On the ball folds may be steep, but they do not tip over: there a fold lying on its side looks like a cut in the cloth. */
const UPRIGHT = arg('upright', .30), J0 = G.INNER.findIndex((s) => s > .9), J1 = G.INNER.findIndex((s) => s > 2.50), ROW = new Float64Array(NA + 1);
function upright() {
  for (let j = J0; j < J1; j++) {
    const least = UPRIGHT * TAU / NA * (1 - .8 * smooth(2.36, 2.50, G.INNER[j])); let n = 0;
    for (let i = 0; i < NA; i++) { const a = id(i, j), b = id(i + 1, j); let d = Math.atan2(pz[b], px[b]) - Math.atan2(pz[a], px[a]); d -= TAU * Math.round(d / TAU); ROW[i] = d; if (d < least) n++; }
    if (!n) continue;
    for (let i = 0; i < NA; i++) { const lack = least - ROW[i]; if (lack <= 0) continue; for (const [k, m] of [[id(i, j), -lack / 2], [id(i + 1, j), lack / 2]]) { const c = Math.cos(m), q = Math.sin(m), x = px[k], z = pz[k]; px[k] = x * c - z * q; pz[k] = x * q + z * c; } }
  }
}

/* The cloth cannot pass through itself. Points that are close in space but not along the cloth push each other apart. */
const firstJ = G.INNER.findIndex((s) => s > 1.9), HASH = 1 << 15, head = new Int32Array(HASH), next = new Int32Array(N);
const hash = (a, b, c) => ((a * 73856093) ^ (b * 19349663) ^ (c * 83492791)) & (HASH - 1);
let hits = 0;
function apart() {
  head.fill(-1); const inv = 1 / D, from = firstJ * NA, w = guide.w; hits = 0;
  for (let k = from; k < N; k++) { const h = hash(Math.floor(px[k] * inv), Math.floor(py[k] * inv), Math.floor(pz[k] * inv)); next[k] = head[h]; head[h] = k; }
  for (let k = from; k < N; k++) {
    if (w > .15 && S[k] > 3.5) continue;
    const cx = Math.floor(px[k] * inv), cy = Math.floor(py[k] * inv), cz = Math.floor(pz[k] * inv), jk = (k / NA) | 0, ik = k - jk * NA, es = lookup(guide.ease, S[k]);
    for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) for (let c = -1; c <= 1; c++) {
      for (let m = head[hash(cx + a, cy + b, cz + c)]; m >= 0; m = next[m]) {
        if (m <= k) continue; if (w > .15 && S[m] > 3.5) continue;
        const dx = px[m] - px[k], dy = py[m] - py[k], dz = pz[m] - pz[k], d2 = dx * dx + dy * dy + dz * dz; if (d2 >= D * D || d2 < 1e-12) continue;
        const ds = S[m] - S[k]; let dt = Math.abs(TH[m] - TH[k]); if (dt > Math.PI) dt = TAU - dt; const along = Math.hypot(ds, dt * S[k] * es); if (along < D * 2.1) continue;
        const d = Math.sqrt(d2), f = .5 * (D - d) / d * .7; hits++;
        px[k] -= dx * f; py[k] -= dy * f; pz[k] -= dz * f; px[m] += dx * f; py[m] += dy * f; pz[m] += dz * f;
      }
    }
  }
}

function substep(n) {
  for (let k = 0; k < N; k++) { const x = px[k], y = py[k], z = pz[k], d = .90; px[k] += (x - qx[k]) * d; py[k] += (y - qy[k]) * d - GRAV; pz[k] += (z - qz[k]) * d; qx[k] = x; qy[k] = y; qz[k] = z; }
  if (n % 2 === 0) normals();
  bendRing(1, B1); bendRing(2, B2); if (B4) bendRing(4, B4); if (B7) bendRing(7, B7); bendRadial(K_BEND_S);
  pull(cShear, restShear, .12); pull(cRad, cRad.l, .9); pull(cRing, restRing, .7); pull(cRad, cRad.l, .9);
  guides(); if (guide.g > .4 && n % 2 === 0) apart(); if (UPRIGHT) upright();
}

const total = FRAMES_G + FRAMES_W + FRAMES_T, qs = [], store = new Float32Array((total + 1) * N * 3);
const keep = (f) => { for (let k = 0; k < N; k++) { store[(f * N + k) * 3] = px[k]; store[(f * N + k) * 3 + 1] = py[k]; store[(f * N + k) * 3 + 2] = pz[k]; } };
qs.push(0); keep(0); const start = Date.now();
for (let f = 1; f <= total; f++) {
  const q = f <= FRAMES_G ? f / FRAMES_G : f <= FRAMES_G + FRAMES_W ? 1 + (f - FRAMES_G) / FRAMES_W : 2 + .2 * (f - FRAMES_G - FRAMES_W) / FRAMES_T, before = qs[qs.length - 1];
  for (let n = 0; n < SUB; n++) { if (n % 6 === 0) { setGuide(mix(before, q, (n + 6) / SUB)); setRest(); } substep(n); }
  qs.push(q); keep(f);
  if (f % 10 === 0) { let worst = 0; for (let e = 0; e < cRad.n; e++) { const a = cRad.a[e], b = cRad.b[e], d = Math.hypot(px[a] - px[b], py[a] - py[b], pz[a] - pz[b]) / cRad.l[e]; worst = Math.max(worst, Math.abs(d - 1)); } console.log(`q ${q.toFixed(2)} touching ${hits} stretch ${worst.toFixed(2)} ${((Date.now() - start) / 1000).toFixed(1)} s`); }
}
{ normals(); let over = 0, all = 0; for (let j = J0; j < J1; j++) for (let i = 0; i < NA; i++) { const k = id(i, j), r = Math.hypot(px[k], pz[k]) || 1; all++; if ((nx[k] * px[k] + nz[k] * pz[k]) / r * (S[k] < 2.2 ? 1 : 1) < -.05) over++; } { const bins = Array.from({ length: 8 }, () => [0, 0, 9]); for (let k = 0; k < N; k++) if (S[k] > 3.6) { const b = Math.min(7, Math.max(0, Math.floor((py[k] - 1.9) / .14))), r = Math.hypot(px[k], pz[k]); bins[b][0] = Math.max(bins[b][0], r); } console.log('core radius from below', bins.map((b) => b[0].toFixed(2)).join(' ')); }
  console.log('tipped over on the ball', (over / all * 100).toFixed(2), '%'); }
writeFileSync(OUT, Buffer.from(store.buffer)); writeFileSync(OUT + '.json', JSON.stringify({ NA, NR, q: qs, frames: qs.length }));
console.log('frames', qs.length, 'in', ((Date.now() - start) / 1000).toFixed(1), 's');
