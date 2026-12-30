/*
  The herbal compress, built in code. No image files: cloth, weave, cord, grains and steam are all generated.

  Compress.create({ canvas, low, look, onFail }) returns an object with:
    state   plain numbers from 0 to 1 that the page animates (pour, gather, wrap, cover, tie, warm ...)
    warm()  get everything ready before it moves (a promise, optional)
    press() squeeze the compress
    point() lean towards the pointer
    ink()   the colour of the shadow, for grounds that are not white
  look: { silk: [five colours from dark to light], fleck, shade, sheen } dyes the satin another colour.
  look: { plaid: [[colour, width] ...] } weaves the checked cotton in other colours. With cover: 0 it is all there is to see.

  Two cloths, as in the real thing: grain in white cotton and checked cotton, whose end is wound into the handle (gather, wrap),
  and over the ball a cover of satin, tied with cord (cover, tie). Ball and cover share one net, and "cover" says how far up
  the satin has been pulled.

  How the satin moves was worked out once by a cloth simulation (source/sim). drape.js holds the result: a net of points, and how
  it lies at every moment from the open square to the tied ball. The graphics chip draws a smooth surface through that net.
*/
import {
  AmbientLight, BufferAttribute, BufferGeometry, CanvasTexture, Color, DataTexture, DirectionalLight, DoubleSide, FloatType,
  Group, InstancedMesh, LatheGeometry, LinearFilter, LinearMipmapLinearFilter, Mesh, MeshBasicMaterial, MeshDepthMaterial, MeshPhysicalMaterial, MeshStandardMaterial,
  NearestFilter, NeutralToneMapping, NoBlending, Object3D, OrthographicCamera, PCFShadowMap, PerspectiveCamera, PlaneGeometry, PMREMGenerator, Quaternion, RepeatWrapping, RGBAFormat,
  Scene, ShaderMaterial, Sphere, SphereGeometry, SRGBColorSpace, Vector2, Vector3, WebGLRenderer, WebGLRenderTarget, BoxGeometry, Euler
} from 'three';
import * as DRAPE from './drape.js';

const TAU = Math.PI * 2;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const mix = (a, b, t) => a + (b - a) * t;
const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };

/* Repeatable random numbers, so every visit pours the same grains. */
function seeded(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* ---------- the net of the satin ---------- */

const { NA, NR, SHAPES, NECK } = DRAPE, POINTS = NA * NR;
const NECK_Y = 1.578, FACE = .30;           // height of the tie, and the direction of the bow: it faces the camera
const SUN = new Vector3(-3.6, 7.2, 4.4);     // where the main light comes from

/* drape.js holds small whole numbers, each one the difference to a guess from its neighbours (rANS, tables chosen by how rough the neighbours are).
   They come out one shape at a time: first the finished compress, then what is added to it at other moments. */
function unpacker() {
  const text = atob(DRAPE.DATA), b = new Uint8Array(text.length); for (let i = 0; i < b.length; i++) b[i] = text.charCodeAt(i);
  const CTX = 12, SYM = 34, ONE = 4096, cum = new Uint16Array(CTX * SYM), fr = new Uint16Array(CTX * SYM), sym = new Uint8Array(CTX * ONE), level = new Uint8Array(4096);
  let at = 0, top = 0; [1, 2, 3, 5, 8, 12, 18, 28, 44, 70, 120].forEach((t) => level.fill(++top, t));
  for (let c = 0; c < CTX; c++) { let n = 0; for (let s = 0; s < SYM; s++) { const v = b[at] | b[at + 1] << 8; at += 2; fr[c * SYM + s] = v; cum[c * SYM + s] = n; sym.fill(s, c * ONE + n, c * ONE + n + v); n += v; } }
  let extra = at + 3; at = extra + (b[at] | b[at + 1] << 8 | b[at + 2] << 16);
  let x = ((b[at] << 24) | (b[at + 1] << 16) | (b[at + 2] << 8) | b[at + 3]) >>> 0; at += 4;
  const size = new Int32Array(NA), p = new Int32Array(POINTS);
  return () => {
    const out = new Float32Array(POINTS * 5);
    for (let c = 0; c < 5; c++) {
      const step = c < 3 ? DRAPE.STEP : DRAPE.LIGHT; size.fill(0);
      for (let j = 0, k = 0; j < NR; j++) for (let i = 0, before = 0, corner = 0; i < NA; i++, k++) {
        const a = i ? p[k - 1] : 0, u = j ? p[k - NA] : 0; let guess = j ? u : a;
        if (i && j) { const d = p[k - NA - 1], hi = a > u ? a : u, lo = a > u ? u : a; guess = d >= hi ? lo : d <= lo ? hi : a + u - d; }
        const up = size[i], next = i < NA - 1 ? size[i + 1] : up, r = before * 2 + up * 2 + next + corner, t = level[r > 4095 ? 4095 : r], low = x & (ONE - 1), s = sym[t * ONE + low], o = t * SYM + s;
        x = fr[o] * (x >>> 12) + low - cum[o]; while (x < 8388608) x = (x << 8 | b[at++]) >>> 0;
        let z = s; if (s === SYM - 1) { z += b[extra] | b[extra + 1] << 8; extra += 2; }
        const e = (z + 1) >> 1; corner = up; size[i] = before = e; p[k] = guess + (z & 1 ? e : -e); out[c * POINTS + k] = p[k] * step;
      }
    }
    return out;
  };
}

/* The net at any moment, as a picture that the graphics chip can read: one dot for each point, with x, y, z and the light that reaches it. */
const WIDE = NA + 3, TALL = NR + 2, OUT_FROM = 14;
function makeNet() {
  const unpack = unpacker(), shapes = [unpack()], more = () => shapes.length <= SHAPES && shapes.push(unpack()), now = new Float32Array(POINTS * 5), ring = new Float32Array(NA), dots = new Float32Array(WIDE * TALL * 4), last = DRAPE.MOMENTS.length - 1;
  const texture = new DataTexture(dots, WIDE, TALL, RGBAFormat, FloatType);
  texture.minFilter = texture.magFilter = NearestFilter; texture.generateMipmaps = false;
  /* q runs from 0 (flat) over 1 (gathered) and 2 (rolled core, collar) to 2.2 (tied) */
  function pose(q) {
    let f = 0; while (f < last - 1 && DRAPE.MOMENTS[f + 1] <= q) f++;
    const t = clamp((q - DRAPE.MOMENTS[f]) / (DRAPE.MOMENTS[f + 1] - DRAPE.MOMENTS[f]));
    now.set(shapes[0]);
    if (q < DRAPE.MOMENTS[last]) for (let m = 0; m < SHAPES; m++) {
      if (shapes.length < m + 2) more();
      const c = DRAPE.MIX[m], a = c[Math.max(0, f - 1)], b = c[f], d = c[f + 1], e = c[Math.min(last, f + 2)];
      const w = (b + .5 * t * (d - a + t * (2 * a - 5 * b + 4 * d - e + t * (3 * (b - d) + e - a)))) / 10000, s = shapes[m + 1];
      if (Math.abs(w) > 2e-5) for (let i = 0; i < now.length; i++) now[i] += w * s[i];
    }
    const P = POINTS, X = now;
    // Near the middle the lines of the net are so close together that rounding would show as fine rays, so the heights are evened out there.
    for (let j = 1; DRAPE.RINGS[j] < 1.35; j++) { const n = Math.min(14, Math.round(.10 / (DRAPE.RINGS[j] * TAU / NA))), from = P + j * NA; for (let pass = 0; pass < 2; pass++) { ring.set(X.subarray(from, from + NA)); let sum = 0; for (let i = -n; i <= n; i++) sum += ring[(i + NA) % NA]; for (let i = 0; i < NA; i++) { X[from + i] = sum / (2 * n + 1); sum += ring[(i + n + 1) % NA] - ring[(i - n + NA) % NA]; } } }
    const put = (o, k) => { dots[o] = X[k]; dots[o + 1] = X[k + P]; dots[o + 2] = X[k + 2 * P]; const u = X[k + 3 * P], v = X[k + 4 * P]; dots[o + 3] = Math.floor((u < 0 ? 0 : u > 1 ? 1 : u) * 1000) + (v < 0 ? 0 : v > 1 ? 1 : v) * .999; };
    for (let j = 0; j < NR; j++) { const row = (j + 1) * WIDE * 4; for (let i = 0; i < NA; i++) put(row + (i + 1) * 4, j * NA + i); for (const [to, from] of [[0, NA - 1], [NA + 1, 0], [NA + 2, 1]]) put(row + to * 4, j * NA + from); }
    // One row more on each side: across the middle the net goes on over there, and beyond the hem it goes straight on.
    for (let i = 0; i < WIDE; i++) { put(i * 4, NA + (i - 1 + NA / 2 + NA) % NA); const a = NR * WIDE * 4 + i * 4, b = a - WIDE * 4, o = a + WIDE * 4; for (let c = 0; c < 3; c++) dots[o + c] = 2 * dots[a + c] - dots[b + c]; dots[o + 3] = dots[a + 3]; }
    texture.needsUpdate = true;
  }
  /* The middle line of the cloth, folds evened out: how far out and how high each ring lies. The grains use it. */
  const line = { r: new Float32Array(NR), y: new Float32Array(NR) };
  function rings() { for (let j = 0; j < NR; j++) { let r = 0, y = 0; for (let i = 0; i < NA; i += 4) { const k = j * NA + i; r += Math.hypot(now[k], now[k + 2 * POINTS]); y += now[k + POINTS]; } line.r[j] = r / (NA / 4); line.y[j] = y / (NA / 4); } return line; }
  /* The tightest line round the pinched neck, like a cord under tension: it touches the folds and bridges the gaps between them. */
  const WAYS = 96, girdle = new Float32Array(WAYS), neckRing = DRAPE.RINGS.findIndex((v) => v > NECK - .02);
  function hull(line) { for (let n = 0; n < 60; n++) for (let i = 0; i < WAYS; i++) { const m = (line[(i + 1) % WAYS] + line[(i + WAYS - 1) % WAYS]) / 2 * .99786; if (m > line[i]) line[i] = m; } return line; }
  function neck() {
    let y = 0; for (let i = 0; i < NA; i += 2) y += now[neckRing * NA + i + POINTS]; y /= NA / 2; girdle.fill(.3);
    for (let k = (neckRing - 1) * NA; k < (neckRing + 2) * NA; k++) { const x = now[k], z = now[k + 2 * POINTS], i = (Math.round(Math.atan2(x, z) / TAU * WAYS) + WAYS) % WAYS, r = Math.sqrt(x * x + z * z); if (r > girdle[i]) girdle[i] = r; }
    return { line: hull(girdle), y };
  }
  /* The cloth from outside: how far out it reaches in each direction and at each height, with the gaps between folds bridged. */
  const LOWEST = .5, UP = .03, HIGH = 52;
  function outline() {
    let map = new Float32Array(WAYS * HIGH); const { line, y } = neck();
    for (let j = 6; j < NR - OUT_FROM; j++) for (let i = 0; i < NA; i++) for (let u = 0; u < 6; u++) { const k = j * NA + i, f = u / 6, x = mix(now[k], now[k + NA], f), h = mix(now[k + POINTS], now[k + NA + POINTS], f), z = mix(now[k + 2 * POINTS], now[k + NA + 2 * POINTS], f), a = (Math.round(Math.atan2(x, z) / TAU * WAYS) + WAYS) % WAYS, b = Math.round((h - LOWEST) / UP), r = Math.hypot(x, z); if (b >= 0 && b < HIGH && r > map[b * WAYS + a]) map[b * WAYS + a] = r; }
    for (let b = 0; b < HIGH; b++) { const row = map.subarray(b * WAYS, b * WAYS + WAYS), c = row.slice(); for (let i = 0; i < WAYS; i++) for (let d = -2; d <= 2; d++) row[i] = Math.max(row[i], c[(i + d + WAYS) % WAYS] - .012 * Math.abs(d)); }
    for (let n = 0; n < 2; n++) { const c = map.slice(); for (let b = 0; b < HIGH; b++) for (let i = 0; i < WAYS; i++) { const l = c[b * WAYS + (i + WAYS - 1) % WAYS], r = c[b * WAYS + (i + 1) % WAYS], d = c[Math.max(0, b - 1) * WAYS + i], u = c[Math.min(HIGH - 1, b + 1) * WAYS + i]; map[b * WAYS + i] = (c[b * WAYS + i] * 4 + l + r + d + u) / 8; } }
    // At the neck the cord lies on that tight line. Just above and below it is under tension too: it bridges the gaps between the folds and does not wander out.
    for (let b = 0; b < HIGH; b++) { const from = Math.abs(LOWEST + b * UP - y), near = smooth(.15, .09, from), row = map.subarray(b * WAYS, b * WAYS + WAYS); if (near) { const tight = hull(row.slice()); for (let i = 0; i < WAYS; i++) row[i] = mix(row[i], Math.min(tight[i], line[i] + from * .5), near); } }
    const first = line.slice(), at = (t, h) => { const u = ((t / TAU * WAYS) % WAYS + WAYS) % WAYS, v = clamp((h - LOWEST) / UP, 0, HIGH - 1.001), i = Math.floor(u), j = Math.floor(v), f = u - i, g = v - j, i1 = (i + 1) % WAYS; return mix(mix(map[j * WAYS + i % WAYS], map[j * WAYS + i1], f), mix(map[(j + 1) * WAYS + i % WAYS], map[(j + 1) * WAYS + i1], f), g); };
    const along = (row, t) => { const u = ((t / TAU * WAYS) % WAYS + WAYS) % WAYS, i = Math.floor(u); return mix(row[i % WAYS], row[(i + 1) % WAYS], u - i); };
    return { at, y, along, first };
  }
  return { texture, pose, rings, neck, outline, more };
}

/* ---------- textures drawn on canvas ---------- */

function canvasTexture(w, h, draw, { repeat = [1, 1], srgb = true, aniso = 4 } = {}) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new CanvasTexture(c);
  t.wrapS = t.wrapT = RepeatWrapping;
  t.repeat.set(repeat[0], repeat[1]);
  t.minFilter = LinearMipmapLinearFilter; t.magFilter = LinearFilter;
  if (srgb) t.colorSpace = SRGBColorSpace;
  t.anisotropy = aniso;
  return t;
}

