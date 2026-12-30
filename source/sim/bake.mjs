/* Turns a run of the simulation into the small table that the page loads: node bake.mjs RUN.bin OUT.js
   1. the moments are smoothed over time, 2. for each point it is worked out how much light reaches it, on both sides,
   3. all moments are written as a mix of a few base shapes, 4. those are rounded and packed. */
import { readFileSync, writeFileSync } from 'node:fs';
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import * as G from './grid.mjs'; import { encode, decode } from './codec.mjs'; import { band } from './band.mjs';
const { NA, NR, NECK } = G, P = NA * NR, id = (i, j) => ((i + NA) % NA) + j * NA;

/* ---- light: from many directions, is the point covered? */
const DIRS = 200, dirs = Array.from({ length: DIRS }, (_, i) => { const y = 1 - 2 * (i + .5) / DIRS, r = Math.sqrt(1 - y * y), a = i * 2.399963229728653; return [Math.cos(a) * r, y, Math.sin(a) * r]; });
function light(pos, handle, cordR) {
  // corners of the picture, vertices with their folds, plus the wrapped handle as a simple tube
  const X = [], Y = [], Z = []; for (let k = 0; k < P; k++) { X.push(pos[k * 3]); Y.push(pos[k * 3 + 1]); Z.push(pos[k * 3 + 2]); }
  const tri = []; for (let j = 0; j < NR - 1; j++) for (let i = 0; i < NA; i++) { const a = id(i, j), b = id(i + 1, j), c = id(i, j + 1), d = id(i + 1, j + 1); tri.push(a, c, b, b, c, d); }
  if (handle > .02) { const base = X.length, n = 40, r = .375 * Math.min(1, .5 + handle); for (const y of [1.74, 1.74 + 1.4 * handle]) for (let i = 0; i < n; i++) { X.push(Math.cos(i / n * G.TAU) * r); Y.push(y); Z.push(Math.sin(i / n * G.TAU) * r); } for (let i = 0; i < n; i++) { const a = base + i, b = base + (i + 1) % n; tri.push(a, b, a + n, b, b + n, a + n); } const c = X.length; X.push(0); Y.push(1.74 + 1.4 * handle); Z.push(0); for (let i = 0; i < n; i++) tri.push(base + n + i, base + n + (i + 1) % n, c); }
  const V = X.length, nx = new Float64Array(P), ny = new Float64Array(P), nz = new Float64Array(P);
  for (let j = 0; j < NR; j++) for (let i = 0; i < NA; i++) { const k = id(i, j), jj = Math.max(1, j), l = id(i - 1, jj), r = id(i + 1, jj), d = id(i, Math.max(0, jj - 1)), u = id(i, Math.min(NR - 1, jj + 1)); const ax = X[r] - X[l], ay = Y[r] - Y[l], az = Z[r] - Z[l], bx = X[u] - X[d], by = Y[u] - Y[d], bz = Z[u] - Z[d]; const x = by * az - bz * ay, y = bz * ax - bx * az, z = bx * ay - by * ax, n = Math.hypot(x, y, z) || 1; nx[k] = x / n; ny[k] = y / n; nz[k] = z / n; }
  let R = 0; for (let k = 0; k < P; k++) R = Math.max(R, Math.hypot(X[k], Y[k] - 1.2, Z[k])); R *= 1.02;
  const W = 640, buf = new Float32Array(W * W), out = new Float64Array(P), inn = new Float64Array(P), nOut = new Float64Array(P), nIn = new Float64Array(P), sx = new Float64Array(V), sy = new Float64Array(V), sd = new Float64Array(V);
  for (const [dx, dy, dz] of dirs) {
    buf.fill(-99); let ux = dy, uy = -dx, uz = 0; if (Math.abs(dz) < .5) { ux = dz; uy = 0; uz = -dx; } let n = Math.hypot(ux, uy, uz); ux /= n; uy /= n; uz /= n; const vx = dy * uz - dz * uy, vy = dz * ux - dx * uz, vz = dx * uy - dy * ux, f = W / 2 / R;
    for (let k = 0; k < V; k++) { const y = Y[k] - 1.2; sx[k] = (X[k] * ux + y * uy + Z[k] * uz) * f + W / 2; sy[k] = (X[k] * vx + y * vy + Z[k] * vz) * f + W / 2; sd[k] = X[k] * dx + y * dy + Z[k] * dz; }
    for (let t = 0; t < tri.length; t += 3) { const a = tri[t], b = tri[t + 1], c = tri[t + 2], x0 = Math.max(0, Math.floor(Math.min(sx[a], sx[b], sx[c]))), x1 = Math.min(W - 1, Math.ceil(Math.max(sx[a], sx[b], sx[c]))), y0 = Math.max(0, Math.floor(Math.min(sy[a], sy[b], sy[c]))), y1 = Math.min(W - 1, Math.ceil(Math.max(sy[a], sy[b], sy[c])));
      const den = (sy[b] - sy[c]) * (sx[a] - sx[c]) + (sx[c] - sx[b]) * (sy[a] - sy[c]); if (Math.abs(den) < 1e-9) continue;
      for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const px = x + .5, py = y + .5, u = ((sy[b] - sy[c]) * (px - sx[c]) + (sx[c] - sx[b]) * (py - sy[c])) / den, v = ((sy[c] - sy[a]) * (px - sx[c]) + (sx[a] - sx[c]) * (py - sy[c])) / den, w = 1 - u - v; if (u < -.02 || v < -.02 || w < -.02) continue; const d = u * sd[a] + v * sd[b] + w * sd[c], q = y * W + x; if (d > buf[q]) buf[q] = d; } }
        for (let k = 0; k < P; k++) { const c = nx[k] * dx + ny[k] * dy + nz[k] * dz, a = Math.abs(c); if (a < .02) continue; let open = 0; const px = sx[k] + (c > 0 ? nx[k] : -nx[k]) * 0 - .5, py = sy[k] - .5, x = Math.floor(px), y = Math.floor(py), fx = px - x, fy = py - y;
      // from below comes only what the table throws back, and little of it from under the ball itself
      let sky = 1; if (dy < 0) { const t = Y[k] / -dy, hx = X[k] + dx * t, hz = Z[k] + dz * t; sky = .20 + .62 * G.smooth(.5, 2.6, Math.hypot(hx, hz)); }
      const side = c > 0 ? 1 : -1, push = .018 + .02 * (1 - a), depth = sd[k] + push; for (const [i, j, w] of [[0, 0, (1 - fx) * (1 - fy)], [1, 0, fx * (1 - fy)], [0, 1, (1 - fx) * fy], [1, 1, fx * fy]]) { const X1 = x + i, Y1 = y + j; if (X1 < 0 || Y1 < 0 || X1 >= W || Y1 >= W || buf[Y1 * W + X1] <= depth) open += w; }
      if (side > 0) { out[k] += a * open * sky; nOut[k] += a; } else { inn[k] += a * open * sky; nIn[k] += a; } }
  }
  const res = new Float32Array(P * 2); for (let k = 0; k < P; k++) { res[k * 2] = nOut[k] ? out[k] / nOut[k] : 1; res[k * 2 + 1] = nIn[k] ? inn[k] / nIn[k] : 1; }
  // a little smoothing around each point
  for (let n = 0; n < 2; n++) { const c = res.slice(); for (let j = 1; j < NR - 1; j++) for (let i = 0; i < NA; i++) for (let s = 0; s < 2; s++) res[id(i, j) * 2 + s] = (c[id(i, j) * 2 + s] * 2 + c[id(i - 1, j) * 2 + s] + c[id(i + 1, j) * 2 + s] + c[id(i, j - 1) * 2 + s] + c[id(i, j + 1) * 2 + s]) / 6; for (let i = 0; i < NA; i++) for (let s = 0; s < 2; s++) { res[i * 2 + s] = res[id(i, 1) * 2 + s]; } }
  return res;
}
if (!isMainThread) { const { jobs, frames } = workerData; for (const { t, handle } of jobs) parentPort.postMessage({ t, a: light(frames.subarray(t * P * 3, (t + 1) * P * 3), handle) }); }

