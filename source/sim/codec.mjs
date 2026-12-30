/* Packs small whole numbers that lie on a net and change slowly from point to point (rANS with a few tables, chosen by how rough the neighbours are). */
const BITS = 12, ONE = 1 << BITS, LOW = 1 << 23, CTX = 12, SYM = 34, ESC = 33;
const level = (v) => (v < 1 ? 0 : v < 2 ? 1 : v < 3 ? 2 : v < 5 ? 3 : v < 8 ? 4 : v < 12 ? 5 : v < 18 ? 6 : v < 28 ? 7 : v < 44 ? 8 : v < 70 ? 9 : v < 120 ? 10 : 11);
function walk(planes, w, h, each) {
  // each plane is an Int32Array of w * h. `each` gives or takes the difference to the guess.
  const mag = new Int32Array(w);
  for (const p of planes) { mag.fill(0); for (let j = 0; j < h; j++) { let before = 0, corner = 0; for (let i = 0; i < w; i++) {
    const k = j * w + i, a = i ? p[k - 1] : 0, b = j ? p[k - w] : 0, c = i && j ? p[k - w - 1] : 0, guess = !j ? a : !i ? b : c >= Math.max(a, b) ? Math.min(a, b) : c <= Math.min(a, b) ? Math.max(a, b) : a + b - c;
    const up = mag[i], ur = i < w - 1 ? mag[i + 1] : up, ctx = level(before * 2 + up * 2 + ur + corner), e = each(p, k, guess, ctx); const m = e < 0 ? -e : e; corner = up; mag[i] = m; before = m; } } }
}
export function encode(planes, w, h) {
  const list = []; walk(planes, w, h, (p, k, guess, ctx) => { const e = p[k] - guess, z = e > 0 ? e * 2 - 1 : -e * 2; list.push(ctx, z); return e; });
  const count = Array.from({ length: CTX }, () => new Float64Array(SYM).fill(.02)); for (let i = 0; i < list.length; i += 2) count[list[i]][Math.min(ESC, list[i + 1])]++;
  const freq = count.map((c) => { const n = c.reduce((a, b) => a + b), f = Array.from(c, (v) => Math.max(1, Math.round(v / n * ONE))); let d = ONE - f.reduce((a, b) => a + b); while (d) { const i = f.indexOf(Math.max(...f)); f[i] += d; d = ONE - f.reduce((a, b) => a + b); } return f; });
  const start = freq.map((f) => { let n = 0; return f.map((v) => (n += v) - v); });
  // rANS writes backwards
  const extra = [], bytes = []; let x = LOW;
  for (let i = 0; i < list.length; i += 2) if (list[i + 1] >= ESC) { const v = list[i + 1] - ESC; if (v > 65535) throw new Error('too large'); extra.push(v & 255, v >> 8); }
  for (let i = list.length - 2; i >= 0; i -= 2) { const c = list[i], s = Math.min(ESC, list[i + 1]), f = freq[c][s], top = ((LOW / ONE) * 256) * f; while (x >= top) { bytes.push(x & 255); x = Math.floor(x / 256); } x = Math.floor(x / f) * ONE + (x % f) + start[c][s]; }
  for (let i = 0; i < 4; i++) { bytes.push(x & 255); x = Math.floor(x / 256); }
  const head = []; freq.forEach((f) => f.forEach((v) => head.push(v & 255, v >> 8)));
  const n = extra.length; return Uint8Array.from([...head, n & 255, (n >> 8) & 255, n >> 16, ...extra, ...bytes.reverse()]);
}
export function decode(b, count, w, h) {
  let at = 0; const cum = new Uint16Array(CTX * (SYM + 1)), sym = new Uint8Array(CTX * ONE), fr = new Uint16Array(CTX * SYM);
  for (let c = 0; c < CTX; c++) { let n = 0; for (let s = 0; s < SYM; s++) { const v = b[at] | b[at + 1] << 8; at += 2; fr[c * SYM + s] = v; cum[c * SYM + s] = n; sym.fill(s, c * ONE + n, c * ONE + n + v); n += v; } }
  let ex = at + 3; at = ex + (b[at] | b[at + 1] << 8 | b[at + 2] << 16);
  let x = ((b[at] << 24) | (b[at + 1] << 16) | (b[at + 2] << 8) | b[at + 3]) >>> 0; at += 4;
  const planes = Array.from({ length: count }, () => new Int32Array(w * h));
  walk(planes, w, h, (p, k, guess, ctx) => {
    const low = x & (ONE - 1), s = sym[ctx * ONE + low], o = ctx * SYM + s; x = fr[o] * (x >>> BITS) + low - cum[o]; while (x < LOW) x = (x << 8 | b[at++]) >>> 0;
    let z = s; if (s === ESC) { z += b[ex] | b[ex + 1] << 8; ex += 2; } const e = z & 1 ? (z + 1) >> 1 : -(z >> 1); p[k] = guess + e; return e;
  });
  return planes;
}
if (process.argv[1]?.endsWith('codec.mjs')) {
  const w = 192, h = 59, n = 70, src = Array.from({ length: n }, (_, m) => Int32Array.from({ length: w * h }, (_, k) => Math.round(90 / (m + 1) * Math.sin(k % w * .3 + m) * Math.cos(Math.floor(k / w) * .2) + Math.random() * 3 + (k === 777 ? 9000 : 0))));
  const b = encode(src, w, h); for (let i = 0; i < 4; i++) { const t = performance.now(), d = decode(b, n, w, h); console.log('bytes', b.length, 'ms', (performance.now() - t).toFixed(1), 'same', d.every((p, m) => p.every((v, k) => v === src[m][k]))); }
}