/* The checked cloth: the same stripe sequence runs both ways and mixes where the threads cross. */
export const PLAID = [
  ['#5fa5ad', 8], ['#f0e4c8', 1], ['#5fa5ad', 3], ['#cf3f35', 8], ['#f0c878', 2], ['#cf3f35', 3],
  ['#8f2a30', 3], ['#f0e4c8', 2], ['#3f8a96', 6], ['#e8ae45', 2], ['#3b7472', 4], ['#d9553f', 5], ['#f0e4c8', 1],
];
/* The code that colours it. Two sets of stripes cross. Seen from afar they mix; close up each thread goes over and under (twill).
   The strip round the handle and the cloth of the ball both use it, because they are one piece of cloth. "at" counts in repeats of the pattern. */
const REPEAT = 1.12;
const CHECKS = `
  uniform sampler2D uCheck; float over, fine; vec2 in1;
  const float REPEAT = ${REPEAT.toFixed(3)};
  vec3 checks(vec2 at){
    vec3 warp = texture2D(uCheck, vec2(at.x, .5)).rgb, weft = texture2D(uCheck, vec2(at.y, .5)).rgb; vec2 th = at * 176., fw = max(fwidth(th.x), fwidth(th.y)) * vec2(1.);
    fine = 1. - smoothstep(.22, .55, fw.x); vec2 cell = floor(th); in1 = fract(th) - .5; over = step(mod(cell.x + cell.y, 4.), 1.5);
    float soft = mix(.5, over, .72 * fine), roundness = over > .5 ? in1.x : in1.y;
    return mix(weft, warp, soft) * (1. - fine * (.34 * roundness * roundness * 4. - .10));
  }
  // Each thread is round, so it leans a little to both sides.
  vec3 threads(vec3 normal, vec3 view, vec2 at){
    vec3 sx = dFdx(-view), sy = dFdy(-view); vec2 tilt = over > .5 ? vec2(in1.x, 0.) : vec2(0., in1.y); vec2 gx = vec2(dFdx(at.x), dFdx(at.y)), gy = vec2(dFdy(at.x), dFdy(at.y));
    vec3 R1 = cross(sy, normal), R2 = cross(normal, sx); float det = dot(sx, R1); vec3 gradX = (gx.x * R1 + gy.x * R2) / max(abs(det), 1e-9), gradY = (gx.y * R1 + gy.y * R2) / max(abs(det), 1e-9);
    return normalize(normal + fine * .9 * sign(det) * (tilt.x * normalize(gradX + 1e-9) + tilt.y * normalize(gradY + 1e-9)));
  }`;
function drawStripes(list) {
  const total = list.reduce((n, s) => n + s[1], 0);
  return (g, w, h) => { let x = 0; list.forEach(([c, n]) => { g.fillStyle = c; g.fillRect(x, 0, n / total * w + 1, h); x += n / total * w; }); };
}
/* The satin: broad panels of fuchsia, crimson and plum with thin lines between them. */
const SATIN = { silk: ['#4a0f3b', '#6d1247', '#8f1246', '#c4124a', '#e02a5c'], fleck: '255,120,160', shade: '30,0,24', sheen: '#ff6a94' };
const PANELS = [['#4a0f3b', 10], ['#6d1247', 3], ['#4a0f3b', 5], ['#8f1246', 6], ['#d3164f', 13], ['#e02a5c', 6], ['#c4124a', 8], ['#7a1146', 4], ['#3f0d36', 9], ['#5c1142', 5], ['#a90f42', 7], ['#cf1a50', 9], ['#6d1247', 4], ['#4a0f3b', 7]];
const PANEL_OF = [0, 1, 0, 1, 3, 4, 2, 1, 0, 1, 2, 3, 1, 0];
function drawSatin(look, rnd) {
  return (g, w, h) => {
    // The lightest of the five is so light that a whole panel of it would look washed out, so it is mixed with the one before it.
    const silk = look && look.silk.map((c, i) => i < 4 ? c : '#' + new Color(look.silk[3]).lerp(new Color(c), .45).getHexString());
    drawStripes(look ? PANELS.map(([, n], i) => [silk[PANEL_OF[i]], n]) : PANELS)(g, w, h);
    const { fleck, shade } = look || SATIN;
    for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(${rnd() > .5 ? fleck : shade},${.04 + rnd() * .09})`; g.fillRect(rnd() * w, 0, 1 + rnd() * 2.5, h); }
  };
}
/* Long, thin, uneven threads. Red: a little lighter or darker. Green: which way the thread leans. */
function drawThreads(g, w, h, rnd) {
  g.fillStyle = 'rgb(128,128,128)'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 3600; i++) { const wide = 1 + Math.floor(rnd() * rnd() * 7), v = rnd() > .5 ? 255 : 0, t = rnd() > .5 ? 255 : 0, y = rnd() * h, len = 40 + rnd() * 200, x = Math.floor(rnd() * w); g.fillStyle = `rgba(${v},${t},128,${(.06 + rnd() * .16) / Math.sqrt(wide)})`; g.fillRect(x, y, wide, len); if (y + len > h) g.fillRect(x, 0, wide, y + len - h); }
}

/* A small photo studio that only exists as reflections: big soft boxes around the cloth. */
function studioEnvironment(renderer) {
  const s = new Scene();
  const box = (color, power, pos, size) => {
    const m = new Mesh(new BoxGeometry(...size), new MeshBasicMaterial({ color: new Color(color).multiplyScalar(power) }));
    m.position.set(...pos); m.lookAt(0, 0, 0); s.add(m);
  };
  s.background = new Color('#93a9bd').multiplyScalar(.55);
  box('#ffffff', 7, [-6, 6, 4], [5, 5, .1]);
  box('#dcecff', 3.2, [7, 3, 2], [3, 6, .1]);
  box('#ffdde2', 2.2, [1, 2, -8], [7, 2.4, .1]);
  box('#ffffff', 2.2, [0, 9, 0], [6, 6, .1]);
  box('#7f93a6', 1, [0, -6, 0], [20, 20, .1]);
  const pm = new PMREMGenerator(renderer);
  const rt = pm.fromScene(s, .035);
  s.traverse(o => { if (o.isMesh) { o.geometry.dispose(); o.material.dispose(); } });
  pm.dispose();
  return rt.texture;
}

/* ---------- shaping on the graphics chip ----------
   Cloth, handle and cord are bent into shape while they are drawn. Each brings a piece of shader code, shape(), that says where
   a point lies, which way it faces and how much light reaches it. The picture, the shadows on the compress and the shadow on
   the table all use the same code, so they always agree. */

const shared = () => ({ uPress: { value: 0 }, uSun: { value: new Vector2() }, uTable: { value: new Vector2() }, uStrip: { value: 0 } });
/* The squeeze: only the ball gives. It gets lower and wider, and everything above the neck rides down with it. */
const PRESS = `
  uniform float uPress; varying vec3 vOpen;
  void squeeze(inout vec3 p, inout vec3 n){
    if(abs(uPress)<1e-4) return;
    float h=clamp(p.y/${NECK_Y.toFixed(3)},0.,1.), k=1.-.17*uPress, bulge=.42*uPress*h*(1.-h)*(1.4-.6*h), slope=.42*uPress*(1.4-4.*h+1.8*h*h)/${NECK_Y.toFixed(3)};
    if(p.y>=${NECK_Y.toFixed(3)}){ p.y-=.17*uPress*${NECK_Y.toFixed(3)}; return; }
    float s=1.+bulge; n=normalize(vec3(n.x/s,(n.y-slope*(p.x*n.x+p.z*n.z)/s)/k,n.z/s)); p=vec3(p.x*s,p.y*k,p.z*s);
  }`;

/* three.js draws hard facets when a shape brings no normals. Ours are worked out in the shader, so it only gets empty ones. */
const smoothly = (geo, count) => geo.setAttribute('normal', new BufferAttribute(new Int8Array(count * 4), 4, true));

function dress(name, material, uniforms, code, { fragment } = {}) {
  const parts = PRESS + code, bare = parts.replace(/varying /g, '');       // the shadows need the place only, nothing is handed on to the pixels
  material.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, uniforms);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', `#include <common>\n${parts}`)
      .replace('#include <beginnormal_vertex>', 'vec3 P, N; vOpen = vec3(1.); shape(P, N); squeeze(P, N); vec3 objectNormal = N;')
      .replace('#include <begin_vertex>', 'vec3 transformed = P;');
    fragment && fragment(sh);
  };
  const depth = new MeshDepthMaterial({ side: material.side });
  // three.js tells programs apart by the text of the hook, which is the same for all three, so each gets a name.
  material.customProgramCacheKey = depth.customProgramCacheKey = () => name;
  depth.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, uniforms);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', `#include <common>\n${bare}`).replace('#include <begin_vertex>', 'vec3 P, N; shape(P, N); squeeze(P, N); vec3 transformed = P;');
  };
  /* Seen along the light, flat on the table. Red, green and blue hold low, middle and high parts, which are blurred more and more. */
  const table = new ShaderMaterial({
    uniforms, side: DoubleSide, blending: NoBlending,
    vertexShader: `${bare} uniform vec2 uSun, uTable; varying float vHigh; void main(){ vec3 P, N; shape(P, N); squeeze(P, N); vec4 w = modelMatrix * vec4(P, 1.); vHigh = max(w.y, 0.); vec2 f = w.xz - uSun * vHigh; gl_Position = vec4((f.x - uTable.x) / uTable.y, -(f.y - 0.) / uTable.y, vHigh * .2 - .9, 1.); }`,
    fragmentShader: `varying float vHigh; void main(){ float a = smoothstep(.0, .9, vHigh), b = smoothstep(.7, 2.6, vHigh); gl_FragColor = vec4(1. - a, a * (1. - b), a * b, 1.); }`,
  });
  return { depth, table };
}