function eigen(A, n) {
  const V = new Float64Array(n * n); for (let i = 0; i < n; i++) V[i * n + i] = 1;
  for (let sweep = 0; sweep < 60; sweep++) { let off = 0; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) off += A[i * n + j] ** 2; if (off < 1e-16) break;
    for (let p = 0; p < n; p++) for (let q = p + 1; q < n; q++) { const apq = A[p * n + q]; if (Math.abs(apq) < 1e-13) continue; const th = (A[q * n + q] - A[p * n + p]) / (2 * apq), t = Math.sign(th || 1) / (Math.abs(th) + Math.sqrt(th * th + 1)), c = 1 / Math.sqrt(t * t + 1), s = t * c;
      for (let k = 0; k < n; k++) { const a = A[k * n + p], b = A[k * n + q]; A[k * n + p] = c * a - s * b; A[k * n + q] = s * a + c * b; } for (let k = 0; k < n; k++) { const a = A[p * n + k], b = A[q * n + k]; A[p * n + k] = c * a - s * b; A[q * n + k] = s * a + c * b; } for (let k = 0; k < n; k++) { const a = V[k * n + p], b = V[k * n + q]; V[k * n + p] = c * a - s * b; V[k * n + q] = s * a + c * b; } } }
  const order = Array.from({ length: n }, (_, i) => i).sort((a, b) => A[b * n + b] - A[a * n + a]); return { values: order.map((i) => A[i * n + i]), vectors: order.map((i) => Float64Array.from({ length: n }, (_, k) => V[k * n + i])) };
}

