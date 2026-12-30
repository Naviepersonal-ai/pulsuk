/*
  The loom. It draws the cloth of the awards section beforehand, thread by thread; cloth.html shows the results and says which picture is which.
  Nothing here belongs to the page itself. The stars and the seven folded cloths are drawn in the browser, by js/awards.js.
    embroider  letters in satin stitch          cushion    letters cut from padded cloth
    woven      flat cloth from a draft          sewnEdge   the edge of a sewn piece, as a frame for border-image
    hemStrip   the end of the blue cloth        checkTile  one repeat of the checked cloth
    shelf      a shelf covered with that cloth  label      a small label, sewn on
    shadowOf   the shadow of the letters
    blot       a soft shadow with straight sides, stretched to any size as a border-image
  Light always comes from the upper left, as on the compress.
*/
const TAU = Math.PI * 2;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mix = (a, b, t) => a + (b - a) * t, soft = (t) => { t = clamp(t); return t * t * (3 - 2 * t); };
const seeded = (a) => () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const hex = (h) => [1, 3, 5].map((c) => parseInt(h.slice(c, c + 2), 16));
const far = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);
const sheetOf = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d', { willReadFrequently: true })]; };
const bumps = (() => { const N = 64, r = seeded(3), s = Float32Array.from({ length: N * N }, r), at = (a, b) => s[(b & 63) * N + (a & 63)]; return (x, y) => { const i = Math.floor(x), j = Math.floor(y), a = soft(x - i), b = soft(y - j); return mix(mix(at(i, j), at(i + 1, j), a), mix(at(i, j + 1), at(i + 1, j + 1), a), b); }; })();

/* How far every point is from the edge of a shape (the distance transform of Felzenszwalb and Huttenlocher). */
function edt(inside, W, H) {
  const INF = 1e12, f = new Float64Array(W * H); for (let i = 0; i < f.length; i++) f[i] = inside[i] ? INF : 0;
  const n = Math.max(W, H), d = new Float64Array(n), v = new Int32Array(n), z = new Float64Array(n + 1), g = new Float64Array(n);
  const line = (len, get, set) => { for (let i = 0; i < len; i++) g[i] = get(i); let k = 0; v[0] = 0; z[0] = -INF; z[1] = INF; for (let q = 1; q < len; q++) { let s; do { const r = v[k]; s = ((g[q] + q * q) - (g[r] + r * r)) / (2 * q - 2 * r); } while (s <= z[k] && --k > -1); k++; v[k] = q; z[k] = s; z[k + 1] = INF; } k = 0; for (let q = 0; q < len; q++) { while (z[k + 1] < q) k++; const r = v[k]; d[q] = (q - r) * (q - r) + g[r]; } for (let i = 0; i < len; i++) set(i, d[i]); };
  for (let x = 0; x < W; x++) line(H, (y) => f[y * W + x], (y, s) => { f[y * W + x] = s; });
  for (let y = 0; y < H; y++) line(W, (x) => f[y * W + x], (x, s) => { f[y * W + x] = s; });
  return Float32Array.from(f, Math.sqrt);
}
function blur(src, W, H, s) { // three box blurs are as good as a soft one
  let a = Float32Array.from(src), b = new Float32Array(src.length); const r = Math.max(1, Math.round(Math.sqrt(s * s * 4 + 1) / 2 - .5));
  for (let n = 0; n < 3; n++) {
    for (let y = 0; y < H; y++) { let sum = 0; for (let x = -r; x <= r; x++) sum += a[y * W + clamp(x, 0, W - 1)]; for (let x = 0; x < W; x++) { b[y * W + x] = sum / (2 * r + 1); sum += a[y * W + Math.min(W - 1, x + r + 1)] - a[y * W + Math.max(0, x - r)]; } }
    for (let x = 0; x < W; x++) { let sum = 0; for (let y = -r; y <= r; y++) sum += b[clamp(y, 0, H - 1) * W + x]; for (let y = 0; y < H; y++) { a[y * W + x] = sum / (2 * r + 1); sum += b[Math.min(H - 1, y + r + 1) * W + x] - b[Math.max(0, y - r) * W + x]; } }
  }
  return a;
}

/* ---------------------------------------------------------------- letters in satin stitch
   Real threads: each one goes from one edge of a stroke straight across to the other, over a little padding. How bright it is depends on which way it lies. */