/* The part of each material that needs to know how much light reaches a fold. */
const OPEN = `
  float open = clamp(gl_FrontFacing ? vOpen.x : vOpen.y, 0., 1.);
  reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion(open, material.diffuseContribution);
  reflectedLight.indirectSpecular *= computeSpecularOcclusion(saturate(dot(geometryNormal, geometryViewDir)), open, material.roughness);
  float deep = mix(.30, 1., smoothstep(.08, .55, open)); reflectedLight.directDiffuse *= deep; reflectedLight.directSpecular *= deep;
  #ifdef USE_SHEEN
    sheenSpecularIndirect *= open; sheenSpecularDirect *= deep;
  #endif`;
/* three.js filters shadows with five spots that jump from pixel to pixel, which looks like sand on satin. Sixteen fixed spots are smooth. */
const SHADOW = `
  #define getShadow getShadowOfThree
  #include <shadowmap_pars_fragment>
  #undef getShadow
  #ifdef USE_SHADOWMAP
  float getShadow(sampler2DShadow map, vec2 size, float strength, float bias, float radius, vec4 at){
    at.xyz /= at.w; at.z += bias; if(at.x < 0. || at.x > 1. || at.y < 0. || at.y > 1. || at.z > 1.) return 1.;
    float sum = 0., n = 0.; for(int i = 0; i < 16; i++){ float r = sqrt((float(i) + .5) / 16.), a = float(i) * 2.399963, w = 1.15 - r * r; sum += w * texture(map, vec3(at.xy + vec2(cos(a), sin(a)) * r * radius / size, at.z)); n += w; }
    return mix(1., sum / n, strength);
  }
  #endif`;
const withLight = (sh, more = '') => {
  sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vOpen;').replace('#include <aomap_fragment>', OPEN + more).replace('#include <shadowmap_pars_fragment>', SHADOW);
};

/* ---------- cloth ---------- */

/*
  A strip of checked cotton, wound round the core from the collar to the top. Each turn covers a part of the one before.
  Over the rim the strip goes on towards the middle, so the last turns close the top and the end disappears in it.
  The pattern belongs to the place on the handle: the strip is cut so that its checks meet from turn to turn.
*/
const STRIP = { from: 1.66, side: 1.40, top: .46, pitch: .455, width: .64, radius: .352, half: .0095, tail: .78, level: 5.2 };
/* The first turn lies level in the collar, then the strip climbs. */
STRIP.climb = (a) => { const x = a - STRIP.level; return STRIP.pitch / TAU * .5 * (x + Math.sqrt(x * x + .8)); };
STRIP.full = STRIP.level + (STRIP.side + STRIP.top + .10) / STRIP.pitch * TAU;

/* How far a place on the cloth lies below the hem of the cover, measured along the cloth. Above the hem it is less than nothing.
   The hem is never quite level: whoever pulls it up pulls with two hands. */
const PULLED = `
  uniform float uCover, uLoose, uEdge;
  float cover(vec2 at){ float a=atan(at.y,at.x); return uEdge*(1.+.020*sin(2.*a+.9)+.011*sin(5.*a+2.)+.006*sin(11.*a))-length(at); }`;
const NET = `
  uniform highp sampler2D uNet; attribute vec3 net; attribute vec2 weave; const float RADIUS=${STRIP.radius.toFixed(4)};
  vec4 near4(float t){ float u=1.-t; return vec4(u*u*u, 3.*t*t*t-6.*t*t+4., -3.*t*t*t+3.*t*t+3.*t+1., t*t*t)/6.; }
  vec4 slope4(float t){ float u=1.-t; return vec4(-.5*u*u, 1.5*t*t-2.*t, -1.5*t*t+t+.5, .5*t*t); }
  // A smooth surface (cubic B-spline) through the net, with its two directions
  void satin(vec2 at, out vec3 P, out vec3 U, out vec3 V, out vec2 light){
    ivec2 b=ivec2(floor(at)); vec2 f=at-vec2(b); vec4 a=near4(f.x), c=near4(f.y), da=slope4(f.x), dc=slope4(f.y); P=U=V=vec3(0.); light=vec2(0.);
    for(int j=0;j<4;j++){ vec3 r=vec3(0.), d=vec3(0.); vec2 l=vec2(0.); for(int i=0;i<4;i++){ vec4 p=texelFetch(uNet, b+ivec2(i,j), 0); float w=floor(p.w); r+=p.xyz*a[i]; d+=p.xyz*da[i]; l+=vec2(w*.001, p.w-w)*a[i]; } P+=r*c[j]; U+=d*c[j]; V+=r*dc[j]; light+=l*c[j]; }
  }
  attribute vec2 flat2; uniform float uStrip, uHeap; vec3 across; ${PULLED}
  void shape(out vec3 P, out vec3 N){
    vec3 U,V,a,b,c; vec2 l,m; satin(net.xy,P,U,V,l); if(net.y<.6) satin(vec2(net.x,.6),a,U,V,m);
    N=normalize(cross(V,U)); vOpen=vec3(l,0.); across=U*weave.x+V*weave.y;
    // All lines of the net meet in the middle, which always lies level.
    if(net.y<2.){ float f=smoothstep(.2,2.,net.y); N=normalize(mix(vec3(0.,N.y<0.?-1.:1.,0.),N,f)); across=mix(vec3(1.,0.,0.),across,f); }
    // It is darker where the heap of grain lies on it.
    vOpen.y*=1.-uHeap*smoothstep(11.6,8.2,net.y);
    // The strip round the core keeps light from the collar beside it, and from everything under it.
    if(net.y>30. && uStrip>0.){ float r=length(P.xz), up=smoothstep(.10,-.10,P.y-uStrip); vOpen*=1.-up*mix(.86,.62*exp(-max(r-RADIUS,0.)/.10),smoothstep(RADIUS-.02,RADIUS+.015,r)); }
    // The cover lies on the cloth below it. Its hem is the thickest part.
    if(uCover>0. && uCover<1.){ float d=cover(flat2); P+=N*uLoose*smoothstep(-.014,.014,d)*(.40+.60*exp(-max(d,0.)/.22)); }
    // The hem is a thin roll along the edge.
    if(net.z>-9.){ vec3 o=normalize(cross(U,N)); vec3 r=normalize(cos(net.z)*o+sin(net.z)*N); P+=r*.016; N=r; vOpen=vec3(max(l.x,l.y)); }
  }`;

const WHITE = 2.62;       // half the side of the white cotton
function border(t) {        // distance from the middle to the hem: a square with rounded corners
  const { SIDE, CORNER } = DRAPE; let a = ((t % (TAU / 4)) + TAU / 4) % (TAU / 4); if (a > TAU / 8) a = TAU / 4 - a;
  const c = SIDE - CORNER; if (SIDE * Math.tan(a) <= c) return SIDE / Math.cos(a);
  const b = c * (Math.cos(a) + Math.sin(a)); return b + Math.sqrt(Math.max(0, b * b - 2 * c * c + CORNER * CORNER));
}

