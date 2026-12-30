/*
  Awards. One thread sews the whole section down: five stars, two photographs, and a seam where the needle is left to rest.
  Scrolling is the hand that sews, so scrolling back unpicks. Further down lies a pile of seven folded cloths.
    drawing   thread, needle, the padded stars and the folded cloths
    pattern   where every stitch goes, measured from the page
    pace      which stitch belongs to which place of the scrollbar
    sewing    the loop: how far the thread has come, and everything that moves because of it
    the pile  how the cloths land on each other
*/
(() => {
  const root = document.querySelector('.awards');
  if (!root || !document.createElement('canvas').getContext('2d')) return;
  const { gsap, ScrollTrigger, Site } = window;
  const $ = (s) => root.querySelector(s), $$ = (s) => [...root.querySelectorAll(s)];
  const stage = $('.awards-stage'), view = $('.awards-view'), field = $('.awards-stars'), rest = $('.awards-rest'), photos = $$('.awards-photo'), seam = $('.awards-seam');
  const TAU = Math.PI * 2;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mix = (a, b, t) => a + (b - a) * t, soft = (t) => { t = clamp(t); return t * t * (3 - 2 * t); };
  const far = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);
  const unit = (a, b) => { const l = far(a, b) || 1; return [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; };
  const dots = () => Math.min(window.devicePixelRatio || 1, 2);
  /* Repeatable random numbers: the same uneven hand on every visit, and the same stitch each time it is sewn again. */
  const seeded = (a) => () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  function sheet(parent, name, w, h) {
    const el = document.createElement('canvas'), k = dots(), g = el.getContext('2d');
    el.className = name; el.width = Math.ceil(w * k); el.height = Math.ceil(h * k); el.style.width = `${el.width / k}px`; el.style.height = `${el.height / k}px`;
    parent.append(el);
    return { el, g, k, w, h };
  }

  /* ================================================================ drawing: thread
     The light comes from the upper left, as on the compress. */
  const COTTON = { lit: '#fffdf8', body: '#f8f1e5', dim: '#d6c8b2', edge: '#94846f', ply: 'rgba(120,94,68,.42)', glow: 'rgba(255,255,255,.9)' };
  const SHADE = { sky: '20,74,118', cloth: '36,8,28', photo: '40,52,70' };         // what a dent looks like in each ground

  /* One stitch from a to b: a grain of cotton, full in the middle, pulled in where it goes through the cloth. */
  function stitch(g, a, b, w, seed, shade) {
    const len = far(a, b); if (len < 1.2) return;
    let ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
    if (.86 * Math.cos(ang) < .5 * Math.sin(ang)) { a = b; ang += Math.PI; }           // its lit side always faces the light
    const rnd = seeded(seed), h = w / 2 * (.93 + rnd() * .14), e = Math.min(len / 2, w * 1.5), c = Math.cos(ang), s = Math.sin(ang), k = .72;
    const local = (x, y) => [x * c + y * s, y * c - x * s], body = new Path2D();
    body.moveTo(0, 0); body.bezierCurveTo(0, -h * k, e * .3, -h, e, -h); body.lineTo(len - e, -h); body.bezierCurveTo(len - e * .3, -h, len, -h * k, len, 0);
    body.bezierCurveTo(len, h * k, len - e * .3, h, len - e, h); body.lineTo(e, h); body.bezierCurveTo(e * .3, h, 0, h * k, 0, 0); body.closePath();
    g.save(); g.translate(a[0], a[1]); g.rotate(ang);
    // the dent in the cloth, and the two holes
    let [ox, oy] = local(.2, .6), q = g.createRadialGradient(0, 0, 0, 0, 0, 1);
    q.addColorStop(0, `rgba(${shade},.4)`); q.addColorStop(.45, `rgba(${shade},.2)`); q.addColorStop(1, `rgba(${shade},0)`);
    g.save(); g.translate(len / 2 + ox, oy); g.scale(Math.min(len * .62 + w, len / 2 + w * 2), w * 1.7); g.fillStyle = q; g.beginPath(); g.arc(0, 0, 1, 0, TAU); g.fill(); g.restore();
    g.fillStyle = `rgba(${shade},.62)`; for (const x of [.2, len - .2]) { g.beginPath(); g.ellipse(x, 0, w * .32, w * .27, 0, 0, TAU); g.fill(); }
    [ox, oy] = local(w * .2, w * .42); g.save(); g.translate(ox, oy); g.fillStyle = `rgba(${shade},.46)`; g.fill(body); g.restore();
    // the thread itself: round, and twisted from fine strands
    q = g.createLinearGradient(0, -h, 0, h); q.addColorStop(0, COTTON.body); q.addColorStop(.22, COTTON.lit); q.addColorStop(.56, COTTON.body); q.addColorStop(.86, COTTON.dim); q.addColorStop(1, COTTON.edge);
    g.fillStyle = q; g.fill(body); g.clip(body); g.lineCap = 'round';
    const step = w * .56, off = rnd() * step, ply = new Path2D(), glow = new Path2D();
    for (let x = -h * 2 + off; x < len + h * 2; x += step) {
      ply.moveTo(x - h * .95, h); ply.bezierCurveTo(x - h * .5, h * .45, x + h * .35, -h * .35, x + h * .8, -h);
      ply.moveTo(x, h * .1); const m = x + step * .45; glow.moveTo(m - h * .7, h * .25); glow.bezierCurveTo(m - h * .3, h * .05, m + h * .3, -h * .4, m + h * .5, -h * .72);
    }
    g.strokeStyle = COTTON.ply; g.lineWidth = w * .115; g.stroke(ply); g.strokeStyle = COTTON.glow; g.lineWidth = w * .14; g.stroke(glow);
    q = g.createLinearGradient(0, 0, len, 0); const d = Math.min(.3, w * .5 / len);
    q.addColorStop(0, 'rgba(66,46,44,.5)'); q.addColorStop(d, 'rgba(66,46,44,0)'); q.addColorStop(1 - d, 'rgba(66,46,44,0)'); q.addColorStop(1, 'rgba(66,46,44,.5)');
    g.fillStyle = q; g.fillRect(0, -h, len, h * 2);
    g.restore();
  }

  /* Loose thread along a row of points. lift(t) is its height above the cloth, which only moves its shadow. */
  function strand(g, pts, w, lift) {
    const n = pts.length, h = w / 2; if (n < 2) return;
    const line = (dx, dy, width, style, up) => { g.beginPath(); for (let i = 0; i < n; i++) { const z = up ? lift(i / (n - 1)) : 0, x = pts[i][0] + dx + z * .5, y = pts[i][1] + dy + z * .82; if (i) g.lineTo(x, y); else g.moveTo(x, y); } g.lineWidth = width; g.strokeStyle = style; g.stroke(); };
    g.lineCap = 'round'; g.lineJoin = 'round';
    line(w * .2, w * .42, w * 1.9, 'rgba(20,74,118,.1)', true); line(w * .2, w * .42, w * 1.35, 'rgba(20,74,118,.13)', true); line(w * .2, w * .42, w * .8, 'rgba(20,74,118,.2)', true);
    line(0, 0, w, COTTON.edge); line(0, 0, w * .86, COTTON.dim); line(-w * .05, -w * .09, w * .7, COTTON.body); line(-w * .1, -w * .17, w * .36, COTTON.lit);
    const step = w * .56; let left = step * .5; g.beginPath();
    for (let i = 1; i < n; i++) {
      const l = far(pts[i - 1], pts[i]); if (!l) continue;
      const ux = (pts[i][0] - pts[i - 1][0]) / l, uy = (pts[i][1] - pts[i - 1][1]) / l, k = h * .8; let nx = -uy, ny = ux; if (nx * .5 + ny * .86 < 0) { nx = -nx; ny = -ny; }
      const m = ux * ny - uy * nx > 0 ? 1 : -1;                                          // the strands lean the same way whichever way it runs
      for (; left < l; left += step) { const x = pts[i - 1][0] + ux * left, y = pts[i - 1][1] + uy * left; g.moveTo(x - ux * k * .8 * m + nx * k, y - uy * k * .8 * m + ny * k); g.quadraticCurveTo(x, y, x + ux * k * .7 * m - nx * k, y + uy * k * .7 * m - ny * k); }
      left -= l;
    }
    g.strokeStyle = COTTON.ply; g.lineWidth = w * .115; g.stroke();
  }

  /* ================================================================ drawing: the needle
     It lies along x with its point at 0 and its eye at -L. */
  let steel = null;
  function forge(L, w) {
    const h = w / 2, t = L * .36, e = L * .2, body = new Path2D(), eye = new Path2D(), r = w * .22, a = -L + e * .16, b = -L + e * .84;
    body.moveTo(0, 0); body.bezierCurveTo(-t * .35, -h * .42, -t * .7, -h, -t, -h); body.lineTo(e - L, -h); body.bezierCurveTo(e * .7 - L, -h, e * .6 - L, -h * 1.25, e * .4 - L, -h * 1.25); body.bezierCurveTo(e * .12 - L, -h * 1.25, -L, -h * .9, -L, 0);
    body.bezierCurveTo(-L, h * .9, e * .12 - L, h * 1.25, e * .4 - L, h * 1.25); body.bezierCurveTo(e * .6 - L, h * 1.25, e * .7 - L, h, e - L, h); body.lineTo(-t, h); body.bezierCurveTo(-t * .7, h, -t * .35, h * .42, 0, 0); body.closePath();
    eye.moveTo(a, 0); eye.bezierCurveTo(a, -r * 1.3, b - e * .3, -r * 1.2, b, 0); eye.bezierCurveTo(b - e * .3, r * 1.2, a, r * 1.3, a, 0); eye.closePath();
    const whole = new Path2D(); whole.addPath(body); whole.addPath(eye);
    // Its shadow, painted once: sharp at the point and softer towards the eye, which stands off the cloth.
    const m = 16, k = dots(), cv = document.createElement('canvas'), g = cv.getContext('2d'); cv.width = (L + m * 2) * k; cv.height = (w + m * 2) * k; g.scale(k, k);
    for (let i = 0; i < 8; i++) { g.save(); g.beginPath(); g.rect(m + L * (1 - (i + 1) / 8) - (i === 7 ? m : 0), 0, L / 8 + (i === 0 || i === 7 ? m : 0), w + m * 2); g.clip(); g.shadowColor = 'rgba(14,58,98,.62)'; g.shadowBlur = (1.2 + i * .9) * k; g.shadowOffsetX = 3000 * k; g.translate(m + L - 3000, m + h); g.fillStyle = '#000'; g.fill(body); g.restore(); }
    steel = { L, w, body, eye, whole, shadow: cv, m };
  }
  /* hidden: parts that are under the cloth, measured back from the point. rise: how far the eye stands off the cloth. */
  const bench = document.createElement('canvas').getContext('2d');
  function needle(g, tip, ang, hidden, rise) {
    const { L, w, body, eye, whole, shadow, m } = steel, c = Math.cos(ang), s = Math.sin(ang), show = [], k = dots();
    let u = -2; hidden.sort((p, q) => p[0] - q[0]).forEach(([a, b]) => { if (a > u) show.push([u, a]); u = Math.max(u, b); }); if (u < L) show.push([u, L + 3]);
    if (!show.length) return;
    // The shadow is prepared apart, because it has to fade out softly wherever the steel goes under.
    const ex = -L * c + rise * .5 + .7, ey = -L * s + rise * .82 + 1.3, S = Math.ceil((L + m) * 1.2), t = bench, N = S * 2 * k;
    if (t.canvas.width !== N) t.canvas.width = t.canvas.height = N; else { t.setTransform(1, 0, 0, 1, 0, 0); t.globalCompositeOperation = 'source-over'; t.clearRect(0, 0, N, N); }
    t.setTransform(k, 0, 0, k, S * k, S * k); t.save(); t.rotate(Math.atan2(-ey, -ex)); t.translate(.4, .9); t.scale(Math.hypot(ex, ey) / L, 1); t.drawImage(shadow, -L - m, -m - w / 2, L + m * 2, w + m * 2); t.restore();
    t.globalCompositeOperation = 'destination-out'; t.rotate(ang);
    hidden.forEach(([a, b]) => { const e = Math.min(w * 1.1, (b - a) / 2), from = b > L ? L + m * 2 : b + e, to = a < 0 ? -m * 2 : a - e, long = from - to, q = t.createLinearGradient(-from, 0, -to, 0); q.addColorStop(0, b > L ? '#000' : 'rgba(0,0,0,0)'); if (b <= L) q.addColorStop(e * 2 / long, '#000'); if (a >= 0) q.addColorStop(1 - e * 2 / long, '#000'); q.addColorStop(1, a < 0 ? '#000' : 'rgba(0,0,0,0)'); t.fillStyle = q; t.fillRect(-from, -S, long, S * 2); });
    g.drawImage(t.canvas, tip[0] - S, tip[1] - S, S * 2, S * 2);

    g.save(); g.translate(tip[0], tip[1]); g.rotate(ang);
    const flip = .86 * c < .5 * s; if (flip) g.scale(1, -1);                             // the bright side is always the upper left one
    // the holes it goes in and out of, and the low ridge of cloth that lies over it
    const thick = (x) => Math.min(1, Math.pow(Math.max(0, x) / (L * .36), .7));          // the steel is thin near its point
    hidden.forEach(([a, b, ridge]) => {
      g.fillStyle = 'rgba(20,74,118,.34)'; for (const x of [a, b]) if (x > 1 && x < L - 1) { g.beginPath(); g.ellipse(-x, 0, w * .32, w * .6 * thick(x), 0, 0, TAU); g.fill(); }
      if (!ridge) return; const r = (b - a) / 2 + w * .5;
      [[-w * .34, '255,255,255', .5], [w * .5, '20,74,118', .34]].forEach(([y, colour, o]) => { g.save(); g.translate(-(a + b) / 2, y); g.scale(r, w * .62); const q = g.createRadialGradient(0, 0, 0, 0, 0, 1); q.addColorStop(0, `rgba(${colour},${o})`); q.addColorStop(1, `rgba(${colour},0)`); g.fillStyle = q; g.fillRect(-1, -1, 2, 2); g.restore(); });
    });
    const open = new Path2D(); show.forEach(([a, b]) => open.rect(-b, -w * 2, b - a, w * 4)); g.clip(open);
    // Steel flashes when it turns across the light.
    const axis = (.3 * c + .46 * s) / 1.14, flash = Math.pow(1 - axis * axis, 9), h = w * .64, q = g.createLinearGradient(0, -h, 0, h);
    q.addColorStop(0, '#5a6874'); q.addColorStop(.16, '#b4c0c9'); q.addColorStop(.31, `rgb(${mix(222, 255, flash) | 0},${mix(230, 255, flash) | 0},${mix(236, 255, flash) | 0})`); q.addColorStop(.46, '#c3cdd5'); q.addColorStop(.61, '#7f8c97'); q.addColorStop(.78, '#434f5a'); q.addColorStop(.9, '#8db6cd'); q.addColorStop(1, '#4b687a');
    g.fillStyle = q; g.fill(whole, 'evenodd'); g.lineWidth = .5; g.strokeStyle = 'rgba(28,40,52,.5)'; g.stroke(body); g.strokeStyle = 'rgba(28,40,52,.8)'; g.stroke(eye);
    g.beginPath(); g.moveTo(-L * .07, -w * .05); g.lineTo(-L * .8, -w * .2); g.strokeStyle = `rgba(255,255,255,${.42 + .58 * flash})`; g.lineWidth = w * .18; g.lineCap = 'round'; g.stroke();
    // It darkens towards every hole it goes into.
    hidden.forEach(([a, b]) => { for (const [x, way] of [[b, -1], [a, 1]]) if (x > 1 && x < L - 1) { const q2 = g.createLinearGradient(-x, 0, -x + way * w, 0); q2.addColorStop(0, 'rgba(16,40,66,.42)'); q2.addColorStop(1, 'rgba(16,40,66,0)'); g.fillStyle = q2; g.fillRect(Math.min(-x, -x + way * w), -w * .48 * thick(x), w, w * .96 * thick(x)); } });
    g.restore();
  }

  /* ================================================================ drawing: stars of padded cloth */
  const RATIO = .54, REST = .72;                                                         // how deep the points are cut; how full a star is when nobody touches it
  const corners = (R, turn, rnd, wobble) => Array.from({ length: 10 }, (_, i) => { const r = (i % 2 ? R * RATIO : R) * (1 + (rnd() - .5) * 2 * wobble), a = -Math.PI / 2 + turn + i * Math.PI / 5 + (rnd() - .5) * wobble; return [r * Math.cos(a), r * Math.sin(a)]; });
  /* the same outline with every side moved in by d */
  const inset = (pts, d) => pts.map((c, i) => { const p = pts[(i + pts.length - 1) % pts.length], q = pts[(i + 1) % pts.length], u = unit(p, c), v = unit(c, q), a = [-u[1], u[0]], b = [-v[1], v[0]], k = d / (1 + a[0] * b[0] + a[1] * b[1]); return [c[0] + (a[0] + b[0]) * k, c[1] + (a[1] + b[1]) * k]; });
  const rounded = (pts, r) => pts.flatMap((c, i) => { const u = unit(c, pts[(i + pts.length - 1) % pts.length]), v = unit(c, pts[(i + 1) % pts.length]); return Array.from({ length: 7 }, (_, k) => { const t = k / 6, m = r * (1 - t) * (1 - t), n = r * t * t; return [c[0] + u[0] * m + v[0] * n, c[1] + u[1] * m + v[1] * n]; }); });
  /* How far a point is from an outline (positive inside), where along it the nearest place is, and how much nearer that side is than any other. */
  function ruler(pts) {
    const n = pts.length, X = new Float64Array(n), Y = new Float64Array(n), EX = new Float64Array(n), EY = new Float64Array(n), Q = new Float64Array(n), L = new Float64Array(n), from = new Float64Array(n); let sum = 0;
    pts.forEach((a, i) => { const b = pts[(i + 1) % n]; X[i] = a[0]; Y[i] = a[1]; EX[i] = b[0] - a[0]; EY[i] = b[1] - a[1]; Q[i] = EX[i] ** 2 + EY[i] ** 2; L[i] = Math.sqrt(Q[i]); from[i] = sum; sum += L[i]; });
    const it = { along: 0, lead: 0, length: sum, at(x, y) {
      let best = 1e9, next = 1e9, inside = false;
      for (let i = 0; i < n; i++) {
        const px = x - X[i], py = y - Y[i]; let t = (px * EX[i] + py * EY[i]) / Q[i]; t = t < 0 ? 0 : t > 1 ? 1 : t;
        const dx = px - EX[i] * t, dy = py - EY[i] * t, d = dx * dx + dy * dy, y2 = Y[i] + EY[i];
        if (d < best) { next = best; best = d; it.along = from[i] + t * L[i]; } else if (d < next) next = d;
        if ((Y[i] > y) !== (y2 > y) && x < X[i] + py / EY[i] * EX[i]) inside = !inside;
      }
      best = Math.sqrt(best); it.lead = Math.sqrt(next) - best;
      return inside ? best : -best;
    } };
    return it;
  }
  /* The shape of a cushion: a skin held down along a star and blown up from below. Worked out once on a coarse grid.
     It is kept divided by the distance from the seam, because that stays smooth right up to the edge. */
  let skin = null;
  function* cushion() {
    const N = 89, f = new Float32Array(N * N), D = new Float32Array(N * N), edge = ruler(rounded(corners(1, 0, () => .5, 0), .12)), hh = (2.2 / (N - 1)) ** 2;
    const measure = (j) => { for (let i = j * N; i < j * N + N; i++) D[i] = edge.at(i % N / (N - 1) * 2.2 - 1.1, j / (N - 1) * 2.2 - 1.1); };
    const relax = () => { for (let i = N + 1; i < N * N - N - 1; i++) if (D[i] > 0) f[i] += 1.92 * ((f[i - 1] + f[i + 1] + f[i - N] + f[i + N] + hh) / 4 - f[i]); };
    for (let j = 0; j < N; j++) { measure(j); yield; }
    for (let k = 0; k < 130; k++) { relax(); yield; }
    const top = f.reduce((a, b) => Math.max(a, b)), q = f.map((v, i) => (D[i] > .03 ? v / D[i] / top : 0));
    for (let k = 0; k < 14; k++) { const was = q.slice(); for (let i = N + 1; i < N * N - N - 1; i++) if (!was[i]) { let s = 0, c = 0; for (const j of [-1, 1, -N, N, -N - 1, 1 - N, N - 1, N + 1]) if (was[i + j]) { s += was[i + j]; c++; } if (c) q[i] = s / c; } yield; }
    skin = (x, y) => { const u = clamp((x + 1.1) / 2.2, 0, .9999) * (N - 1), v = clamp((y + 1.1) / 2.2, 0, .9999) * (N - 1), i = u | 0, j = v | 0, a = u - i, b = v - j, k = j * N + i; return (q[k] * (1 - a) + q[k + 1] * a) * (1 - b) + (q[k + N] * (1 - a) + q[k + N + 1] * a) * b; };
  }

  /* The two cloths of the compress, as colours along one repeat. */
  const repeat = (list) => { const all = list.reduce((n, s) => n + s[1], 0), out = []; let i = 0, end = list[0][1]; for (let k = 0; k < 512; k++) { while (k / 512 * all >= end) end += list[++i][1]; out.push([1, 3, 5].map((c) => parseInt(list[i][0].slice(c, c + 2), 16))); } return out; };
  const CHECK = repeat([['#5fa5ad', 14], ['#f0e4c8', 2], ['#5fa5ad', 6], ['#cf3f35', 15], ['#f0c878', 4], ['#cf3f35', 6], ['#8f2a30', 6], ['#f0e4c8', 4], ['#3f8a96', 13], ['#e8ae45', 4], ['#3b7472', 8], ['#d9553f', 14], ['#f0e4c8', 4]]);
  const SILK = repeat([['#8f1246', 6], ['#c4124a', 15], ['#a90f42', 5], ['#c8134b', 10], ['#7a1146', 3], ['#561141', 10], ['#8f1246', 5], ['#c4124a', 17], ['#a90f42', 4], ['#641145', 8], ['#561141', 3], ['#be114a', 14]]);
  const thread = (v) => ((v % 1) + 1) % 1 * 512 | 0;
  /* Checked cotton: one thread over, one under, so where two colours cross they mix the way they do on a loom. */
  const checked = (size, u0, v0) => (u, v, out) => {
    const a = CHECK[thread((u + u0) / size)], b = CHECK[thread((v + v0) / size)], i = Math.floor(u / 1.15), j = Math.floor(v / 1.15), up = (i + j) & 1, x = u / 1.15 - i - .5, y = v / 1.15 - j - .5, r = 1.07 - (up ? x * x : y * y) * .9, m = up ? .76 : .24;
    out[0] = mix(b[0], a[0], m) * r; out[1] = mix(b[1], a[1], m) * r; out[2] = mix(b[2], a[2], m) * r;
  };
  function silky(size, u0, seed) {
    const rnd = seeded(seed), N = 1024, warp = new Float32Array(N); let fine = 0, wide = 0;
    for (let i = 0; i < N; i++) { fine = fine * .6 + (rnd() - .5) * .1; wide = wide * .96 + (rnd() - .5) * .03; warp[i] = 1 + fine + wide + (rnd() - .5) * .06; }
    return (u, v, out) => { const a = SILK[thread((u + u0) / size)], w = warp[((Math.floor(u * 2) % N) + N) % N] * (1 + .05 * Math.sin(v * 2.9 + Math.floor(u) * 2.1)); out[0] = a[0] * w; out[1] = a[1] * w; out[2] = a[2] * w; };
  }
  /* The five pieces: which cloth, which part of it, how it was turned before cutting, and how much it shines. */
  const PIECES = [
    { cloth: silky(250, 122, 5), grain: .5, gloss: .34 }, { cloth: checked(152, 66, 118), grain: -.35, gloss: .05 }, { cloth: silky(236, 20, 9), grain: -.62, gloss: .34 },
    { cloth: checked(152, 20, 40), grain: .28, gloss: .05 }, { cloth: silky(262, 196, 3), grain: .2, gloss: .34 },
  ];
  const bumps = (() => { const N = 64, r = seeded(3), s = Float32Array.from({ length: N * N }, r), at = (a, b) => s[(b & 63) * N + (a & 63)]; return (x, y) => { const i = Math.floor(x), j = Math.floor(y), a = soft(x - i), b = soft(y - j); return mix(mix(at(i, j), at(i + 1, j), a), mix(at(i, j + 1), at(i + 1, j + 1), a), b); }; })();

  /* Paints one star of cloth twice, pressed flat and blown full. Showing more or less of the full one makes it breathe.
     It pauses after every row (yield), so the work can be spread over many small moments. */
  function* padded(o) {
    if (!skin) yield* cushion();
    const { R, edge, line, holes, hem, turn, piece } = o, k = dots(), W = Math.ceil(R * 2.12 + 14), mid = W / 2, n = W * W, puff = R * .145;
    const outer = ruler(rounded(edge, R * .1)), inner = ruler(rounded(line, R * .05)), air = skin, Rs = R - hem * 2.2, c = Math.cos(turn), s = Math.sin(turn);
    const H = [new Float32Array(n), new Float32Array(n)], E = new Float32Array(n).fill(-9), valley = new Float32Array(n), lit = [new Float32Array(n), new Float32Array(n)], shine = [new Float32Array(n), new Float32Array(n)];
    const slack = (at) => { let lo = 0, hi = holes.length - 1; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (holes[m] <= at) lo = m; else hi = m - 1; } const a = holes[lo], b = lo + 1 < holes.length ? holes[lo + 1] : holes[0] + inner.length; return Math.sin(Math.PI * clamp((at - a) / Math.max(1, b - a))); };
    const shape = (row) => {
      const y = row + .5 - mid, wide = Math.sqrt(Math.max(0, (R * 1.05) ** 2 - y * y)), to = Math.min(W, Math.ceil(mid + wide));
      for (let col = Math.max(0, Math.floor(mid - wide)), i = row * W + col; col < to; col++, i++) {
        const x = col + .5 - mid, e = E[i] = outer.at(x, y); if (e < -2) continue;
        const d = inner.at(x, y), pull = slack(inner.along) * clamp(inner.lead / (R * .07));      // cloth stands up between two stitches, and is drawn in at each hole
        let h = hem * .15;
        if (d <= 0) h += hem * .62 * Math.sqrt(Math.max(0, 1 - (2 * clamp(e / Math.max(1, e - d)) - 1) ** 2)) * (.8 + .3 * pull);
        else {
          h += puff * Math.pow(Math.max(0, air((x * c + y * s) / Rs, (y * c - x * s) / Rs) * d / Rs), .62);
          h += pull * hem * .36 * (Math.exp(-d / (R * .055)) + .5 * Math.exp(-d / (R * .16))) * clamp(d / 3) + (bumps(x * .035 + o.i * 9 + 7, y * .035) - .5) * R * .042 * clamp(d / (R * .25));
        }
        H[1][i] = h; H[0][i] = d <= 0 ? h : hem * .15 + (h - hem * .15) * .2; valley[i] = Math.exp(-((d / (hem * .42)) ** 2));
      }
    };
    const light = (row) => {
      for (let f = 0; f < 2; f++) for (let i = row * W; i < row * W + W; i++) if (E[i] > -1.5) {
        const F = H[f], gx = (F[i + 1] - F[i - 1]) / 2, gy = (F[i + W] - F[i - W]) / 2, m = 1 / Math.sqrt(gx * gx + gy * gy + 1);
        lit[f][i] = Math.max(0, (gx * .458 + gy * .657 + .598) * m); shine[f][i] = Math.max(0, (gx * .263 + gy * .403 + .877) * m);
      }
    };
    for (let y = 0; y < W; y++) { shape(y); yield; }
    for (let y = 1; y < W - 1; y++) { light(y); yield; }
    const N = Math.round(W * k), cg = Math.cos(piece.grain), sg = Math.sin(piece.grain), rgb = [0, 0, 0], near = (A, j, a, b) => (A[j] * (1 - a) + A[j + 1] * a) * (1 - b) + (A[j + W] * (1 - a) + A[j + W + 1] * a) * b;
    const both = [0, 1].map(() => { const cv = document.createElement('canvas'), g = cv.getContext('2d'); cv.width = cv.height = N; return { cv, g, im: g.createImageData(N, N) }; });
    const weave = (y) => {
      const fy = clamp((y + .5) / k - .5, 0, W - 1.001), b = fy % 1, Y = (y + .5) / k - mid;
      for (let x = 0, p = y * N * 4; x < N; x++, p += 4) {
        const fx = clamp((x + .5) / k - .5, 0, W - 1.001), a = fx % 1, j = (fy | 0) * W + (fx | 0), e = near(E, j, a, b); if (e < -.7) continue;
        const alpha = clamp(e * k * .8 + .5) * 255, X = (x + .5) / k - mid, deep = near(valley, j, a, b); piece.cloth(X * cg + Y * sg, Y * cg - X * sg, rgb);
        for (let f = 0; f < 2; f++) { const l = (.36 + 1.02 * near(lit[f], j, a, b)) * (1 - deep * .3), g = Math.pow(near(shine[f], j, a, b), 26) * piece.gloss * (1 - deep * .7), px = both[f].im.data; px[p] = rgb[0] * l + 255 * g; px[p + 1] = rgb[1] * l + 226 * g; px[p + 2] = rgb[2] * l + 232 * g; px[p + 3] = alpha; }
      }
    };
    for (let y = 0; y < N; y++) { weave(y); yield; }
    for (const f of both) { f.g.putImageData(f.im, 0, 0); yield; }
    return { size: N / k, pictures: both.map((f) => f.cv) };
  }
  const outline = (S, shift) => `polygon(${rounded(S.edge, S.R * .1).map((p) => `${(p[0] + shift).toFixed(1)}px ${(p[1] + shift).toFixed(1)}px`).join()})`;
  /* The line a sewer draws first, with tailor's chalk. */
  function* chalk(g, pts, w, seed) {
    const rnd = seeded(seed); g.fillStyle = '#fff';
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i], b = pts[(i + 1) % pts.length], l = far(a, b) + 2, u = unit(a, b); let press = .5;
      for (let t = -2; t < l; t += .7) { press = clamp(press + (rnd() - .5) * .22, .18, .8); const o = (rnd() - .5) * w * .9; g.globalAlpha = press * (.35 + rnd() * .6); g.fillRect(a[0] + u[0] * t - u[1] * o - .5, a[1] + u[1] * t + u[0] * o - .5, .7 + rnd() * .8, .7 + rnd() * .8); }
      yield;
    }
    g.globalAlpha = 1;
  }

  /* ================================================================ drawing: a folded cloth, seen from its front edge
     The thick fold carries the words. Below it lies the loose end of the cloth with its woven border. */
  const hex = (h) => [1, 3, 5].map((c) => parseInt(h.slice(c, c + 2), 16)), wave = (x, s) => (bumps(x, s * 7.31) - .5) * 2;
  /* What they are woven with, thread by thread: i runs along the cloth, j down. The answer is the number of a colour:
     0 the dye, 1 paler, 2 deeper, 3 cream, 4 gold, 5 a little deeper. saw: how far a thread is from the middle of its repeat. */
  const saw = (i, n) => Math.abs(((i % n) + n) % n - n / 2);
  /* The cloth itself, very quiet, because words stand on it. up: here the thread that runs down lies on top. */
  const lattice = (i, j, n, m) => Math.abs(saw(i, n) / n - saw(j, m) / m), WEAVES = [
    (i, j, up) => (up ? (saw(i, 64) < 1.1 ? 1 : saw(i + 36, 64) < 1.6 ? 5 : 0) : saw(j, 26) < .6 ? 1 : 0),                                        // window check
    (i, j, up) => (up && (saw(i, 34) < 1.1 || saw(i + 6, 34) < 1.1) ? 1 : up && saw(i + 20, 34) < 2.1 ? 5 : 0),                                  // stripes
    (i, j) => { const r = saw(i + (Math.floor(j / 15) & 1) * 15, 30) + saw(j, 15); return r < 3.2 && r > .4 ? 1 : 0; },                            // small lozenges
    (i, j) => (lattice(i, j, 44, 26) < .024 ? 1 : lattice(i + 22, j, 44, 26) < .024 ? 5 : 0),                                                    // a net
    (i, j) => { const y = saw(i, 26) - ((j % 20) + 20) % 20; return Math.abs(y) < .9 || Math.abs(y - 4) < .9 ? 1 : 0; },                         // double zigzag
    (i, j) => { const row = Math.floor(j / 26), x = saw(i + (row & 1) * 26, 52), y = saw(j, 26), a = Math.max(x, y), b = Math.min(x, y); return a < 1.2 ? 4 : a > 1.6 && a < 10 && b < 4.6 - Math.abs(a - 5.6) * .72 ? 1 : 0; },      // the flower of the box
    (i, j, up) => (up ? (saw(i, 52) < 1.1 || saw(i + 5, 52) < 1.1 ? 1 : 0) : saw(j, 26) < .6 || saw(j + 4, 26) < .6 ? 1 : 0),                       // double check
  ];
  /* The borders of the loose ends. j counts from their upper edge; the pattern has the nine threads from 5 to 13, between two lines. */
  const lines = (c, draw) => (i, j) => (j < 3 || j > 14 ? 2 : j < 4 || j > 13 ? c : draw(i, j - 4)), BORDERS = [
    lines(4, (i, j) => (saw(i, 12) < (j - .4) * .72 ? 3 : 2)),                                                                                  // teeth
    lines(3, (i, j) => { const r = saw(i, 14) + Math.abs(j - 4.5); return r < 5.2 ? (r < 2 ? 3 : 4) : 2; }),                                      // lozenges
    lines(4, (i, j) => { const x = saw(i, 13), y = Math.abs(j - 4.5), a = Math.max(x, y), b = Math.min(x, y); return a < 1.2 ? 4 : a < 4.6 && (b < 1.1 || a - b < .8) ? 3 : 2; }),        // flowers
    lines(4, (i, j) => (Math.abs(saw(i, 18) - j) < 1.4 ? 3 : Math.abs(saw(i + 9, 18) - j) < 1.4 ? 4 : 2)),                                          // two threads that cross
    lines(3, (i, j) => (saw(i, 14) < (j - 1.4) * .82 ? 3 : saw(i + 7, 14) < (6.6 - j) * .82 ? 4 : 2)),                                              // teeth from both sides
    lines(3, (i, j) => { const r = saw(i, 22) + Math.abs(j - 4.5) * 1.35; return r < 7.4 ? (r < 2.4 ? 2 : r < 4.6 ? 3 : 4) : saw(i + 11, 22) + Math.abs(j - 4.5) < 1.8 ? 3 : 2; }),        // lozenges and dots
    lines(4, (i, j) => { const r = (((i + Math.abs(j - 4.5) * 1.1) % 11) + 11) % 11; return r < 3 ? 3 : r > 4.4 && r < 6 ? 4 : 2; }),                 // arrows
  ];
  function* folded({ w: W, h: H, i: n, dye, deep }) {
    const k = dots(), M = 6, w = Math.ceil(W + M * 2), h = Math.ceil(H + M * 2), rnd = seeded(11 + n * 13), low = Math.min(17 + n * 5 % 4, H * .3), T = 96, tones = new Float32Array(6 * T * 3), pale = [.14, .26, .26, .115, .2, .28, .17][n], under = matchMedia('(max-width: 699px)').matches;        // under: the words stand below the label, as css/awards.css has it
    const cw = Math.round(w * k), ch = Math.round(h * k), cv = document.createElement('canvas'), g = cv.getContext('2d'); cv.width = cw; cv.height = ch; const im = g.createImageData(cw, ch), px = im.data;
    /* Shade is a deeper dye, not black: so the colours stay clean. For each of the six colours one row of tones, from dark to bright. */
    [dye, dye.map((v) => mix(v, 255, pale)), deep, [250, 238, 214], [232, 174, 69], dye.map((v, q) => mix(v, deep[q], .32))].forEach((c, i) => {
      const thread = i > 1 && i < 5, half = c.map((v, q) => (thread ? mix(v, deep[q], .3) * .78 : mix(v, deep[q], .85))), dark = c.map((v, q) => mix(v, deep[q], thread ? .5 : 1) * .36);
      for (let j = 0; j < T; j++) for (let q = 0; q < 3; q++) { const l = j / T * 1.5; tones[(i * T + j) * 3 + q] = l < .62 ? mix(dark[q], half[q], soft((l - .22) / .4)) : l < 1 ? mix(half[q], c[q], (l - .62) / .38) : mix(c[q], 255, (l - 1) * .34); }
    });
    const uneven = () => { const a = new Float32Array(1024); let f = 0; for (let i = 0; i < 1024; i++) { f = f * .55 + (rnd() - .5) * .085; a[i] = 1 + f + (rnd() - .5) * .07 + (rnd() > .988 ? .08 : 0); } return a; }, warp = uneven(), weft = uneven(), pitch = k < 1.5 ? 2 : 1.15, end = W / 1.15;
    const near = (F, j, a, b) => (F[j] * (1 - a) + F[j + 1] * a) * (1 - b) + (F[j + w] * (1 - a) + F[j + w + 1] * a) * b;
    /* First the loose end, then the thick fold that lies on it. */
    for (const fold of [false, true]) {
      const y0 = fold ? 0 : H - low, y1 = fold ? H - low : H, s = 33 + n * 39 + (fold ? 0 : 6), left = fold ? 0 : [5, 1, 8, -2, 4, 7, 1][n], right = fold ? 0 : [3, 8, 0, 6, -2, 4, 7][n], round = fold ? 24 : 8, square = fold ? 2.9 : 2.6, thick = fold ? 12.5 : 6;
      const top = Math.max(0, Math.floor(y0 + M - 4)), rows = Math.min(h, Math.ceil(y1 + M + 5)) - top, N = w * rows, Z = new Float32Array(N), A = new Float32Array(N).fill(-2), V = new Float32Array(N), lit = new Float32Array(N), on = (q) => A[q] > -1.6;
      const above = new Float32Array(w), below = new Float32Array(w), plump = new Float32Array(w);
      for (let col = 0; col < w; col++) { // where it begins and ends, and how thick it is there
        const x = col + .5 - M, meet = 1.1 * wave(x / 120, 39 + n * 39) + .5 * wave(x / 31, 42 + n * 39);
        above[col] = y0 + (fold ? 1.3 * wave(x / 210, s) + .4 * wave(x / 47, s + 1) : meet - 1.5); below[col] = y1 + (fold ? meet : 1.1 * wave(x / 190, s + 2) + .3 * wave(x / 40, s + 4)); plump[col] = thick * (1 + .16 * wave(x / 150, s + 8));
      }
      for (let row = 0; row < rows; row++) { // how high the cloth stands at every place
        const y = row + top + .5 - M, a = left + 1.7 * wave(y / 23, s + 5), b = W - right + 1.7 * wave(y / 23, s + 6);
        for (let col = 0, q = row * w; col < w; col++, q++) {
          const x = col + .5 - M, t0 = above[col], half = (below[col] - t0) / 2, v = (y - t0) / half - 1, r = Math.min(round, half * 1.6), u = x < a + r ? (a + r - x) / r : x > b - r ? (x - b + r) / r : 0;
          const f = Math.abs(v) ** square + u ** 2.3, d = (1 - f ** (1 / 2.4)) * Math.min(half, r); V[q] = y - t0; if (d < -1.6) continue;
          const full = Math.max(0, 1 - f); A[q] = d;
          Z[q] = plump[col] * full ** (1 / 2.3) + (bumps(x / 96 + y / 70 + s, y / 34 + s) - .5) * (fold ? 1.5 : .5) * full + (bumps(x / 9 + s, y / 7) - .5) * .22;
        }
        yield;
      }
      /* Creases begin where the fold is pressed, lean to one side and run out in the cloth: a low ridge with a hollow beside it. Where the words stand they are weaker. */
      if (fold) for (let i = 0, count = Math.round(W / 78); i < count; i++) {
        const foot = rnd() < .7, x0 = (i + .15 + rnd() * .7) * W / count, lean = (rnd() < .5 ? -1 : 1) * (.35 + rnd() * 1.1), long = y1 * (.4 + rnd() * .5), wide = 4.2 + rnd() * 4, high = (.35 + rnd() * .62) * (foot ? 1 : .7) * (x0 < W * .62 ? .6 : 1), bend = (rnd() - .5) * 26;
        for (let l = 0; l < long; l++) {
          const row = Math.round((foot ? y1 - 2 - l : l + 2) + M) - top, t = l / long, mid = x0 + lean * l + bend * t * t, spread = wide * (1 + t * .9), up = high * (1 - t) ** 1.3;
          for (let col = Math.max(0, Math.floor(mid - spread * 2.6 + M)), to = Math.min(w - 1, Math.ceil(mid + spread * 3.8 + M)); col <= to; col++) { const q = row * w + col, e = (col + .5 - M - mid) / spread; if (A[q] > 0) Z[q] += up * (Math.exp(-e * e) - .55 * Math.exp(-((e - 1.5) ** 2))) * clamp(A[q] / 7); }
        }
        yield;
      }
      for (let row = 1; row < rows - 1; row++) { // light from the upper left. What lies above keeps it off.
        for (let col = 1, q = row * w + 1; col < w - 1; col++, q++) if (on(q)) {
          const c = Z[q], at = (m) => (on(m) ? Z[m] : c - 1.6), gx = clamp((at(q + 1) - at(q - 1)) / 2, -2, 2), gy = clamp((at(q + w) - at(q - w)) / 2, -2, 2), past = Math.max(0, V[q]);
          lit[q] = (.36 + 1.02 * Math.max(0, (gx * .458 + gy * .657 + .598) / Math.sqrt(gx * gx + gy * gy + 1))) * (fold ? 1 - (n ? .4 : 0) * Math.exp(-past / 10) : 1 - .6 * Math.exp(-past / 3));
        }
        yield;
      }
      for (let q = w + 1; q < N - w - 1; q++) if (!on(q)) { let l = 0, c = 0; for (const j of [-1, 1, -w, w, -w - 1, 1 - w, w - 1, w + 1]) if (on(q + j)) { l += lit[q + j]; c++; } if (c) lit[q] = l / c; }        // or the outline would turn dark
      yield;
      /* And every thread, one row of pixels at a time (a function of its own: inside a generator Safari takes twice as long). chart: the border on squared paper, as weavers have it. */
      const nib = 1 / (k * 1.15), long = Math.ceil(end) + 12, chart = fold || Uint8Array.from({ length: long * 30 }, (_, q) => BORDERS[n](q % long - 6, Math.floor(q / long) - 4));
      const threads = (Y) => {
        const fy = clamp((Y + .5) / k - .5 - top, 0, rows - 1.001), b = fy % 1, y = (Y + .5) / k - M, up = (fy | 0) * w;
        for (let X = 0, p = Y * cw * 4; X < cw; X++, p += 4) {
          const fx = clamp((X + .5) / k - .5, 0, w - 1.001), a = fx % 1, q = up + (fx | 0), cover = clamp(near(A, q, a, b) * k * .9 + .6); if (!cover) continue;
          const x = (X + .5) / k - M, z = fold ? y - H * .4 : near(V, q, a, b), i = Math.floor(x / pitch), j = Math.floor(z / pitch), over = (i + j) & 1, dx = x / pitch - i - .5, dy = z / pitch - j - .5, I = x / 1.15, J = z / 1.15;        // I and J: the same place in the drawing of the pattern
          const t = clamp(near(lit, q, a, b) * (1.03 - (over ? dx * dx : dy * dy) * .42) * (over ? warp[i & 1023] : weft[(j + 700) & 1023]) / 1.5 * T, 0, T - 1) | 0; let R = 0, G = 0, B = 0;
          if (fold) { const e = Math.floor(end - I) - 44, c = ((over && e >= 0 && e < 33 && e % 14 < 5 ? (under ? 5 : e % 14 < 3 ? 3 : 2) : WEAVES[n](Math.floor(I), Math.floor(J), over)) * T + t) * 3; R = tones[c]; G = tones[c + 1]; B = tones[c + 2]; }
          else for (let f = -.375; f < .5; f += .25) { // eight looks for each pixel, or the thin lines would break into steps
            const at = (Math.floor(J + f * nib) + 4) * long + 6, c = (chart[at + Math.floor(I - .25 * nib)] * T + t) * 3, d = (chart[at + Math.floor(I + .25 * nib)] * T + t) * 3; R += (tones[c] + tones[d]) / 8; G += (tones[c + 1] + tones[d + 1]) / 8; B += (tones[c + 2] + tones[d + 2]) / 8;
          }
          const was = px[p + 3] / 255 * (1 - cover), all = cover + was; px[p] = (R * cover + px[p] * was) / all; px[p + 1] = (G * cover + px[p + 1] * was) / all; px[p + 2] = (B * cover + px[p + 2] * was) / all; px[p + 3] = all * 255;
        }
      };
      // k is not a whole number when the page is zoomed (90 %) or on some tablets, but a row of pixels has to be
      for (let Y = Math.ceil(top * k); Y < (top + rows) * k; Y++) { threads(Y); if (!fold || !(Y & 3)) yield; }
    }
    g.putImageData(im, 0, 0); return cv;
  }

  /* ================================================================ pattern
     Everything below is measured with y = 0 at the seam between the pinned cloth and the cloth that scrolls: stars are above it, photographs below. */
  const heads = Array.from({ length: 5 }, () => { // the five stars, as elements
    const [el, patch, dent, hit] = ['star', 'patch', 'dent', 'hit'].map((n) => { const e = document.createElement(n === 'dent' ? 'canvas' : 'div'); e.className = `awards-${n}`; return e; });
    patch.append(dent); el.append(patch, hit); field.append(el);
    return { el, patch, dentEl: dent, hit, on: false, z: 1, zV: 0, puff: REST, puffV: 0, x: 0, xV: 0, y: 0, yV: 0, r: 0, rV: 0, dent: 0, dentV: 0, mx: 0, my: 0, over: false, down: false, hold: 0, bite: 0, wait: 0, stroke: 0 };
  });
  const prints = photos.map((el) => ({ el, tilt: 1, tiltV: 0, swing: 1, swingV: 0 }));
  const probe = document.createElement('i'); probe.style.cssText = 'position:absolute;left:0;top:0;width:0;visibility:hidden;pointer-events:none'; root.append(probe);
  const tall = (unitName) => { probe.style.height = `100${unitName}`; return probe.offsetHeight || innerHeight; };
  let P = null;

  /* Three ways to lay out five stars. The one that gives the largest stars wins. */
  function arrange(W, H) {
    const m = clamp(W * .036, 14, 72), v = Math.min(26, H * .05), high = 1.81, wide = 1.902, out = [];
    const row = Math.min((W - 2 * m) / (5 * wide + 4 * .34), (H - 2 * v) / (high + .24), 176), pair = Math.min((W - 2 * m) / (3 * wide + .7), (H - 2 * v) / (2 * high + .12), 150);
    let zig = 0; if (W / H < .85) for (let R = 150; R > 30; R -= 1) { const dx = Math.min(W - 2 * m - wide * R, 1.75 * R), dy = Math.min((H - 2 * v - high * R) / 4, 1.34 * R); if (dx > 0 && Math.hypot(dx, dy) > 1.84 * R && 2 * dy > 1.86 * R) { zig = R; break; } }
    const R = Math.max(row, pair * .97, zig), up = R * .0955;                            // a star's middle lies a little above the middle of its box
    if (R === row) {
      const p = Math.min((W - 2 * m - wide * R) / 4, 2.42 * R);
      [[.1, -.1], [-.12, .07], [.06, -.05], [-.1, .09], [.09, -.06]].forEach(([dy, turn], i) => out.push({ x: W / 2 + (i - 2) * p, y: H / 2 + up + dy * R, turn, enter: 6, leave: 4, way: 1 }));
    } else if (R === zig) {
      const dx = Math.min(W - 2 * m - wide * R, 1.75 * R), dy = Math.min((H - 2 * v - high * R) / 4, 1.34 * R), top = (H - 4 * dy) / 2 + up;
      [-.09, .1, -.05, .08, -.07].forEach((turn, i) => out.push(i % 2 ? { x: (W + dx) / 2, y: top + i * dy, turn, enter: 8, leave: 6, way: 1 } : { x: (W - dx) / 2, y: top + i * dy, turn, enter: i ? 2 : 8, leave: 4, way: i ? -1 : 1 }));
    } else {
      const p = Math.min((W - 2 * m - wide * R) / 2, 2.5 * R), dy = Math.min(H - 2 * v - high * R, 1.98 * R), top = (H - dy) / 2 + up;
      out.push({ x: W / 2 - p, y: top + R * .05, turn: -.09, enter: 6, leave: 4, way: 1 }, { x: W / 2, y: top - R * .05, turn: .07, enter: 6, leave: 4, way: 1 }, { x: W / 2 + p, y: top + R * .04, turn: -.05, enter: 6, leave: 4, way: 1 },
        { x: W / 2 + p / 2, y: top + dy, turn: .08, enter: 2, leave: 6, way: -1 }, { x: W / 2 - p / 2, y: top + dy, turn: -.06, enter: 2, leave: 6, way: -1 });
    }
    out.forEach((s) => { s.R = R; });
    return out;
  }

  /* Curves are rows of points. */
  const curve = (a, da, b, db, k = .4) => { const l = far(a, b) * k, n = Math.max(4, Math.ceil(far(a, b) / 6)); return Array.from({ length: n + 1 }, (_, i) => { const t = i / n, u = 1 - t, w = [u * u * u, 3 * u * u * t, 3 * u * t * t, t * t * t]; return [0, 1].map((c) => a[c] * w[0] + (a[c] + da[c] * l) * w[1] + (b[c] - db[c] * l) * w[2] + b[c] * w[3]); }); };
  /* From a to b with a lazy wave in it, the way nobody sews quite straight. */
  const wander = (a, b, da, db, sway) => { const base = curve(a, da, b, db, .36), n = base.length - 1; return base.map((p, i) => { const q = base[Math.min(n, i + 1)], o = base[Math.max(0, i - 1)], u = unit(o, q), t = i / n, s = Math.sin(t * TAU * Math.max(1, Math.round(far(a, b) / 300))) * sway * Math.sin(Math.PI * t); return [p[0] - u[1] * s, p[1] + u[0] * s]; }); };

  function pattern() {
    const W = root.clientWidth; if (!W) return;
    const calm = Site.calm, svh = tall('svh'), extra = calm ? 0 : Math.max(0, tall('lvh') - svh), tile = parseFloat(getComputedStyle(root).getPropertyValue('--tile')) || 180;
    const viewH = view.offsetHeight, up = Math.max(0, viewH - extra - svh), pin = calm ? 0 : Math.round(svh * 1.4 / tile) * tile;
    stage.style.height = calm ? '' : `${viewH + pin}px`; view.style.top = calm ? '' : `${-up}px`;
    const spots = arrange(field.offsetWidth, field.offsetHeight), size = clamp(spots[0].R / 118, .74, 1.34);
    const w = 4.2 * size, period = 18.5 * size, gap = 5.6 * size, hem = 10 * size, L = 74 * size, lag = L + 46 * size;
    const fieldX = field.offsetLeft, fieldY = field.offsetTop - viewH;

    /* ------------ the trail: legs of thread that lie on the cloth, and between them places where the needle passes below */
    const legs = [], stitches = [], groups = {}; let at = 0, way, len, mine;
    const group = (key, home, shade = 'sky') => (groups[key] ||= { key, home, shade, list: [] });
    const begin = (p) => { way = [p]; len = 0; mine = []; };
    const go = (p) => { len += far(way[way.length - 1], p); way.push(p); };
    const sew = (a, b, s0, s1, on) => mine.push({ a, b, s0, s1, on, seed: stitches.length * 7 + mine.length * 131 + 11, w });
    const point = (pts, s) => { for (let i = 1; i < pts.length; i++) { const l = far(pts[i - 1], pts[i]); if (s <= l || i === pts.length - 1) { const t = l ? s / l : 0; return [mix(pts[i - 1][0], pts[i][0], t), mix(pts[i - 1][1], pts[i][1], t)]; } s -= l; } };
    const hand = seeded(21);
    function running(pts, on) {
      let long = 0; for (let i = 1; i < pts.length; i++) long += far(pts[i - 1], pts[i]);
      const n = Math.max(1, Math.round(long / period)), cell = long / n;
      for (let i = 0; i < n; i++) {
        const s0 = i * cell + (i ? gap / 2 + (hand() - .5) * 1.6 * size : .5), s1 = (i + 1) * cell - gap / 2 + (hand() - .5) * 1.6 * size, off = () => (hand() - .5) * 1.1 * size, a = point(pts, s0), b = point(pts, s1);
        sew([a[0] + off(), a[1] + off()], [b[0] + off(), b[1] + off()], len + s0, len + s1, typeof on === 'function' ? on(Math.max(a[1], b[1]) + w * 3) : on);
      }
      pts.slice(1).forEach(go);
    }
    function close(under, extraLeg = {}) {
      const n = Math.max(2, Math.ceil(len / 3) + 1), X = new Float32Array(n), Y = new Float32Array(n); let i = 1, past = 0;
      for (let k = 0; k < n; k++) { const s = k / (n - 1) * len; while (i < way.length - 1 && past + far(way[i - 1], way[i]) < s) { past += far(way[i - 1], way[i]); i++; } const l = far(way[i - 1], way[i]) || 1, t = clamp((s - past) / l); X[k] = mix(way[i - 1][0], way[i][0], t); Y[k] = mix(way[i - 1][1], way[i][1], t); }
      mine.forEach((o) => { o.s0 += at; o.s1 += at; stitches.push(o); });
      legs.push({ s0: at, s1: at + len, n, step: len / (n - 1), X, Y, list: mine, ...extraLeg });
      at += len + under;
    }

    /* ------------ five stars */
    const sky = (n) => (y) => (y < 0 ? group('stage', 'view') : group(`way${n}`, 'rest'));       // one canvas for each way, so none of them gets large
    begin([-34, fieldY + spots[0].y + spots[0].R * (spots[0].enter === 6 ? .92 : -.12)]);
    let ahead = [1, 0];
    const sewn = spots.map((o, i) => {
      const R = o.R, rnd = seeded(31 + i * 17), edge = corners(R, o.turn, rnd, .018), line = inset(edge, hem), cx = fieldX + o.x, cy = fieldY + o.y, abs = (p) => [cx + p[0], cy + p[1]], holes = [], sides = []; let from = 0;
      // Stitches are shared out evenly along each side, so there is always a hole at the corner.
      for (let k = 0; k < 10; k++) {
        const a = line[k], b = line[(k + 1) % 10], l = far(a, b), n = Math.max(2, Math.round(l / period)), cell = l / n, u = unit(a, b), list = [];
        for (let j = 0; j < n; j++) { const g = () => gap / 2 + (rnd() - .5) * 1.5 * size, s0 = j * cell + g(), s1 = (j + 1) * cell - g(), p = (s, off) => [a[0] + u[0] * s - u[1] * off, a[1] + u[1] * s + u[0] * off]; holes.push(from + j * cell); list.push({ s0, s1, a: p(s0, (rnd() - .5) * 1.1 * size), b: p(s1, (rnd() - .5) * 1.1 * size) }); }
        sides.push({ l, list }); from += l;
      }
      const start = abs(line[o.enter]), out = unit([0, 0], line[o.enter]), first = way.length === 1 && !legs.length;
      const arrive = first ? [.94, -.34] : unit([0, 0], [-out[0] * .6 + (start[0] - way[0][0]) / far(way[0], start), -out[1] * .6 + (start[1] - way[0][1]) / far(way[0], start)]);
      running(curve(way[0], ahead, start, arrive, first ? .5 : .42), group('stage', 'view'));
      const on = group(`star${i}`, heads[i]);
      for (let k = 0; k < 10; k++) {
        const side = o.way > 0 ? (o.enter + k) % 10 : (o.enter - 1 - k + 20) % 10, { l, list } = sides[side], back = o.way < 0, base = len;
        (back ? list.slice().reverse() : list).forEach((q) => { if (back) sew(abs(q.b), abs(q.a), base + l - q.s1, base + l - q.s0, on); else sew(abs(q.a), abs(q.b), base + q.s0, base + q.s1, on); });
        go(abs(line[back ? side : (side + 1) % 10]));
      }
      const closed = at + mine[mine.length - 1].s1; close(lag + 26 * size, { side: -o.way });      // the loose thread lies outside the star
      const next = abs(line[o.leave]); ahead = unit([0, 0], [line[o.leave][0], line[o.leave][1] * (o.leave === 4 || o.leave === 6 ? .8 : 1)]); begin(next);
      return { i, R, turn: o.turn, cx, cy, edge, line, holes, hem, piece: PIECES[i], closed, x: o.x, y: o.y };
    });

    /* ------------ two photographs, held by three slanting stitches at each corner */
    const narrow = W < 900, reach = [13, 26, 39].map((c) => c * clamp(size, .8, 1.15)), over = 6.5 * clamp(size, .85, 1.2), held = [];
    photos.forEach((el, i) => {
      const wide = el.offsetWidth, high = el.offsetHeight, mx = el.offsetLeft + wide / 2, my = el.offsetTop + high / 2, base = (parseFloat(el.style.getPropertyValue('--turn')) || 0) * Math.PI / 180, c = Math.cos(base), s = Math.sin(base);
      const spot = (x, y) => [mx + x * c - y * s, my + x * s + y * c], hx = wide / 2, hy = high / 2, order = narrow ? [[-1, -1], [1, -1], [1, 1], [-1, 1]] : [[1, -1], [-1, -1], [1, 1], [-1, 1]], times = [], starts = [];
      order.forEach(([sx, sy], n) => {
        const last = n === 3, on = group(`corner${i}${n}`, 'rest', 'photo'), jig = () => (hand() - .5) * 2.4 * size;
        // one hole beyond the upper or lower edge, one beyond the side
        const flat = (k) => spot(sx * (hx - reach[k] + jig()), sy * (hy + over)), side = (k) => spot(sx * (hx + over), sy * (hy - reach[k] + jig()));
        (last ? [2, 1, 0] : [0, 1, 2]).forEach((k, turn) => {
          const pair = turn % 2 ? [side(k), flat(k)] : [flat(k), side(k)];
          if (n === 0 && turn === 0) { const a = way[0], d = unit(a, pair[0]); running(wander(a, pair[0], [ahead[0] * .7, .7], narrow && i ? [.1, 1] : [d[0] * .5 - sx * .12, .86], (narrow ? 5 : 15) * size), sky(i)); close(L + 8, narrow && i ? { side: -1 } : {}); }
          begin(pair[0]); go(pair[1]); sew(pair[0], pair[1], 0, len, on); if (turn === 0) { starts.push(at); times.push(at + len * .5); }
          const end = turn === 2; close(end ? lag + 20 * size : L + 8, { tack: true, print: i }); if (end && last) begin(pair[1]);
        });
      });
      ahead = narrow ? [.35, 1] : i ? [-.5, .9] : [-.9, .5];                            // on phones into the margin beside the words, not over the edge of the window
      held.push({ mx, my, wide, high, base, pivot: order[0], times, starts });
    });

    /* ------------ and down to the seam, where the needle stays */
    const y = seam.offsetTop, left = seam.offsetLeft, right = left + seam.offsetWidth, a = way[0], bend = [left + (narrow ? 12 : 26) * size, y - 40 * size];   // on phones it stays in the margin beside the words
    running([...wander(a, bend, ahead, [-.1, 1], (narrow ? 4 : 12) * size), ...curve(bend, [-.05, 1], [left + 96 * size, y], [1, 0], .5).slice(1), [right - 6, y]], sky(photos.length));
    close(0);

    /* ------------ canvases: one small one for each group of stitches */
    $$('.awards-thread').forEach((el) => el.remove());
    Object.values(groups).forEach((G) => {
      G.list = stitches.filter((o) => o.on === G); const m = 14 * size;
      if (typeof G.home === 'object') { const S = sewn[G.home === heads[0] ? 0 : heads.indexOf(G.home)], n = Math.ceil(S.R * 2.12 + 14); Object.assign(G, sheet(G.home.el, 'awards-thread', n, n)); G.x = S.cx - n / 2; G.y = S.cy - n / 2; G.el.style.left = G.el.style.top = `${-n / 2}px`; return; }
      const xs = G.list.flatMap((o) => [o.a[0], o.b[0]]), ys = G.list.flatMap((o) => [o.a[1], o.b[1]]); if (!xs.length) return;
      G.x = Math.floor(Math.max(0, Math.min(...xs) - m)); G.y = Math.floor(Math.min(...ys) - m);
      Object.assign(G, sheet(G.home === 'view' ? view : rest, 'awards-thread', Math.min(W, Math.ceil(Math.max(...xs) + m)) - G.x, Math.ceil(Math.max(...ys) + m) - G.y), { x: G.x, y: G.y });
      G.el.style.left = `${G.x}px`; G.el.style.top = `${G.y + (G.home === 'view' ? viewH : 0)}px`;
    });
    if (!steel || steel.L !== L) forge(L, 4.4 * size);

    P = { W, calm, svh, viewH, up, pin, legs, stitches, groups: Object.values(groups).filter((G) => G.g), stars: sewn, held, size, w, L, lag, end: legs[legs.length - 1].s1, top: 0, Q: [], S: [] };
    sewn.forEach((S, i) => { const h = heads[i]; Object.assign(h, { cx: S.cx, cy: S.cy, R: S.R, plan: S, group: groups[`star${i}`] }); h.el.style.left = `${S.x}px`; h.el.style.top = `${S.y}px`; Object.assign(h.hit.style, { left: `${-S.R}px`, top: `${-S.R}px`, width: `${S.R * 2}px`, height: `${S.R * 2}px`, clipPath: outline(S, S.R) }); h.dentEl.width = h.dentEl.height = Math.ceil(S.R * .96 * dots()); h.dentEl.style.width = h.dentEl.style.height = `${h.dentEl.width / dots()}px`; h.hole = ''; dress(h); });
    held.forEach((o, i) => Object.assign(prints[i], o));
    pace(); measure();
  }
  const measure = () => { if (P) P.top = root.getBoundingClientRect().top + window.scrollY; };

  /* ================================================================ pace
     One list of scroll positions, one of thread lengths. The needle is as slow as it can be while its place stays on the screen. */
  const legAt = (s) => { let i = P.legs.length - 1; while (i && P.legs[i].s0 > s) i--; return i; };
  const spotOn = (leg, s) => { const f = clamp((s - leg.s0) / leg.step, 0, leg.n - 1.001), i = f | 0; return [mix(leg.X[i], leg.X[i + 1], f - i), mix(leg.Y[i], leg.Y[i + 1], f - i)]; };
  function pace() {
    const marks = [], { legs, svh, viewH, up, pin } = P, cut = legs[4].s1 + P.lag + 4;     // cut: the fifth star is closed, the pinned part is over
    legs.forEach((leg) => { for (let s = leg.s0; s < leg.s1; s += 14) marks.push([s, spotOn(leg, s)[1]]); marks.push([leg.s1, leg.Y[leg.n - 1]]); });
    const first = marks.filter((m) => m[0] <= cut), then = marks.filter((m) => m[0] > cut); first.push([cut, first[first.length - 1][1]]);
    const run = (list, q, k, floor, roof) => { const out = []; let s = list[0][0], ok = true; list.forEach(([at, y]) => { q = Math.max(q + (at - s) * k, floor(y)); s = at; if (roof && q > roof(y)) ok = false; out.push([q, at]); }); return { out, q, ok }; };
    const search = (test, lo, hi) => { for (let i = 0; i < 26; i++) { const k = (lo + hi) / 2; if (test(k)) lo = k; else hi = k; } return lo; };
    const inView = (y) => Math.min(up, y + viewH - svh * .92), k1 = search((k) => run(first, inView(first[0][1]), k, inView).q < up + pin, 0, 6), a = run(first, inView(first[0][1]), k1, inView);
    const deep = viewH + pin, low = (y) => deep + y - svh * .86, high = (y) => deep + y - svh * .3, from = [[cut, first[first.length - 1][1]], ...then];
    const k2 = search((k) => run(from, up + pin, k, low, high).ok, .16, .8), b = run(from, up + pin, k2, low);
    P.Q = []; P.S = []; a.out.concat(b.out).forEach(([q, s]) => { P.Q.push(q); P.S.push(s); });
  }
  function aim(q) { // the length of thread that belongs to this place of the page
    const { Q, S } = P, n = Q.length - 1; if (q <= Q[0]) return S[0]; if (q >= Q[n]) return S[n];
    let lo = 0, hi = n; while (hi - lo > 1) { const m = (lo + hi) >> 1; if (Q[m] <= q) lo = m; else hi = m; }
    return mix(S[lo], S[hi], (q - Q[lo]) / (Q[hi] - Q[lo] || 1));
  }

  /* ================================================================ sewing */
  const now = { s: 0, v: 0, front: 0, done: 0, ang: 0 };
  const live = {}; let awake = false, seen = false, last = 0, still = false;

  /* ------------ finished stitches stay on their canvas until they are unpicked */
  const enter = (G) => { G.g.setTransform(G.k, 0, 0, G.k, -G.x * G.k, -G.y * G.k); return G.g; };
  const put = (o) => stitch(enter(o.on), o.a, o.b, o.w, o.seed, SHADE[o.on.shade]);
  function redraw(G) { G.g.setTransform(1, 0, 0, 1, 0, 0); G.g.clearRect(0, 0, G.el.width, G.el.height); G.list.forEach((o) => { if (o.s1 <= now.front) put(o); }); }
  function unpick(o) { // clears one stitch, and mends the corners of its neighbours
    const g = enter(o.on), m = o.w * 2.6, x = Math.min(o.a[0], o.b[0]) - m, y = Math.min(o.a[1], o.b[1]) - m, X = Math.max(o.a[0], o.b[0]) + m, Y = Math.max(o.a[1], o.b[1]) + m;
    g.save(); g.beginPath(); g.rect(x, y, X - x, Y - y); g.clip(); g.clearRect(x, y, X - x, Y - y);
    o.on.list.forEach((p) => { if (p !== o && p.s1 <= now.front && Math.max(p.a[0], p.b[0]) + m > x && Math.min(p.a[0], p.b[0]) - m < X && Math.max(p.a[1], p.b[1]) + m > y && Math.min(p.a[1], p.b[1]) - m < Y) put(p); });
    g.restore();
  }
  const ground = (h, shade) => { h.group.shade = shade; redraw(h.group); };                // the dents beside a stitch take the colour of what it lies on
  function pull() {
    const { stitches, stars } = P; now.front = now.s - P.lag;
    while (now.done < stitches.length && stitches[now.done].s1 <= now.front) put(stitches[now.done++]);
    const back = []; while (now.done && stitches[now.done - 1].s1 > now.front) back.push(stitches[--now.done]);
    if (back.length > 8) new Set(back.map((o) => o.on)).forEach(redraw); else back.forEach(unpick);
    stars.forEach((S, i) => {
      const h = heads[i], on = now.front >= S.closed - .5; if (on === h.on) return;
      h.on = on; if (!on) ground(h, 'sky'); else if (h.made !== h.key) rush();
      if (i === 4) heads.forEach((o, k) => { o.wait = on ? .62 + k * .12 : 0; });             // the second time: a hand strokes along all five
    });
  }

  /* ------------ tailoring is slow work, so it is done in slices of a few milliseconds, begun in idle moments long before the stars are needed.
     A star that is wanted before its cloth is ready keeps its outline and gets the cloth a moment later. Nothing waits for it. */
  const SLICE = 5; let job = null, booking = null, begun = false, close = false;
  const place = (el, wide) => { el.size = wide; el.style.width = `${wide}px`; el.style.left = el.style.top = `${-wide / 2}px`; return el; };
  function* mark(h) { // first the chalk line and the soft shadow, they are small
    const S = h.plan, k = dots(), size = Math.ceil(S.R * 2.12 + 14), wide = size + 44, line = document.createElement('canvas'), c = line.getContext('2d'), cast = document.createElement('canvas'), g = cast.getContext('2d');
    line.width = line.height = size * k; c.scale(k, k); c.translate(size / 2, size / 2); yield* chalk(c, S.line, 1.7 * P.size, 5 + S.i); if (still) line.style.display = 'none';
    cast.width = cast.height = wide; g.shadowColor = 'rgba(16,58,98,1)'; g.shadowBlur = 9; g.shadowOffsetX = 4000; g.translate(wide / 2 - 4000, wide / 2); g.beginPath(); rounded(S.edge, S.R * .1).forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); g.fill();
    cast.style.opacity = 0;
    h.line?.remove(); h.cast?.remove(); h.line = place(line, size); h.cast = place(cast, wide); h.el.prepend(line, cast); h.marked = h.key; show(h);
  }
  function* cloth(h) { // then the cloth
    const S = h.plan, { size, pictures } = yield* padded(S), first = !h.full;
    h.flat?.remove(); h.full?.remove(); [h.flat, h.full] = pictures; pictures.forEach((c) => place(c, size)); h.patch.prepend(h.flat, h.full); h.patch.style.clipPath = outline(S, 0); h.made = h.key; h.madeR = S.R; h.hole = '';
    if (first && h.on && (still || !seen)) { h.z = 0; h.bite = 1; ground(h, 'cloth'); }
    h.rest = false; show(h); wake();
  }
  function dress(h) { // what this star has to look like now. Until that is cut, the old cloth is stretched to fit.
    const S = h.plan; h.key = `${S.R.toFixed(1)} ${dots()} ${S.turn}`;
    if (h.made && h.made !== h.key) [h.flat, h.full, h.line, h.cast].forEach((c) => { const wide = c.size * S.R / h.madeR; c.style.width = `${wide}px`; c.style.left = c.style.top = `${-wide / 2}px`; });
    rush();
  }
  /* The cloths of the pile are folded in the same quiet moments, each one as wide and as high as its words need. */
  const pile = $('.awards-articles'), bales = [...pile.children].map((el, i) => { const css = getComputedStyle(el), dye = (name) => hex(css.getPropertyValue(name).trim()); return { el, i, link: el.querySelector('a'), dye: dye('--dye'), deep: dye('--dye-deep'), key: '', made: '' }; });
  let near = false;
  function* fold(o) { const { key } = o, cv = yield* folded(o); o.cv?.remove(); o.cv = cv; o.link.prepend(cv); o.made = key; o.el.classList.add('is-folded'); drape(o); }
  const drape = (o) => { if (o.cv) Object.assign(o.cv.style, { left: '-6px', top: '-6px', width: `${Math.ceil(o.w + 12)}px`, height: `${Math.ceil(o.h + 12)}px` }); };        // until it is folded again, the old one is stretched
  function sizeUp() { bales.forEach((o) => { o.w = o.link.offsetWidth; o.h = o.link.offsetHeight; o.key = o.w ? `${o.w} ${o.h} ${dots()}` : ''; if (o.key !== o.made) drape(o); }); rush(); }
  function next() {
    const h = heads.find((o) => o.key && o.marked !== o.key), o = heads.find((q) => q.on && q.made !== q.key) || heads.find((q) => q.key && q.made !== q.key), c = bales.reduce((a, q) => (q.made !== q.key ? q : a), null);        // the lowest first
    if (c && (near || !(h || o))) return { h: c, key: c.key, steps: fold(c) };
    if (h) return { h, key: h.key, steps: mark(h) }; return o ? { h: o, key: o.key, steps: cloth(o) } : null;
  }
  /* The compress beside them wears the colour that is chosen in the section of the seven days: today's, or the visitor's own. */
  const guest = $('.awards-guest'), dressUp = () => { const pick = document.querySelector('.day-pick:checked'), img = guest.firstElementChild, src = pick && pick.parentElement.querySelector('img')?.getAttribute('src'); if (src && img.getAttribute('src') !== src) img.setAttribute('src', src); };
  dressUp(); document.querySelector('.days')?.addEventListener('change', dressUp);
  const wanted = () => (seen && heads.some((h) => h.on && h.made !== h.key)) || (near && bales.some((o) => o.made !== o.key));
  function slice(ms) {
    const end = performance.now() + ms;
    do { if (job && job.key !== job.h.key) job = null; if (!(job ||= next())) return; if (job.steps.next().done) job = null; } while (performance.now() < end);
  }
  function book() {
    if (booking || !begun || !(job || next())) return;
    const go = (idle) => { booking = null; slice(idle && !idle.didTimeout ? clamp(idle.timeRemaining() - .5, 1, SLICE) : SLICE); book(); };
    if (window.requestIdleCallback && !wanted()) { const id = requestIdleCallback(go, close ? { timeout: 90 } : undefined); booking = () => cancelIdleCallback(id); }
    else { const id = setTimeout(go, wanted() ? 0 : close ? 16 : 40); booking = () => clearTimeout(id); }
  }
  function rush() { booking?.(); booking = null; book(); }                               // things have changed, ask again
  /* The hollow a finger makes: there the padding is pressed out, so the flat cloth shows. Its near wall turns away from the light, its far wall towards it.
     It is painted here because Safari leaves out the blending when CSS is asked to do it. */
  function hollow(h) {
    const at = `${h.mx.toFixed(1)} ${h.my.toFixed(1)}`; if (at === h.hole) return; h.hole = at;
    const el = h.dentEl, g = el.getContext('2d'), k = dots(), d = el.width, r = d / 2, wide = h.flat.width * h.R / h.madeR;
    const pool = (how, x, y, size, ...stops) => { const q = g.createRadialGradient(d * x, d * y, 0, d * x, d * y, d * size); stops.forEach(([t, c]) => q.addColorStop(t, c)); g.globalCompositeOperation = how; g.fillStyle = q; g.fillRect(0, 0, d, d); };
    g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, d, d); g.drawImage(h.flat, r - wide / 2 - h.mx * k, r - wide / 2 - h.my * k, wide, wide);
    pool('overlay', .41, .38, .35, [0, 'rgba(0,0,0,.78)'], [.42, 'rgba(0,0,0,.44)'], [1, 'rgba(0,0,0,0)']);
    pool('overlay', .62, .66, .34, [0, 'rgba(255,255,255,.7)'], [.46, 'rgba(255,255,255,.36)'], [1, 'rgba(255,255,255,0)']);
    pool('destination-in', .5, .5, .5, [0, '#000'], [.45, 'rgba(0,0,0,.92)'], [1, 'rgba(0,0,0,0)']);
    el.style.transform = `translate(${(h.mx - r / k).toFixed(1)}px, ${(h.my - r / k).toFixed(1)}px)`;
  }
  function show(h) {
    h.el.style.transform = `translate(${h.x.toFixed(2)}px, ${h.y.toFixed(2)}px) rotate(${h.r.toFixed(4)}rad) scale(${(1 + (h.puff - REST) * .085).toFixed(4)})`;
    if (!h.full || !h.cast) return;
    const z = h.z, seenNow = soft((1 - z) * 3), down = h.on && !z;
    // In the air the cloth covers the thread. When it touches down, the stitches bite into it.
    h.patch.style.zIndex = down ? 0 : 1; h.group.el.style.opacity = down ? h.bite.toFixed(3) : 1;
    h.patch.style.opacity = seenNow.toFixed(3); h.patch.style.transform = `translate(${(-6 * z).toFixed(2)}px, ${(-34 * z).toFixed(2)}px) rotate(${(-.17 * z).toFixed(4)}rad) scale(${(1 + .26 * z).toFixed(4)})`;
    h.full.style.opacity = clamp(h.puff, 0, 1).toFixed(3);
    const deep = clamp(h.dent); if (deep > .004) hollow(h); h.dentEl.style.opacity = deep > .004 ? deep.toFixed(3) : 0;
    h.cast.style.opacity = (seenNow * (.6 - .4 * z)).toFixed(3); h.cast.style.transform = `translate(${(2.4 + 13 * z).toFixed(2)}px, ${(4.2 + 24 * z).toFixed(2)}px) rotate(${(-.17 * z).toFixed(4)}rad) scale(${(1 + .1 * z).toFixed(4)})`;
  }

  /* ------------ springs */
  const spring = (o, key, to, stiff, drag, dt) => { const v = `${key}V`; o[v] += ((to - o[key]) * stiff - o[v] * drag) * dt; o[key] += o[v] * dt; };
  function life(span) {
    const n = Math.max(1, Math.ceil(span * 240)), dt = span / n; let moving = false;
    for (const h of heads) {
      if (h.wait > 0 && (h.wait -= span) <= 0 && h.on && !h.over) h.stroke = .001;
      if (h.hold > 0 && (h.hold -= span) <= 0 && !h.over) release(h);
      if (h.stroke) { const x = h.mx; h.mx = (h.stroke * 2 - 1) * h.R * .7; h.my = (.02 - .2 * Math.sin(h.stroke * Math.PI)) * h.R; if (h.stroke > .01) h.xV += (h.mx - x) * .9; if ((h.stroke += span / .34) >= 1 || !h.on) { h.stroke = 0; h.puffV += 6; } }
      for (let i = 0; i < n; i++) {
        // The piece is laid down, pressed flat, and let go.
        const lay = h.on && h.full; spring(h, 'z', lay ? 0 : 1, lay ? 190 : 300, lay ? 16.5 : 32, dt);
        if (h.on && h.z < 0) { h.puffV += h.zV * 2.1; h.z = h.zV = h.bite = 0; ground(h, 'cloth'); }
        if (h.on && !h.z) h.bite += (1 - h.bite) * dt * 22;
        const pressed = h.on && (h.over || h.hold > 0 || h.stroke); spring(h, 'dent', pressed ? (h.down ? 1 : .72) : 0, pressed ? 560 : 330, pressed ? 34 : 17, dt);
        spring(h, 'puff', REST + (pressed ? .16 : 0), 330, 11.5, dt);                    // what is pushed away here swells up there
        if (h.puff < .02) { h.puff = .02; h.puffV = Math.max(0, h.puffV); }              // cloth cannot be flatter than flat
        spring(h, 'x', 0, 300, 15, dt); spring(h, 'y', 0, 300, 15, dt); spring(h, 'r', 0, 260, 13, dt);
      }
      const rest0 = !(h.on && (h.over || h.hold > 0)) && Math.abs(h.dent) < .003 && Math.abs(h.dentV) < .03 && Math.abs(h.z - (h.on && h.full ? 0 : 1)) < .002 && Math.abs(h.zV) < .02 && Math.abs(h.puff - REST) < .003 && Math.abs(h.puffV) < .03 && Math.abs(h.x) + Math.abs(h.y) < .03 && Math.abs(h.xV) + Math.abs(h.yV) < .4 && Math.abs(h.r) < .0004 && Math.abs(h.rV) < .004 && h.wait <= 0 && !h.stroke;
      if (rest0) { if (!h.rest) { Object.assign(h, { z: h.on && h.full ? 0 : 1, zV: 0, puff: REST, puffV: 0, x: 0, xV: 0, y: 0, yV: 0, r: 0, rV: 0, dent: 0, dentV: 0, bite: 1, rest: true }); show(h); } }
      else { h.rest = false; moving = true; show(h); }
    }
    /* A photograph hangs from its first corner until the second is sewn, and stands off the cloth until its foot is held. */
    for (const p of prints) {
      if (!p.times) continue;
      const swing = now.s > p.starts[1] + 5 ? 0 : 1, tilt = 1 - (now.front > p.times[1] ? .2 : 0) - (now.s > p.starts[2] + 5 ? .45 : 0) - (now.s > p.starts[3] + 5 ? .35 : 0);
      for (let i = 0; i < n; i++) { spring(p, 'swing', swing, 130, 13, dt); spring(p, 'tilt', tilt, 170, 15, dt); }
      const rest0 = Math.abs(p.swing - swing) < .001 && Math.abs(p.swingV) < .01 && Math.abs(p.tilt - tilt) < .001 && Math.abs(p.tiltV) < .01;
      if (rest0) { if (!p.rest) { Object.assign(p, { swing, swingV: 0, tilt, tiltV: 0, rest: true }); hang(p); } } else { p.rest = false; moving = true; hang(p); }
    }
    return moving;
  }
  /* A hand brushes over a finished star: it leaves a hollow where it is, tugs the cloth along, and lets it swell again behind it.
     Even the quickest touch is held for a moment, or nobody would see it. */
  const release = (h) => { if (h.on) h.puffV += 4.4 * h.dent; h.down = false; };
  function brush(h) {
    const place = (e) => [e.offsetX - h.R, e.offsetY - h.R], leave = () => { if (!h.over) return; h.over = false; if (h.hold <= 0) release(h); wake(); };
    h.hit.addEventListener('pointerenter', (e) => { [h.mx, h.my] = place(e); h.over = true; h.hold = .1; wake(); });
    h.hit.addEventListener('pointermove', (e) => {
      const [x, y] = place(e), dx = clamp(x - h.mx, -24, 24), dy = clamp(y - h.my, -24, 24); h.mx = x; h.my = y; if (!h.over || !h.on) return;
      h.xV += dx * .9; h.yV += dy * .9; h.rV += (x * dy - y * dx) / (h.R * h.R) * 1.7; wake();
    });
    h.hit.addEventListener('pointerdown', (e) => {
      [h.mx, h.my] = place(e); h.over = h.down = true; h.hold = .16; wake();
      if (h.hit.hasPointerCapture(e.pointerId)) h.hit.releasePointerCapture(e.pointerId);   // a finger can go on to the next star, like a mouse
    });
    h.hit.addEventListener('pointerup', (e) => { if (e.pointerType === 'touch') leave(); else { h.down = false; if (h.on) h.puffV += 3; wake(); } });
    h.hit.addEventListener('pointercancel', leave); h.hit.addEventListener('pointerleave', leave);
  }
  function hang(p) {
    const [sx, sy] = p.pivot, x = sx * p.wide / 2, y = sy * p.high / 2, c = Math.cos(p.base), s = Math.sin(p.base), swing = -sx * 2.7 * p.swing, tilt = Math.max(0, p.tilt);
    p.el.style.transform = Math.abs(p.swing) + tilt < .001 ? '' : `perspective(1700px) translate(${(x * c - y * s).toFixed(2)}px, ${(x * s + y * c).toFixed(2)}px) rotate(${p.base.toFixed(5)}rad) rotateX(${(7.5 * p.tilt).toFixed(3)}deg) rotate(${swing.toFixed(3)}deg) translate(${-x}px, ${-y}px)`;
    const cast = p.cast ||= (() => { const el = document.createElement('i'); el.className = 'awards-cast'; el.setAttribute('aria-hidden', 'true'); rest.prepend(el); return el; })();
    Object.assign(cast.style, { left: `${p.mx - p.wide / 2}px`, top: `${p.my - p.high / 2}px`, width: `${p.wide}px`, height: `${p.high}px`, opacity: (.2 + .34 * tilt).toFixed(3), transform: `translate(${(2 + 9 * tilt).toFixed(2)}px, ${(3 + 30 * tilt).toFixed(2)}px) rotate(${(p.base + swing * Math.PI / 180).toFixed(5)}rad)` });
  }

  /* ------------ loose thread: a row of points that keep their distance, swing, and come to rest in a soft bow */
  const cord = (n) => ({ n, x: new Float64Array(n), y: new Float64Array(n), px: new Float64Array(n), py: new Float64Array(n), gx: new Float64Array(n), gy: new Float64Array(n), len: 0, A: null, B: null, speed: 0 });
  /* The bow: it leaves both ends the way the thread is held there, and leans out to one side until its whole length is used. */
  const BOW = 28, bowX = new Float64Array(BOW + 1), bowY = new Float64Array(BOW + 1);
  function bow(r, A, dA, B, dB, len, side) {
    const v = dB || [0, 0], d = far(A, B), c = unit([0, 0], [B[0] - A[0] + v[0] * 8, B[1] - A[1] + v[1] * 8]), u = dA || c, w = dB || c, nx = -c[1] * side, ny = c[0] * side, reach = Math.min(d * .42 + 5, len * .45);
    const run = (h, b) => {
      const wide = b * .5, x1 = A[0] + u[0] * h + nx * b - c[0] * wide, y1 = A[1] + u[1] * h + ny * b - c[1] * wide, x2 = B[0] - w[0] * h + nx * b + c[0] * wide, y2 = B[1] - w[1] * h + ny * b + c[1] * wide; let l = 0;
      for (let i = 0; i <= BOW; i++) { const t = i / BOW, q = 1 - t, a = q * q * q, e = 3 * q * q * t, f = 3 * q * t * t, g = t * t * t; bowX[i] = a * A[0] + e * x1 + f * x2 + g * B[0]; bowY[i] = a * A[1] + e * y1 + f * y2 + g * B[1]; if (i) l += Math.hypot(bowX[i] - bowX[i - 1], bowY[i] - bowY[i - 1]); }
      return l;
    };
    let lo = 0, hi = 1; const long = run(reach, 0) > len;
    if (!long) hi = len; for (let i = 0; i < 11; i++) { const m = (lo + hi) / 2; if ((long ? run(reach * m, 0) : run(reach, m)) > len) hi = m; else lo = m; }
    const all = long ? run(reach * lo, 0) : run(reach, lo);
    for (let i = 0, k = 1, past = 0, l = Math.hypot(bowX[1] - bowX[0], bowY[1] - bowY[0]); i < r.n; i++) { const s = i / (r.n - 1) * all; while (k < BOW && past + l < s) { past += l; k++; l = Math.hypot(bowX[k] - bowX[k - 1], bowY[k] - bowY[k - 1]); } const t = l ? clamp((s - past) / l) : 0; r.gx[i] = mix(bowX[k - 1], bowX[k], t); r.gy[i] = mix(bowY[k - 1], bowY[k], t); }
  }
  /* The short end behind the eye only droops. */
  function droop(r, A, dir, len) { for (let i = 0; i < r.n; i++) { const t = i / (r.n - 1); r.gx[i] = A[0] + len * dir[0] * t * (1 - .12 * t); r.gy[i] = A[1] + len * (dir[1] * t * (1 - .12 * t) + .3 * t * t); } }
  function lay(r, A, B, len) { r.x.set(r.gx); r.px.set(r.gx); r.y.set(r.gy); r.py.set(r.gy); r.A = A; r.B = B || [r.gx[r.n - 1], r.gy[r.n - 1]]; r.len = len; r.speed = 0; }
  function trail(r, span, len, A, B) {
    const n = r.n, { x, y, px, py, gx, gy } = r, steps = clamp(Math.round(span * 120), 1, 6), dt = 1 / 120, drag = Math.exp(-dt * 13), pullIn = 250 * dt * dt, oldA = r.A, oldB = r.B, oldLen = r.len, end = B ? n - 1 : n; let fast = 0;            // an end that is held does not swing
    for (let q = 1; q <= steps; q++) {
      const t = q / steps, ax = mix(oldA[0], A[0], t), ay = mix(oldA[1], A[1], t), bx = B && mix(oldB[0], B[0], t), by = B && mix(oldB[1], B[1], t), seg = mix(oldLen, len, t) / (n - 1), stiff = seg * 1.95;
      for (let i = 1; i < end; i++) { const vx = clamp((x[i] - px[i]) * drag, -26, 26), vy = clamp((y[i] - py[i]) * drag, -26, 26); px[i] = x[i]; py[i] = y[i]; x[i] += vx + (gx[i] - x[i]) * pullIn; y[i] += vy + (gy[i] - y[i]) * pullIn; }
      for (let k = 0; k < 9; k++) {
        x[0] = ax; y[0] = ay; if (B) { x[n - 1] = bx; y[n - 1] = by; }
        for (let i = 0; i < n - 1; i++) { const dx = x[i + 1] - x[i], dy = y[i + 1] - y[i], d = Math.hypot(dx, dy) || 1e-3, f = (d - seg) / d * .5; if (i) { x[i] += dx * f; y[i] += dy * f; } if (i + 1 < end) { x[i + 1] -= dx * f; y[i + 1] -= dy * f; } }
        for (let i = 0; i < n - 2; i++) { const dx = x[i + 2] - x[i], dy = y[i + 2] - y[i], d = Math.hypot(dx, dy) || 1e-3; if (d < stiff) { const f = (d - stiff) / d * .22; if (i) { x[i] += dx * f; y[i] += dy * f; } if (i + 2 < end) { x[i + 2] -= dx * f; y[i + 2] -= dy * f; } } }
      }
    }
    for (let i = 1; i < end; i++) fast = Math.max(fast, Math.abs(x[i] - px[i]) + Math.abs(y[i] - py[i]));
    r.A = A; r.B = B || [x[n - 1], y[n - 1]]; r.len = len; r.speed = fast;
  }
  const line = (r) => { // through the points, rounded
    const { x, y, n } = r, out = [];
    for (let i = 0; i < n - 1; i++) { const a = Math.max(0, i - 1), d = Math.min(n - 1, i + 2); for (let k = 0; k < 4; k++) { const t = k / 4, u = t * t, v = u * t, w0 = -.5 * v + u - .5 * t, w1 = 1.5 * v - 2.5 * u + 1, w2 = -1.5 * v + 2 * u + .5 * t, w3 = .5 * v - .5 * u; out.push([x[a] * w0 + x[i] * w1 + x[i + 1] * w2 + x[d] * w3, y[a] * w0 + y[i] * w1 + y[i + 1] * w2 + y[d] * w3]); } }
    out.push([x[n - 1], y[n - 1]]); return out;
  };

  /* ------------ where the needle is and which way it points */
  const smoothly = (leg, s, r) => { r = Math.min(r, s - leg.s0, leg.s1 - s); if (r < 1) return spotOn(leg, s); let x = 0, y = 0, n = 0; for (let k = -5; k <= 5; k++) { const p = spotOn(leg, s + k / 5 * r), m = 6 - Math.abs(k); x += p[0] * m; y += p[1] * m; n += m; } return [x / n, y / n]; };
  const turnTo = (a, b) => { let d = (b - a) % TAU; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU; return d; };
  function pose(span) {
    const { legs, L, size } = P, i = legAt(now.s), leg = legs[i], at = Math.min(now.s, leg.s1), over = now.s - at, out = at - leg.s0, hidden = [];
    const loose = clamp(now.v * .028, 3.5 * size, 44 * size);                            // at speed the hand cuts the corners
    let tip = smoothly(leg, at, loose), to;
    if (leg.tack) to = Math.atan2(leg.Y[leg.n - 1] - leg.Y[0], leg.X[leg.n - 1] - leg.X[0]);
    else if (i && out < L && out > 5) to = Math.atan2(tip[1] - leg.Y[0], tip[0] - leg.X[0]);
    else { let x = 0, y = 0, p = tip; for (let k = 1; k <= 12; k++) { const q = smoothly(leg, Math.max(leg.s0, at - k * 5 * size), loose), m = Math.exp(-k * 5 / 22); x += (p[0] - q[0]) * m; y += (p[1] - q[1]) * m; p = q; } if (!x && !y) { x = leg.X[1] - leg.X[0]; y = leg.Y[1] - leg.Y[0]; } to = Math.atan2(y, x); }
    // A needle that is still coming up through its hole has to point away from it.
    if (leg.tack || (i && out < L) || !span) now.ang = to; else now.ang += turnTo(now.ang, to) * (1 - Math.exp(-span * 17));
    const c = Math.cos(now.ang), s = Math.sin(now.ang);
    if (over > 0) { tip = [leg.X[leg.n - 1] + c * over, leg.Y[leg.n - 1] + s * over]; hidden.push([-9, over]); }
    if (i && out + over < L) hidden.push([out + over, L + 9]);
    // It weaves: wherever the trail runs below the cloth, so does the steel, as long as the needle lies along the trail.
    if (!leg.tack && !over) {
      const list = leg.list; let j = list.length - 1; while (j > 0 && list[j].s0 > at) j--;
      for (; j >= 0; j--) {
        const a = list[j].s1, b = list[j + 1] ? list[j + 1].s0 : leg.s1, u = at - (a + b) / 2; if (at - a > L * .66) break; if (at < a - .5) continue;
        const m = spotOn(leg, (a + b) / 2), off = Math.hypot(tip[0] - c * u - m[0], tip[1] - s * u - m[1]), half = (b - a) / 2 * soft((5.2 * size - off) / (2.6 * size)) * soft((L * .66 - u) / (L * .1)); if (half > .4 && u + half > 0) hidden.push([Math.max(-3, u - half), u + half, off < 3 * size]);
      }
    }
    const rise = 12 * size * soft(out / L) * (1 - soft(over / L)) * (leg.tack ? .5 : 1), eyeS = now.s - L * .89, eye = [tip[0] - c * L * .89, tip[1] - s * L * .89];
    return { i, leg, tip, c, s, over, hidden, rise, eye, eyeS, eyeOut: eyeS > (i ? leg.s0 : -1e9) && eyeS < leg.s1, gone: over >= L };
  }

  /* ------------ the thread between the last tight stitch and the eye */
  const cords = new Map(), tail = cord(7); let tailOn = false;
  function threads(span, at) {
    const { legs, stitches, size } = P, busy = new Set(); let moving = false;
    for (let k = at.i; k >= 0 && legs[k].s1 > now.front; k--) {
      const leg = legs[k]; if (k && at.eyeS <= leg.s0 + .5) continue;
      const inEye = k === at.i && at.eyeS < leg.s1, B = inEye ? at.eye : [leg.X[leg.n - 1], leg.Y[leg.n - 1]], before = Math.max(leg.s0, now.front), after = Math.min(at.eyeS, leg.s1); let A = [leg.X[0], leg.Y[0]], dirA = null;
      if (!leg.tack && now.front > leg.s0) { // from the end of the last stitch
        const next = stitches[now.done], prev = stitches[now.done - 1];
        if (next && next.s0 < now.front && next.s0 >= leg.s0) { const t = (now.front - next.s0) / (next.s1 - next.s0); A = [mix(next.a[0], next.b[0], t), mix(next.a[1], next.b[1], t)]; dirA = unit(next.a, next.b); } else if (prev && prev.s0 >= leg.s0) { A = prev.b; dirA = unit(prev.a, prev.b); }
      }
      const d = far(A, B), inside = Math.max(0, after - before), born = soft((at.eyeS - leg.s0) / (55 * size)), dying = leg.tack ? 1 - clamp((now.front - leg.s0) / (leg.s1 - leg.s0)) : soft((leg.s1 - now.front) / (64 * size));
      const slack = 34 * size * born * dying, len = Math.max(d * 1.012 + slack * .35, Math.min(inside, d * 1.25 + 20) + slack);
      let r = cords.get(k); const fresh = !r; if (fresh) { r = cord(16); cords.set(k, r); }
      bow(r, A, dirA, B, inEye ? [at.c, at.s] : null, len, leg.side || 1);
      if (still || fresh) lay(r, A, B, len); else trail(r, span, len, A, B);
      r.inEye = inEye; busy.add(k); if (r.speed > .035) moving = true;
    }
    cords.forEach((_, k) => { if (!busy.has(k)) cords.delete(k); });
    // the short end that hangs from the eye
    if (at.eyeOut) {
      const len = 25 * size; droop(tail, at.eye, [-at.c * .95 + at.s * .3, -at.s * .95 - at.c * .3], len);
      if (still || !tailOn) lay(tail, at.eye, null, len); else trail(tail, span, len, at.eye, null); tailOn = true;
      if (tail.speed > .035) moving = true;
    } else tailOn = false;
    return moving;
  }

  /* ------------ the moving part is drawn on one small canvas that travels with the needle */
  function board(home, w, h) { // grows when it has to
    let b = live[home]; if (!b) { b = live[home] = sheet(home === 'view' ? view : rest, 'awards-live', 8, 8); b.el.setAttribute('aria-hidden', 'true'); }
    if (b.w < w || b.h < h) { b.w = Math.max(b.w, Math.ceil(w / 96) * 96); b.h = Math.max(b.h, Math.ceil(h / 96) * 96); b.el.width = b.w * b.k; b.el.height = b.h * b.k; b.el.style.width = `${b.w}px`; b.el.style.height = `${b.h}px`; }
    return b;
  }
  function draw(at) {
    const { stitches, w, L, size } = P, q = window.scrollY - P.top, home = at.tip[1] > 0 || q >= P.up + P.pin - .5 || (at.eye[1] > 0 && !at.gone) ? 'rest' : 'view', lines = [], box = [1e9, 1e9, -1e9, -1e9], m = 30 * size;
    const grow = (x, y) => { box[0] = Math.min(box[0], x); box[1] = Math.min(box[1], y); box[2] = Math.max(box[2], x); box[3] = Math.max(box[3], y); };
    cords.forEach((r) => { const pts = line(r); lines.push([pts, r.inEye]); pts.forEach((p) => grow(p[0], p[1])); });
    if (tailOn) for (let i = 0; i < tail.n; i++) grow(tail.x[i], tail.y[i]);
    if (!at.gone) { grow(at.tip[0], at.tip[1]); grow(at.tip[0] - at.c * L, at.tip[1] - at.s * L); }
    const part = stitches[now.done], growing = part && part.s0 < now.front && !P.legs[legAt(part.s0)].tack ? part : null; if (growing) { grow(growing.a[0], growing.a[1]); grow(growing.b[0], growing.b[1]); }
    for (const key in live) if (key !== home && live[key].used) { const b = live[key]; b.g.setTransform(1, 0, 0, 1, 0, 0); b.g.clearRect(0, 0, b.el.width, b.el.height); b.used = false; }
    if (box[0] > box[2]) { const b = live[home]; if (b?.used) { b.g.setTransform(1, 0, 0, 1, 0, 0); b.g.clearRect(0, 0, b.el.width, b.el.height); b.used = false; } return; }
    const b = board(home, box[2] - box[0] + m * 2, box[3] - box[1] + m * 2), g = b.g, x = Math.floor(Math.max(Math.min((box[0] + box[2] - b.w) / 2, P.W - b.w), -m)), y = Math.floor((box[1] + box[3] - b.h) / 2);
    b.used = true; b.el.style.transform = `translate(${x}px, ${y + (home === 'view' ? P.viewH : 0)}px)`;
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, b.el.width, b.el.height); g.setTransform(b.k, 0, 0, b.k, -x * b.k, -y * b.k);
    if (growing) { const t = (now.front - growing.s0) / (growing.s1 - growing.s0); stitch(g, growing.a, [mix(growing.a[0], growing.b[0], t), mix(growing.a[1], growing.b[1], t)], w, growing.seed, SHADE[growing.on.shade]); }
    lines.forEach(([pts, inEye]) => strand(g, pts, w * .88, inEye ? (t) => 1.5 + (at.rise + 1) * t * t : (t) => 1 + 5 * Math.sin(Math.PI * t)));
    if (!at.gone) needle(g, at.tip, now.ang, at.hidden, at.rise);
    if (tailOn) strand(g, line(tail), w * .88, (t) => 1.5 + at.rise * (1 - t));
  }

  /* ------------ the loop runs only while something moves */
  function tick(t) {
    const span = clamp(t - last, .001, .05); last = t;
    now.q = window.scrollY - P.top; const goal = aim(now.q), was = now.s; now.s += (goal - was) * (1 - Math.exp(-span * 9)); if (Math.abs(goal - now.s) < .06) now.s = goal;
    now.v = mix(now.v, Math.abs(now.s - was) / span, 1 - Math.exp(-span * 14));
    pull(); const at = pose(span), swinging = threads(span, at), alive = life(span); draw(at);
    if (now.s === goal && !swinging && !alive && Math.abs(turnTo(now.ang, now.ang0 ?? 9)) < .0006) sleep(); now.ang0 = now.ang;
  }
  function wake() { if (awake || !seen || !P || still) return; awake = true; measure(); last = gsap.ticker.time - .016; gsap.ticker.add(tick); }
  function sleep() { awake = false; now.v = 0; gsap.ticker.remove(tick); }
  /* Everything at once, without a journey: at the start, after a resize, and for visitors who asked for stillness. */
  function settle() {
    now.q = window.scrollY - P.top; now.s = still ? P.end : aim(now.q); now.front = now.s - P.lag; now.done = P.stitches.filter((o) => o.s1 <= now.front).length; now.v = 0;
    P.stars.forEach((S, i) => { const h = heads[i]; h.on = now.front >= S.closed - .5; const lies = h.on && h.full; h.group.shade = lies ? 'cloth' : 'sky'; Object.assign(h, { z: lies ? 0 : 1, zV: 0, puff: REST, puffV: 0, bite: 1, wait: 0, stroke: 0, hold: 0, dent: 0, dentV: 0, rest: false }); show(h); }); rush();
    P.groups.forEach(redraw); cords.clear(); tailOn = false;
    prints.forEach((p) => { p.rest = false; if (still) { p.swing = p.tilt = 0; } hang(p); });
    draw((() => { const at = pose(0); threads(.016, at); return at; })()); if (!still) wake();
  }

  /* ================================================================ begin */
  still = Site.calm; root.classList.add('is-live'); root.classList.toggle('is-still', still);
  let sizes = '';
  const shape = () => [root.clientWidth, view.offsetHeight, field.offsetHeight, field.offsetTop, rest.offsetHeight, photos.map((p) => p.offsetTop + p.offsetWidth).join(), dots(), innerWidth].join(' ');
  function fit(force) { const key = shape(); if (!force && key === sizes) return; pattern(); sizes = shape(); if (P) settle(); }
  fit(true);
  let asked = 0; const refit = () => { cancelAnimationFrame(asked); asked = requestAnimationFrame(() => fit()); };
  [view, rest, field].forEach((el) => new ResizeObserver(refit).observe(el)); addEventListener('resize', refit);       // view: its words grow when the letters arrive late
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) wake(); else if (awake) sleep(); }, { rootMargin: '12% 0px' }).observe(root);
  /* For every new way of drawing, a browser first builds a small program. On a computer that has never seen this page everything waits for it, and the page
     stumbled when the needle came in. So the sewing is rehearsed on a canvas that nobody sees, one thing at a time, while the visitor is still far above. */
  function rehearse() {
    if (!window.createImageBitmap) return; const { w, L, size } = P, k = dots(), wide = Math.ceil(L + 90 * size), c = document.createElement('canvas'), g = c.getContext('2d'); c.width = c.height = wide * k;
    const sew = () => stitch(g, [20, 20], [20 + 24 * size, 27], w, 3, SHADE.sky), pin = (turn, ...hidden) => needle(g, [wide - 20, wide * .6], turn, hidden, 2), piece = () => g.drawImage(bench.canvas, 2, 2, 90, 90, 5, 5, 120, 120);
    const acts = [
      sew, sew, () => strand(g, Array.from({ length: 30 }, (_, i) => [20 + i * 4, wide / 2 + 9 * Math.sin(i / 5)]), w * .88, () => 2),
      () => pin(.4, [L * .3, L * .5, true]), () => pin(0, [-9, L * .2], [L * .5, L * .7, true]),
      // what the stars need: the hollow a finger makes, and a cloth cut out along its edge
      () => { const q = g.createRadialGradient(40, 40, 0, 40, 40, 40); q.addColorStop(0, 'rgba(0,0,0,.7)'); q.addColorStop(.4, 'rgba(0,0,0,.4)'); q.addColorStop(1, 'rgba(0,0,0,0)'); g.globalCompositeOperation = 'overlay'; g.fillStyle = q; g.fillRect(0, 0, 80, 80); },
      () => { g.globalCompositeOperation = 'destination-in'; g.rotate(.1); piece(); },
      () => { g.globalAlpha = .5; g.rotate(.1); piece(); g.drawImage(bench.canvas, 5, 5); },
      () => { g.beginPath(); for (let i = 0; i < 60; i++) { const a = i * TAU / 60, r = i % 2 ? 90 : 60; g.lineTo(100 + r * Math.cos(a), 100 + r * Math.sin(a)); } g.clip('evenodd'); g.drawImage(bench.canvas, 0, 0); g.globalAlpha = .5; g.rotate(.1); piece(); },
    ];
    // Not the canvas but the page cuts out the stars. So meanwhile this canvas lies in the corner of the window, cut and turned like a star, far too faint to be seen.
    const scrap = document.createElement('div'), cut = document.createElement('div'); scrap.setAttribute('aria-hidden', 'true'); scrap.style.cssText = 'position:fixed;left:0;top:0;opacity:.004;pointer-events:none'; cut.style.cssText = 'clip-path:polygon(50% 0,90% 90%,10% 60%);transform:translate(3.3px,2.7px) rotate(.1rad) scale(1.13);opacity:.9';
    c.style.cssText = 'display:block;width:48px;height:48px'; cut.append(c); scrap.append(cut); document.body.append(scrap);
    const go = () => { const act = acts.shift(); if (!act) return void scrap.remove(); g.save(); g.setTransform(k, 0, 0, k, 0, 0); act(); g.restore(); createImageBitmap(c).then((b) => { b.close(); setTimeout(go, 90); }, () => scrap.remove()); };        // asking for a copy makes the browser really draw it
    go();
  }
  /* The cloth is cut while the visitor is still further up: in idle time once the page has loaded, and steadily when the section comes near. */
  const start = () => { if (!begun && !still && P) rehearse(); begun = true; rush(); };
  if (document.readyState === 'complete') setTimeout(start, 700); else addEventListener('load', () => setTimeout(start, 700));
  new IntersectionObserver(([e], me) => { if (e.isIntersecting) { me.disconnect(); close = true; start(); } }, { rootMargin: '300% 0px' }).observe(root);
  new ResizeObserver(sizeUp).observe(pile); bales.forEach((o) => new ResizeObserver(sizeUp).observe(o.link)); new IntersectionObserver(([e]) => { near = e.isIntersecting; if (near) { begun = true; dressUp(); rush(); } }, { rootMargin: '70% 0px' }).observe(pile);
  addEventListener('scroll', wake, { passive: true });
  new ResizeObserver(measure).observe(document.body);                                    // something above grew or shrank
  ScrollTrigger.addEventListener('refresh', () => { measure(); wake(); });

  /* The other language takes other heights: measure at once, and keep the same stitch under the reader's eyes. */
  let started = false;
  Site.onLang(() => {
    if (!started || !P) { started = true; return; }
    const { q } = now, before = P.up, pinned = seen && q > before && q < before + P.pin;
    fit(true); queueMicrotask(() => { if (pinned) Site.scrollTo(root, { instant: true, offset: -(q + P.up - before) }); measure(); settle(); });
  });

  if (!still) {
    heads.forEach(brush);
    // A browser cannot scroll to something that is pinned, so a link up there that gets the keyboard focus is brought back by hand.
    view.addEventListener('focusin', ({ target }) => requestAnimationFrame(() => {
      const { top, bottom } = target.getBoundingClientRect(); if (!target.matches(':focus-visible') || (top > 80 && bottom < innerHeight)) return;
      Site.scrollTo(root, { instant: true, offset: 120 - (top - view.getBoundingClientRect().top) });
    }));
    const title = $('.awards-title'), words = [...$('.awards-intro').children, ...$$('.awards-print figcaption p, .awards-piece > p, .awards-heard > :not(.awards-guest)')];
    // Only see-through, not hidden: a keyboard and a screen reader still reach everything, and a focused link brings itself into view.
    gsap.set(title, { opacity: 0 }); ScrollTrigger.create({ trigger: title, start: 'top 84%', once: true, onEnter: () => Site.reveal(title) });
    gsap.set(words, { opacity: 0, y: 26 }); ScrollTrigger.batch(words, { start: 'top 90%', once: true, onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 1, ease: 'expo.out', stagger: .06, clearProps: 'transform,opacity' }) });
  }
  /* The pile is made before the visitor's eyes, the oldest cloth first. Every cloth is loose when it lands, and settles; what lies below gives way for a moment. */
  if (!still) {
    const fall = .5, gap = .075, all = [guest, ...bales.map((o) => o.el)], last = all.length - 1, start = all.map((_, i) => (i ? (last - i) * gap : last * gap + .1)), ease = gsap.parseEase('expo.out'); let made = null;
    const clear = () => { all.forEach((el) => { el.style.transform = el.style.opacity = ''; }); pile.style.removeProperty('--tall'); };
    const lay = () => { // t: seconds since the first cloth was let go
      const { t } = made; let tall = 0; all.forEach((el, i) => {
        const u = clamp((t - start[i]) / fall), up = 1 - ease(u), loose = i ? .13 * Math.exp(-Math.max(0, t - start[i]) * 8) : 0; let press = 0;
        if (i) tall += (1 - up) / last; for (let k = 1; k < i; k++) { const d = t - start[k] - fall * .2; if (d > 0) press += 3 * Math.sin(Math.min(d * 13, Math.PI)) * Math.exp(-d * 5); }
        el.style.opacity = clamp(u * 6); el.style.transform = `translateY(${(-74 * up + press).toFixed(2)}px) rotate(${((i % 2 ? .7 : -.6) * up).toFixed(3)}deg) scaleY(${(1 + loose).toFixed(4)})`;
      });
      pile.style.setProperty('--tall', tall.toFixed(3));                                  // the shadow on the wall grows with it
    };
    const land = () => { if (made) return; const end = last * gap + 1.2; made = { t: 0 }; gsap.to(made, { t: end, duration: end, ease: 'none', onUpdate: lay, onComplete: clear }); };
    all.forEach((el) => { el.style.opacity = 0; }); pile.style.setProperty('--tall', 0); pile.addEventListener('focusin', land);
    // Whoever scrolls on sees it from the first cloth. Whoever stops a little above must not look at an empty wall, so there it begins by itself.
    ScrollTrigger.create({ trigger: pile, start: 'top 68%', once: true, onEnter: land }); ScrollTrigger.create({ trigger: pile, start: 'top 90%', once: true, onEnter: () => gsap.delayedCall(.45, land) });
  }
  // Safari keeps the widths it worked out for these words before the letters had arrived. Put back into place, they are measured again.
  document.fonts?.ready.then(() => $$('.awards-how').forEach((how) => how.append(...how.childNodes)));
  window.PulsukAwards = { now, get plan() { return P; }, get awake() { return awake; } };  // for tests
})();