function embroider({ text, size, lead = 0, font = 'Fahkwang', space = 0, colour, light, dark, pad = 14, fat = 0, k = 2, seed = 4, pitch = 1.25, high = 3.4 }) {
  const lines = [].concat(text), set = (g) => { g.font = `300 ${size * k}px ${font}`; g.letterSpacing = `${space * k}px`; }, [t0, m0] = sheetOf(8, 8); set(m0); const boxes = lines.map((t) => m0.measureText(t)), up = boxes[0].actualBoundingBoxAscent;
  const W = Math.ceil(Math.max(...boxes.map((b) => b.actualBoundingBoxRight + b.actualBoundingBoxLeft)) + pad * 2 * k), H = Math.ceil(up + boxes[boxes.length - 1].actualBoundingBoxDescent + lead * k * (lines.length - 1) + pad * 2 * k);
  const [mc, m] = sheetOf(W, H); set(m); m.lineJoin = 'round'; m.lineWidth = fat * k * 2; m.fillStyle = m.strokeStyle = '#fff'; lines.forEach((t, i) => { const x = pad * k + boxes[i].actualBoundingBoxLeft, y = pad * k + up + i * lead * k; m.fillText(t, x, y); if (fat) m.strokeText(t, x, y); });
  const a = m.getImageData(0, 0, W, H).data, n = W * H, inside = new Uint8Array(n), alpha = new Float32Array(n); for (let i = 0; i < n; i++) { alpha[i] = a[i * 4 + 3] / 255; inside[i] = alpha[i] > .5 ? 1 : 0; }
  const D = edt(inside, W, H), G = blur(D, W, H, .8), rnd = seeded(seed), P = pitch * k;
  // which way the threads run: across the stroke
  const xx = new Float32Array(n), xy = new Float32Array(n), yy = new Float32Array(n), gx = new Float32Array(n), gy = new Float32Array(n);
  for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) { const i = y * W + x; if (!inside[i]) continue; let u = G[i + 1] - G[i - 1], v = G[i + W] - G[i - W]; const l = Math.hypot(u, v) || 1; u /= l; v /= l; gx[i] = u; gy[i] = v; const w = Math.min(1, l) / (1 + D[i] * .2); xx[i] = u * u * w; xy[i] = u * v * w; yy[i] = v * v * w; }
  const s = size * k * .034, Bx = blur(xx, W, H, s), Bm = blur(xy, W, H, s), By = blur(yy, W, H, s), tx = new Float32Array(n), ty = new Float32Array(n);
  for (let i = 0; i < n; i++) { const an = .5 * Math.atan2(2 * Bm[i], Bx[i] - By[i]); tx[i] = Math.cos(an); ty[i] = Math.sin(an); }
  // the threads, one after the other along every outline
  const best = new Float32Array(n).fill(9), off = new Float32Array(n), along = new Float32Array(n), tone = new Float32Array(n).fill(1), dirX = new Float32Array(n), dirY = new Float32Array(n), rings = contours(blur(alpha, W, H, .7), W, H, .5), longest = size * k * .3;
  for (const ring of rings) {
    let left = 0; for (let r = 0; r < ring.length; r++) {
      const p = ring[r], q = ring[(r + 1) % ring.length], l = far(p, q); left -= l; if (left > 0) continue; left += P * .98;
      let x = p[0], y = p[1], i = Math.round(y) * W + Math.round(x); const c = [0, 1, -1, W, -W, W + 1, W - 1, 1 - W, -1 - W].map((j) => i + j).find((j) => inside[j]); if (c === undefined) continue;
      let u = tx[c], v = ty[c]; if (u * gx[c] + v * gy[c] < 0) { u = -u; v = -v; } if (Math.abs(u * gx[c] + v * gy[c]) < .4) continue;
      const deep = Math.round(y + v * 3.4) * W + Math.round(x + u * 3.4); if (best[deep] < P * .46) continue;                         // there is a thread already, from the other side
      const pts = []; for (let st = 0; st < longest * 1.5; st++) { const j = Math.round(y) * W + Math.round(x); if (j < 0 || j >= n || (st > 3 && !inside[j])) break; pts.push([x, y, u, v]); let du = tx[j], dv = ty[j]; if (du * u + dv * v < 0) { du = -du; dv = -dv; } u = du; v = dv; x += u * .7; y += v * .7; }
      if (pts.length < 6) continue; const shade = 1 + (rnd() - .5) * .16, m2 = pts.length - 1;
      pts.forEach(([X, Y, U, V], z) => { const R = Math.ceil(P * .8); for (let dy = -R; dy <= R; dy++) for (let dx = -R; dx <= R; dx++) { const PX = Math.round(X) + dx, PY = Math.round(Y) + dy, j = PY * W + PX; if (j < 0 || j >= n || alpha[j] < .02) continue; const ex = PX - X, ey = PY - Y, d = ey * U - ex * V, t = ex * U + ey * V; if (Math.abs(t) > .75 || Math.abs(d) >= best[j]) continue; best[j] = Math.abs(d); off[j] = d * Math.sign(U * .86 - V * .5 || 1); along[j] = z / m2 * 2 - 1; tone[j] = shade; dirX[j] = U; dirY[j] = V; } });
    }
  }
  const base = hex(colour), hi = hex(light), lo = hex(dark), [out, g] = sheetOf(W, H), im = g.createImageData(W, H), px = im.data, LX = -.46, LY = -.66, LZ = .6, hl = Math.hypot(LX, LY, LZ + 1), HX = LX / hl, HY = LY / hl, HZ = (LZ + 1) / hl;
  for (let i = 0; i < n; i++) {
    if (alpha[i] < .02) continue; const bare = best[i] > P, U = bare ? tx[i] : dirX[i], V = bare ? ty[i] : dirY[i], c = bare ? .6 : clamp(along[i], -1, 1), slope = -c / Math.sqrt(Math.max(.1, 1 - c * c)) * high * .16, l = 1 / Math.sqrt(1 + slope * slope), X = U * l, Y = V * l, Z = slope * l;
    const dl = X * LX + Y * LY + Z * LZ, dh = X * HX + Y * HY + Z * HZ, lam = Math.max(0, (-slope * U * LX - slope * V * LY + LZ) * l), o = bare ? 1 : clamp(off[i] / (P * .5), -1.2, 1.2), round = 1 - .34 * o * o - .16 * o;
    const diff = Math.sqrt(Math.max(0, 1 - dl * dl)) * .72 + lam * .5, spec = Math.pow(Math.sqrt(Math.max(0, 1 - dh * dh)), 30), b = clamp((.08 + .92 * diff) * tone[i] * round * (bare ? .6 : 1), 0, 1.3), e = clamp(spec * (.72 - .5 * o * o), 0, .85);
    for (let q = 0; q < 3; q++) { const v = b < .62 ? mix(lo[q], base[q], b / .62) : mix(base[q], hi[q], (b - .62) / .8); px[i * 4 + q] = mix(v, hi[q], e); }
    px[i * 4 + 3] = 255 * alpha[i];
  }
  g.putImageData(im, 0, 0);
  return out;
}