function makeCloth(low, net, own, look, rnd, stripes) {
  const { RINGS, OUT, SIDE } = DRAPE, around = low ? 288 : 576, fine = low ? .06 : .026, rows = [];
  for (let j = 0; j < NR - 1; j++) { const d = j < RINGS.length - 1 ? RINGS[j + 1] - RINGS[j] : .055, n = Math.max(1, Math.round(d / fine)); for (let k = 0; k < n; k++) rows.push(j + k / n); }
  rows.push(NR - 1);
  const HEM = low ? 5 : 8, across = around + 1, count = across * (rows.length + HEM + 1), at = new Float32Array(count * 3), flat = new Float32Array(count * 2), weave = new Float32Array(count * 2), index = new Uint32Array((rows.length - 1 + HEM) * around * 6);
  const cs = [], edge = [], turn = [], wide = TAU / NA; for (let i = 0; i < across; i++) { const t = i / around * TAU; cs.push([Math.cos(t), Math.sin(t)]); edge.push(border(t)); turn.push((border(t + .005) - border(t - .005)) / .01 * wide); }
  let k = 0, n = 0;
  const row = (v, hem) => { const j = Math.floor(v), f = v - j; for (let i = 0; i < across; i++, k++) {
    at[k * 3] = i / around * NA; at[k * 3 + 1] = v; at[k * 3 + 2] = hem;
    const last = RINGS.length - 1, s = v <= last ? mix(RINGS[j], RINGS[Math.min(last, j + 1)], f) : mix(RINGS[last], edge[i], (v - last) / OUT); flat[k * 2] = cs[i][0] * s; flat[k * 2 + 1] = cs[i][1] * s;
    // Which way on the net leads straight across the threads: the inverse of how the net lies on the flat cloth.
    const jj = Math.min(j, last - 1), f2 = (v - last) / OUT, dv = v < last ? RINGS[jj + 1] - RINGS[jj] : (edge[i] - RINGS[last]) / OUT, du = v < last ? 0 : turn[i] * f2, r = Math.max(s, .02); weave[k * 2] = -cs[i][1] / (r * wide); weave[k * 2 + 1] = cs[i][0] / dv + du * cs[i][1] / (r * dv * wide); } };
  rows.forEach((v) => row(v, -99)); for (let h = 0; h <= HEM; h++) row(NR - 1, h / HEM * TAU);
  const quads = (from, lines, turn) => { for (let j = 0; j < lines; j++) for (let i = 0; i < around; i++) { const a = from + j * across + i, b = a + across; index.set(turn ? [a, a + 1, b, a + 1, b + 1, b] : [a, b, a + 1, a + 1, b, b + 1], n); n += 6; } };
  quads(0, rows.length - 1, false); quads(rows.length * across, HEM, true);
  const geo = new BufferGeometry(); geo.setAttribute('net', new BufferAttribute(at, 3)); geo.setAttribute('flat2', new BufferAttribute(flat, 2)); geo.setAttribute('weave', new BufferAttribute(weave, 2)); geo.setAttribute('tangent', new BufferAttribute(new Int8Array(count * 4), 4)); smoothly(geo, count); geo.setIndex(new BufferAttribute(index, 1)); geo.boundingSphere = new Sphere(new Vector3(0, 1.5, 0), 4);
  const satin = canvasTexture(2048, 4, drawSatin(look, rnd), { aniso: 8 }), threads = canvasTexture(512, 512, (g, w, h) => drawThreads(g, w, h, rnd), { srgb: false, aniso: 8 });
  const uniforms = { ...own, uNet: { value: net.texture }, uHeap: { value: 0 }, uDull: { value: 0 }, uSatin: { value: satin }, uThreads: { value: threads }, uCover: { value: 1 }, uLoose: { value: 0 }, uEdge: { value: 9 }, uCheck: { value: stripes } };
  const material = new MeshPhysicalMaterial({ roughness: .28, metalness: 0, ior: 1.8, side: DoubleSide, anisotropy: .70, sheen: .5, sheenColor: new Color((look || SATIN).sheen), sheenRoughness: .42, envMapIntensity: .9 });
  const casts = dress('cloth', material, uniforms, NET, { fragment(sh) {
    sh.vertexShader = sh.vertexShader.replace('#include <uv_vertex>', '#include <uv_vertex>\nvFlat = flat2;').replace('#include <common>', '#include <common>\nvarying vec2 vFlat;')
      .replace('vec3 objectNormal = N;', 'vec3 objectNormal = N, objectTangent = across;')
      // The cloth is seen from both sides. three.js looks for shadows a little above the surface, and above has to mean towards the light, or one side shades itself.
      .replace('#include <shadowmap_vertex>', `{ vec3 kept = transformedNormal; if (dot(inverseTransformDirection(transformedNormal, viewMatrix), vec3(${SUN.x}, ${SUN.y}, ${SUN.z})) < 0.) transformedNormal = -transformedNormal;
        #include <shadowmap_vertex>
        transformedNormal = kept; }`);
    // Deep in a fold the edges must not glow: hardly any light gets there.
    withLight(sh, `
      { float glow = mix(smoothstep(.05, .55, saturate(dot(geometryNormal, geometryViewDir))), 1., smoothstep(.45, .85, open)); reflectedLight.directSpecular *= glow; reflectedLight.indirectSpecular *= glow; sheenSpecularDirect *= glow; sheenSpecularIndirect *= glow; }`);
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>\nuniform sampler2D uSatin, uThreads; uniform float uDull; varying vec2 vFlat; const float SIDE=${SIDE.toFixed(3)}, WHITE=${WHITE.toFixed(3)};${PULLED}${CHECKS}`)
      .replace('#include <map_fragment>', `
        vec2 thread = texture2D(uThreads, vFlat * vec2(.42, .21)).rg - .5;
        diffuseColor.rgb *= texture2D(uSatin, vec2((vFlat.x / SIDE * .5 + .5) * 1.25 + .646 + thread.x * .003, .5)).rgb * (1. + thread.x * .30);
        // the seam beside the hem, sewn by hand
        vec2 rim = SIDE - abs(vFlat); float away = min(rim.x, rim.y), along = rim.x < rim.y ? vFlat.y : vFlat.x, px = max(fwidth(away), 1e-4), line = smoothstep(px, 0., abs(away - .095) - .008), dash = fract(along / .085 + .5) - .5, pd = max(fwidth(along / .085), 1e-4);
        float sewn = line * smoothstep(pd, -pd, abs(dash) - .30) * smoothstep(.055, .02, px);
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 1.5 + vec3(.10, .03, .05), sewn);
        // bare: how much of the cotton shows here. 0 under the cover, 1 above its hem.
        float bare = 0., white = 0.;
        if (uCover < 1.) {
          float below = cover(vFlat), soft = max(fwidth(below), 1e-4); bare = smoothstep(soft, -soft, below);
          // the seam of the cover, a finger's width below its hem
          float line = smoothstep(soft, 0., abs(below - .115) - .007), dash = abs(fract(atan(vFlat.y, vFlat.x) * 22.) - .5), wide = soft * 22. / max(length(vFlat), .3);
          diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 1.5 + vec3(.10, .03, .05), line * smoothstep(wide, -wide, dash - .30) * smoothstep(.055, .02, soft));
          diffuseColor.rgb *= 1. + .20 * smoothstep(.030, .012, below) * (1. - bare);
          vec3 cotton = checks(vFlat / REPEAT) * (1. + thread.x * .10);
          cotton *= 1. - .10 * smoothstep(.05, .0, away);
          // On the inside lies a second piece, plain and white. The grain goes on it.
          if (!gl_FrontFacing) {
            vec2 to = WHITE - abs(vFlat); float in2 = min(to.x, to.y), px2 = max(fwidth(in2), 1e-4); white = smoothstep(-px2, px2, in2);
            cotton *= 1. - .42 * smoothstep(.075, .0, -in2) * (1. - white);
            vec2 w2 = vFlat * 64.; float near = 1. - smoothstep(.25, .8, max(fwidth(w2.x), fwidth(w2.y))), weave = (abs(fract(w2.x) - .5) + abs(fract(w2.y) - .5) - .5) * near;
            float turned = smoothstep(px2, 0., abs(in2 - .085) - .005);
            cotton = mix(cotton * .80, vec3(.735, .672, .560) * (1. + thread.x * .30 + thread.y * .10 + weave * .12) * (1. - .20 * turned), white);
          }
          // It is darker right above the hem, where the cover keeps the light away.
          cotton *= 1. - .50 * exp(-max(-below, 0.) / .045) * step(.001, uCover);
          diffuseColor.rgb = mix(diffuseColor.rgb, cotton, bare);
        }`)
      .replace('#include <normal_fragment_maps>', `
        // Threads run from hem to hem. The highlight stretches across them, and each thread leans a little.
        { vec3 w = normalize(vTangent) * faceDirection; w = normalize(w - normal * dot(w, normal)); tbn = mat3(w, cross(normal, w), normal); vec3 satin = normalize(normal + w * thread.y * .16); normal = uCover < 1. ? normalize(mix(satin, threads(normal, vViewPosition, vFlat / REPEAT), bare * (1. - white))) : satin; }`)
      .replace('#include <lights_physical_fragment>', `#include <lights_physical_fragment>
        // Light on satin takes on the colour of the satin.
        { vec3 dye = diffuseColor.rgb / max(max(diffuseColor.r, max(diffuseColor.g, diffuseColor.b)), .04); dye = mix(vec3(1.), dye, .60); material.specularColor *= dye; material.specularColorBlended *= dye; material.specularF90 = .7; }
        // The back of satin is duller. It shows most while the cloth is a bowl, where a sharp gleam would draw outlines on the wall.
        if (!gl_FrontFacing) material.roughness = mix(material.roughness, .5, uDull);
        // Cotton does not gleam.
        if (uCover < 1.) {
          material.roughness = mix(material.roughness, .82, bare); material.specularColor = mix(material.specularColor, vec3(.04), bare); material.specularColorBlended = mix(material.specularColorBlended, vec3(.04), bare); material.specularF90 = mix(material.specularF90, 1., bare);
          material.sheenColor = mix(material.sheenColor, vec3(.4), bare); material.sheenRoughness = mix(material.sheenRoughness, .6, bare);
          material.anisotropy *= 1. - bare; material.alphaT = mix(material.alphaT, pow2(material.roughness), bare);
        }`);
  } });
  const mesh = new Mesh(geo, material);
  mesh.castShadow = mesh.receiveShadow = true; mesh.frustumCulled = false; mesh.customDepthMaterial = casts.depth;
  mesh.userData.table = casts.table; mesh.userData.heap = uniforms.uHeap; mesh.userData.dull = uniforms.uDull;
  /* From under the ball up over the collar. At the end the hem hurries on into the handle, where nobody sees it, so nothing jumps when the cover is complete. */
  mesh.userData.cover = (c) => { uniforms.uCover.value = c; uniforms.uEdge.value = -.3 + 3.5 * c + 2 * c ** 8; uniforms.uLoose.value = .034 * smooth(0, .12, c) * (1 - smooth(.84, 1, c)); };
  return mesh;
}

/* ---------- grains ---------- */

function grainGeometries(low) {
  const d = low ? .7 : 1, seg = (n) => Math.max(6, Math.round(n * d));
  const tear = new LatheGeometry([[0, -.5], [.2, -.46], [.36, -.3], [.42, -.06], [.36, .2], [.2, .42], [.06, .52], [0, .54]].map(([x, y]) => new Vector2(x, y)), seg(14));
  tear.scale(.19, .2, .19);
  // The groove that runs down one side of a grain of Job's tears.
  const tp = tear.attributes.position;
  for (let i = 0; i < tp.count; i++) { const z = tp.getZ(i), x = tp.getX(i); if (z > 0) tp.setZ(i, z * (1 - .6 * Math.exp(-(x * x) / .0005))); }
  tear.computeVertexNormals();
  const mung = new SphereGeometry(.066, seg(12), seg(9)); mung.scale(1.24, .98, .98);
  const soy = new SphereGeometry(.083, seg(13), seg(10)); soy.scale(1.1, .98, .96);
  const black = new SphereGeometry(.078, seg(13), seg(10)); black.scale(1.34, .86, .92);
  const rice = new SphereGeometry(.043, seg(9), seg(8)); rice.scale(.95, 2.0, .8);
  // Kidney beans bend around their middle.
  const kidney = new SphereGeometry(.082, seg(14), seg(10)); kidney.scale(1.72, .86, .8);
  const kp = kidney.attributes.position;
  for (let i = 0; i < kp.count; i++) { const x = kp.getX(i); kp.setY(i, kp.getY(i) + x * x * 1.9 - .012); }
  kidney.computeVertexNormals();
  return { tear, mung, soy, black, rice, kidney };
}

function makeGrains(low, net) {
  const rnd = seeded(41);
  const group = new Group();
  const g = grainGeometries(low);
  const gloss = (roughness, clearcoat) => new MeshPhysicalMaterial({ color: '#ffffff', roughness, clearcoat, clearcoatRoughness: .3 });
  const N = low ? .62 : 1;
  const kinds = [
    { key: 'mung', n: 150, geo: g.mung, mat: gloss(.4, .35), tint: ['#6f8a35', '#7f9a44', '#5b7529'] },
    { key: 'tears', n: 105, geo: g.tear, mat: gloss(.45, .25), tint: ['#f3ead8', '#e7d9bd', '#efe3cb'] },
    { key: 'black', n: 110, geo: g.black, mat: gloss(.3, .7), tint: ['#1d1a1e', '#262128', '#17151a'] },
    { key: 'soy', n: 105, geo: g.soy, mat: gloss(.42, .3), tint: ['#e2c489', '#d9b777', '#ead09c'] },
    { key: 'kidney', n: 78, geo: g.kidney, mat: gloss(.28, .7), tint: ['#6e1220', '#7e1826', '#5b0e1b'] },
    { key: 'rice', n: 190, geo: g.rice, mat: gloss(.35, .3), tint: ['#fbfaf4', '#f3f0e6', '#ffffff'] },
  ];
  kinds.forEach((k, i) => { k.n = Math.round(k.n * N); k.when = [i / 6, (i + 1) / 6]; });
  const col = new Color(), dummy = new Object3D();
  let layer = 0;
  kinds.forEach((kind) => {
    const mesh = new InstancedMesh(kind.geo, kind.mat, kind.n);
    mesh.castShadow = mesh.receiveShadow = true; mesh.frustumCulled = false;
    kind.items = [];
    for (let i = 0; i < kind.n; i++) {
      const r = Math.pow(rnd(), .56) * (1.16 - layer * .075), t = rnd() * TAU;
      const top = (.10 + layer * .085) * (1 - Math.pow(r / 1.3, 2)) + .07;
      kind.items.push({
        r, t, y: Math.max(.075, top * (.78 + rnd() * .4)),
        rot: new Quaternion().setFromEuler(new Euler(rnd() * TAU, rnd() * TAU, rnd() * TAU)),
        spin: new Vector3(rnd() - .5, rnd() - .5, rnd() - .5).normalize(), turns: 2 + rnd() * 4,
        delay: mix(kind.when[0], kind.when[1] - .11, rnd()), size: .84 + rnd() * .34, ox: (rnd() - .5) * .34, oz: (rnd() - .5) * .34, lift: rnd(),
      });
      mesh.setColorAt(i, col.set(kind.tint[Math.floor(rnd() * kind.tint.length)]).multiplyScalar(.9 + rnd() * .16));
    }
    kind.mesh = mesh; group.add(mesh); layer++;
  });
  const q = new Quaternion();
  group.userData.shape = (pour, gather, sky) => {
    group.visible = gather < .93 && pour > 0;
    if (!group.visible) return;
    // The cloth under the heap: how high it lies at a distance from the middle.
    const line = net.rings(); let widest = 1; while (widest < NR - 1 && line.r[widest] > line.r[widest - 1] && line.r[widest] < 1.6) widest++;
    const floor = (r) => { let j = 1; while (j < widest - 1 && line.r[j] < r) j++; return mix(line.y[j - 1], line.y[j], clamp((r - line.r[j - 1]) / Math.max(1e-4, line.r[j] - line.r[j - 1]))); };
    const table = Float32Array.from({ length: 64 }, (_, i) => floor(i / 63 * 1.3)), tight = mix(1, .74, smooth(.1, .85, gather));
    kinds.forEach((kind) => {
      for (let i = 0; i < kind.n; i++) {
        const it = kind.items[i];
        const f = clamp((pour - it.delay) / .11);
        const r = it.r * tight;
        const rest = it.y * mix(1, 1.6, gather) + table[Math.min(63, Math.round(r / 1.3 * 63))];
        const land = f < .72 ? 1 - Math.pow(f / .72, 2) : .035 * Math.sin((f - .72) / .28 * Math.PI) * it.lift;
        const y = f < .72 ? mix(rest, sky, land) : rest + land;
        const out = smooth(0, .8, f);
        dummy.position.set(mix(it.ox, Math.cos(it.t) * r, out), y, mix(it.oz, Math.sin(it.t) * r, out));
        q.setFromAxisAngle(it.spin, (1 - f) * it.turns);
        dummy.quaternion.copy(it.rot).premultiply(q);
        dummy.scale.setScalar(f <= 0 ? 0.0001 : it.size);
        dummy.updateMatrix();
        kind.mesh.setMatrixAt(i, dummy.matrix);
      }
      kind.mesh.instanceMatrix.needsUpdate = true;
    });
  };
  return group;
}

/* ---------- handle ---------- */

const WIND = `
  uniform float uWound, uTail, uSink; attribute vec3 strip; attribute vec2 facing; varying vec4 vStrip;
  const float FROM=${STRIP.from.toFixed(4)}, SIDEH=${STRIP.side.toFixed(4)}, TOP=${STRIP.top.toFixed(4)}, PITCH=${STRIP.pitch.toFixed(4)}, WIDTH=${STRIP.width.toFixed(4)}, RADIUS=${STRIP.radius.toFixed(4)}, HALF=${STRIP.half.toFixed(4)}, LEVEL=${STRIP.level.toFixed(4)};
  float climb(float a){ float x=a-LEVEL; return PITCH/6.28319*.5*(x+sqrt(x*x+.8)); }
  // Where this turn lies on the one before, it lies one cloth further out.
  float over(float a, float w, out float below){ float d=(climb(a)-climb(a-6.28319))/WIDTH; below=w+d; return smoothstep(-.35,.05,a-6.28319)*smoothstep(1.15-d,1.02-d,w); }
  float layers(float a, float w){ float b, c, o=over(a,w,b); return HALF*(1.+o*(2.+2.*over(a-6.28319,b,c))); }
  // The handle from the side: up, round the rim and in to the middle. Slightly fuller towards the top, never quite even.
  vec3 lay(float a, float w){
    float detach=uWound-uTail, x=max(a-detach,0.), on=min(a,detach), loose=smoothstep(0.,1.2,x);
    float m=climb(on)+w*WIDTH, t=clamp((m-SIDEH)/TOP,0.,1.), h=clamp(m/SIDEH,0.,1.), lift=layers(on,w);
    float q=t*1.5708, cq=cos(q), sq=sin(q), az=on+mix(x,atan(x),.85);
    float side=RADIUS+.020*h*h+.008*sin(h*7.+1.)+.0055*sin(az*2.+h*5.)+.004*sin(az*3.-h*9.+1.);
    float r=side*pow(max(cq,1e-5),.62)+lift*max(cq,.2), y=FROM+min(m,SIDEH)+.150*pow(max(sq,0.),.85)-.055*smoothstep(.55,1.,t)+lift*sq;
    // Over the rim there is too much cloth, so it lies in small folds that turn inwards.
    float fold=smoothstep(.10,.5,t)*(1.-smoothstep(.9,1.,t)); y+=.020*fold*sin(az*9.+t*5.); r+=.010*smoothstep(0.,.25,t)*(1.-smoothstep(.3,.7,t))*sin(az*9.+t*5.);
    // The end that is not wound yet leaves the handle in a straight line and swings a little. At first it is held up, clear of the collar.
    r=mix(r,side+lift,loose)+(RADIUS*.80)*(sqrt(1.+x*x)-1.)+.045*sin(x*2.1)*x*(.35+.65*w); y=mix(y,FROM+m,loose)-.014*x*x*(.6+.4*w)+.035*sin(x*1.7)*x*.4+.17*x*x/(x+.6)*(1.-smoothstep(.10,1.,climb(on)));
    return vec3(cos(az)*r, y-uSink, sin(az)*r);
  }
  void shape(out vec3 P, out vec3 N){
    float a=min(strip.x,uWound), w=strip.y; vec3 p=lay(a,w), da=lay(a+.012,w)-lay(a-.012,w), dw=w>.5?p-lay(a,w-.02):lay(a,w+.02)-p;
    // Right in the middle of the top the strip is gathered into one point and has no direction any more: there it faces up.
    vec3 n=cross(dw,da), c=dw; float big=length(n), wide=length(c); n=big>1e-7?n/big:vec3(0.,1.,0.); c=wide>1e-6?c/wide:vec3(-cos(a),0.,-sin(a));
    float end=clamp((a-uWound+.035)/.035,0.,1.), thick=HALF*sqrt(max(0.,1.-end*end)); if(strip.x>uWound+.25) thick=0.;
    N=normalize(facing.x*c+facing.y*n); P=p+N*thick;
    float m=climb(min(a,uWound-uTail))+w*WIDTH, later=uWound-uTail-a-6.28319;
    // light: dark down in the collar and just under the edge of the next turn
    float next=(climb(a+6.28319)-climb(a))/WIDTH, lid=smoothstep(-.3,.3,later)*(1.-smoothstep(0.,.085,next-w)); float o=mix(.30,1.,smoothstep(1.80,2.06,p.y))*(1.-.55*lid)*mix(1.,.72,smoothstep(.55,1.,clamp((m-SIDEH)/TOP,0.,1.)));
    vOpen=vec3(facing.y<-.5?o*mix(.55,1.,smoothstep(SIDEH-.55,SIDEH,m)):o); vStrip=vec4(a/6.28319*2., m/1.13, w, facing.y);
  }`;
function makeHandle(low, own, stripes) {
  const stepA = low ? .17 : .105, rows = Math.ceil((STRIP.full) / stepA) + 2, faces = low ? 6 : 10, loop = [];
  for (let i = 0; i <= faces; i++) loop.push([i / faces, 0, 1]); for (let i = 1; i < 4; i++) { const b = i / 4 * Math.PI; loop.push([1, Math.sin(b), Math.cos(b)]); }
  for (let i = 0; i <= 3; i++) loop.push([1 - i / 3, 0, -1]); for (let i = 1; i < 4; i++) { const b = i / 4 * Math.PI; loop.push([0, -Math.sin(b), -Math.cos(b)]); } loop.push([0, 0, 1]);
  const L = loop.length, at = [], facing = [], index = [];
  for (let j = 0; j < rows; j++) for (const [w, x, y] of loop) { at.push(j * stepA, w, 0); facing.push(x, y); }
  for (let j = 0; j < rows - 1; j++) for (let i = 0; i < L - 1; i++) { const a = j * L + i, b = a + L; index.push(a, a + 1, b, a + 1, b + 1, b); }
  const geo = new BufferGeometry(); geo.setAttribute('strip', new BufferAttribute(new Float32Array(at), 3)); geo.setAttribute('facing', new BufferAttribute(new Float32Array(facing), 2)); smoothly(geo, facing.length / 2); geo.setIndex(index); geo.boundingSphere = new Sphere(new Vector3(0, 2.4, 0), 1.6);
  const uniforms = { ...own, uWound: { value: 0 }, uTail: { value: 0 }, uSink: { value: 0 }, uCheck: { value: stripes } };
  const material = new MeshPhysicalMaterial({ roughness: .80, sheen: .4, sheenColor: new Color('#ffffff'), sheenRoughness: .6, envMapIntensity: .85, side: DoubleSide });
  const casts = dress('strip', material, uniforms, WIND, { fragment(sh) {
    withLight(sh);
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec4 vStrip;${CHECKS}`)
      .replace('#include <map_fragment>', `
        diffuseColor.rgb *= checks(vStrip.xy);
        // folded edge of the strip
        float rim = min(vStrip.z, 1. - vStrip.z); diffuseColor.rgb *= 1. - .10 * smoothstep(.05, .0, rim);`)
      .replace('#include <normal_fragment_maps>', 'normal = threads(normal, vViewPosition, vStrip.xy);');
  } });
  const mesh = new Mesh(geo, material); mesh.castShadow = mesh.receiveShadow = true; mesh.frustumCulled = false; mesh.customDepthMaterial = casts.depth; mesh.userData.table = casts.table;
  mesh.userData.shape = (wrap) => {
    // The last turns close the top, where little can be seen of them, so they go by faster than the ones round the side.
    const w = clamp((wrap - .41) / .59), part = .78 * w + .22 * Math.pow(w, 10), wound = part * STRIP.full; mesh.visible = w > 0;
    uniforms.uWound.value = wound;
    uniforms.uSink.value = .46 * (1 - smooth(0, .11, part));                    // it rises out of the collar
    uniforms.uTail.value = Math.min(Math.max(0, wound - 1.6) * .75, STRIP.tail / STRIP.radius) * (1 - smooth(.44, .70, part));
    own.uStrip.value = w > 0 ? STRIP.from + clamp(STRIP.climb(wound) + STRIP.width * .7, 0, STRIP.side + .12) - uniforms.uSink.value : 0;
  };
  return mesh;
}