if (isMainThread) {
  const file = process.argv[2], out = process.argv[3], opt = (n, d) => { const a = process.argv.find((s) => s.startsWith(n + '=')); return a ? +a.split('=')[1] : d; };
  const sigma = opt('sigma', 2), MODES = opt('modes', 15), STEP = opt('step', .0014), AOSTEP = opt('aostep', .02), threads = opt('threads', 7), every = opt('every', 3);
  const meta = JSON.parse(readFileSync(file + '.json')), raw = readFileSync(file), src = new Float32Array(raw.buffer, raw.byteOffset, raw.length / 4), T = meta.frames, shared = new Float32Array(new SharedArrayBuffer(src.length * 4)), t0 = Date.now();
  for (let t = 0; t < T; t++) { const r = Math.min(Math.ceil(sigma * 3), t, T - 1 - t), ws = []; let n = 0; for (let k = -r; k <= r; k++) { const g = Math.exp(-.5 * (k / sigma) ** 2); ws.push(g); n += g; } for (let d = 0; d < P * 3; d++) { let v = 0; for (let k = -r; k <= r; k++) v += ws[k + r] * src[(t + k) * P * 3 + d]; shared[t * P * 3 + d] = v / n; } }
  /* Small pleats under the cord. The simulated net is too coarse and too stiff for them, so they are laid in by hand here:
     round backs with narrow valleys between them, no two alike in width, height and length, dying out on the shoulder of the ball. */
  const PLEATS = opt('pleats', 24), DEPTH = opt('depth', .105); if (DEPTH > 0) {
    let seed = opt('pleatseed', 4); const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }; for (let i = 0; i < 5; i++) rnd();
    const valley = [0]; for (let i = 0; i < PLEATS; i++) valley.push(valley[i] + .55 + .9 * rnd()); const all = valley[PLEATS]; for (let i = 0; i <= PLEATS; i++) valley[i] *= G.TAU / all;
    const tall = valley.map(() => .45 + .85 * rnd()), from = valley.map(() => 1.30 + .62 * rnd()), bow = valley.map(() => (rnd() - .5) * .16); tall[PLEATS] = tall[0]; from[PLEATS] = from[0]; bow[PLEATS] = bow[0];
    const lay = new Float64Array(P);
    for (let j = 0; j < NR; j++) { const s = G.INNER[j]; if (!s || s < 1.2 || s > 2.62) continue; for (let i = 0; i < NA; i++) { let t = G.angleOf(i); const place = (n) => valley[n] + bow[n] * (NECK - s); let n = 0; while (n < PLEATS - 1 && t >= place(n + 1)) n++; if (t < place(0)) { n = PLEATS - 1; t += G.TAU; } const a = place(n), b = n === PLEATS - 1 ? place(0) + G.TAU : place(n + 1), u = G.clamp((t - a) / (b - a)), back = Math.pow(Math.sin(Math.PI * u), .75); lay[id(i, j)] = DEPTH * tall[n] * (b - a) / (G.TAU / PLEATS) * (back - .45 * G.smooth(1.5, 2.3, s)) * G.smooth(from[n], from[n] + .75, s) * (1 - .88 * G.smooth(2.26, 2.52, s)); } }
    for (let t = 0; t < T; t++) { const k = G.smooth(.45, 1, meta.q[t]); if (!k) continue; const at = (i, j, c) => shared[(t * P + id(i, j)) * 3 + c], move = [];
      for (let j = 6; j < NR - 1; j++) for (let i = 0; i < NA; i++) { const d = lay[id(i, j)] * k; if (!d) continue; const u = [0, 1, 2].map((c) => at(i + 1, j, c) - at(i - 1, j, c)), v = [0, 1, 2].map((c) => at(i, j + 1, c) - at(i, j - 1, c)); let x = v[1] * u[2] - v[2] * u[1], y = v[2] * u[0] - v[0] * u[2], z = v[0] * u[1] - v[1] * u[0]; const l = Math.hypot(x, y, z) || 1, side = x * at(i, j, 0) + z * at(i, j, 2) + y * (at(i, j, 1) - .9) > 0 ? 1 : -1; move.push([(t * P + id(i, j)) * 3, x / l * d * side, y / l * d * side, z / l * d * side]); }
      for (const [o, x, y, z] of move) { shared[o] += x; shared[o + 1] += y; shared[o + 2] += z; } }
  }
  // Under the strip the core reaches up to the top of the handle: it is drawn out a little once it is twisted.
  const TALL = opt('tall', 1.22), LOW = 1.95; for (let t = 0; t < T; t++) { const k = (TALL - 1) * G.smooth(1.45, 1.90, meta.q[t]); if (k > 0) for (let j = 0; j < NR; j++) for (let i = 0; i < NA; i++) { const o = (t * P + id(i, j)) * 3 + 1, w = G.smooth(3.4, 3.7, G.ringS(j, G.angleOf(i))); if (w > 0 && shared[o] > LOW) shared[o] += (shared[o] - LOW) * k * w; } }
  // Heavy satin has no sharp tips: where the collar bends more tightly than it could, it is rounded off.
  const TIP = opt('round', .007); if (TIP > 0) for (let t = 0; t < T; t++) { const k = G.smooth(1.15, 1.6, meta.q[t]); if (!k) continue; const o = (i, j) => (t * P + id(i, j)) * 3;
    for (let n = 0; n < 14; n++) for (let j = 6; j < NR - 1; j++) for (let i = 0; i < NA; i++) { const s = G.ringS(j, G.angleOf(i)), w = k * G.smooth(2.60, 2.70, s) * (1 - G.smooth(3.5, 3.7, s)); if (!w) continue; const p = o(i, j), l = [0, 1, 2].map((c) => (shared[o(i + 1, j) + c] + shared[o(i - 1, j) + c] + shared[o(i, j + 1) + c] + shared[o(i, j - 1) + c]) / 4 - shared[p + c]), len = Math.hypot(...l); if (len > TIP) for (let c = 0; c < 3; c++) shared[p + c] += l[c] * (1 - TIP / len) * .5 * w; } }
  // The simulation leaves fine ripples in the part above the neck, which catch the light like crumpled foil. Satin is softer than that.
  // First a step that smooths, then one that swells it back, so only the ripples go and the folds stay.
  const CALM = opt('calm', 16); if (CALM) for (let t = 0; t < T; t++) { const q = meta.q[t], k = G.smooth(.12, .45, q) * (1 - G.smooth(1.15, 1.45, q)); if (!k) continue; const o = (i, j) => id(i, j) * 3, from = t * P * 3;
    for (let n = 0; n < CALM * 2; n++) { const c = shared.slice(from, from + P * 3), f = n % 2 ? -.53 : .5; for (let j = 6; j < NR - 1; j++) for (let i = 0; i < NA; i++) { const w = k * f * G.smooth(2.62, 2.85, G.ringS(j, G.angleOf(i))); if (!w) continue; const p = o(i, j), l = o(i - 1, j), r = o(i + 1, j), u = o(i, j + 1), d = o(i, j - 1); for (let a = 0; a < 3; a++) shared[from + p + a] += w * ((c[l + a] + c[r + a] + c[u + a] + c[d + a]) / 4 - c[p + a]); } } }
  // As long as it is a bowl, the cloth turns outwards above the later neck in a wide curve. The simulation bends it sharply there, and
  // satin shows a sharp bend as a hard bright line. So each line that runs outwards is evened out there, and then each ring.
  const BEND = opt('bend', .2); if (BEND > 0) for (let t = 0; t < T; t++) { const q = meta.q[t], k = G.smooth(.05, .24, q) * (1 - G.smooth(opt('bendto', .40), opt('bendend', .74), q)); if (!k) continue; const from = t * P * 3, c = shared.slice(from, from + P * 3), way = new Float64Array(NR), wt = new Float64Array(NR);
    for (let i = 0; i < NA; i++) { const a = G.angleOf(i); for (let j = 0; j < NR; j++) way[j] = G.ringS(j, a); for (let j = 0; j < NR; j++) wt[j] = (way[Math.min(NR - 1, j + 1)] - way[Math.max(0, j - 1)]) / 2;
      for (let j = 6; j < NR - 1; j++) { const w = k * G.smooth(1.5, 2.0, way[j]) * (1 - G.smooth(3.0, 3.45, way[j])); if (!w) continue; let n = 0, x = 0, y = 0, z = 0, m = 0; const reach = BEND * 4, o = id(i, j) * 3;
        for (let l = j; l >= 0 && way[j] - way[l] <= reach; l--) add(l); for (let l = j + 1; l < NR && way[l] - way[j] <= reach; l++) add(l);
        function add(l) { const g = wt[l] * Math.exp(-.5 * ((way[l] - way[j]) / BEND) ** 2), p = id(i, l) * 3; n += g; x += g * c[p]; y += g * c[p + 1]; z += g * c[p + 2]; m += g * way[l]; }
        // the mean of the neighbours may lie a little further in or out along the cloth. That part is taken back, only the bend is evened out
        const off = m / n - way[j], u = id(i, Math.min(NR - 1, j + 1)) * 3, d = id(i, j - 1) * 3, gap = way[Math.min(NR - 1, j + 1)] - way[j - 1]; [x, y, z].forEach((v, e) => { const goal = v / n - (c[u + e] - c[d + e]) / gap * off; shared[from + o + e] = c[o + e] + (goal - c[o + e]) * w; }); } }
    for (let n = 0; n < opt('bendround', 6); n++) { const e = shared.slice(from, from + P * 3); for (let j = 6; j < NR - 1; j++) for (let i = 0; i < NA; i++) { const s = G.ringS(j, G.angleOf(i)), w = .5 * k * G.smooth(1.5, 2.0, s) * (1 - G.smooth(2.75, 3.1, s)); if (!w) continue; const p = id(i, j) * 3, l = id(i - 1, j) * 3, r = id(i + 1, j) * 3; for (let a = 0; a < 3; a++) shared[from + p + a] += w * ((e[l + a] + e[r + a]) / 2 - e[p + a]); } } }
  // Lying flat, the middle is smooth: the creases of the gathering only begin further out.
  for (let t = 0; t < T; t++) { const k = 1 - G.smooth(.02, .16, meta.q[t]); if (k > 0) for (let j = 1; j < NR; j++) { const s = G.INNER[j], w = s === undefined ? 0 : k * (1 - G.smooth(1.7, 2.5, s)) * .9; if (!w) continue; let y = 0; for (let i = 0; i < NA; i++) y += shared[(t * P + id(i, j)) * 3 + 1]; y /= NA; for (let i = 0; i < NA; i++) { const o = (t * P + id(i, j)) * 3 + 1; shared[o] += (y - shared[o]) * w; } } }
  // Room for the cord, from the moment it is laid round the neck.
  const BAND = opt('band', .085); if (BAND > 0) for (let t = 0; t < T; t++) { const k = G.smooth(2.0, 2.05, meta.q[t]); if (k > 0) band(shared.subarray(t * P * 3, (t + 1) * P * 3), k, BAND); }
  // light
  const keys = []; for (let t = 0; t < T; t += every) keys.push(t); if (keys[keys.length - 1] !== T - 1) keys.push(T - 1);
  const ao = new Map(); await Promise.all(Array.from({ length: threads }, (_, w) => new Promise((ok, no) => { const jobs = keys.filter((_, i) => i % threads === w).map((t) => ({ t, handle: 0 })); const wk = new Worker(new URL(import.meta.url), { workerData: { jobs, frames: shared } }); wk.on('message', (m) => ao.set(m.t, m.a)); wk.on('exit', ok); wk.on('error', no); })));
  console.log('light worked out for', keys.length, 'moments in', ((Date.now() - t0) / 1000).toFixed(1), 's');
  const AOW = STEP / AOSTEP, C = 5, D = P * C, F = new Float32Array(T * D);       // the light is weighed so that one step of it counts like one step of place
  for (let t = 0; t < T; t++) { let a = 0; while (a < keys.length - 2 && keys[a + 1] <= t) a++; const u = (t - keys[a]) / (keys[a + 1] - keys[a]), A = ao.get(keys[a]), B = ao.get(keys[a + 1]); for (let k = 0; k < P; k++) { for (let c = 0; c < 3; c++) F[t * D + c * P + k] = shared[(t * P + k) * 3 + c]; for (let c = 0; c < 2; c++) F[t * D + (3 + c) * P + k] = (A[k * 2 + c] * (1 - u) + B[k * 2 + c] * u) * AOW; } }
  // base shapes
  const mean = Float64Array.from({ length: D }, (_, d) => F[(T - 1) * D + d]);      // the finished shape is the base: the page draws it before the rest is unpacked
  const A = new Float64Array(T * T); for (let a = 0; a < T; a++) for (let b = a; b < T; b++) { let s = 0; for (let d = 0; d < D; d++) s += (F[a * D + d] - mean[d]) * (F[b * D + d] - mean[d]); A[a * T + b] = A[b * T + a] = s; }
  const { values, vectors } = eigen(A, T); const planes = [], coef = [];
  const push = (arr) => { for (let c = 0; c < C; c++) planes.push(Int32Array.from({ length: P }, (_, k) => Math.round(arr[c * P + k] / STEP))); }; push(mean);
  for (let m = 0; m < MODES; m++) { const s = Math.sqrt(values[m]), v = vectors[m]; let top = 0; for (let t = 0; t < T; t++) top = Math.max(top, Math.abs(v[t] * s)); const shape = new Float64Array(D); for (let t = 0; t < T; t++) { const w = v[t] / s; for (let d = 0; d < D; d++) shape[d] += w * (F[t * D + d] - mean[d]); } for (let d = 0; d < D; d++) shape[d] *= top; push(shape); coef.push(Array.from(v, (x) => x * s / top)); }
  // how good is it?
  let sum = 0, worst = 0, where = ''; for (let t = 0; t < T; t += 2) for (let k = 0; k < P; k++) { let e = 0; for (let c = 0; c < 3; c++) { let v = planes[c][k]; for (let m = 0; m < MODES; m++) v += planes[(m + 1) * C + c][k] * coef[m][t]; e += (v * STEP - F[t * D + c * P + k]) ** 2; } sum += e; if (e > worst) { worst = e; where = `q ${meta.q[t].toFixed(2)} ring ${Math.floor(k / NA)}`; } }
  const bytes = encode(planes, NA, NR), again = decode(bytes, planes.length, NA, NR); if (!again.every((p, i) => p.every((v, k) => v === planes[i][k]))) throw new Error('packing failed');
  const b64 = Buffer.from(bytes).toString('base64');
  console.log(`shapes ${MODES}, mean error ${Math.sqrt(sum / (Math.ceil(T / 2) * P)).toFixed(4)}, worst ${Math.sqrt(worst).toFixed(3)} (${where}), ${(b64.length / 1000).toFixed(0)} KB, positions ${(encode(planes.filter((_, i) => i % 5 < 3), NA, NR).length / 1000).toFixed(0)} KB raw, light ${(encode(planes.filter((_, i) => i % 5 > 2), NA, NR).length / 1000).toFixed(0)} KB raw`);
  writeFileSync(out, `/* Made by source/sim/bake.mjs from a cloth simulation. Do not edit by hand. */\nexport const NA = ${NA}, NR = ${NR}, SHAPES = ${MODES}, STEP = ${STEP}, LIGHT = ${AOSTEP}, SIDE = ${G.SIDE}, CORNER = ${G.CORNER}, NECK = ${G.NECK};\nexport const RINGS = ${JSON.stringify(G.INNER.map((v) => +v.toFixed(4)))}, OUT = ${G.OUT};\nexport const MOMENTS = ${JSON.stringify(meta.q.map((v) => +v.toFixed(4)))};\nexport const MIX = ${JSON.stringify(coef.map((c) => c.map((v) => Math.round(v * 10000))))};\nexport const DATA = '${b64}';\n`);
  console.log('done in', ((Date.now() - t0) / 1000).toFixed(1), 's'); process.exit(0);
}