/* The shadow of a sewn number, as a picture of its own: as a CSS filter it made Safari stumble while scrolling. It is soft, so a third of the pixels
   is enough. All around, 6% of the height is added for it, css/awards.css knows. */
function shadowOf(c, colour = '20,4,18', k = 1 / 3, steps = 32) {
  const p = Math.round(c.height * .06), W = Math.round((c.width + p * 2) * k), H = Math.round((c.height + p * 2) * k), [small, s] = sheetOf(W, H), [out, g] = sheetOf(W, H); s.imageSmoothingQuality = 'high'; s.drawImage(c, p * k, p * k, c.width * k, c.height * k);
  for (const [x, y, soft, a] of [[4.5, 9, 22, .45], [2.3, 3.4, 4.5, .7]]) { g.shadowColor = `rgba(${colour},${a})`; g.shadowOffsetX = x * k + W * 2; g.shadowOffsetY = y * k; g.shadowBlur = soft * k; g.drawImage(small, -W * 2, 0); }
  const im = g.getImageData(0, 0, W, H), px = im.data, dark = colour.split(',').map(Number); for (let i = 0; i < px.length; i += 4) { [px[i], px[i + 1], px[i + 2]] = dark; px[i + 3] = Math.round(px[i + 3] / 255 * steps) / steps * 255; } g.putImageData(im, 0, 0); return out;
}

/* A soft shadow with straight sides. Its four corners are kept and the rest is stretched, so one small picture serves every size (border-image).
   size: one corner. out: how far the picture reaches beyond the thing that throws the shadow. Each layer is { dark, blur, round, grow, x, y }. */
function blot({ colour, size = 24, out = size / 2, layers }) {
  const n = size * 2 + 2, [c, g] = sheetOf(n, n), im = g.createImageData(n, n), [R, G, B] = hex(colour);
  const bell = (d) => 1 / (1 + Math.exp(-1.5976 * d - .07056 * d ** 3));                 // the bell curve, added up
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    let light = 1; for (const l of layers) {
      const past = (v, d) => (v < size ? out + d - v - .5 : v + .5 - (n - out + d)) - (l.grow || 0) + l.round, a = past(x, l.x || 0), b = past(y, l.y || 0);
      light *= 1 - l.dark * bell((l.round - Math.hypot(Math.max(a, 0), Math.max(b, 0)) - Math.min(Math.max(a, b), 0)) / l.blur);
    }
    im.data.set([R, G, B, Math.round((1 - light) * 255)], (y * n + x) * 4);
  }
  g.putImageData(im, 0, 0); return c;
}

/* ---------------------------------------------------------------- the running stitch of js/awards.js, in any colour */
const COTTON = { lit: '#fffdf8', body: '#f8f1e5', dim: '#d6c8b2', edge: '#94846f', ply: 'rgba(120,94,68,.42)', glow: 'rgba(255,255,255,.9)' };
const GOLD = { lit: '#ffe9ae', body: '#eab552', dim: '#bd7f26', edge: '#75450f', ply: 'rgba(110,60,10,.5)', glow: 'rgba(255,246,214,.9)' };
function stitch(g, a, b, w, seed, shade, C = COTTON) {
  const len = far(a, b); if (len < 1.2) return;
  let ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
  if (.86 * Math.cos(ang) < .5 * Math.sin(ang)) { a = b; ang += Math.PI; }
  const rnd = seeded(seed), h = w / 2 * (.93 + rnd() * .14), e = Math.min(len / 2, w * 1.5), c = Math.cos(ang), s = Math.sin(ang), k = .72;
  const local = (x, y) => [x * c + y * s, y * c - x * s], body = new Path2D();
  body.moveTo(0, 0); body.bezierCurveTo(0, -h * k, e * .3, -h, e, -h); body.lineTo(len - e, -h); body.bezierCurveTo(len - e * .3, -h, len, -h * k, len, 0);
  body.bezierCurveTo(len, h * k, len - e * .3, h, len - e, h); body.lineTo(e, h); body.bezierCurveTo(e * .3, h, 0, h * k, 0, 0); body.closePath();
  g.save(); g.translate(a[0], a[1]); g.rotate(ang);
  let [ox, oy] = local(.2, .6), q = g.createRadialGradient(0, 0, 0, 0, 0, 1);
  q.addColorStop(0, `rgba(${shade},.4)`); q.addColorStop(.45, `rgba(${shade},.2)`); q.addColorStop(1, `rgba(${shade},0)`);
  g.save(); g.translate(len / 2 + ox, oy); g.scale(Math.min(len * .62 + w, len / 2 + w * 2), w * 1.7); g.fillStyle = q; g.beginPath(); g.arc(0, 0, 1, 0, TAU); g.fill(); g.restore();
  g.fillStyle = `rgba(${shade},.62)`; for (const x of [.2, len - .2]) { g.beginPath(); g.ellipse(x, 0, w * .32, w * .27, 0, 0, TAU); g.fill(); }
  [ox, oy] = local(w * .2, w * .42); g.save(); g.translate(ox, oy); g.fillStyle = `rgba(${shade},.46)`; g.fill(body); g.restore();
  q = g.createLinearGradient(0, -h, 0, h); q.addColorStop(0, C.body); q.addColorStop(.22, C.lit); q.addColorStop(.56, C.body); q.addColorStop(.86, C.dim); q.addColorStop(1, C.edge);
  g.fillStyle = q; g.fill(body); g.clip(body); g.lineCap = 'round';
  const step = w * .56, off = rnd() * step, ply = new Path2D(), glow = new Path2D();
  for (let x = -h * 2 + off; x < len + h * 2; x += step) {
    ply.moveTo(x - h * .95, h); ply.bezierCurveTo(x - h * .5, h * .45, x + h * .35, -h * .35, x + h * .8, -h);
    ply.moveTo(x, h * .1); const m = x + step * .45; glow.moveTo(m - h * .7, h * .25); glow.bezierCurveTo(m - h * .3, h * .05, m + h * .3, -h * .4, m + h * .5, -h * .72);
  }
  g.strokeStyle = C.ply; g.lineWidth = w * .115; g.stroke(ply); g.strokeStyle = C.glow; g.lineWidth = w * .14; g.stroke(glow);
  q = g.createLinearGradient(0, 0, len, 0); const d = Math.min(.3, w * .5 / len);
  q.addColorStop(0, `rgba(${shade},.55)`); q.addColorStop(d, `rgba(${shade},0)`); q.addColorStop(1 - d, `rgba(${shade},0)`); q.addColorStop(1, `rgba(${shade},.55)`);
  g.fillStyle = q; g.fillRect(0, -h, len, h * 2);
  g.restore();
}