/* ---------- cord ---------- */

/*
  The cord lies on the outside of the cloth. Its way is written down as seen from the front: how far to the side, how far up from
  the tie, and how far it stands off the cloth. First it goes three times round the neck, then the two loops and the second end
  grow out of the knot, so there is never a loose piece in the air.
*/
const CORD = .026, TURNS = 3;
const BOW = {
  first: [[-.195, -.74, 1], [-.222, -.58, 1], [-.205, -.40, 1], [-.145, -.22, 1.1], [-.045, -.075, 1.5]],
  right: [[.02, .018, 3.1], [.10, .095, 3.5], [.24, .215, 3.4], [.42, .262, 2.8], [.60, .185, 2.3], [.705, .020, 3.1], [.710, -.140, 1.7], [.625, -.262, 1.1], [.46, -.268, 1.1], [.26, -.168, 2.0], [.09, -.050, 3.2], [.0, -.008, 3.7]],
  left: [[-.10, .085, 3.7], [-.25, .205, 3.5], [-.44, .250, 2.8], [-.64, .160, 2.3], [-.755, -.020, 3.1], [-.762, -.195, 1.6], [-.668, -.322, 1.1], [-.48, -.314, 1.1], [-.26, -.188, 2.0], [-.09, -.055, 3.3], [-.01, .010, 3.7]],
  knot: [[-.012, .070, 3.9], [.002, .092, 4.6], [.012, .062, 5.7], [.016, .0, 6.1], [.014, -.060, 5.6], [.012, -.098, 4.2]],
  second: [[.046, -.175, 2.0], [.115, -.335, 1.1], [.160, -.490, 1], [.148, -.640, 1]],
};
/* Three strands pressed together. How far out the cord reaches, for each angle from the back of a strand, and how fast that changes. */
const STRANDS = `
  const float R=${CORD.toFixed(4)}, TWIST=${(TAU / .30).toFixed(4)};
  vec2 strands(float phase){ float a=(fract(phase+.5)-.5)*2.0943951, s=sin(a), c=cos(a), root=sqrt(.36-.16*s*s); return vec2(.40*c+root,-.40*s-.16*s*c/root); }`;
