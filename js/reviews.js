/*
  What guests say. Three things happen here:
    silk    the ground: the cloth of the compress, painted once
    beans   thirteen reviews fall into a chart as thirteen beans, and hop when touched
    line    five cloth labels on a cord. A native scroller moves them, and each one swings like the small pendulum it is
*/
(() => {
  const root = document.querySelector('.reviews');
  if (!root) return;
  const { gsap, Site } = window;
  const $ = (s, from = root) => from.querySelector(s), $$ = (s) => [...root.querySelectorAll(s)];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const mix = (a, b, t) => a + (b - a) * t;
  const sharp = () => Math.min(window.devicePixelRatio || 1, 2);
  /* Repeatable random numbers, so every visit sees the same cloth and the same beans. */
  const seeded = (a) => () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  /* Runs fn once, the first time enough of el is on screen. */
  const onSight = (el, share, fn) => { const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); fn(); } }, { threshold: share }); io.observe(el); };

  silk(); beans(); line();

  /* ---------------------------------------------------------------- the silk */
  function silk() {
    /* The stripes of the ball, closer to each other in tone than on the compress itself, because words lie on them. */
    const STRIPES = [['#8f1246', 6], ['#c4124a', 15], ['#a90f42', 5], ['#c8134b', 10], ['#7a1146', 3], ['#561141', 10], ['#8f1246', 5], ['#c4124a', 17], ['#a90f42', 4], ['#641145', 8], ['#561141', 3], ['#be114a', 14]];
    const linear = Float32Array.from({ length: 256 }, (_, i) => (i / 255 <= .04045 ? i / 255 / 12.92 : ((i / 255 + .055) / 1.055) ** 2.4));
    const box = $('.reviews-silk'), canvas = box.firstElementChild;
    let drawn = 0;
    function paint() {
      const W = Math.round(Math.min(box.clientWidth, 1680)), tall = box.clientHeight;
      if (!W || W === drawn) return;
      drawn = W;
      // The stripes are nearly upright, so few rows are enough: the browser stretches them to the height of the section.
      const H = 200, g = canvas.getContext('2d'), img = g.createImageData(W, H), px = img.data, rnd = seeded(7);
      canvas.width = W; canvas.height = H;
      const N = Math.max(W, 990), warp = new Float32Array((N + 1) * 3), total = STRIPES.reduce((n, s) => n + s[1], 0);
      // Fine threads everywhere and wider soft ones among them, so the satin looks combed.
      let end = 0, stripe = -1, soft = 0, wide = 0, color = [0, 0, 0];
      for (let i = 0; i < N; i++) {
        while (i >= Math.round(end) && stripe < STRIPES.length - 1) { const [hex, n] = STRIPES[++stripe]; color = [1, 3, 5].map((k) => parseInt(hex.slice(k, k + 2), 16)); end += n / total * N; }
        soft = soft * .72 + (rnd() - .5) * .062; wide = wide * .965 + (rnd() - .5) * .024;
        const tone = 1 + soft + wide + (rnd() - .5) * .05 + (rnd() > .985 ? .12 : 0) - (rnd() > .985 ? .1 : 0);
        for (let k = 0; k < 3; k++) warp[i * 3 + k] = color[k] * tone;
      }
      for (let k = 0; k < 3; k++) warp[N * 3 + k] = warp[k];
      const words = parseFloat(getComputedStyle(root).paddingTop); // where the first words begin
      for (let y = 0, o = 0; y < H; y++) {
        const v = y / (H - 1), s = v * tall;
        // Gathered at the neck above, so the stripes start narrow and the pleats are deep. Both let go further down.
        const deep = .045 + .5 * Math.exp(-((s / 250) ** 1.3)), fan = 1 + .22 * Math.exp(-s / 520), down = mix(.62, 1, clamp(s / 70)) * (1.05 - .2 * v);
        // The silk may shine above the words. Under them it is never lighter than --bone can stand on (4.7 : 1).
        const most = mix(.27, .142, clamp(s / (words * .9)));
        for (let x = 0; x < W; x++, o += 4) {
          const a = x / W - .5, u = .5 + a * (W / N) * fan + .004 * Math.sin(v * 5 + a * 9), f = (((u % 1) + 1) % 1) * N, i = Math.min(f | 0, N - 1), w = f - i, t = i * 3;
          // Each pleat is lit on its left side and dark on its right, with a sharp valley between.
          const p1 = u * 30 + 1.1 * Math.sin(u * 13) + .5, p2 = u * 67 + 1.6 * Math.sin(u * 23 + 2);
          const fold = (Math.cos(p1) * clamp(Math.sin(p1) * 9, -1, 1) * .72 + Math.cos(p2) * clamp(Math.sin(p2) * 7, -1, 1) * .36) * deep;
          const k = down * (1 - .6 * a * a) * (1 + fold), lit = Math.max(0, fold - .08), sheen = lit * lit * 190 + Math.max(0, fold) * 22;
          let R = Math.min(255, mix(warp[t], warp[t + 3], w) * k + sheen), G = Math.min(255, mix(warp[t + 1], warp[t + 4], w) * k + sheen * .34), B = Math.min(255, mix(warp[t + 2], warp[t + 5], w) * k + sheen * .62);
          const L = .2126 * linear[R | 0] + .7152 * linear[G | 0] + .0722 * linear[B | 0], knee = most * .78;
          if (L > knee) { const z = ((knee + (most - knee) * (1 - Math.exp((knee - L) / (most - knee)))) / L) ** .455; R *= z; G *= z; B *= z; } // bends towards the limit, so folds keep their shape
          px[o] = R; px[o + 1] = G; px[o + 2] = B; px[o + 3] = 255;
        }
      }
      g.putImageData(img, 0, 0);
    }
    paint();
    new ResizeObserver(paint).observe(box);
    canvas.addEventListener('contextrestored', () => { drawn = 0; paint(); });
  }

  /* ---------------------------------------------------------------- the beans */
  function beans() {
    const list = $('.reviews-rows'), rows = $$('.reviews-beans'), shake = $('.reviews-shake'), number = $('.reviews-number');
    const canvas = document.createElement('canvas'), g = canvas.getContext('2d');
    if (!g) return;
    canvas.className = 'reviews-pour'; canvas.setAttribute('aria-hidden', 'true');
    root.append(canvas);

    /* The six grains, drawn in units of one bean, lying along x: half length, half height, colour, outline, and what makes each one itself. */
    const shape = (n, f) => { const p = new Path2D(); for (let i = 0; i < n; i++) { const [x, y] = f(i / n * Math.PI * 2); if (i) p.lineTo(x, y); else p.moveTo(x, y); } p.closePath(); return p; };
    const oval = (a, b, x = 0, y = 0) => shape(48, (t) => [x + a * Math.cos(t), y + b * Math.sin(t)]);
    const GRAINS = {
      mung: { a: .46, b: .36, color: '#6f8a35', path: oval(.46, .36), gloss: .5, marks: [['M-.1-.2C-.04-.235 .05-.235 .1-.2', '#3f5419', .1], ['M-.085-.205C-.03-.23 .04-.23 .085-.205', '#f4f1df', .045]] },
      tear: { a: .52, b: .38, color: '#f3ead8', path: new Path2D('M-.5 0C-.5-.2-.38-.37-.1-.38C.16-.39 .34-.24 .47-.075C.54-.03 .54 .03 .47 .075C.34 .24 .16 .39-.1 .38C-.38 .37-.5 .2-.5 0Z'), gloss: .45, marks: [['M-.47 .02C-.2-.05 .15-.04 .5 0', 'rgba(122,84,46,.5)', .1], ['M-.47 .02C-.2-.05 .15-.04 .5 0', '#8a6237', .042], [oval(.05, .075, -.475, .02), '#6b4a2a']] },
      black: { a: .49, b: .33, color: '#231e26', path: new Path2D('M-.49 .03C-.5-.2-.3-.34 0-.34C.3-.34 .5-.2 .49 .03C.48 .22 .34 .325 .2 .315C.1 .305 .06 .285 0 .285C-.06 .285-.1 .305-.2 .315C-.34 .325-.48 .22-.49 .03Z'), gloss: 1, rim: .8, marks: [[oval(.115, .05, 0, .16), '#efe7e2'], ['M-.06 .16H.06', '#8d8189', .022]] },
      soy: { a: .45, b: .42, color: '#e2c489', path: oval(.45, .42), gloss: .5, marks: [[oval(.12, .042, .05, -.2), '#9a6b35'], ['M-.03-.2H.13', '#f2dfb4', .018]] },
      red: { a: .52, b: .305, color: '#7a1424', path: new Path2D('M-.51 .06C-.54-.17-.34-.335 0-.335C.34-.335 .54-.17 .51 .06C.49 .24 .36 .315 .23 .265C.13 .225 .08 .175 0 .175C-.08 .175-.13 .225-.23 .265C-.36 .315-.49 .24-.51 .06Z'), gloss: 1, rim: .85, marks: [[oval(.085, .04, 0, .1), '#f3dcd2'], ['M-.045 .1H.045', '#a8505a', .02]] },
      rice: { a: .53, b: .195, color: '#fbfaf4', path: shape(56, (t) => { const c = Math.cos(t), s = Math.sin(t); return [.53 * c, .195 * Math.sign(s) * Math.abs(s) ** 1.2 * (1 - .12 * c)]; }), gloss: .4, marks: [['M-.4 .03C-.1 .07 .2 .06 .43 0', 'rgba(170,150,120,.45)', .03]] },
    };
    Object.values(GRAINS).forEach((k) => { k.marks = k.marks.map(([p, color, line]) => [typeof p === 'string' ? new Path2D(p) : p, color, line]); });

    /* Light from the upper left, as on the compress, and a little red thrown back by the silk below. */
    const spread = (q, stops) => { stops.forEach(([at, c]) => q.addColorStop(at, c)); return q; };
    const LIGHT = {
      round: spread(g.createRadialGradient(-.2, -.24, .02, -.03, -.04, .6), [[0, 'rgba(255,255,255,.34)'], [.32, 'rgba(255,255,255,.08)'], [.52, 'rgba(60,10,30,0)'], [.82, 'rgba(48,6,26,.34)'], [1, 'rgba(38,4,24,.62)']]),
      bounce: spread(g.createRadialGradient(-.16, -.2, .34, -.1, -.12, .66), [[0, 'rgba(255,96,136,0)'], [.62, 'rgba(255,96,136,0)'], [1, 'rgba(255,120,150,.62)']]),
      spot: spread(g.createRadialGradient(0, 0, 0, 0, 0, 1), [[0, 'rgba(255,255,255,.95)'], [.45, 'rgba(255,255,255,.6)'], [1, 'rgba(255,255,255,0)']]),
      rim: spread(g.createLinearGradient(-.4, -.4, .4, .4), [[0, 'rgba(255,238,228,1)'], [.5, 'rgba(255,190,190,.6)'], [1, 'rgba(255,160,178,.95)']]),
    };
    function drawBean(q) {
      const k = q.kind, turn = q.t + q.lean, up = clamp((q.row * pitch - q.y - q.b) / 3);
      g.save(); g.translate(q.x, q.y); g.scale(q.size, q.size);
      // The shadow slides away as the bean leaves its seam.
      g.save(); g.translate(.055 + up * .3, .085 + up * .5); g.rotate(turn); g.fillStyle = `rgba(42,8,30,${.42 - up * .26})`; g.fill(k.path); g.restore();
      g.save(); g.rotate(turn); g.fillStyle = k.color; g.fill(k.path); g.clip(k.path);
      for (const [p, color, line] of k.marks) { if (line) { g.strokeStyle = color; g.lineWidth = line; g.lineCap = 'round'; g.stroke(p); } else { g.fillStyle = color; g.fill(p); } }
      g.rotate(-turn); // the light does not turn with the bean
      g.fillStyle = LIGHT.round; g.fillRect(-1, -1, 2, 2); g.fillStyle = LIGHT.bounce; g.fillRect(-1, -1, 2, 2);
      g.translate(-.15, -k.b * .52); g.rotate(-.42); g.scale(.17, .07); g.globalAlpha = k.gloss; g.fillStyle = LIGHT.spot; g.beginPath(); g.arc(0, 0, 1, 0, 7); g.fill();
      g.restore();
      if (k.rim) { g.rotate(turn); g.globalAlpha = k.rim; g.lineWidth = .03; g.strokeStyle = LIGHT.rim; g.stroke(k.path); }
      g.restore();
    }

    /*
      The physics. One unit is one bean. x runs along the seam, y is down, and the first seam is y = 0.
      Each bean is an oval for the seam, and a few circles for its neighbours.
    */
    const END = 10.6, GRIP = .2, STEP = 1 / 420, all = [];
    const rnd = seeded(5);
    rows.forEach((el, row) => {
      const kinds = [...el.children].map((i) => GRAINS[i.dataset.grain]), sizes = kinds.map(() => .9 + rnd() * .2);
      const long = kinds.reduce((n, k, i) => n + k.a * 2 * sizes[i], 0), fit = kinds.length > 5 ? 9.5 / long : 1;
      let x = 0;
      kinds.forEach((kind, i) => {
        const size = sizes[i] * fit, a = kind.a * size, b = kind.b * size, m = a * b * 6, n = a / b > 2 ? 5 : 3;
        const balls = Array.from({ length: n }, (_, j) => { const s = (j / (n - 1) * 2 - 1) * (a - b * .78); return [s, b * Math.sqrt(1 - .82 * (s / a) ** 2)]; });
        const q = { kind, size, row, i, a, b, m, im: 1 / m, ii: 5 / (m * (a * a + b * b)), balls, slot: x + a, prev: i ? all[all.length - 1] : null, before: i > 1 ? all[all.length - 2] : null, bounce: .34 + rnd() * .14, lean: (rnd() - .5) * .34, x: x + a, y: 0, t: 0, vx: 0, vy: 0, w: 0, wait: 0, hop: 0, gap: 0, met: -9, poked: 0, on: false };
        all.push(q); x += a * 2;
      });
    });
    let pitch = 1.3, G = 50, drop = 10, time = 0, woke = 0;
    const reach = (q) => Math.sqrt((q.a * Math.cos(q.t)) ** 2 + (q.b * Math.sin(q.t)) ** 2);
    const tall = (q) => Math.sqrt((q.a * Math.sin(q.t)) ** 2 + (q.b * Math.cos(q.t)) ** 2);

    function step(dt) {
      time += dt;
      // Beans get tired: a while after the last push everything comes to rest.
      const tired = 1 - Math.min(.9, 16 * clamp((time - woke - 1.5) / 1.2) * dt);
      for (const q of all) {
        if (q.hop > 0 && (q.hop -= dt) <= 0) { q.vy = -q.kick; q.w += q.flip; q.vx += q.side; q.on = false; }
        if (q.wait > 0) { q.wait -= dt; continue; }
        q.vy += G * dt;
        // The seam leans a little towards its start: a bean with room beside it slides down to the one before.
        q.gap = q.x - reach(q) - Math.max(q.prev ? q.prev.x + reach(q.prev) : 0, q.before ? q.before.x + reach(q.before) : 0);
        if (q.on && q.gap > .03 && time - q.met > .08) q.vx -= G * (.36 * Math.min(1, q.gap * 6) + .12 * Math.min(3, q.gap)) * dt;
        q.x += q.vx * dt; q.y += q.vy * dt; q.t += q.w * dt;
      }
      // A grain of rice is so thin that the beans on both sides of it can touch, so each one minds the last two.
      for (const q of all) for (const p of [q.prev, q.before]) if (p && q.wait <= 0 && p.wait <= 0) knock(p, q, dt);
      for (const q of all) if (q.wait <= 0) land(q, dt, tired);
    }
    /* A bean against the bean before it. */
    function knock(p, q, dt) {
      if (Math.abs(p.x - q.x) > 1.4 || Math.abs(p.y - q.y) > 1.2) { if (q.x < p.x + .15) q.x = p.x + .15; return; }
      // One that has ended up on top of two others makes itself room between them.
      if (q.gap < -.12) { q.x += 1.8 * dt; p.x -= .3 * dt; }
      const cp = Math.cos(p.t), sp = Math.sin(p.t), cq = Math.cos(q.t), sq = Math.sin(q.t);
      let deep = 0, nx = 1, ny = 0, px = 0, py = 0;
      for (const [a, ra] of p.balls) for (const [b, rb] of q.balls) {
        const ax = p.x + cp * a, ay = p.y + sp * a, dx = q.x + cq * b - ax, dy = q.y + sq * b - ay, d = Math.hypot(dx, dy) || .001, over = ra + rb - d;
        if (over > deep) { deep = over; nx = dx / d; ny = dy / d; px = ax + nx * ra; py = ay + ny * ra; }
      }
      if (!deep) return;
      q.met = time;
      // They keep their order: the push is always mostly sideways, so no bean climbs over another.
      nx = Math.max(nx, .72); ny *= .55; const n = Math.hypot(nx, ny); nx /= n; ny /= n;
      const im = p.im + q.im, fix = deep * .55 / im;
      p.x -= nx * fix * p.im; p.y -= ny * fix * p.im; q.x += nx * fix * q.im; q.y += ny * fix * q.im;
      const ax = px - p.x, ay = py - p.y, bx = px - q.x, by = py - q.y;
      const into = (q.vx - q.w * by - p.vx + p.w * ay) * nx + (q.vy + q.w * bx - p.vy - p.w * ax) * ny;
      if (into >= 0) return;
      const cn = ax * ny - ay * nx, dn = bx * ny - by * nx, j = -(1 + (into < -1.5 ? .35 : 0)) * into / (im + cn * cn * p.ii + dn * dn * q.ii);
      p.vx -= j * nx * p.im; p.vy -= j * ny * p.im; p.w -= cn * j * p.ii; q.vx += j * nx * q.im; q.vy += j * ny * q.im; q.w += dn * j * q.ii;
    }
    /* A bean against its seam, and the stops at both ends. */
    function land(q, dt, tired) {
      const s = Math.sin(q.t), c = Math.cos(q.t), h = tall(q), e = reach(q), floor = q.row * pitch;
      q.on = q.y + h > floor - .02;
      if (q.y + h > floor) {
        const rx = (q.a * q.a - q.b * q.b) * s * c / h, into = q.vy + q.w * rx, k = q.gap > .12 ? 1 : tired;
        q.y = floor - h;
        if (into > 0) {
          const j = (1 + (into > 3 ? q.bounce : 0)) * into / (q.im + rx * rx * q.ii); q.vy -= j * q.im; q.w -= rx * j * q.ii;
          const f = clamp(-(q.vx - q.w * h) / (q.im + h * h * q.ii), -GRIP * j, GRIP * j); q.vx += f * q.im; q.w -= h * f * q.ii;
        }
        // It would rather lie down than stand on its end.
        q.w -= (q.a > q.b * 2 ? 3.4 : 1.6) * G * rx * q.m * q.ii * dt; q.w *= (1 - 7 * dt) * k; q.vx *= (1 - 1.6 * dt) * k; q.vy *= k;
      }
      if (q.x < e) { q.x = e; if (q.vx < 0) q.vx *= -.3; } else if (q.x > END - e) { q.x = END - e; if (q.vx > 0) q.vx *= -.3; }
    }
    /* Once tired, a slow bean simply stays where it is. True when all of them do. */
    function resting() {
      const age = time - woke, slow = age > 3.4 ? 99 : age > 1.9 ? .5 : .05; let still = true;
      for (const q of all) {
        if (q.wait <= 0 && q.hop <= 0 && q.on && (Math.abs(q.gap) < .16 || age > 7) && Math.abs(q.vx) < slow && Math.abs(q.vy) < slow * 3 && Math.abs(q.w) < slow * 1.4) q.vx = q.vy = q.w = 0; else still = false;
      }
      return still;
    }
    function pour() {
      const luck = seeded(268); let t = 0; woke = time + 1.2; // a throw that lands well at the usual screen sizes
      [...all].sort((p, q) => (p.i + p.row * 2.3) - (q.i + q.row * 2.3)).forEach((q) => {
        Object.assign(q, { wait: t, x: q.slot + .5 + luck() * .9, y: -drop - luck() * 1.5, vx: -.6 - luck() * 1.6, vy: 0, w: (luck() - .5) * 14, t: luck() * 6.28, on: false });
        t += .055 + luck() * .085;
      });
    }
    /* Hop, nearest first. at is where the finger came down, in beans. */
    function hop(at, high = 1, only = null) {
      woke = time;
      for (const q of only ? [only] : all) {
        const far = Math.hypot(q.x - at[0], q.y - at[1]);
        q.hop = .001 + far * .022; q.kick = Math.sqrt(2 * G * high * (.6 + rnd() * .8)); q.flip = (rnd() - .5) * 16 * high; q.side = (rnd() - .5) * 2 * high;
      }
      wake();
    }

    /* where the chart is, measured from the section */
    let unit = 40, left = 0, seam = 0, width = 0, height = 0;
    function fit() {
      const r = root.getBoundingClientRect(), first = rows[0].getBoundingClientRect(), next = rows[1].getBoundingClientRect(), last = rows[rows.length - 1].getBoundingClientRect();
      if (!first.width) return;
      unit = first.width / END; left = first.left - r.left; seam = first.bottom - r.top - 3;
      const was = pitch; pitch = (next.bottom - first.bottom) / unit;
      all.forEach((q) => { q.y += (pitch - was) * q.row; });
      G = clamp(2600 / unit, 46, 95); drop = Math.min(26, seam / unit + 1);
      const pad = unit, dpr = sharp(), W = Math.ceil(first.width + pad * 2), H = Math.ceil(last.bottom - r.top + pad);
      if (W !== width || H !== height || canvas.width !== W * dpr) { width = W; height = H; canvas.width = W * dpr; canvas.height = H * dpr; canvas.style.cssText = `width:${W}px;height:${H}px`; }
      canvas.style.transform = `translate(${left - pad}px, 0)`;
      draw();
    }
    let shown = false;
    function draw() {
      const s = unit * sharp();
      g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, canvas.width, canvas.height);
      if (!shown) return;
      g.setTransform(s, 0, 0, s, s, seam * sharp());
      for (const q of all) if (q.wait <= 0) drawBean(q);
    }

    let raf = 0, last = 0, spare = 0, seen = false;
    function tick(now) {
      spare += Math.min(.05, Math.max(0, now - last) / 1000); last = now;
      while (spare > STEP) { step(STEP); spare -= STEP; }
      const done = resting();
      draw();
      raf = done || !seen ? 0 : requestAnimationFrame(tick);
    }
    const wake = () => { if (!raf && shown && seen) { last = performance.now(); raf = requestAnimationFrame(tick); } };
    new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) wake(); }).observe(list);

    root.classList.add('has-beans');
    canvas.addEventListener('contextrestored', draw);
    Site.onLang(fit); new ResizeObserver(fit).observe(root); document.fonts?.ready.then(fit);

    if (Site.calm) { // the same beans, already lying still
      shown = true; pour();
      for (let t = 0; t < 12 && !resting(); t += STEP) step(STEP);
      draw(); return;
    }

    /* The number rises, the seams are sewn, and the beans fall. */
    const score = number.textContent, digits = [...score].map((c) => { const s = document.createElement('span'); s.textContent = c; return s; });
    number.replaceChildren(...digits);
    gsap.set(digits, { yPercent: 112 }); gsap.set('.reviews-of', { opacity: 0, y: 26 }); gsap.set('.reviews-row', { '--sewn': 0 });
    onSight(number, .3, () => {
      gsap.to(digits, { yPercent: 0, duration: 1.35, ease: 'expo.out', stagger: .085, onComplete: () => { number.textContent = score; } });
      gsap.to('.reviews-of', { opacity: 1, y: 0, duration: 1.1, ease: 'expo.out', delay: .22, clearProps: 'all' });
    });
    onSight(list, .5, () => {
      gsap.to('.reviews-row', { '--sewn': 1, duration: 1.1, ease: 'power2.out', stagger: .07 });
      gsap.delayedCall(.25, () => { shown = true; pour(); wake(); shake.hidden = false; });
    });

    /* touch them */
    const spot = (e) => { const r = canvas.getBoundingClientRect(); return [(e.clientX - r.left) / unit - 1, (e.clientY - r.top - seam) / unit]; };
    shake.addEventListener('click', (e) => { hop(e.detail ? spot(e) : [0, 0]); navigator.vibrate?.(8); });
    let near = null;
    shake.addEventListener('pointermove', (e) => { // a mouse brushing past lifts the bean under it
      if (e.pointerType !== 'mouse') return;
      const [x, y] = spot(e), q = all.find((b) => Math.abs(b.x - x) < b.a && Math.abs(b.y - y) < b.b + .12) || null;
      if (q && q !== near && q.on && q.hop <= 0 && e.timeStamp - q.poked > 600) { q.poked = e.timeStamp; hop([q.x, q.y], .3, q); }
      near = q;
    });
  }

  /* ---------------------------------------------------------------- the line */
  function line() {
    const box = $('.reviews-line'), scroller = $('.reviews-scroller'), list = $('.reviews-labels'), canvas = $('.reviews-cord'), g = canvas.getContext('2d'), arrows = $$('.reviews-arrow');
    const tags = $$('.reviews-item').map((item) => ({
      item, loop: $('.reviews-loop', item), label: $('.reviews-label', item), x: 0, wide: 0, high: 0, weight: 1, dip: 0,
      lean: 0, q: 0, tilt: 0, p: 0, flex: 0, twist: 0, spin: 0, load: 1, bob: 0, grip: 1, pace: 30,
    }));
    let wide = 0, max = 0, stops = [0], sag = 50, level = 26, hang = 50, rope = 9, past = 200, deep = 200;
    let pos = 0, speed = 0, goal = 0, stiff = 8, shift = 0, mode = 'rest', put = -1;
    let taut = 0, tautV = 0, hand = 0, held = null, raf = 0, last = 0, seen = false;

    /* ------------ sizes */
    function fit() {
      const css = getComputedStyle(box), px = (n) => parseFloat(css.getPropertyValue(n)) || 0;
      wide = box.clientWidth;
      if (!wide) return;
      sag = clamp(wide * .056, 26, 84); level = px('--top'); hang = px('--loop'); rope = px('--rope');
      box.style.setProperty('--sag', `${sag}px`);
      const edge = parseFloat(getComputedStyle(list).paddingLeft), middle = getComputedStyle(tags[0].item).scrollSnapAlign.includes('center');
      tags.forEach((t) => { t.wide = t.item.offsetWidth; t.x = t.item.offsetLeft + t.wide / 2; t.high = t.label.offsetHeight; });
      const mean = tags.reduce((n, t) => n + t.wide * t.high, 0) / tags.length;
      // Heavier labels pull the cord lower. Longer ones swing more slowly.
      tags.forEach((t) => { t.weight = .7 + .3 * t.wide * t.high / mean; t.pace = (5.5 * (330 / clamp(t.high, 200, 560)) ** .4) ** 2; });
      max = Math.max(0, list.offsetWidth - wide); // not scrollWidth: that counts labels still waiting off screen
      // One stop for each label. A stop just short of the end is left out when its label can be seen whole from the end as well.
      const at = tags.map((t) => Math.round(clamp(middle ? t.x - wide / 2 : t.x - t.wide / 2 - edge, 0, max))), full = Math.round(max), keep = (x) => x === 0 || x >= full || full - x > edge + 8;
      tags.forEach((t, i) => { t.item.style.scrollSnapAlign = keep(at[i]) ? '' : 'none'; });
      stops = [...new Set(at.filter(keep))];
      past = tags[0].wide * .6; deep = Math.ceil(level + sag * 1.9 + 34);
      const dpr = sharp();
      canvas.width = wide * dpr; canvas.height = deep * dpr; canvas.style.height = `${deep}px`;
      if (mode === 'away') pos = -wide * 1.05; else if (mode === 'rest') pos = scroller.scrollLeft;
      place(); draw(); mark();
    }

    /* ------------ the cord
       A cord held at both ends and loaded where the labels hang: straight between two loads, with a rounded corner at each. */
    const LEVELS = []; // x, share of the pull, for each label on screen
    function loads() {
      const span = wide + past * 2, pitch = tags.length > 1 ? (tags[tags.length - 1].x - tags[0].x) / (tags.length - 1) : wide, most = span / (2 * pitch);
      LEVELS.length = 0;
      for (const t of tags) { const x = t.x - pos + past; if (x > 0 && x < span) LEVELS.push(x, t.weight * t.load / most); }
    }
    function dip(x) {
      if (Site.calm) return still(x);
      const span = wide + past * 2, X = clamp(x + past, 0, span); let y = .2 * X * (span - X);
      for (let i = 0; i < LEVELS.length; i += 2) {
        const at = LEVELS[i], hi = (X + at + Math.sqrt((X - at) ** 2 + 160)) / 2;
        y += .8 * LEVELS[i + 1] * (X + at - hi) * (span - hi);
      }
      return y * 4 / (span * span) * sag * (1 - .3 * taut);
    }
    /* With less motion the labels keep their height: the cord moves with them instead of being weighed down as they pass. */
    function still(x) {
      let gap = 1e9; const at = x + pos;
      for (const t of tags) gap = Math.min(gap, Math.abs(t.x - at));
      return sag * (.72 - .5 * clamp(gap / 260) * (2 - clamp(gap / 260)) * .8);
    }
    function draw() {
      const dpr = sharp(), xs = [], ys = [];
      loads();
      for (let x = -20; x <= wide + 20; x += 10) { xs.push(x); ys.push(level + dip(x)); }
      const along = (dx, dy, w, color) => { g.beginPath(); for (let i = 0; i < xs.length; i++) { if (i) g.lineTo(xs[i] + dx, ys[i] + dy); else g.moveTo(xs[i] + dx, ys[i] + dy); } g.lineWidth = w; g.strokeStyle = color; g.stroke(); };
      g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, wide, deep); g.lineJoin = 'round'; g.lineCap = 'butt';
      along(rope * .7, rope * 1.4, rope * 1.5, 'rgba(42,8,30,.14)'); along(rope * .7, rope * 1.4, rope * .85, 'rgba(42,8,30,.24)');
      along(0, 0, rope * .96, '#8d7a63'); along(0, 0, rope * .8, '#c3b399');
      // Twisted cotton: a row of fat slanted strands. They travel with the line, so the whole cord is seen to move.
      const twist = rope * .76, r = rope / 2, to = Math.ceil((pos + wide + 20) / twist);
      g.beginPath();
      for (let k = Math.floor((pos - 20) / twist); k <= to; k++) { const x = k * twist - pos, y = level + dip(x); g.moveTo(x - twist * .46, y + r * .62); g.bezierCurveTo(x - twist * .2, y + r * .5, x + twist * .2, y - r * .5, x + twist * .46, y - r * .62); }
      g.lineCap = 'round'; g.lineWidth = twist * .6; g.strokeStyle = '#fbf7ef'; g.stroke(); g.lineCap = 'butt';
      along(0, r * .74, r * .5, 'rgba(110,70,64,.22)'); along(0, -r * .42, r * .34, 'rgba(255,255,255,.55)');

      const LIMIT = .14, soft = (a) => LIMIT * Math.tanh(a / LIMIT);
      for (const t of tags) {
        t.dip = dip(t.x - pos);
        const a = soft(t.tilt) * 1.25, b = soft(t.lean), y = raf ? t.dip : Math.round(t.dip * dpr) / dpr, kx = shift - Math.sin(a) * hang, ky = y + (Math.cos(a) - 1) * hang;
        t.loop.style.transform = `translate(${shift.toFixed(2)}px, ${y.toFixed(2)}px) rotate(${a.toFixed(4)}rad)`;
        t.label.style.transform = `${Math.abs(t.twist) > .002 ? 'perspective(1300px) ' : ''}translate(${kx.toFixed(2)}px, ${ky.toFixed(2)}px) rotate(${b.toFixed(4)}rad) skewX(${t.flex.toFixed(4)}rad)${Math.abs(t.twist) > .002 ? ` rotateY(${t.twist.toFixed(4)}rad)` : ''}`;
      }
    }

    /* ------------ where the line is
       pos is the truth. The scroller gets the nearest whole pixel inside its range, the labels carry the rest,
       so the line moves smoothly at any speed and gives a little when it is pulled past its ends. */
    function place() {
      const at = Math.round(clamp(pos, 0, max));
      if (at !== put) { scroller.scrollLeft = at; put = at; }
      shift = at - pos;
    }
    /* While we move the line ourselves the browser must not snap it. */
    let driven = false;
    const drive = (on) => { if (on === driven) return; driven = on; put = -1; scroller.classList.toggle('is-driven', on); };
    const nearest = (x) => stops.reduce((best, s, i) => (Math.abs(s - x) < Math.abs(stops[best] - x) ? i : best), 0);
    function mark() {
      const i = nearest(mode === 'glide' ? goal : mode === 'away' ? 0 : pos);
      arrows.forEach((b) => b.setAttribute('aria-disabled', String(+b.dataset.go < 0 ? i === 0 : i === stops.length - 1)));
    }
    function glide(to, k = 8) { goal = to; stiff = k; mode = 'glide'; drive(true); mark(); wake(); }
    function go(step, from) {
      if (mode === 'away') arrive();
      const i = nearest(mode === 'glide' ? goal : pos), n = clamp(i + step, 0, stops.length - 1);
      if (Site.calm) { scroller.scrollLeft = stops[n]; pos = stops[n]; mark(); return; }
      hand = from;
      if (n === i && Math.abs(pos - stops[i]) < 2) speed += step * 420; // the end of the line: it gives, and comes back
      glide(stops[n]);
    }

    /* ------------ the swing
       lean' = q + pull, q' = -pace * lean - air * q. The pull is the speed of the line itself, so a jerk throws a label
       and a steady pull only makes it trail. Every label feels the pull a moment after the one nearer the hand. */
    const PULL = 3.9e-4, AIR = 2.1, trail = new Float32Array(64); let head = 0;
    function swing(dt) {
      const v = 2600 * Math.tanh(-speed / 2600);
      trail[head = (head + 1) & 63] = v;
      tautV += (-90 * (taut - Math.min(1, Math.abs(v) / 2400)) - 5.2 * tautV) * dt; taut += tautV * dt;
      for (const t of tags) {
        t.grip += ((t === held ? -.45 : 1) - t.grip) * Math.min(1, 14 * dt);
        const late = Math.min(60, Math.abs(t.x - pos - hand) / 6500 / dt | 0), pull = PULL * t.grip * trail[(head - late) & 63];
        t.q += (-t.pace * t.lean - AIR * t.q) * dt; t.lean += (t.q + pull) * dt;
        t.flex += (clamp((t.q + pull) * .05, -.035, .035) - t.flex) * Math.min(1, 11 * dt); // cloth: the foot of the label trails
        t.p += (-210 * (t.tilt - t.lean * 1.1) - 8 * t.p) * dt; t.tilt += (t.p + pull * 2.2) * dt;
        t.spin += (-15 * t.twist - 1.5 * t.spin) * dt; t.twist += t.spin * dt;
        t.bob += (-130 * (t.load - 1) - 4.6 * t.bob) * dt; t.load += t.bob * dt;
      }
    }
    const quiet = () => Math.abs(taut) < .002 && Math.abs(tautV) < .02 && tags.every((t) => Math.abs(t.lean) < .0006 && Math.abs(t.q) < .004 && Math.abs(t.tilt) < .0008 && Math.abs(t.p) < .01 && Math.abs(t.twist) < .0015 && Math.abs(t.spin) < .006 && Math.abs(t.load - 1) < .003 && Math.abs(t.bob) < .03);

    function tick(now) {
      const span = clamp((now - last) / 1000, .001, .05), was = pos; last = now;
      if (mode === 'drag') { pos = drag.to; speed = mix(speed, (pos - was) / span, 1 - Math.exp(-span * 60)); }
      else if (mode === 'native') {
        pos = scroller.scrollLeft; put = -1; shift *= Math.exp(-span * 14);
        speed = mix(speed, (pos - was) / span, 1 - Math.exp(-span * 50));
      } else if (mode === 'rest' || mode === 'away') speed = 0;
      brush(span);
      const n = Math.max(1, Math.ceil(span * 240)), dt = span / n;
      for (let i = 0; i < n; i++) {
        if (mode === 'glide') { speed += (-stiff * stiff * (pos - goal) - 2 * stiff * speed) * dt; pos += speed * dt; }
        swing(dt);
      }
      if (mode === 'glide' && Math.abs(pos - goal) < .25 && Math.abs(speed) < 3) { pos = goal; speed = 0; place(); mode = 'rest'; drive(false); }
      if (mode !== 'native') place();
      else if (!touching && (driven && lifted ? now - lifted > 50 && Math.abs(speed) < 200 : Math.abs(speed) < 1 && now - scrolled > 120)) {
        const end = stops[nearest(pos + speed * .3)];
        if (driven && Math.abs(end - pos) > 1) glide(end, 7); else { mode = 'rest'; speed = shift = 0; drive(false); mark(); }
      }
      if (seen && !(quiet() && (mode === 'rest' || (mode === 'drag' && Math.abs(speed) < 1)))) { raf = requestAnimationFrame(tick); draw(); return; }
      raf = 0;
      if (seen) tags.forEach((t) => Object.assign(t, { lean: 0, q: 0, tilt: 0, p: 0, flex: 0, twist: 0, spin: 0, load: 1, bob: 0 }));
      draw();
    }
    function wake() { if (raf || !seen) return; last = performance.now() - 8; raf = requestAnimationFrame(tick); }

    /* ------------ touch, trackpad, find in page: the browser scrolls and the labels follow */
    let scrolled = 0, touching = false, lifted = 0;
    scroller.addEventListener('scroll', () => {
      if (Site.calm) { pos = scroller.scrollLeft; if (!raf) draw(); mark(); return; }
      if (mode === 'glide' || mode === 'drag' || mode === 'away') return;
      scrolled = performance.now(); mode = 'native'; mark(); wake();
    }, { passive: true });
    const letGo = () => { if (mode === 'glide') { mode = 'native'; scrolled = performance.now(); } };
    scroller.addEventListener('touchstart', (e) => { touching = true; hand = e.touches[0].clientX; letGo(); }, { passive: true });
    ['touchend', 'touchcancel'].forEach((n) => scroller.addEventListener(n, () => { touching = false; scrolled = lifted = performance.now(); if (mode === 'native') wake(); }, { passive: true }));
    /* A trackpad scrolls natively. A wheel that clicks turns one label per click, or the browser would pull each small step back. */
    let turned = 0, clicks = false;
    scroller.addEventListener('wheel', (e) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      if (e.timeStamp - turned > 200) clicks = Math.abs(e.wheelDeltaX) >= 120 && e.wheelDeltaX % 120 === 0;
      turned = e.timeStamp;
      if (clicks) { e.preventDefault(); go(Math.sign(e.deltaX), e.clientX); } else { hand = e.clientX; lifted = 0; letGo(); }
    }, { passive: false });

    /* ------------ a mouse takes hold of the line */
    const drag = { id: null, x: 0, from: 0, to: 0, moved: false, path: [] };
    const under = (x, y) => tags.find((t) => Math.abs(x - (t.x - pos)) < t.wide / 2 && y > level + t.dip && y < level + t.dip + hang + t.high) || null;
    const give = (over) => { const room = wide * .45; return over * .55 / (1 + over * .55 / room); };
    scroller.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'mouse' || e.button || mode === 'away') return;
      Object.assign(drag, { id: e.pointerId, x: e.clientX, from: pos, to: pos, moved: false, path: [[e.timeStamp, pos]] });
      if (mode === 'glide') { mode = 'drag'; } // caught in flight
    });
    scroller.addEventListener('pointermove', (e) => {
      if (drag.id !== e.pointerId) { if (e.pointerType === 'mouse') { point = [e.clientX, e.clientY]; if (!Site.calm) wake(); } return; }
      if (!e.buttons) { drop(e); return; } // let go somewhere we could not see
      const d = e.clientX - drag.x;
      if (!drag.moved) {
        if (Math.abs(d) < 4) return;
        drag.moved = true; drag.x = e.clientX; drag.from = pos; drag.path[0][1] = pos + d; scroller.setPointerCapture(e.pointerId); scroller.classList.add('is-held');
        hand = e.clientX; held = under(e.clientX, e.clientY - box.getBoundingClientRect().top); mode = 'drag'; drive(true);
      }
      const raw = drag.from - (e.clientX - drag.x);
      drag.to = raw < 0 ? -give(-raw) : raw > max ? max + give(raw - max) : raw; hand = e.clientX;
      drag.path.push([e.timeStamp, drag.to]); while (drag.path.length > 2 && e.timeStamp - drag.path[0][0] > 90) drag.path.shift();
      if (Site.calm) { pos = drag.to = clamp(raw, 0, max); place(); draw(); } else wake();
    });
    function drop(e) {
      if (drag.id !== e.pointerId) return;
      drag.id = null; held = null; scroller.classList.remove('is-held'); point = null;
      if (mode !== 'drag') return;
      const [t0, x0] = drag.path[0], [t1, x1] = drag.path[drag.path.length - 1];
      const v = drag.moved && t1 > t0 && e.timeStamp - t1 < 60 ? (x1 - x0) / (t1 - t0) * 1000 : 0;
      if (Site.calm) { const s = stops[nearest(pos)]; pos = s; place(); mode = 'rest'; drive(false); draw(); mark(); return; }
      // It runs on with the speed it had, and comes to rest at a label.
      let n = nearest(pos + v * .3); const now = nearest(drag.from);
      if (Math.abs(v) > 260 && n === now) n = clamp(now + Math.sign(v), 0, stops.length - 1);
      speed = clamp(v, -5200, 5200); const far = stops[n] - pos;
      glide(stops[n], far * v > 0 ? clamp(Math.abs(v / far), 4.2, 10) : 7);
    }
    scroller.addEventListener('pointerup', drop); scroller.addEventListener('pointercancel', drop);
    scroller.addEventListener('dragstart', (e) => e.preventDefault());

    /* ------------ a pointer that brushes past, and a tap */
    let point = null, prev = null;
    function brush(span) {
      if (!point) return;
      const r = box.getBoundingClientRect(), x = point[0], y = point[1] - r.top; point = null;
      if (prev && last - prev[2] < 120) {
        const dx = clamp(x - prev[0], -90, 90), t = under(x, y) || under(prev[0], prev[1]);
        if (t && dx) { // a quick sweep swings it, a slow one while reading hardly does
          const low = clamp((y - level - t.dip) / (t.high + hang)), side = clamp((x - t.x + pos) / (t.wide / 2), -1, 1), push = dx * clamp(Math.abs(dx) / (last - prev[2]) / 1.8, .3, 1.15);
          t.q -= push * low * 1.9e-3; t.spin += push * side * 3e-3; t.bob += Math.abs(push) * .005;
        }
      }
      prev = [x, y, last];
    }
    scroller.addEventListener('pointerleave', () => { prev = point = null; });
    scroller.addEventListener('click', (e) => {
      if (drag.moved) { drag.moved = false; return; }
      if (Site.calm) return;
      const t = under(e.clientX, e.clientY - box.getBoundingClientRect().top); if (!t) return;
      const side = clamp((e.clientX - t.x + pos) / (t.wide / 2), -1, 1); t.spin += side * 1.1; t.q -= side * .16; t.bob += 1.6; wake();
    });

    /* ------------ keys and buttons */
    scroller.addEventListener('keydown', (e) => {
      const to = { ArrowRight: 1, ArrowLeft: -1, Home: -99, End: 99 }[e.key];
      if (!to || e.metaKey || e.ctrlKey || e.altKey) return;
      e.preventDefault(); go(to, to > 0 ? 0 : wide);
    });
    arrows.forEach((b) => b.addEventListener('click', () => { const to = +b.dataset.go; go(to, to > 0 ? 0 : wide); }));

    /* ------------ the line is pulled in from the right, and the labels weigh it down as they come */
    function arrive() { if (mode !== 'away') return; scroller.scrollLeft = 0; hand = 0; speed = wide * 1.9; glide(0, 3.7); }

    matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', () => { mode = 'rest'; speed = shift = 0; drive(false); fit(); });
    box.classList.add('is-strung');
    if (!Site.calm) { mode = 'away'; onSight(box, .28, () => { seen = true; arrive(); wake(); }); }
    new IntersectionObserver(([e]) => { seen = e.isIntersecting; box.classList.toggle('is-near', seen); if (seen && mode !== 'away') wake(); }, { rootMargin: '80px' }).observe(box);
    canvas.addEventListener('contextrestored', draw);
    // One frame later, because fit() changes the height of the part that the beans above are watching.
    Site.onLang(fit); new ResizeObserver(() => requestAnimationFrame(fit)).observe(box); document.fonts?.ready.then(fit);
  }
})();