/* The checked cloth of the compress, as colours along one repeat. */
const repeat = (list) => { const all = list.reduce((n, s) => n + s[1], 0), out = []; let i = 0, end = list[0][1]; for (let k = 0; k < 512; k++) { while (k / 512 * all >= end) end += list[++i][1]; out.push(hex(list[i][0])); } return out; };
const CHECK = repeat([['#5fa5ad', 14], ['#f0e4c8', 2], ['#5fa5ad', 6], ['#cf3f35', 15], ['#f0c878', 4], ['#cf3f35', 6], ['#8f2a30', 6], ['#f0e4c8', 4], ['#3f8a96', 13], ['#e8ae45', 4], ['#3b7472', 8], ['#d9553f', 14], ['#f0e4c8', 4]]);
const nth = (v) => ((v % 1) + 1) % 1 * 512 | 0;
const checked = (size, u0, v0) => (u, v, out) => {
  const a = CHECK[nth((u + u0) / size)], b = CHECK[nth((v + v0) / size)], i = Math.floor(u / 1.15), j = Math.floor(v / 1.15), up = (i + j) & 1, x = u / 1.15 - i - .5, y = v / 1.15 - j - .5, r = 1.07 - (up ? x * x : y * y) * .9, m = up ? .76 : .24;
  out[0] = mix(b[0], a[0], m) * r; out[1] = mix(b[1], a[1], m) * r; out[2] = mix(b[2], a[2], m) * r;
};

/* Lines of equal height, as closed rows of points. */
function contours(F, W, H, level) {
  const seg = new Map(), key = (x, y) => `${x},${y}`, add = (a, b) => { const k = key(...a); if (!seg.has(k)) seg.set(k, []); seg.get(k).push(b); };
  const at = (x, y) => F[y * W + x] - level;
  for (let y = 0; y < H - 1; y++) for (let x = 0; x < W - 1; x++) {
    const a = at(x, y), b = at(x + 1, y), c = at(x + 1, y + 1), d = at(x, y + 1), code = (a > 0 ? 1 : 0) | (b > 0 ? 2 : 0) | (c > 0 ? 4 : 0) | (d > 0 ? 8 : 0); if (!code || code === 15) continue;
    const T = [+(x + a / (a - b)).toFixed(4), y], R = [x + 1, +(y + b / (b - c)).toFixed(4)], B = [+(x + d / (d - c)).toFixed(4), y + 1], L = [x, +(y + a / (a - d)).toFixed(4)];
    const put = { 1: [[L, T]], 2: [[T, R]], 3: [[L, R]], 4: [[R, B]], 5: [[L, T], [R, B]], 6: [[T, B]], 7: [[L, B]], 8: [[B, L]], 9: [[B, T]], 10: [[T, R], [B, L]], 11: [[B, R]], 12: [[R, L]], 13: [[R, T]], 14: [[T, L]] }[code];
    put.forEach(([p, q]) => add(p, q));
  }
  const rings = []; while (seg.size) { const [k0] = seg.keys(); let k = k0; const ring = []; while (seg.has(k)) { const next = seg.get(k), p = next.pop(); if (!next.length) seg.delete(k); ring.push(p); k = key(...p); if (k === k0) break; } if (ring.length > 20) rings.push(ring); }
  return rings;
}