function makeCord(net, own, low) {
  const lie = net.outline(), STEPS = low ? 600 : 1080, sides = low ? 12 : 24, CAP = 6, dots = new Float32Array((STEPS + 1) * 2 * 4), way = new DataTexture(dots, STEPS + 1, 2, RGBAFormat, FloatType);
  way.minFilter = way.magFilter = NearestFilter;
  const n = (STEPS + 1) * (sides + 1), place = new Float32Array(n * 2), index = [];
  for (let i = 0, k = 0; i <= STEPS; i++) for (let j = 0; j <= sides; j++, k++) { place[k * 2] = i; place[k * 2 + 1] = j / sides * TAU; if (i < STEPS && j < sides) { const a = k, b = k + sides + 1; index.push(a, a + 1, b, a + 1, b + 1, b); } }
  const geo = new BufferGeometry(); geo.setAttribute('place', new BufferAttribute(place, 2)); smoothly(geo, n); geo.setIndex(index); geo.boundingSphere = new Sphere(new Vector3(0, 1.5, 0), 1.6);
  const uniforms = { ...own, uLong: { value: 0 }, uThick: { value: 1 }, uWay: { value: way } };
  const code = `
    uniform float uLong, uThick; uniform highp sampler2D uWay; attribute vec2 place; ${STRANDS}
    varying vec3 vRope, vRun;
    // The lines of the net run along the strands, so the grooves between them are clean. Both ends are bound with yellow thread and rounded off, also the end that is still on its way.
    void shape(out vec3 P, out vec3 N){
      int i=int(place.x+.5); vec4 c=texelFetch(uWay,ivec2(i,0),0), q=texelFetch(uWay,ivec2(i,1),0); vec3 l=normalize(texelFetch(uWay,ivec2(min(i+1,${STEPS}),0),0).xyz-texelFetch(uWay,ivec2(max(i-1,0),0),0).xyz), sideA=q.xyz, sideB=cross(l,sideA);
      float s=c.w, turn=place.y+s*TWIST, ends=min(s,uLong-s), cap=sqrt(max(0.,1.-pow(1.-clamp(ends/R,0.,1.),2.))); vec3 e=cos(turn)*sideA+sin(turn)*sideB;
      P=c.xyz+e*R*uThick*mix(.95,strands(place.y*.47746483).x,smoothstep(.058,.085,ends))*cap; N=normalize(e*cap+l*(s<R?-1.:1.)*(1.-clamp(ends/R,0.,1.)));
      vRope=vec3(s,place.y,cap); vRun=(modelViewMatrix*vec4(l,0.)).xyz; vOpen=vec3(1.);
    }`;
  const material = new MeshStandardMaterial({ color: '#fdf5e6', roughness: .9 });
  const casts = dress('cord', material, uniforms, code, { fragment: (sh) => {
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vRope, vRun; uniform float uLong; ${STRANDS}`)
      .replace('#include <map_fragment>', `
        // Each strand is made of fine yarns that run along the cord. Whatever gets too small to draw fades into its average.
        float phase = vRope.y * .47746483, wide = fwidth(phase), clear = 1. - smoothstep(.22, .62, wide), side = abs(fract(phase + .5) - .5), ends = min(vRope.x, uLong - vRope.x);
        float yarns = (vRope.y + vRope.x * TWIST) * 3.5, fine = 1. - smoothstep(.18, .5, fwidth(yarns)), bound = 1. - smoothstep(.064, .064 + max(.004, fwidth(ends)), ends), rings = ends / .0085;
        diffuseColor.rgb *= 1. - mix(.11, .54 * smoothstep(.24, .5, side), clear) + .07 * cos(yarns * 6.2831853) * fine;
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.80, .40, .055) * (1. + .22 * cos(rings * 6.2831853) * (1. - smoothstep(.2, .5, fwidth(rings)))), bound); clear *= 1. - bound;`)
      .replace('#include <normal_fragment_maps>', `
        { vec3 run = normalize(vRun), about = normalize(cross(run, normal)); vec2 rope = strands(phase); rope.y *= smoothstep(0., max(wide * 1.2, .03), .5 - side); normal = normalize(mix(normal, normalize(rope.x * normal - rope.y * about + rope.x * rope.y * R * TWIST * run), clear)); }`);
    withLight(sh);
  } });
  const mesh = new Mesh(geo, material); mesh.castShadow = mesh.receiveShadow = true; mesh.frustumCulled = false; mesh.customDepthMaterial = casts.depth; mesh.userData.table = casts.table;

  const keys = [], line = new Float64Array(5000 * 4);
  mesh.userData.shape = (p) => {
    mesh.visible = p > .002; if (!mesh.visible) return;
    uniforms.uThick.value = .2 + .8 * smooth(0, .05, p);      // the first bit of it is thin, or it would look like a crumb
    const tight = net.neck(), hang = smooth(0, .07, p), round = smooth(.02, .60, p) * TURNS * TAU, right = smooth(.56, .86, p), left = smooth(.66, .95, p), end = smooth(.74, 1, p);
    keys.length = 0; const add = (list, size) => list.forEach(([x, y, off]) => keys.push([x * size, y * size, off * CORD]));
    add(BOW.first, Math.max(hang, .02));
    // Each turn lies above the one before and pushes the others down a little, so together they always sit at the narrowest place.
    // The step up is hidden behind the knot, and the last turn crosses over the others to get there.
    for (let a = .28; ; a += .26) {
      const t = Math.min(a, round); let row = 0; for (let k = 1; k < TURNS; k++) row += .5 * (smooth(TAU * (k - .07), TAU * (k + .04), t) - smooth(-.2, .7, round - t - k * TAU));
      keys.push([t * .92, row * CORD * 1.96, CORD * (1 + 1.9 * smooth(TURNS * TAU - .75, TURNS * TAU - .32, t))]); if (a >= round || a > TURNS * TAU - .3) break;
    }
    const wound = keys.length;
    if (p > .56) { add(BOW.right, Math.max(right, .03)); add(BOW.left, Math.max(left, .03)); add(BOW.knot, mix(.35, 1, smooth(.56, .64, p))); add(BOW.second, Math.max(end, .05)); }
    // a smooth line through these points, laid on the cloth
    let m = 0, bow = 0; const at = (i) => keys[clamp(i, 0, keys.length - 1)];
    for (let i = 0; i < keys.length - 1; i++) { if (i === wound) bow = m; const a = at(i - 1), b = at(i), c = at(i + 1), d = at(i + 2), parts = Math.max(i < wound ? 2 : 6, Math.ceil(Math.hypot(c[0] - b[0], c[1] - b[1], c[2] - b[2]) / .02));
      for (let u = 0; u < parts + (i === keys.length - 2 ? 1 : 0); u++) { const t = u / parts, v = [0, 1, 2].map((q) => b[q] + .5 * t * (c[q] - a[q] + t * (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q] + t * (3 * (b[q] - c[q]) + d[q] - a[q]))));
        if (i >= wound) v[2] = Math.max(v[2], CORD * (1 + 2.1 * smooth(.30, .075, Math.abs(v[1]))));      // the bow lies on top of the turns
        const az = FACE + v[0] / .92, y = tight.y + v[1], h = lie.y + v[1], r = lie.at(az, h) + (lie.along(tight.line, az) - lie.along(lie.first, az)) * Math.exp(-Math.pow(v[1] / .16, 2)), lean = clamp((lie.at(az, h + .03) - lie.at(az, h - .03)) / .06, -2.2, 2.2), w = Math.sqrt(1 + lean * lean), R = r + v[2] / w, o = m * 4;
        line[o] = Math.sin(az) * R; line[o + 1] = y - lean * v[2] / w; line[o + 2] = Math.cos(az) * R; m++; } }
    // A cord is a little stiff: it takes no sharp bends.
    if (bow) for (let n = 0; n < 8; n++) for (let i = bow + 1; i < m - 1; i++) for (let q = 0; q < 3; q++) { const o = i * 4 + q; line[o] += ((line[o - 4] + line[o + 4]) / 2 - line[o]) * .5; }
    line[3] = 0; for (let i = 1; i < m; i++) { const o = i * 4; line[o + 3] = line[o - 1] + Math.hypot(line[o] - line[o - 4], line[o + 1] - line[o - 3], line[o + 2] - line[o - 2]); }
    // evenly spaced, closer together in the narrow bends of the bow, with a direction that does not spin
    const long = line[m * 4 - 1]; uniforms.uLong.value = long; let j = 0, ax = 0, ay = 0, az = 1;
    const reach = Math.min(CORD, long / 3), tip = (i) => reach * (1 - Math.cos(i / CAP * Math.PI / 2)), turns = bow ? line[bow * 4 + 3] : long - reach, share = (turns - reach) / (turns - reach + (long - reach - turns) * 1.7);
    for (let i = 0; i <= STEPS; i++) { const u = (i - CAP) / (STEPS - 2 * CAP), s = i < CAP ? tip(i) : i > STEPS - CAP ? long - tip(STEPS - i) : u < share ? mix(reach, turns, u / share) : mix(turns, long - reach, (u - share) / (1 - share || 1)); while (j < m - 2 && line[j * 4 + 7] < s) j++; const o = j * 4, f = clamp((s - line[o + 3]) / Math.max(1e-6, line[o + 7] - line[o + 3])); for (let q = 0; q < 3; q++) dots[i * 4 + q] = mix(line[o + q], line[o + 4 + q], f); dots[i * 4 + 3] = s; }
    for (let i = 0; i <= STEPS; i++) { const a = Math.max(0, i - 1) * 4, b = Math.min(STEPS, i + 1) * 4; let x = dots[b] - dots[a], y = dots[b + 1] - dots[a + 1], z = dots[b + 2] - dots[a + 2]; const l = Math.hypot(x, y, z) || 1; x /= l; y /= l; z /= l; const d = ax * x + ay * y + az * z; ax -= d * x; ay -= d * y; az -= d * z; let e = Math.hypot(ax, ay, az); if (e < 1e-4) { ax = -z; ay = 0; az = x; e = Math.hypot(ax, az) || 1; } ax /= e; ay /= e; az /= e; const o = (STEPS + 1 + i) * 4; dots[o] = ax; dots[o + 1] = ay; dots[o + 2] = az; }
    way.needsUpdate = true;
  };
  return mesh;
}

/* ---------- steam ---------- */

/* Steam as brush strokes: each ribbon climbs a curling path, thins out and fades. */
function makeSteam(low) {
  const ribbons = low ? 16 : 26, steps = 18, rnd = seeded(23);
  const pos = [], seed = [], idx = [];
  for (let r = 0; r < ribbons; r++) {
    const s = [rnd(), rnd(), rnd(), rnd()], base = r * (steps + 1) * 2;
    for (let i = 0; i <= steps; i++) for (let e = -1; e <= 1; e += 2) { pos.push(i / steps, e, 0); seed.push(...s); }
    for (let i = 0; i < steps; i++) { const a = base + i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  }
  const geo = new BufferGeometry();
  geo.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3));
  geo.setAttribute('seed', new BufferAttribute(new Float32Array(seed), 4));
  geo.setIndex(idx);
  const mat = new ShaderMaterial({
    transparent: true, depthWrite: false, side: DoubleSide,
    uniforms: { uTime: { value: 0 }, uHeat: { value: 0 }, uWind: { value: 0 }, uMist: { value: 0 } },
    vertexShader: `
      attribute vec4 seed; uniform float uTime,uHeat,uWind; varying vec2 vS; varying vec4 vR; varying float vA;
      vec3 path(float h){
        float turn = seed.x*6.283, sway = .16+.62*h; float ring = .62+.30*seed.y;
        float x = ring*sin(turn)*(1.-h*.55) + sway*sin(h*5.4+turn+uTime*.55)*(.45+.55*seed.z) + uWind*h*h*.8;
        float z = ring*cos(turn)*(1.-h*.55) + sway*.4*cos(h*3.6+turn*1.7+uTime*.4);
        return vec3(x, h*4.3, z);
      }
      void main(){
        float life = fract(uTime*(.085+.05*seed.z)+seed.x*3.7+seed.w);
        float len = .40+.30*seed.y, h = life*(1.+len)-len*(1.-position.x);
        h = clamp(h,0.,1.);
        vec3 p = path(h), q = path(min(1.,h+.02));
        vec4 a = modelViewMatrix*vec4(p,1.), b = modelViewMatrix*vec4(q,1.);
        vec2 dir = normalize(b.xy-a.xy+1e-5), side = vec2(-dir.y,dir.x);
        float w = (.034+.075*seed.w)*(.55+1.5*h)*pow(sin(3.1416*clamp(position.x,.02,.98)),.9);
        a.xy += side*position.y*w;
        vS = vec2(position.x,position.y); vR = seed;
        // A stroke fades in above the ball and has soft ends, so it reads as steam and not as a scratch on the handle.
        vA = smoothstep(.22,.56,h)*(1.-smoothstep(.70,1.,h))*uHeat*smoothstep(0.,.34,position.x)*(1.-smoothstep(.60,1.,position.x));
        // It rises beside the handle, not across it.
        vA *= mix(smoothstep(.30,.60,abs(dot(p.xz,vec2(cos(${FACE.toFixed(2)}),-sin(${FACE.toFixed(2)}))))),1.,smoothstep(.44,.56,h));
        gl_Position = projectionMatrix*a;
      }`,
    fragmentShader: `
      uniform float uMist; varying vec2 vS; varying vec4 vR; varying float vA;
      float h1(vec2 p){ p=fract(p*vec2(443.897,441.423)); p+=dot(p,p.yx+19.19); return fract((p.x+p.y)*p.x); }
      float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y); }
      void main(){
        float br = vn(vec2(vS.y*3.4+vR.x*40.,vS.x*2.4)), fine = vn(vec2(vS.y*9.+vR.y*70.,vS.x*4.));
        float a = smoothstep(1.,.62,abs(vS.y)+.32*(br-.5))*mix(1.,smoothstep(.18,.6,fine+.25),.75);
        vec3 c = mix(vec3(1.),mix(vec3(1.,.90,.93),vec3(.86,.95,1.),step(.5,vR.z)),.75*vR.w);
        // On white paper white steam cannot be seen, so there it is painted in the blues of the sky.
        c = mix(c, mix(vec3(.36,.62,.78),vec3(.55,.52,.74),step(.62,vR.y)), uMist);
        c *= 1.+(br-.5)*.10;
        gl_FragColor = vec4(c, a*vA*mix(.92,.62,uMist));
        #include <colorspace_fragment>
      }`,
  });
  const mesh = new Mesh(geo, mat);
  mesh.frustumCulled = false; mesh.renderOrder = 5;
  return mesh;
}

/* ---------- the shadow on the table ---------- */

/* Everything is drawn once more, flat on the table along the light, and then blurred: high parts a lot, low parts a little.
   So the shadow is firm where the cloth touches the table and gets softer and paler the further it falls. */
function makeTable(renderer, own, meshes, low) {
  const S = low ? 256 : 384, options = { depthBuffer: false, minFilter: LinearFilter, magFilter: LinearFilter }, a = new WebGLRenderTarget(S, S, { ...options, depthBuffer: true }), b = new WebGLRenderTarget(S, S, options), c = new WebGLRenderTarget(S, S, options);
  const flat = new OrthographicCamera(-1, 1, 1, -1, 0, 1), sheet = new Mesh(new PlaneGeometry(2, 2)), alone = new Scene(); alone.add(sheet); sheet.frustumCulled = false;
  const blur = new ShaderMaterial({
    uniforms: { uFrom: { value: null }, uStep: { value: new Vector2() }, uSize: own.uTable }, depthTest: false, depthWrite: false, blending: NoBlending,
    vertexShader: 'varying vec2 vAt; void main(){ vAt = uv; gl_Position = vec4(position.xy, 0., 1.); }',
    fragmentShader: `uniform sampler2D uFrom; uniform vec2 uStep, uSize; varying vec2 vAt;
      void main(){ vec3 sum = vec3(0.), n = vec3(0.), wide = vec3(.045, .15, .30) / uSize.y * .5; float reach = wide.z * 2.4;
        for(int i=-14;i<=14;i++){ float d = float(i) / 14.; d *= abs(d) * .6 + .4; d *= reach; vec3 w = exp(-.5 * d * d / (wide * wide)); float gap = (abs(float(i)) / 14. * 1.2 + .4); w *= gap; sum += texture2D(uFrom, vAt + uStep * d).rgb * w; n += w; }
        gl_FragColor = vec4(sum / n, 1.); }`,
  });
  const floor = new Mesh(new PlaneGeometry(1, 1), new ShaderMaterial({
    transparent: true, premultipliedAlpha: true, depthWrite: false, uniforms: { uShade: { value: c.texture }, uDark: { value: .3 }, uTouch: { value: 1 }, uTable: own.uTable, uInk: { value: new Color('#1d3550') } },
    vertexShader: 'uniform vec2 uTable; varying vec2 vAt, vOn; void main(){ vAt = uv; vec3 p = vec3(position.x * 2. * uTable.y + uTable.x, 0., -position.y * 2. * uTable.y); vOn = p.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.); gl_Position.z = gl_Position.w * .9999; }',
    fragmentShader: `uniform sampler2D uShade; uniform float uDark, uTouch; uniform vec3 uInk; varying vec2 vAt, vOn;
      void main(){ vec3 s = texture2D(uShade, vAt).rgb; float d = length(vOn - vec2(.04, -.02)), near = exp(-pow(d / .92, 4.)) * uTouch, wide = exp(-pow(d / 1.7, 2.)) * uTouch;
        float a = clamp(s.r + s.g * .92 + s.b * .80, 0., 1.) * .82 + near * 1.5 + wide * .16; vec2 e = smoothstep(vec2(0.), vec2(.06), vAt) * smoothstep(vec2(0.), vec2(.06), 1. - vAt); gl_FragColor = vec4(uInk, uDark * a * e.x * e.y);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        // A grain far too fine to see keeps the soft edge from breaking up into rings. It is just as large as the smallest step a
        // colour can take, so it does its work out to the very end of the shadow and leaves the ground beyond it clean.
        gl_FragColor.rgb *= gl_FragColor.a;
        gl_FragColor += (fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))) - .5) / 256.;
      }`,
  }));
  // The table is drawn as if it were very far away (z in its vertex shader), so its shadow is always behind everything, also when the pointer tilts the scene.
  floor.frustumCulled = false; floor.renderOrder = -1; sheet.material = blur;
  /* Something else is drawn or prepared with the same shapes: each wears another material for a moment. */
  const dressed = (scene, wears, act) => {
    const kept = [], target = renderer.getRenderTarget(); scene.traverse((o) => { if (o.isMesh) { const m = wears(o); kept.push([o, o.visible, o.material]); o.visible = o.visible && !!m; o.material = m || null; } });
    renderer.setRenderTarget(a); const back = act(); renderer.setRenderTarget(target); kept.forEach(([o, v, m]) => { o.visible = v; o.material = m; }); return back;
  };
  return { floor, draw(scene, camera) {
    dressed(scene, (o) => o.userData.table, () => { renderer.clear(); renderer.render(scene, camera); });
    const target = renderer.getRenderTarget();
    blur.uniforms.uFrom.value = a.texture; blur.uniforms.uStep.value.set(1, 0); renderer.setRenderTarget(b); renderer.render(alone, flat);
    blur.uniforms.uFrom.value = b.texture; blur.uniforms.uStep.value.set(0, 1); renderer.setRenderTarget(c); renderer.render(alone, flat);
    renderer.setRenderTarget(target);
  },
  /* Lets the graphics chip translate the programs for both shadows without drawing anything. */
  prepare(scene, camera) { return [dressed(scene, (o) => o.userData.table, () => renderer.compileAsync(scene, camera)), dressed(scene, (o) => o.customDepthMaterial, () => renderer.compileAsync(scene, camera)), dressed(alone, () => blur, () => renderer.compileAsync(alone, flat))]; } };
}

/* Waits until the graphics chip has finished everything it was given so far. */
const settled = (gl) => new Promise((done) => {
  const f = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0); gl.flush();
  const look = () => { const s = gl.isContextLost() ? gl.WAIT_FAILED : gl.clientWaitSync(f, 0, 0); if (s === gl.TIMEOUT_EXPIRED) setTimeout(look, 8); else { gl.deleteSync(f); done(); } };
  look();
});

/* ---------- the scene ---------- */

export function create({ canvas, low = false, look = null, onFail } = {}) {
  let renderer;
  try {
    renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch (e) { onFail && onFail(e); return null; }
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = NeutralToneMapping;
  renderer.toneMappingExposure = 1.04;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;      // both shadows stay as they are while nothing moves, see frame()
  renderer.setClearColor(0x000000, 0);

  const scene = new Scene();
  scene.environment = studioEnvironment(renderer);
  /* When a phone takes the graphics memory back, three.js rebuilds everything except this painted light. */
  canvas.addEventListener('webglcontextrestored', () => { scene.environment = studioEnvironment(renderer); was[0] = -1; });
  const camera = new PerspectiveCamera(26, 1, .1, 60);

  const key = new DirectionalLight('#fff4e6', 2.15), sun = SUN;
  key.castShadow = true;
  key.shadow.mapSize.set(low ? 1024 : 2048, low ? 1024 : 2048);
  key.shadow.radius = 5; key.shadow.bias = -.0006; key.shadow.normalBias = .03;
  const rim = new DirectionalLight('#bfe0ff', 1.1); rim.position.set(5, 3, -5);
  scene.add(key, key.target, rim, new AmbientLight('#cfdcea', .35));

  const own = shared(), rnd = seeded(7), net = makeNet(); own.uSun.value.set(sun.x / sun.y, sun.z / sun.y);
  const body = new Group(); scene.add(body);
  net.pose(2.2);
  const stripes = canvasTexture(1040, 4, drawStripes(look && look.plaid || PLAID), { aniso: 8 });
  const cloth = makeCloth(low, net, own, look, rnd, stripes), grains = makeGrains(low, net), cord = makeCord(net, own, low), handle = makeHandle(low, own, stripes), steam = makeSteam(low);
  body.add(cloth, grains, cord, handle);
  scene.add(steam);
  const table = makeTable(renderer, own, [cloth, cord, handle], low); scene.add(table.floor);

  /* What the page animates. The defaults show a finished compress. */
  const state = {
    pour: 1, gather: 1, wrap: 1, cover: 1, tie: 1, warm: 0,
    turn: 0, lean: 0, y: 0, scale: 1, shadow: 1, steam: 1, mist: 0,
    across: 0, down: 0,                       // where it sits on screen, in screen widths and heights from the centre
    camHeight: 2.5, camDistance: 11.2, lookY: 1.45,
  };
  const last = {}, size = { w: 1, h: 1 }, now = new Float32Array(22), was = new Float32Array(22).fill(-1), tint = new Color();
  const spring = { v: 0, x: 0, target: 0 };
  const aim = { x: 0, y: 0, tx: 0, ty: 0 };
  let steamBoost = 0, ratio = 1, quality = 1, stale = true;

  function resize(width, height, dpr = Math.min(window.devicePixelRatio || 1, low ? 1.5 : 2)) {
    ratio = dpr; renderer.setPixelRatio(dpr * quality);
    renderer.setSize(width, height, false);
    size.w = width; size.h = height;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  }

  function frame(time, dt, quiet = false) {
    const s = state;
    if (s.gather !== last.gather || s.tie !== last.tie || s.wrap !== last.wrap) {
      // The four corners close gently and twist quickly, and the core is finished just before the strip starts to go round it (at .41).
      const held = smooth(.86, 1, s.gather); net.pose(s.gather < 1 && !held ? s.gather : s.gather + held * (smooth(0, .405, s.wrap) + .2 * s.tie * smooth(.4, .6, s.wrap)));
    }
    // The grains come from just above the upper edge of the window, however tall it is, and leave the same way.
    const edge = Math.atan((1 + 2 * s.down) * Math.tan(camera.fov * Math.PI / 360)) - Math.atan(s.camHeight / s.camDistance), sky = Math.max(4.4, (s.lookY + s.camHeight + s.camDistance * Math.tan(edge) - s.y) / s.scale + .35);
    if (s.gather !== last.gather || s.pour !== last.pour || sky !== last.sky && s.pour > 0 && s.pour < 1) { grains.userData.shape(s.pour, s.gather, sky); cloth.userData.heap.value = .55 * smooth(.02, .3, s.pour) * (1 - smooth(.3, .8, s.gather)); cloth.userData.dull.value = smooth(.02, .22, s.gather) * (1 - smooth(.55, .95, s.gather)); }
    if (s.tie !== last.tie) cord.userData.shape(s.tie);
    if (s.wrap !== last.wrap) handle.userData.shape(s.wrap);
    if (s.cover !== last.cover) cloth.userData.cover(s.cover);
    Object.assign(last, { gather: s.gather, pour: s.pour, tie: s.tie, wrap: s.wrap, cover: s.cover, sky });

    // Damped spring for the squeeze.
    const step = Math.min(dt, 1 / 30);
    spring.v += ((spring.target - spring.x) * 210 - spring.v * 17) * step;
    spring.x += spring.v * step;
    aim.x += (aim.tx - aim.x) * (1 - Math.exp(-step * 5));
    aim.y += (aim.ty - aim.y) * (1 - Math.exp(-step * 5));
    steamBoost += ((spring.target ? 1 : 0) - steamBoost) * (1 - Math.exp(-step * (spring.target ? 7 : 1.1)));

    own.uPress.value = spring.x * smooth(.6, 1, s.gather);
    body.scale.setScalar(s.scale); body.position.set(0, s.y, 0);
    body.rotation.set(aim.y * .05, s.turn * TAU + aim.x * .22, s.lean + aim.x * -.035);
    cloth.material.emissive.set('#ff3b1d');
    cloth.material.emissiveIntensity = s.warm * (.075 + .03 * Math.sin(time * 1.7)) + steamBoost * .06;

    // The light covers only what there is to see, so its shadows are as fine as possible.
    const reach = mix(5.0, 2.35, smooth(.5, 1, s.gather)) * s.scale, middle = mix(.4, 1.55, smooth(.4, 1, s.gather)) * s.scale + s.y;
    key.target.position.set(0, middle, 0); key.position.copy(sun).add(key.target.position);
    if (reach !== last.reach) { Object.assign(key.shadow.camera, { left: -reach, right: reach, top: reach, bottom: -reach, near: .5, far: 18 }); key.shadow.camera.updateProjectionMatrix(); last.reach = reach; }
    own.uTable.value.set(1.0 * s.scale, mix(6.6, 4.4, smooth(.5, 1, s.gather)) * s.scale);
    table.floor.material.uniforms.uDark.value = .30 * s.shadow; table.floor.material.uniforms.uTouch.value = clamp((s.gather - .7) / .3, 0, 1);

    steam.material.uniforms.uTime.value = time;
    steam.material.uniforms.uHeat.value = clamp((s.warm * .8 + steamBoost * .4) * s.steam, 0, 1);
    steam.material.uniforms.uWind.value = aim.x;
    steam.material.uniforms.uMist.value = s.mist;
    steam.visible = steam.material.uniforms.uHeat.value > .01;
    steam.position.set(0, s.y + (NECK_Y - .35) * s.scale, 0);
    steam.scale.setScalar(s.scale);

    camera.position.set(Math.sin(FACE) * s.camDistance, s.camHeight + s.lookY, Math.cos(FACE) * s.camDistance);
    camera.lookAt(0, s.lookY, 0);
    camera.setViewOffset(size.w, size.h, -s.across * size.w, -s.down * size.h, size.w, size.h);
    table.floor.visible = s.shadow > .003; if (quiet) return;

    // Has anything moved that throws a shadow? The finished compress mostly stands still, and then only the steam is new.
    body.updateMatrixWorld(true); now.set(body.matrixWorld.elements); now.set([s.gather, s.pour, s.tie, s.wrap, own.uPress.value, s.cover], 16);
    let fresh = false; for (let i = 0; i < now.length; i++) if (Math.abs(now[i] - was[i]) > 1e-5) fresh = true;
    if (fresh) { was.set(now); stale = true; }
    if (stale && table.floor.visible) { table.draw(scene, camera); stale = false; }
    if (fresh) renderer.shadowMap.needsUpdate = true;
    renderer.render(scene, camera);
  }

  /* If the device cannot keep up, draw fewer pixels rather than fewer frames, and take them back once it can.
     The first moments do not count: then the whole page is being built. A step back up is a trial, and after each one that
     fails the wait for the next is twice as long, so the picture never goes up and down. When fewer pixels do not help, the
     hold-up is elsewhere (a phone in low power mode shows 30 frames a second whatever we do), so that pace is accepted. */
  const pace = { skip: 40, n: 0, slow: 0, sum: 0, late: 0, good: 0, wait: 3, trial: false, before: 0, from: 1, steps: 0, usual: 0 }, LESS = .78;
  const sharper = (q) => { quality = q > .97 ? 1 : q; resize(size.w, size.h, ratio); };
  const coarser = () => { const q = quality * LESS; if (q < .45 || q * ratio < .75) return false; sharper(q); return true; };
  function keepUp(dt) {
    if (dt <= 0 || dt > .25) { pace.n = pace.slow = pace.sum = 0; return; }
    if (pace.skip > 0) { pace.skip--; return; }
    pace.n++; pace.sum += dt; if (dt > Math.max(.026, pace.usual * 1.25)) pace.slow++;
    const full = pace.trial ? 16 : 30; if (pace.n < full) return;
    const mean = pace.sum / pace.n, behind = pace.slow > full * .55, fine = pace.slow < full * .15; pace.n = pace.slow = pace.sum = 0;
    if (pace.usual && mean < pace.usual * .8) pace.usual = 0;
    if (!behind) {
      pace.late = pace.before = 0; pace.good = fine ? pace.good + 1 : 0;
      if (pace.trial) { if (pace.good > 2) { pace.trial = false; pace.good = 0; } }
      else if (quality < 1) { if (pace.good >= pace.wait) { pace.trial = true; pace.good = 0; sharper(quality / LESS); } }
      else if (pace.good > 40) { pace.wait = Math.max(3, pace.wait / 2); pace.good = 0; }
      return;
    }
    pace.good = 0;
    if (pace.trial) { pace.trial = false; pace.wait = Math.min(96, pace.wait * 2); sharper(quality * LESS); return; }
    if (++pace.late < 2 && !pace.before) return;
    // Did the last step down help? If two of them did not, it is not the drawing.
    if (!pace.before || mean < pace.before * .93) { pace.before = mean; pace.from = quality; pace.steps = 0; pace.wait = Math.min(96, pace.wait * 1.5); }
    if (pace.steps++ > 1 || !coarser()) { pace.usual = mean; pace.before = pace.late = 0; if (quality !== pace.from) sharper(pace.from); }
  }

  /* The shapes of the other moments are unpacked bit by bit after the first picture. Whoever scrolls faster gets them at once. */
  let waiting = setTimeout(function next() { waiting = net.more() ? setTimeout(next, 40) : 0; }, 400);

  let raf = 0, prev = 0, clock = 0;

  /* The graphics chip gets ready for each kind of surface the first time it is drawn. On a first visit that takes up to half a
     second, which would show as a hitch in the middle of the opening. So the page can call this before anything moves: all
     programs are translated side by side while the page goes on, and then the opened cloth with its grains and the finished
     compress with its steam are both drawn once, on a single pixel that nobody sees. */
  const LOOKS = [{ pour: 1, gather: 0, wrap: 0, cover: 0, tie: 0 }, { pour: 1, gather: 1, wrap: 1, cover: 1, tie: 1, warm: 1, steam: 1, shadow: 1, y: 0 }];
  const pose = (looks, draw) => { const now = { ...state }; Object.assign(state, looks); draw(); Object.assign(state, now); };
  async function warm() {
    let ready = null; pose(LOOKS[1], () => { frame(clock, 0, true); ready = Promise.all([renderer.compileAsync(scene, camera), ...table.prepare(scene, camera)]); });
    await ready;
    renderer.setScissorTest(true); renderer.setScissor(0, 0, 1, 1); LOOKS.forEach((looks) => pose(looks, () => frame(clock, 0))); renderer.setScissorTest(false);
    frame(clock, 0);
    await settled(renderer.getContext());
  }
  const loop = (now) => { raf = requestAnimationFrame(loop); const dt = prev ? (now - prev) / 1000 : 0; prev = now; clock += Math.min(dt, .1); keepUp(dt); frame(clock, dt); };
  return {
    state, resize, renderer, warm,
    render: (t = clock) => frame(t, 1 / 60),
    start() { if (!raf) { prev = 0; pace.skip = Math.max(pace.skip, 12); raf = requestAnimationFrame(loop); } },
    stop() { cancelAnimationFrame(raf); raf = 0; },
    get running() { return !!raf; },
    get quality() { return quality; },
    press(on) { spring.target = on ? 1 : 0; },
    bump(v) { spring.v += v; },
    /* The shadow takes a deeper tone of the ground it falls on: from colour a towards colour b. */
    ink(a, b = a, much = 0) { table.floor.material.uniforms.uInk.value.set(a).lerp(tint.set(b), much); },
    point(x, y) { aim.tx = clamp(x, -1, 1); aim.ty = clamp(y, -1, 1); },
    dispose() { cancelAnimationFrame(raf); clearTimeout(waiting); renderer.dispose(); },
  };
}