/* ---------------------------------------------------------------- a shape cut from padded cloth and sewn down along its edge */
function cushion({ text, size, fat, font = 'Fahkwang', space = 0, cloth, grain = 0, gloss = .05, hem = 10, puff = 15, stitchW = 4.2, period = 18.5, gap = 5.6, pad = 26, k = 2, seed = 9, shade = '36,8,28', cast = 'rgba(6,30,24,' }) {
  const [t0, m0] = sheetOf(8, 8); m0.font = `300 ${size}px ${font}`; m0.letterSpacing = `${space}px`; const box = m0.measureText(text), W = Math.ceil(box.actualBoundingBoxRight + box.actualBoundingBoxLeft + (pad + fat) * 2), H = Math.ceil(box.actualBoundingBoxAscent + box.actualBoundingBoxDescent + (pad + fat) * 2);
  const S = 2, w = W * S, h = H * S, [mc, m] = sheetOf(w, h); m.scale(S, S); m.font = `300 ${size}px ${font}`; m.letterSpacing = `${space}px`; m.lineJoin = 'round'; m.lineWidth = fat * 2; m.fillStyle = m.strokeStyle = '#fff'; const ox = pad + fat + box.actualBoundingBoxLeft, oy = pad + fat + box.actualBoundingBoxAscent; m.fillText(text, ox, oy); m.strokeText(text, ox, oy);
  const n = w * h, a = m.getImageData(0, 0, w, h).data, raw = Float32Array.from({ length: n }, (_, i) => a[i * 4 + 3] / 255), round = blur(raw, w, h, 7), inside = Uint8Array.from(round, (v) => (v > .5 ? 1 : 0)), D = edt(inside, w, h).map((v) => v / S), out = edt(inside.map((v) => 1 - v), w, h).map((v) => v / S);
  const rnd = seeded(seed), sd = D.map((v, i) => (inside[i] ? v - .5 / S : -out[i] + .5 / S)), lines = contours(blur(sd, w, h, 2), w, h, hem), stitches = [], valley = new Float32Array(n), slack = new Float32Array(n);
  // stitches, shared out evenly along every line
  lines.forEach((ring) => { let long = 0; const cum = ring.map((p, i) => (i ? (long += far(ring[i - 1], p)) : 0)); long += far(ring[ring.length - 1], ring[0]); const c = Math.round(long / S / period), cell = long / c; const point = (d) => { d = (d + long) % long; let lo = 0, hi = ring.length - 1; while (lo < hi) { const q = (lo + hi + 1) >> 1; if (cum[q] <= d) lo = q; else hi = q - 1; } const p = ring[lo], q = ring[(lo + 1) % ring.length], l = far(p, q) || 1, t = clamp((d - cum[lo]) / l); return [mix(p[0], q[0], t) / S, mix(p[1], q[1], t) / S]; }; const holes = []; for (let i = 0; i < c; i++) { const j = () => (rnd() - .5) * 1.3; stitches.push([point(i * cell + (gap / 2 + j()) * S), point((i + 1) * cell - (gap / 2 + j()) * S)]); holes.push(point(i * cell)); } lines.holes = (lines.holes || []).concat(holes); });
  // cloth stands up between two holes
  const holes = lines.holes, grid = new Map(), G = 24; holes.forEach((p) => { const q = `${p[0] / G | 0},${p[1] / G | 0}`; if (!grid.has(q)) grid.set(q, []); grid.get(q).push(p); });
  const nearHole = (x, y) => { let best = 1e9; const i = x / G | 0, j = y / G | 0; for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) for (const p of grid.get(`${i + a},${j + b}`) || []) best = Math.min(best, Math.hypot(p[0] - x, p[1] - y)); return best; };
  // the padding: a skin held down along the stitches and blown up from below
  let air = new Float32Array(n); const inner = sd.map((v) => (v > hem ? 1 : 0)), hh = 1; { const c = 4, cw = Math.ceil(w / c), chh = Math.ceil(h / c), f = new Float32Array(cw * chh), on = new Uint8Array(cw * chh); for (let y = 0; y < chh; y++) for (let x = 0; x < cw; x++) on[y * cw + x] = inner[Math.min(h - 1, y * c + 2) * w + Math.min(w - 1, x * c + 2)]; for (let it = 0; it < 900; it++) for (let y = 1; y < chh - 1; y++) for (let x = 1; x < cw - 1; x++) { const i = y * cw + x; if (on[i]) f[i] += 1.9 * ((f[i - 1] + f[i + 1] + f[i - cw] + f[i + cw] + hh) / 4 - f[i]); } const top = f.reduce((p, q) => Math.max(p, q)); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const u = clamp((x + .5) / c - .5, 0, cw - 1.001), v = clamp((y + .5) / c - .5, 0, chh - 1.001), i = u | 0, j = v | 0, p = u - i, q = v - j, o = j * cw + i; air[y * w + x] = Math.pow(((f[o] * (1 - p) + f[o + 1] * p) * (1 - q) + (f[o + cw] * (1 - p) + f[o + cw + 1] * p) * q) / top, .56); } }
  air = blur(air, w, h, 3);
  const Z = new Float32Array(n); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = y * w + x, e = sd[i]; if (e < -1.5) continue; const X = x / S, Y = y / S, d = e - hem, pull = clamp((nearHole(X, Y) - 1.5) / (period * .42)); let z = hem * .1; if (d <= 0) z += hem * .5 * Math.sqrt(Math.max(0, 1 - (2 * clamp(e / hem) - 1) ** 2)) * (.72 + .4 * pull); else z += puff * air[i] * clamp(.35 + d / 7) + (.25 + pull) * hem * .3 * (Math.exp(-d / 5.5) + .55 * Math.exp(-d / 17)) * clamp(d / 3) + (bumps(X * .045 + seed, Y * .045) - .5) * 4.2 * clamp(d / 18); Z[i] = z; valley[i] = Math.exp(-((d / (hem * .36)) ** 2)); }
  const K = blur(Z, w, h, 1), N = k * W, M = k * H, [oc, g] = sheetOf(N, M), im = g.createImageData(N, M), px = im.data, rgb = [0, 0, 0], cg = Math.cos(grain), sg = Math.sin(grain);
  for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) { const i = y * w + x, e = sd[i]; if (e < -1) continue; const X = x / S, Y = y / S, gx = clamp((K[i + 1] - K[i - 1]) / 2 * S, -3, 3), gy = clamp((K[i + w] - K[i - w]) / 2 * S, -3, 3), l = 1 / Math.sqrt(gx * gx + gy * gy + 1), li = Math.max(0, (gx * .458 + gy * .657 + .598) * l), sh = Math.max(0, (gx * .263 + gy * .403 + .877) * l); cloth(X * cg + Y * sg, Y * cg - X * sg, rgb); const q = (.36 + 1.02 * li) * (1 - valley[i] * .3), s = Math.pow(sh, 26) * gloss * (1 - valley[i] * .7), p = i * 4; px[p] = rgb[0] * q + 255 * s; px[p + 1] = rgb[1] * q + 226 * s; px[p + 2] = rgb[2] * q + 232 * s; px[p + 3] = clamp(e * S * .8 + .5) * 255; }
  g.putImageData(im, 0, 0); g.scale(k, k); stitches.forEach(([p, r], i) => { stitch(g, p, r, stitchW, seed * 7 + i * 131, shade); if (i % 12 === 0) g.getImageData(0, 0, 1, 1); });
  return oc;
}

/* ---------------------------------------------------------------- flat woven cloth
   One thread is 1.5 pixels wide, so 3 on a sharp screen. draft(i, j) says for every crossing which colour lies on top and whether it runs across or along. */
function woven({ n, m = n, draft, k = 2, seed = 5, uneven = .05, round = .16 }) {
  const t = 1.5 * k, W = n * t, H = m * t, [c, g] = sheetOf(W, H), im = g.createImageData(W, H), px = im.data, rnd = seeded(seed);
  const tones = (count) => { const a = []; let f = 0; for (let i = 0; i < count; i++) { f = f * .5 + (rnd() - .5) * uneven; a.push(1 + f + (rnd() - .5) * uneven); } return a; }, A = tones(n), B = tones(m);
  for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) {
    const { c: col, across, up = 1 } = draft(i, j), tone = (across ? B[j] : A[i]) * (1 + (rnd() - .5) * uneven * .6);
    for (let y = 0; y < t; y++) for (let x = 0; x < t; x++) { const v = ((across ? y : x) + .5) / t - .5, l = tone * (1 + round * (.3 - v * 1.1 - v * v * 3) * up), p = ((j * t + y) * W + i * t + x) * 4; for (let q = 0; q < 3; q++) px[p + q] = col[q] * l; px[p + 3] = 255; }
  }
  g.putImageData(im, 0, 0); return c;
}
/* The four-petalled flower of the Pulsuk box, drawn at one pixel for one thread. Red says how far the white thread lies on top, green is the ring, blue is the outline. */
function flowerDraft(N) {
  const petal = new Path2D('M0-50C3-44 9-40 15-35 23-28 23-18 14-13 9-10 4-10 0-9-4-10-9-10-14-13-23-18-23-28-15-35-9-40-3-44 0-50Z'), heart = new Path2D('M0-41C3-36 8-33 11-29 15-24 13-18 7-16 4-15 2-15 0-15-2-15-4-15-7-16-13-18-15-24-11-29-8-33-3-36 0-41Z'), bud = new Path2D('M0-31C2.500-26 4-21 0-16-4-21-2.500-26 0-31Z');
  const Z = 4, [c, g] = sheetOf(N * Z, N * Z); g.fillStyle = '#000'; g.fillRect(0, 0, N * Z, N * Z); g.globalCompositeOperation = 'lighter';
  const flower = (x, y, s, ring) => { for (const dx of [-1, 0, 1]) for (const dy of [-1, 0, 1]) { g.save(); g.scale(Z, Z); g.translate((x + dx) * N, (y + dy) * N); g.scale(s, s); for (let q = 0; q < 4; q++) { g.save(); g.rotate(q * Math.PI / 2); g.lineWidth = 3.2 / s * .34; g.strokeStyle = 'rgb(0,0,255)'; g.stroke(petal); g.fillStyle = 'rgb(110,0,0)'; g.fill(petal); g.fillStyle = 'rgb(145,0,0)'; g.fill(heart); g.rotate(Math.PI / 4); g.fillStyle = 'rgb(150,0,0)'; g.fill(bud); g.restore(); } g.fillStyle = 'rgb(0,255,0)'; g.beginPath(); g.arc(0, 0, ring, 0, TAU); g.fill(); g.restore(); } };
  flower(.25, .25, .50, 7); flower(.75, .75, .50, 7); flower(.75, .25, .21, 9); flower(.25, .75, .21, 9);
  const [d, h] = sheetOf(N, N); h.imageSmoothingQuality = 'high'; h.drawImage(c, 0, 0, N, N); return h.getImageData(0, 0, N, N).data;
}
const over = (a, b, t) => a.map((v, i) => mix(v, b[i], t));

/* ---------------------------------------------------------------- the sewn edge of a piece of cloth
   A frame for border-image: corners of 80 pixels and between them 160 pixels that repeat, eight stitches long. Nothing but light, shade and thread, so it goes on any colour. */
function sewnEdge({ corner = 80, tile = 160, period = 20, hem = 13, w = 4.4, gap = 6, C = GOLD, shade = '30,8,26', k = 1, seed = 12, pucker = 1, part = 'light', steps = 48 }) {
  const N = corner * 2 + tile, h = N * k, n = h * h, rnd = seeded(seed), per = tile / period;
  const pl = Array.from({ length: 4 }, () => Array.from({ length: per * 2 }, () => ({ a: (rnd() - .35) * 1.5, len: 9 + rnd() ** 2 * 46, lean: (rnd() - .5) * .5, w: 2.6 + rnd() * 3.4, at: (rnd() - .5) * 6 })));
  const [c, g] = sheetOf(h, h);
  if (part === 'thread') {
    g.scale(k, k); let q = 0; const seam = (a, b) => { stitch(g, a, b, w, seed * 31 + q++ * 97, shade, C); if (q % 10 === 0) g.getImageData(0, 0, 1, 1); }, j = () => (rnd() - .5) * 1.1;
    for (const [ax, fix] of [['x', hem], ['x', N - hem], ['y', hem], ['y', N - hem]]) for (let i = 0; i < N / period; i++) { let s0 = i * period + gap / 2, s1 = (i + 1) * period - gap / 2; if (i === 0) s0 = hem + 1; if (i === N / period - 1) s1 = N - hem - 1; if (s1 - s0 < 4) continue; const o = j(); if (ax === 'x') seam([s0, fix + o], [s1, fix + j()]); else seam([fix + o, s0], [fix + j(), s1]); }
    return c;
  }
  const Z = new Float32Array(n), side = (s, e, list) => { // height of the cloth at a distance e from the edge, s along it
    if (e < 0) return 0; const u = ((s % period) + period) % period / period, pull = Math.sin(Math.PI * u) ** .7; if (e < hem) return 2.6 * Math.sqrt(Math.max(0, 1 - (2 * e / hem - 1) ** 2)) * (.72 + .36 * pull);
    const d = e - hem; let z = 2.2 * clamp(d / 5) + pull * 3 * (Math.exp(-d / 6) + .5 * Math.exp(-d / 17)) * clamp(d / 3);
    const half = period / 2, i0 = Math.round(s / half); for (let i = i0 - 4; i <= i0 + 4; i++) { const p = list[((i % (per * 2)) + per * 2) % (per * 2)], t = (s - i * half - p.at - p.lean * d) / p.w; if (t * t < 9) z += pucker * p.a * Math.exp(-t * t) * Math.exp(-d / p.len) * clamp(d / 5) * 1.5; }
    return z;
  };
  for (let y = 0; y < h; y++) for (let x = 0; x < h; x++) {
    const X = (x + .5) / k, Y = (y + .5) / k, t = Y, b = N - Y, l = X, r = N - X, e = [[X, t, 0], [X, b, 1], [Y, l, 2], [Y, r, 3]].filter((q) => q[1] < corner);
    let z = 2.2; if (e.length === 1) z = side(e[0][0], e[0][1], pl[e[0][2]]); else if (e.length === 2) { const a = side(e[0][0], e[0][1], pl[e[0][2]]), c = side(e[1][0], e[1][1], pl[e[1][2]]), da = e[0][1], dc = e[1][1]; z = Math.min(da, dc) < hem + 4 ? mix(Math.min(a, c), da < dc ? a : c, soft(Math.abs(da - dc) / 9)) : a + c - 2.2; }
    const far2 = Math.min(t, b, l, r); Z[y * h + x] = mix(z, 2.2, soft((far2 - corner * .6) / (corner * .4)));
  }
  const K = blur(Z, h, h, .6), im = g.createImageData(h, h), px = im.data, dark = shade.split(',').map(Number), at = (x, y) => K[clamp(y, 0, h - 1) * h + clamp(x, 0, h - 1)];
  for (let y = 0; y < h; y++) for (let x = 0; x < h; x++) { const gx = (at(x + 1, y) - at(x - 1, y)) / 2 * k, gy = (at(x, y + 1) - at(x, y - 1)) / 2 * k, m = 1 / Math.sqrt(gx * gx + gy * gy + 1), li = (gx * .458 + gy * .657 + .598) * m / .598, p = (y * h + x) * 4, v = (li - 1) * .8, a = Math.round(clamp(v < 0 ? -v * .95 : v * .42) * steps) / steps * 255; const col = v < 0 ? dark : [255, 236, 226]; px[p] = col[0]; px[p + 1] = col[1]; px[p + 2] = col[2]; px[p + 3] = a; }
  g.putImageData(im, 0, 0); return c;
}
/* The end of the blue cloth: folded over and pressed. Only light and shade; js/awards.js sews along it. The lowest row is the edge itself. */
function hemStrip({ W = 360, H = 46, fold = 30, k = 1, seed = 4, shade = '20,70,112', steps = 48 }) {
  const w = W * k, h = H * k, [c, g] = sheetOf(w, h), im = g.createImageData(w, h), px = im.data, dark = shade.split(',').map(Number);
  const wavy = (x, s) => { let z = 0; for (const [f, a, p] of [[2, .5, .3], [5, .34, 1.9], [9, .3, 4], [14, .2, 2.2]]) z += a * Math.sin(x / W * TAU * f + p * s); return z; };
  const Z = (x, d) => { // d: distance from the edge
    const f = fold + wavy(x, seed) * 1.6; let z = d < f ? 2.4 : 0; z -= 2.4 * soft(1 - d / 5) ** 2; if (d >= f) z = 1.7 * Math.exp(-(d - f) / 1.1); const t = (d - fold * .5) / (fold * .5); z += d < f ? .55 * wavy(x, 1.7) * (1 - t * t) : 0; return z; };
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const X = (x + .5) / k, d = H - (y + .5) / k, e = .5, gx = Z(X + e, d) - Z(X - e, d), gy = Z(X, d - e) - Z(X, d + e), m = 1 / Math.sqrt(gx * gx + gy * gy + 1), li = (gx * .458 + gy * .657 + .598) * m / .598, v = (li - 1) * .62, p = (y * w + x) * 4, col = v < 0 ? dark : [255, 255, 255]; px[p] = col[0]; px[p + 1] = col[1]; px[p + 2] = col[2]; px[p + 3] = Math.round(clamp(v < 0 ? -v * .8 : v * .6) * steps) / steps * 255; }
  g.putImageData(im, 0, 0); return c;
}
/* One repeat of the checked cloth, thread by thread. */
function checkTile({ size = 152, k = 2 }) {
  const N = size * k, [c, g] = sheetOf(N, N), im = g.createImageData(N, N), px = im.data, rgb = [0, 0, 0], n = Math.round(size / 1.15 / 2) * 2, pitch = size / n, rnd = seeded(7), A = Array.from({ length: n }, () => 1 + (rnd() - .5) * .07), B = Array.from({ length: n }, () => 1 + (rnd() - .5) * .07);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const X = (x + .5) / k, Y = (y + .5) / k, i = Math.floor(X / pitch), j = Math.floor(Y / pitch), up = (i + j) & 1, a = CHECK[nth((i + .5) / n)], b = CHECK[nth((j + .5) / n)], dx = X / pitch - i - .5, dy = Y / pitch - j - .5, r = (1.06 - (up ? dx * dx : dy * dy) * .8) * (up ? A[i] : B[j]), m = up ? .76 : .24, p = (y * N + x) * 4; for (let q = 0; q < 3; q++) px[p + q] = mix(b[q], a[q], m) * r; px[p + 3] = 255; }
  g.putImageData(im, 0, 0); return c;
}
/* A shelf covered with the checked cloth: a little of its top, the front with a hem, and a running stitch. */
function shelf({ size = 152, times = 2, top = 13, front = 62, hem = 12, k = 2, seed = 8 }) {
  const W = size * times, H = top + front, w = W * k, h = H * k, [c, g] = sheetOf(w, h), im = g.createImageData(w, h), px = im.data, rgb = [0, 0, 0], cloth = checked(size, 22, 0), n = times * 8;
  const wavy = (x) => { let z = 0; for (const [f, a, p] of [[2, 1.1, .3], [3, .8, 1.9], [5, .5, 4], [7, .32, 2.2]]) z += a * Math.sin(x / W * TAU * f + p); return z; };
  const period = W / 16, Z = (x, y) => { if (y < 0) return -1e3; const d = H - y; if (d < 0) return 0; const u = ((x % period) + period) % period / period, pull = Math.sin(Math.PI * u) ** .7, body = wavy(x) * 1.5 * clamp(y / 26) + 3 * clamp(y / 5); if (d < hem) return body * .6 + 2 * Math.sqrt(Math.max(0, 1 - (2 * d / hem - 1) ** 2)); return body + pull * 1.7 * Math.exp(-(d - hem) / 6) * clamp((d - hem) / 3); };
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const X = (x + .5) / k, Y = (y + .5) / k, p = (y * w + x) * 4; let li, sp = 0;
    if (Y < top) { const v = Y / top; cloth(X, (Y - top) * 3.4 + 90, rgb); li = mix(1.02, 1.2, soft(v * 1.3)); for (let q = 0; q < 3; q++) rgb[q] = mix(rgb[q], 255, .1); }        // what lies flat catches more light
    else { const yy = Y - top, e = .5, gx = (Z(X + e, yy) - Z(X - e, yy)), gy = yy < 1 ? .9 : (Z(X, yy + e) - Z(X, yy - e)), m = 1 / Math.sqrt(gx * gx + gy * gy + 1); li = .36 + 1.02 * Math.max(0, (gx * .458 + gy * .657 + .598) * m); li *= .97 - .13 * clamp(yy / front) + .3 * Math.exp(-yy / 1.3); const d = front - yy; li *= 1 - .3 * Math.exp(-(((d - hem) / 2.6) ** 2)); if (d < 1.4) li *= .62; cloth(X, yy + 90, rgb); }
    px[p] = rgb[0] * li; px[p + 1] = rgb[1] * li; px[p + 2] = rgb[2] * li; px[p + 3] = 255;
  }
  g.putImageData(im, 0, 0); g.scale(k, k); const rnd = seeded(seed), y = H - hem; for (let i = -1; i <= 16; i++) { const r = seeded(seed + ((i + 16) % 16) * 7), j = () => (r() - .5) * 1; stitch(g, [i * period + 2.8, y + j()], [(i + 1) * period - 2.8, y + j()], 4.2, seed + ((i + 16) % 16) * 13, '36,8,28'); if (i % 8 === 0) g.getImageData(0, 0, 1, 1); }
  return c;
}
/* A small woven label with folded ends, sewn on with two stitches at each side. Stretched in the middle. */
function label({ W = 120, H = 46, k = 2, seed = 6, C = null }) {
  const w = W * k, h = H * k, [c, g] = sheetOf(w, h), rnd = seeded(seed), m = 3, base = hex('#f8efe4'), im = g.createImageData(w, h), px = im.data, t = 3, col = Array.from({ length: w / t + 1 }, () => 1 + (rnd() - .5) * .05), row = Array.from({ length: h / t + 1 }, () => 1 + (rnd() - .5) * .05);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const X = (x + .5) / k, Y = (y + .5) / k, e = Math.min(X - m, W - m - X, Y - m, H - m - Y), p = (y * w + x) * 4; if (e < -1) continue; const i = x / t | 0, j = y / t | 0, up = (i + j) & 1, v = ((up ? x : y) % t + .5) / t - .5; let l = (up ? col[i] : row[j]) * (1 + .06 * (.3 - v * 1.4)); const s = Math.min(X - m, W - m - X); l *= 1 - .22 * Math.exp(-(((s - 9.5) / 1.1) ** 2)) + (s < 9.5 ? .035 : 0); l *= Y - m < 1.6 ? 1.04 : H - m - Y < 1.8 ? .88 : 1; for (let q = 0; q < 3; q++) px[p + q] = base[q] * l; px[p + 3] = clamp(e * k + .5) * 255; }
  const [lay, q] = sheetOf(w, h); q.putImageData(im, 0, 0); g.save(); g.shadowColor = 'rgba(24,4,20,.55)'; g.shadowBlur = 2.2 * k; g.shadowOffsetY = 1 * k; g.drawImage(lay, 0, 0); g.restore(); g.drawImage(lay, 0, 0); g.scale(k, k);
  for (const x of [m + 5, W - m - 5]) for (const [a, b] of [[.2, .44], [.56, .8]]) stitch(g, [x + (rnd() - .5) * .6, m + (H - 2 * m) * a], [x + (rnd() - .5) * .6, m + (H - 2 * m) * b], 2.5, seed + x + a * 9, '60,16,40', C || { lit: '#f0467a', body: '#d01a54', dim: '#a00f40', edge: '#6a0a2c', ply: 'rgba(80,4,30,.5)', glow: 'rgba(255,170,190,.8)' });
  return c;
}
