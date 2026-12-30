/*
  The stitched name. When somebody has booked, a needle embroiders their name into the cloth in front of their eyes,
  and a handful of grains is spilled beside it. Other scripts use it through window.Sew:
    Sew.name(host, text, { colour, deep })   { done, finish() }. Takes the place of what is in host, which only needs a width. It begins when it can
                                             be seen. done: true when it is finished, false if something else took its place
    Sew.grains(host, { count, floor, at })   { done, stop() }. The grains fall onto the lower edge of host, behind its words. All three may be left
                                             out: how many, how many pixels above the edge they lie, and where they fall (0 left, 1 right)
    Sew.stop(host)                           takes the grains away again. Without host: everywhere
  The digits in js/contact.js are drawn by hand on squared paper. A name can be anything in any script, so here it is written with
  the letters of the page on a hidden canvas, the middle line of every stroke is looked for, and threads are laid across that line,
  each as long as the stroke is wide just there. This is satin stitch, and even the small Thai tone marks keep their shape.
*/
(() => {
  const { Site } = window; if (!Site) return;
  const dots = () => Math.min(3, Math.max(1, devicePixelRatio || 1)), clamp = (low, v, high) => Math.min(high, Math.max(low, v)), far = (ax, ay, bx, by) => Math.hypot(bx - ax, by - ay);
  const sheet = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, Math.ceil(w)); c.height = Math.max(1, Math.ceil(h)); return c; };
  /* How far a picture may go beyond its place on the left and on the right without making the page wider. */
  const beside = (el, most) => { const r = el.getBoundingClientRect(); return [r.left, document.documentElement.clientWidth - r.right].map((v) => clamp(0, Math.floor(v), most)); };
  function chance(seed) { return () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  const probe = sheet(1, 1).getContext('2d'); probe.textAlign = 'left';        // also for writing that runs the other way

  /* ================================================================ the middle lines
     Ink is worn away from all sides until lines of one dot are left (Zhang and Suen, 1984). Whether a dot may go depends on its
     eight neighbours only, so all 256 cases are worked out once: 1 and 2 are the two rounds, 4 thins out steps, 8 says that nothing falls apart. */
  const CASE = new Uint8Array(256).map((_, c) => {
    const n = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => c >> i & 1), many = n.reduce((a, b) => a + b), turns = (list) => list.filter((v, i) => !v && list[(i + 1) % 8]).length;
    const whole = turns(n.map((v, i) => v | (i & 1 && n[i - 1] & n[(i + 1) % 8]))) === 1, thin = many > 1 && many < 7 && turns(n) === 1;
    return (thin && !(n[0] & n[2] & n[4]) && !(n[2] & n[4] & n[6]) ? 1 : 0) | (thin && !(n[0] & n[2] & n[6]) && !(n[0] & n[4] & n[6]) ? 2 : 0) | (whole && many > 1 && !(n[0] & n[2] & n[4] & n[6]) ? 4 : 0) | (whole ? 8 : 0);
  });
  const ring = (w) => [-w, 1 - w, 1, w + 1, w, w - 1, -1, -w - 1];        // from the one above, clockwise
  function* wear(ink, w, all) {
    const O = ring(w), round = (p) => { let c = 0; for (let i = 0; i < 8; i++) c |= ink[p + O[i]] << i; return CASE[c]; }, known = new Uint8Array(ink.length);
    let edge = all.filter((p) => { for (const o of O) if (!ink[p + o]) return (known[p] = 1); return 0; }), gone = 1; yield;
    while (gone) {
      gone = 0;
      for (let pass = 1; pass < 3; pass++) {
        const out = [], stay = []; for (const p of edge) (round(p) & pass ? out : stay).push(p);
        for (const p of out) { if (!(round(p) & 8)) { stay.push(p); continue; } ink[p] = 0; gone++; for (const o of O) if (ink[p + o] && !known[p + o]) { known[p + o] = 1; stay.push(p + o); } }
        edge = stay; yield;
      }
    }
    for (const p of edge) if (round(p) & 4) ink[p] = 0;
    return edge.filter((p) => ink[p]);
  }

  /* The lines as strokes of a pen: where several meet, the two that run on straightest are one stroke. thick: how wide a stroke is. */
  function trace(ink, w, line, thick) {
    const O = ring(w), nodes = new Map(), edges = new Set(), seen = new Uint8Array(ink.length), out = [];
    const links = (p) => { const l = []; for (let i = 0; i < 8; i++) if (ink[p + O[i]] && !(i & 1 && (ink[p + O[i - 1]] || ink[p + O[(i + 1) % 8]]))) l.push(p + O[i]); return l; };
    const spot = (p) => [p % w, Math.floor(p / w)], node = (p) => nodes.get(p) || nodes.set(p, { ends: [] }).get(p), length = (path) => path.reduce((sum, q, i) => (i ? sum + far(...path[i - 1], ...q) : 0), 0);
    const drop = (e) => { edges.delete(e); e.at.forEach((n) => { n.ends = n.ends.filter((x) => x.e !== e); }); };
    const follow = (from, at, stop) => { const path = [from, at]; for (let l = links(at); l.length === 2 && at !== stop; l = links(at)) { seen[at] = 1; const next = l[0] === from ? l[1] : l[0]; from = at; at = next; path.push(at); } return path; };
    for (const s of line) {
      const l = links(s); if (l.length === 2) continue;
      if (!l.length) out.push({ path: [spot(s)], group: {} });
      for (const q of l) if (!seen[q]) {
        const path = follow(s, q); if (path.length < 3 && s > q) continue;        // two neighbours find each other twice
        const e = { path: path.map(spot), at: [node(s), node(path[path.length - 1])], mate: [] }; e.long = length(e.path); e.at.forEach((n, side) => n.ends.push({ e, side })); edges.add(e);
      }
    }
    for (const s of line) if (!seen[s] && links(s).length === 2) { seen[s] = 1; out.push({ path: follow(s, links(s)[0], s).slice(0, -1).map(spot), closed: true, group: {} }); }
    // Two meeting points close to each other are one crossing.
    for (const e of [...edges]) { const [m, n] = e.at; if (m === n || m.ends.length < 3 || n.ends.length < 3 || e.long > thick * .6) continue; drop(e); n.ends.forEach((x) => { x.e.at[x.side] = m; m.ends.push(x); }); n.ends = []; }
    // Little spurs run into the corners of every stroke. They are no strokes themselves.
    for (let again = true; again;) {
      again = false;
      for (const n of nodes.values()) { if (n.ends.length < 3) continue; const spurs = n.ends.filter(({ e, side }) => e.at[1 - side].ends.length === 1 && e.long < thick * .8).sort((x, y) => y.e.long - x.e.long); if (spurs.length === n.ends.length) spurs.shift(); if (spurs.length) again = true; spurs.forEach(({ e }) => drop(e)); }
    }
    const top = (n) => { while (n.up) n = n.up; return n; };
    for (const e of edges) { const a = top(e.at[0]), b = top(e.at[1]); if (a !== b) a.up = b; }        // what hangs together is one letter, or one mark
    for (const n of nodes.values()) {
      const rays = n.ends.map((end) => { const { path } = end.e, last = path.length - 1, o = path[end.side ? last : 0], q = path[end.side ? Math.max(0, last - Math.round(thick)) : Math.min(last, Math.round(thick))], l = far(...o, ...q) || 1; return { end, x: (q[0] - o[0]) / l, y: (q[1] - o[1]) / l }; });
      const pairs = rays.flatMap((r, i) => rays.slice(i + 1).map((q) => [r.x * q.x + r.y * q.y, r.end, q.end])).sort((x, y) => x[0] - y[0]);
      for (const [bend, p, q] of pairs) if (!p.e.mate[p.side] && !q.e.mate[q.side] && (bend < -.3 || rays.length === 2)) { p.e.mate[p.side] = q; q.e.mate[q.side] = p; }
    }
    const used = new Set(), walk = (e, side) => {
      const path = [], first = e.at[side], group = top(first); let last;
      while (e && !used.has(e)) { used.add(e); path.push(...(side ? [...e.path].reverse() : e.path)); last = e.at[1 - side]; const m = e.mate[1 - side]; e = m?.e; side = m?.side; }
      out.push({ path, group, closed: !!e, free: [first.ends.length === 1, last.ends.length === 1] });
    };
    for (const side of [0, 1, 2]) for (const e of edges) if (!used.has(e) && !e.mate[side]) walk(e, side % 2);        // the third time round for rings
    return out;
  }

  /* ================================================================ a path for the threads */
  const at = (list, i, closed) => list[closed ? ((i % list.length) + list.length) % list.length : clamp(0, i, list.length - 1)];
  function soften(path, closed, r) {
    if (path.length < 4) return path;
    for (let k = 0; k < 3; k++) path = path.map((_, i) => { const q = closed ? r : Math.min(r, i, path.length - 1 - i); let x = 0, y = 0; for (let j = -q; j <= q; j++) { const c = at(path, i + j, closed); x += c[0]; y += c[1]; } return [x / (q * 2 + 1), y / (q * 2 + 1)]; });
    return path;
  }
  function even(path, closed, step) {        // the same path in steps of one length
    const all = closed ? [...path, path[0]] : path, way = [0]; for (let i = 1; i < all.length; i++) way.push(way[i - 1] + far(...all[i - 1], ...all[i]));
    const long = way[way.length - 1], n = Math.max(1, Math.round(long / step)), out = [];
    for (let i = 0, j = 1; i < n + !closed; i++) { const s = long * i / n; while (j < way.length - 1 && way[j] < s) j++; const a = all[j - 1], b = all[j] || a, f = b === a ? 0 : (s - way[j - 1]) / (way[j] - way[j - 1] || 1); out.push([a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]); }
    return out;
  }
  /* A sharp corner is sewn as two rows that lie over each other, a bend as one. */
  const CORNER = 1.05;
  function legs(s, thick) {
    const r = Math.max(2, Math.round(thick * .8)), { path, closed, group } = s, n = path.length, cuts = []; if (n <= r * 2) return [s];
    for (let i = closed ? 0 : r; i < (closed ? n : n - r); i++) {
      const [ax, ay] = at(path, i - r, closed), [x, y] = path[i], [bx, by] = at(path, i + r, closed), ux = x - ax, uy = y - ay, vx = bx - x, vy = by - y, turn = Math.abs(Math.atan2(ux * vy - uy * vx, ux * vx + uy * vy)), c = cuts[cuts.length - 1];
      if (turn < CORNER) continue; if (!c || i - c.i > r * 1.2) cuts.push({ i, turn }); else if (turn > c.turn) Object.assign(c, { i, turn });
    }
    if (!cuts.length) return [s];
    const first = closed ? cuts[0].i : 0, whole = closed ? [...path.slice(first), ...path.slice(0, first + 1)] : path, ends = [0, ...cuts.slice(closed ? 1 : 0).map((c) => c.i - first), whole.length - 1];
    return ends.slice(1).map((e, i) => ({ path: whole.slice(ends[i], e + 1), group, free: [closed || i > 0 || s.free[0], closed || i < ends.length - 2 || s.free[1]] }));
  }

  /* ================================================================ one line of the name, as stitches
     Gives legs: rows of threads [x, y, x, y], measured from the start of the line's baseline. This takes 5 to 20 thousandths of a
     second, so it is a function that can be stopped anywhere ("yield") and does its work in small portions between two frames. */
  const FAT = .02, SLANT = .5;
  function* stitches(text, size, font, rtl, thread) {
    const k = Math.min(6, 140 / size), big = size * k, pad = Math.ceil(big * .06) + 3, fat = /\p{sc=Han}/u.test(text) ? 0 : FAT;        // Chinese characters have no room for more
    probe.font = font(big); probe.direction = rtl ? 'rtl' : 'ltr'; const m = probe.measureText(text), X = pad + Math.max(0, m.actualBoundingBoxLeft), Y = pad + m.actualBoundingBoxAscent;
    const c = sheet(X + Math.max(m.actualBoundingBoxRight, m.width) + pad, Y + m.actualBoundingBoxDescent + pad), { width: w, height: h } = c, g = c.getContext('2d', { willReadFrequently: true });
    Object.assign(g, { font: font(big), direction: probe.direction, textAlign: 'left', lineJoin: 'round', lineWidth: fat * big }); yield; g.fillText(text, X, Y); yield; if (fat) g.strokeText(text, X, Y); yield;
    const soft = new Uint8Array(w * h), ink = new Uint8Array(w * h), out = [], picture = [], bands = [], BAND = 40; let all = [];
    for (let y = 0; y < h; y += BAND) {
      const { data } = g.getImageData(0, y, w, Math.min(BAND, h - y)), from = y * w, n = data.length / 4; bands.push(data);
      for (let q = 0; q < n; q++) { const i = q * 4, v = data[i + 3], p = from + q; soft[p] = v; if (v > 127) { ink[p] = 1; all.push(p); if (data[i] > 60 || data[i + 1] > 60 || data[i + 2] > 60) picture.push(p); } } yield;
    }
    if (all.length > soft.length * .6) return out;        // a browser that hides what is on a canvas
    if (picture.length) { yield* paint(picture); all = all.filter((p) => ink[p]); }
    if (!all.length) return out;
    const line = yield* wear(ink, w, all), thick = clamp(big * .03, all.length / Math.max(1, line.length) * .93, big * .3), lines = trace(ink, w, line, thick); yield; const list = lines.flatMap((s) => legs(s, thick)); yield;

    const depth = (x, y) => { const i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j, p = j * w + i; return i < 0 || j < 0 || i > w - 2 || j > h - 2 ? 0 : (soft[p] * (1 - u) + soft[p + 1] * u) * (1 - v) + (soft[p + w] * (1 - u) + soft[p + w + 1] * u) * v; };
    /* How far the ink goes from here in one direction. */
    const reach = (x, y, dx, dy, most) => { let last = 255; for (let s = 0; s < most; s += .5) { const v = depth(x + dx * s, y + dy * s); if (v < 128) return Math.max(0, s - .5 * (128 - v) / (last - v || 1)); last = v; } return most; };
    const w1 = thread * k, step = w1 * .86, most = thick * 3, give = (row, s) => { if (row.length) out.push({ row: row.map((r) => [(r[0] - X) / k, (r[1] - Y) / k, (r[2] - X) / k, (r[3] - Y) / k]), group: s.group, closed: s.closed }); };
    for (const s of list) {
      let P = soften(s.path, s.closed, Math.round(thick * .22)); const row = [], long = even(P, s.closed, 1).length;
      if (long < thick * (s.closed ? 2 : .9)) {        // a dot: threads across all of it
        const [x, y] = P[P.length >> 1], tx = .83, ty = -.56, a = reach(x, y, ty, -tx, most), b = reach(x, y, -ty, tx, most), n = Math.max(2, Math.round((a + b) / step));
        for (let i = 0; i < n; i++) { const o = (a + b) * (i + .5) / n - a, px = x - ty * o, py = y + tx * o, f = reach(px, py, tx, ty, most), e = reach(px, py, -tx, -ty, most); row.push([px - tx * e, py - ty * e, px + tx * f, py + ty * f]); }
        give(row, s); continue;
      }
      if (!s.closed && P.length > 4) {        // to the very end of the stroke, or just over the edge of the one it runs into
        const [a, b] = [0, 1].map((side) => {
          const Q = side ? [...P].reverse() : P, cut = Math.min(Q.length >> 1, Math.round(thick * .32)), o = Q[cut], q = at(Q, cut + Math.max(2, Math.round(thick * .7))), l = far(...q, ...o) || 1, dx = (o[0] - q[0]) / l, dy = (o[1] - q[1]) / l, r = Math.max(0, reach(...o, dx, dy, thick * 1.6) - w1 * .5);
          return { cut, tip: s.free[side] ? [[o[0] + dx * r, o[1] + dy * r]] : [] };
        });
        P = [...a.tip, ...P.slice(a.cut, P.length - b.cut), ...b.tip];
      }
      const E = even(P, s.closed, step), n = E.length, look = Math.max(1, Math.round(thick * .3 / step));
      const raw = E.map(([x, y], i) => {
        const p = at(E, i - look, s.closed), q = at(E, i + look, s.closed), l = far(...p, ...q) || 1, tx = (q[0] - p[0]) / l, ty = (q[1] - p[1]) / l;
        // The threads lie at a slant, like the strands of a cord, but straight at the ends so that these are cut off cleanly.
        const slant = SLANT * (s.closed ? 1 : Math.min(1, .15 + Math.min(i, n - 1 - i) * step / thick)), c = Math.cos(slant), d = Math.sin(slant), dx = tx * d - ty * c, dy = tx * c + ty * d;
        return [dx, dy, reach(x, y, dx, dy, most), reach(x, y, -dx, -dy, most)];
      });
      // Where strokes meet, the ink goes on and on. There a thread is no longer than its neighbours.
      const half = Math.min((n - 1) >> 1, Math.round(thick * 1.1 / step) + 1), usual = (i, j) => { const c = s.closed ? i : clamp(half, i, n - 1 - half), l = []; for (let q = -half; q <= half; q++) l.push(at(raw, c + q, s.closed)[j]); return l.sort((x, y) => x - y)[Math.floor(half * .7)] * 1.15; };
      raw.forEach(([dx, dy, p, q], i) => { const [x, y] = E[i], a = Math.max(w1 * .3, Math.min(p, usual(i, 2))), b = Math.max(w1 * .3, Math.min(q, usual(i, 3))); row.push([x - dx * b, y - dy * b, x + dx * a, y + dy * a]); });
      give(row, s); yield;
    }
    return out;

    /* An emoji cannot be written with one thread. It is filled with short stitches in its own colours. */
    function* paint(from) {
      const O = ring(w), w2 = thread * k, step = w2 * .95, long = w2 * 3.4, tx = .966, ty = -.259;
      for (const start of from) {
        if (!ink[start]) continue;
        const heap = [start], row = []; let u0 = Infinity, u1 = -Infinity, v0 = Infinity, v1 = -Infinity, many = 0; ink[start] = 0;
        while (heap.length) { const p = heap.pop(), x = p % w, y = Math.floor(p / w), u = x * tx + y * ty, v = y * tx - x * ty; many++; u0 = Math.min(u0, u); u1 = Math.max(u1, u); v0 = Math.min(v0, v); v1 = Math.max(v1, v); for (const o of O) if (ink[p + o]) { ink[p + o] = 0; heap.push(p + o); } }
        yield; if (many < w2 * w2) continue;
        for (let v = v0 + step / 2, n = 0; v < v1; v += step, n++) for (let u = u0 - long * (n % 3) / 3; u < u1; u += long) {
          let a = null, b = 0, seen = 0; const sum = [0, 0, 0];
          for (let s = 0; s <= long; s++) { const x = Math.round((u + s) * tx - v * ty), y = Math.round((u + s) * ty + v * tx); if (x < 0 || y < 0 || x >= w || y >= h || soft[y * w + x] < 128) continue; const data = bands[Math.floor(y / BAND)], i = ((y % BAND) * w + x) * 4; a ??= s; b = s; seen++; for (let j = 0; j < 3; j++) sum[j] += data[i + j]; }
          if (seen < 2) continue; const p = (s) => [((u + s) * tx - v * ty - X) / k, ((u + s) * ty + v * tx - Y) / k]; row.push([...p(a), ...p(b), sum.map((c) => c / seen)]);
        }
        out.push({ row, group: {}, picture: true }); yield;
      }
    }
  }

  /* ================================================================ the size of the letters, and one, two or three lines */
  const NEEDLE = 28, face = () => getComputedStyle(document.documentElement).getPropertyValue('--display').trim() || 'sans-serif';        // NEEDLE: the room it needs behind the last letter
  const cut = (text, by) => { try { return Array.from(new Intl.Segmenter('th', { granularity: by }).segment(text), (s) => s.segment); } catch { return text.match(/\P{M}[\p{M}ำ]*/gu) || [text]; } };
  /* side: 0 the lines begin at the left edge, .5 they are centred, 1 they end at the right edge */
  function arrange(text, wide, side = 0, high = Infinity) {
    const name = face(), font = (size) => `300 ${size}px ${name}`, rtl = /[\u0590-\u08ff\ufb1d-\ufdff\ufe70-\ufefc]/.test(text.match(/\p{L}/u)?.[0] || ''), measure = (t) => { const m = probe.measureText(t); return Math.max(0, m.actualBoundingBoxLeft) + Math.max(m.width, m.actualBoundingBoxRight); };
    probe.font = font(100); probe.direction = rtl ? 'rtl' : 'ltr';
    const room = (last) => wide - 2 - (last || side !== +rtl ? NEEDLE : 0), top = clamp(50, wide * .19, 84), gap = measure('a a') - measure('aa'); let best = null;
    // Lines end between two words. Only if the letters would get very small that way, a long word is divided.
    for (const [cost, bits] of [[1, text.match(/[^\s-]*[\s-]+|[^\s-]+/g) || [text]], [.8, cut(text, 'word')], [.6, cut(text, 'grapheme')]]) {
      if (best && (best.size >= 26 || bits.length < 2)) continue;
      const way = [0], n = bits.length; bits.forEach((_, i) => way.push(measure(bits.slice(0, i + 1).join(''))));
      const tries = [[0, n]]; for (let i = 1; i < n; i++) { tries.push([0, i, n]); for (let j = i + 1; j < n; j++) tries.push([0, i, j, n]); }
      for (const t of tries) {
        const many = t.length - 1; let size = top * [1, .86, .72][many - 1]; for (let i = 0; i < many; i++) size = Math.min(size, room(i === many - 1) / (way[t[i + 1]] - way[t[i]] - (/\s$/.test(bits[t[i + 1] - 1]) ? gap : 0) || 1) * 100);
        const worth = size * cost * [1, .8, .66][many - 1]; if (!best || worth > best.worth + .01) best = { worth, size, lines: t.slice(1).map((e, i) => bits.slice(t[i], e).join('').trim()) };
      }
    }
    const { lines } = best; let { size } = best, rows, pitch = 0, y = 0, whole = 0;
    for (let k = 0; k < 4; k++) {        // measured again at that size, because letters at the end of a line may lean over
      probe.font = font(size); rows = lines.map((t) => { const m = probe.measureText(t); return { text: t, wide: Math.max(m.width, m.actualBoundingBoxRight), up: m.actualBoundingBoxAscent, down: m.actualBoundingBoxDescent, ascent: m.fontBoundingBoxAscent, descent: m.fontBoundingBoxDescent }; });
      y = 5 + Math.max(rows[0].up, size * .7); pitch = Math.max(size * 1.04, ...rows.slice(1).map((r, i) => rows[i].down + r.up + size * .16)); whole = Math.ceil(y + pitch * (rows.length - 1) + Math.max(rows[rows.length - 1].down, size * .1) + 6);
      const fit = Math.min(1, high / whole, ...rows.map((r, i) => room(i === rows.length - 1) / r.wide)); if (fit > .996) break; size *= fit * .998;
    }
    const most = Math.max(...rows.map((r) => r.wide)), keep = side === .5 ? (most > wide - NEEDLE * 2 ? NEEDLE : 0) : side !== +rtl ? NEEDLE : 0, left = rtl ? keep : 0;
    rows.forEach((r, i) => { r.x = left + (wide - keep - r.wide) * side; r.y = y + pitch * i; });
    return { size, rows, wide, high: Math.min(high, whole), rtl, font, pitch, keep, thread: clamp(.85, size * .0225, 1.75), long: Math.min(clamp(26, size * .8, 60), rows.length > 1 ? pitch - 1 : 60) };
  }

  /* ================================================================ thread */
  const rgb = (any) => { probe.fillStyle = '#c4124a'; probe.fillStyle = any || ''; const hex = probe.fillStyle; return [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)); }, mix = (a, b, by) => a.map((v, i) => v + (b[i] - v) * by), css = (c, by = 1) => `rgba(${c.map(Math.round).join()}, ${by})`;
  const light = (c) => { const [r, g, b] = c.map((v) => { const s = v / 255; return s <= .04 ? s / 12.92 : ((s + .055) / 1.055) ** 2.4; }); return .2126 * r + .7152 * g + .0722 * b; }, contrast = (a, b) => { const x = light(a), y = light(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
  const BONE = [246, 236, 230], INK = [42, 14, 38], SHADES = 9;
  /* Four tones for each of nine shades: the edge, the body, the light on it, and the brightest spot. Yellow and pink alone cannot be read
     on light cloth, so the darker thread of the day goes round them until they can. */
  function tones(colour, deep, picture) {
    let d = deep, body = colour; if (!picture) { for (let i = 0; i < 30 && contrast(d, BONE) < 4.8; i++) d = mix(d, INK, .05); for (let i = 0; i < 40 && contrast(body, BONE) < 2.15; i++) body = mix(body, d, .06); }
    const dark = mix(d, INK, .35), high = mix(colour, [255, 255, 255], .3), all = [dark, d, body, high].map((c, layer) => Array.from({ length: SHADES }, (_, i) => { const by = (i / (SHADES - 1) - .5) * .5; return css(mix(c, by < 0 ? dark : high, Math.abs(by)), layer === 3 ? .8 : 1); }));
    return Object.assign(all, { deep: css(d), dark: css(dark), body: css(body), high: css(high), shine: css(mix(colour, [255, 255, 255], .62)) });
  }
  const dyes = new Map(), dyed = (c) => { const near = c.map((v) => Math.round(v / 12) * 12), key = near.join(); if (!dyes.has(key)) { if (dyes.size > 400) dyes.clear(); dyes.set(key, tones(near, mix(near, INK, .3), true)); } return dyes.get(key); };
  /* A part of one thread, from a to b of its length. s: x, y, x, y, shade, tones. w: how thick it is */
  function lay(g, s, w, a, b) {
    const [x0, y0, x1, y1, shade, tone] = s, dx = x1 - x0, dy = y1 - y0, l = Math.hypot(dx, dy) || 1, up = dx > 0 ? w / l : -w / l;        // the light comes from above
    const part = (from, to, wide, colour, off) => { const f = Math.max(a, from), t = Math.min(b, to), ox = dy * up * off, oy = -dx * up * off; if (t < f) return; g.strokeStyle = colour; g.lineWidth = w * wide; g.beginPath(); g.moveTo(x0 + dx * f + ox, y0 + dy * f + oy); g.lineTo(x0 + dx * t + ox, y0 + dy * t + oy); g.stroke(); };
    part(0, 1, 1.06, tone[0][shade], 0); part(.02, .98, .8, tone[1][shade], 0); part(.14, .86, .66, tone[2][shade], .06); part(.3, .62, .3, tone[3][shade], .14);
  }
  /* The shadow of a thread on the cloth. Those of its neighbours add up to it. */
  const shadow = (g, s, w) => { g.strokeStyle = 'rgba(52, 16, 30, .07)'; g.lineWidth = w * 2.1; g.beginPath(); g.moveTo(s[0] + w * .28, s[1] + w * .5); g.lineTo(s[2] + w * .28, s[3] + w * .5); g.stroke(); };

  /* ================================================================ in which order, and when
     Letter after letter, and inside a letter always on to the nearest end of a stroke, so that the needle has short ways. */
  const LEAD = .2, TURN = .2, GROW = .07, END = .62, RATE = 240;        // seconds: the needle comes out, goes to the next line, one thread is laid, the last gesture
  const slow = (p) => { let t = p; for (let i = 0; i < 5; i++) t -= (t * .4 + .6 * t * t * (3 - 2 * t) - p) / (.4 + 3.6 * t * (1 - t)); return t; };        // the first and the last letters take longer
  function plot(rows, plan, tone, seed) {
    const side = plan.rtl ? -1 : 1, rnd = chance(seed), list = [], runs = []; let sum = 0;
    rows.forEach((all, r) => {
      const { x: ox, y: oy } = plan.rows[r], groups = new Map(), run = { from: list.length }; let here = null;
      all.forEach((l) => { const g = groups.get(l.group) || { legs: new Set(), a: Infinity, b: -Infinity }; groups.set(l.group, g); g.legs.add(l); l.mid = l.row.map((s) => [(s[0] + s[2]) / 2, (s[1] + s[3]) / 2]); l.mid.forEach(([x]) => { g.a = Math.min(g.a, x * side); g.b = Math.max(g.b, x * side); }); });
      for (const g of [...groups.values()].sort((p, q) => p.a + p.b - q.a - q.b)) while (g.legs.size) {
        let best = null; for (const l of g.legs) for (let i = 0; i < l.mid.length; i += l.closed ? 1 : Math.max(1, l.mid.length - 1)) { if (l.picture && i) break; const [x, y] = l.mid[i], cost = here ? far(...here, x, y) : x * side + y * .35; if (!best || cost < best.cost) best = { l, i, cost }; }
        const { l, i } = best, order = l.row.map((_, j) => j); g.legs.delete(l); if (here) sum += Math.min(9, best.cost / plan.thread / 5);
        (l.closed ? [...order.slice(i), ...order.slice(0, i)] : i ? order.reverse() : order).forEach((j) => {
          const s = l.row[j], lit = .5 + (rnd() - .5) * .44 + .32 * Math.cos(2 * (Math.atan2(s[3] - s[1], s[2] - s[0]) + .9)); here = l.mid[j];
          list.push([s[0] + ox, s[1] + oy, s[2] + ox, s[3] + oy, clamp(0, Math.round(lit * (SHADES - 1)), SHADES - 1), s[4] ? dyed(s[4]) : tone, sum++]);
        });
      }
      if (list.length > run.from) { run.to = list.length; runs.push(run); }
    });
    return { list, runs, sum };
  }
  function blur(v, r) { for (let k = 0; k < 3; k++) { const n = v.length, out = new Float32Array(n); let sum = 0; for (let j = -r; j <= r; j++) sum += v[clamp(0, j, n - 1)]; for (let i = 0; i < n; i++) { out[i] = sum / (r * 2 + 1); sum += v[Math.min(n - 1, i + r + 1)] - v[Math.max(0, i - r)]; } v = out; } return v; }
  const easeOut = (t) => 1 - (1 - t) ** 3, easeBoth = (t) => (t < .5 ? 4 * t ** 3 : 1 - 4 * (1 - t) ** 3);

  /* Where the needle is left: beside the last letter, flat if there is room, steep if not. */
  function goal({ list, runs }, plan) {
    const side = plan.rtl ? -1 : 1, last = plan.rows[plan.rows.length - 1], { size, long } = plan, run = runs[runs.length - 1]; let edge = null, end = -Infinity;
    for (let i = run.from; i < run.to; i++) for (const j of [0, 2]) { const x = list[i][j], y = list[i][j + 1]; end = Math.max(end, x * side); if (y > last.y - size * .62 && y < last.y + size * .08) { const v = x * side - Math.abs(y - last.y + size * .16) * .35; if (!edge || v > edge.v) edge = { v, x, y }; } }
    edge ||= { x: end * side, y: last.y }; const near = clamp(9, size * .18, 15), room = side > 0 ? plan.wide - end : -end;
    const lean = Math.acos(clamp(.2, (room - near - 5) / long, .95)), y = Math.min(last.y - 1, last.y - size * .25 + long * .5 * Math.sin(lean));
    return { x: (end + near) * side, y, a: side > 0 ? -lean : Math.PI + lean, from: edge };
  }
  /* Every moment of the needle, worked out beforehand: the place of its eye, its angle, how high it is held, and which part of it is under the cloth. */
  function moves(plot, plan) {
    const { list, runs } = plot, side = plan.rtl ? -1 : 1, { long } = plan, ahead = long * .16, rest = goal(plot, plan), film = [];
    runs.forEach((run, r) => {
      const lead = r ? TURN * .5 : LEAD;
      const t0 = list[run.from][6], t1 = list[run.to - 1][6], last = r === runs.length - 1, n = Math.max(2, Math.ceil((t1 - t0) * RATE)), px = new Float32Array(n), py = new Float32Array(n);
      for (let j = 0, i = run.from; j < n; j++) { const t = t0 + j / RATE; while (i < run.to - 2 && list[i + 1][6] < t) i++; const a = list[i], b = list[Math.min(run.to - 1, i + 1)], f = clamp(0, (t - a[6]) / (b[6] - a[6] || 1), 1); px[j] = (a[0] + a[2] + (b[0] + b[2] - a[0] - a[2]) * f) / 2; py[j] = (a[1] + a[3] + (b[1] + b[3] - a[1] - a[3]) * f) / 2; }
      const x = blur(px, 9), y = blur(py, 9), ax = blur(px, 3), ay = blur(py, 3), tilt = blur(y.map((v, j) => { const i = clamp(1, j, n - 2), vx = Math.abs(x[Math.min(n - 1, i + 1)] - x[i - 1]) * RATE / 2, vy = (y[Math.min(n - 1, i + 1)] - y[i - 1]) * RATE / 2; return -.2 + Math.atan2(vy * .55, vx * .5 + 420); }), 14);
      const pose = (j) => { const beat = .5 - .5 * Math.cos(j / RATE * Math.PI * 2 * 4.6), a = side > 0 ? tilt[j] : Math.PI - tilt[j], out = ahead * (1 + beat * 1.1); return { x: x[j] + Math.cos(a) * out, y: y[j] + Math.sin(a) * out, a, lift: .35 + beat * .8, sag: 3 + beat * 4, pin: 0, low: 0, high: long + 9, ax: ax[j], ay: ay[j] }; };
      const shots = []; for (let j = 0; j < n; j++) shots.push(pose(j));
      const first = shots[0], end = shots[n - 1], along = (p, by) => ({ ...p, x: p.x + Math.cos(p.a) * by, y: p.y + Math.sin(p.a) * by });
      const rise = Array.from({ length: Math.round(lead * RATE) }, (_, j, l = Math.round(lead * RATE)) => { const by = (long + ahead) * (1 - easeOut(j / l)); return { ...along(first, -by), low: Math.max(0, by - ahead) }; });        // out of the cloth, point first
      const sink = last ? [] : Array.from({ length: Math.round(TURN * RATE * .5) }, (_, j, l = Math.round(TURN * RATE * .5)) => { const by = (long * 1.3) * easeBoth((j + 1) / l); return { ...along(end, by), high: Math.max(0, long * 1.3 - by), lift: .2 }; });        // and in again at the end of a line
      const pull = { x: rest.x + Math.cos(rest.a) * long * .3, y: rest.y + Math.sin(rest.a) * long * .3 - 3 };
      const close = last ? Array.from({ length: Math.round(END * RATE) }, (_, j) => {        // the thread is pulled tight, then the needle goes back into the cloth
        const t = j / RATE / END, a = easeBoth(clamp(0, t / .5, 1)), b = easeOut(clamp(0, (t - .5) / .5, 1)), c = easeOut(clamp(0, t / .35, 1)), mid = (p, q, s) => p + (q - p) * s;
        return { x: mid(mid(end.x, pull.x, a), rest.x, b), y: mid(mid(end.y, pull.y, a) - Math.sin(a * Math.PI) * 6, rest.y, b), a: mid(end.a, rest.a, easeBoth(clamp(0, t / .62, 1))), lift: mid(mid(end.lift, 1.1, a), 0, b), sag: mid(mid(end.sag, 0, a), 5, b), pin: easeOut(clamp(0, (t - .62) / .38, 1)), low: 0, high: long + 9, ax: mid(end.ax, rest.from.x, c), ay: mid(end.ay, rest.from.y, c) };
      }) : [];
      film.push({ from: t0 - lead, to: last ? Infinity : t1 + TURN * .5, shots: [...rise, ...shots, ...sink, ...close] });
    });
    film.rest = { ...rest, lift: 0, sag: 5, pin: 1, low: 0, high: long + 9, ax: rest.from.x, ay: rest.from.y }; return film;
  }

  /* ================================================================ the needle, the same as in js/contact.js: its eye is at 0, its point at "long" */
  function needle(long) {
    const w = Math.max(2.6, long * .06), h = w / 2, e = long * .17;
    const body = new Path2D(`M0 0C0 ${-h * .9} ${e * .15} ${-h * 1.2} ${e * .5} ${-h * 1.2}C${e * .8} ${-h * 1.2} ${e} ${-h} ${e * 1.3} ${-h}L${long * .66} ${-h}C${long * .84} ${-h * .9} ${long * .95} ${-h * .3} ${long} 0C${long * .95} ${h * .3} ${long * .84} ${h * .9} ${long * .66} ${h}L${e * 1.3} ${h}C${e} ${h} ${e * .8} ${h * 1.2} ${e * .5} ${h * 1.2}C${e * .15} ${h * 1.2} 0 ${h * .9} 0 0ZM${e * .2} 0C${e * .3} ${-h * .5} ${e * .8} ${-h * .5} ${e} 0C${e * .8} ${h * .5} ${e * .3} ${h * .5} ${e * .2} 0Z`);
    const steel = probe.createLinearGradient(0, -h, 0, h); [[0, '#77838d'], [.3, '#fbfdff'], [.55, '#b3bec7'], [1, '#48535d']].forEach((s) => steel.addColorStop(...s));
    return { long, w, eye: e * .62, body, steel };
  }
  /* p: a moment out of moves(). tail: the loose end of the thread, as points */
  function draw(g, n, p, tail, tone, thick) {
    const { long, w } = n, c = Math.cos(p.a), s = Math.sin(p.a), ex = p.x + c * n.eye, ey = p.y + s * n.eye, half = long * .09 * p.pin, dip = [long * .56 - half, long * .56 + half], open = p.low <= 1 && p.high > n.eye;
    const cord = (path) => [['rgba(52, 16, 30, .2)', 1.05, 1.6 + p.lift * 1.5], [tone.dark, 1, 0], [tone.body, .72, 0], [tone.high, .22, -.16]].forEach(([colour, wide, down]) => { g.save(); g.translate(down * .4, down); g.strokeStyle = colour; g.lineWidth = thick * wide; g.stroke(path); g.restore(); });
    if (open && tail) { const path = new Path2D(); path.moveTo(ex, ey); for (let i = 1; i < tail.length - 1; i++) path.quadraticCurveTo(tail[i][0], tail[i][1], (tail[i][0] + tail[i + 1][0]) / 2, (tail[i][1] + tail[i + 1][1]) / 2); cord(path); }
    const clip = () => { const r = new Path2D(); r.rect(p.low, -w * 3, Math.max(0, Math.min(dip[0], p.high) - p.low), w * 6); r.rect(Math.max(dip[1], p.low), -w * 3, Math.max(0, Math.min(long + 9, p.high) - Math.max(dip[1], p.low)), w * 6); g.clip(r); };
    const set = (dx, dy, fill) => { g.save(); g.translate(p.x + dx, p.y + dy); g.rotate(p.a); clip(); g.fillStyle = fill; g.fill(n.body, 'evenodd'); if (!dx) { g.strokeStyle = 'rgba(40, 34, 40, .55)'; g.lineWidth = .4; g.stroke(n.body); } g.restore(); };
    set(1 + 2 * p.lift, 1.4 + 3.6 * p.lift, 'rgba(52, 16, 30, .24)');
    if (p.pin) { g.save(); g.translate(p.x, p.y); g.rotate(p.a); g.fillStyle = 'rgba(74, 40, 40, .5)'; dip.forEach((x) => { g.beginPath(); g.ellipse(x, 0, w * .32 * p.pin, w * .55 * p.pin, 0, 0, 7); g.fill(); }); g.restore(); }
    set(0, 0, n.steel);
    if (open) { const path = new Path2D(), dx = ex - p.ax, dy = ey - p.ay; path.moveTo(p.ax, p.ay); path.bezierCurveTo(p.ax + dx * .3, p.ay + dy * .3 + p.sag, p.ax + dx * .7, p.ay + dy * .7 + p.sag, ex, ey); cord(path); }
  }

  /* ================================================================ a name */
  /* Does a long piece of work in portions, so that everything else on the page goes on moving meanwhile. */
  function portions(work, then) { let id = 0; const go = () => { const end = performance.now() + 2; do { const { done, value } = work.next(); if (done) { then(value); return; } } while (performance.now() < end); id = requestAnimationFrame(go); }; id = requestAnimationFrame(go); return () => cancelAnimationFrame(id); }
  const clean = (text) => String(text ?? '').normalize('NFC').replace(/[\u0000-\u001f\u007f-\u009f\u2028\u2029]/g, ' ').replace(/[\u200b\u200e\u200f\u202a-\u202e\u2060-\u2069\ufeff]/g, '').replace(/\s+/g, ' ').trim();
  const SMALL = 15, EDGE = 14, TAIL = 9, names = new Set();        // SMALL: smaller letters than this are not stitched but written. EDGE: how far the picture goes beyond its place, for the needle and the shadows

  function name(host, text, { colour, deep } = {}) {
    names.forEach((n) => { if (n.host === host) n.end(); });
    const said = clean(text), box = document.createElement('span'), words = document.createElement('span'), tone = tones(rgb(colour), rgb(deep || colour)), many = cut(said, 'grapheme').length, seed = [...said].reduce((s, c) => (s * 31 + c.codePointAt(0)) | 0, 7);
    box.className = 'sew'; words.className = 'sew-text'; words.dir = 'auto'; box.style.setProperty('--sew-deep', tone.deep); box.append(words); host.replaceChildren(box);
    let plan = null, wide = 0, scale = 0, known = false, piece = null, work = null, pause = null, base = null, frame = 0, t = 0, ready = Site.calm, tell; const done = new Promise((yes) => { tell = yes; });        // t: seconds since the needle came out. ready: it is to be seen finished
    const canvas = (most) => { const k = scale, [left, right] = beside(box, most), c = box.appendChild(sheet((plan.wide + left + right) * k, (plan.high + EDGE * 2) * k)), g = c.getContext('2d'); c.setAttribute('aria-hidden', 'true'); c.style.cssText = `left: ${-left}px; top: ${-EDGE}px; width: ${c.width / k}px; height: ${c.height / k}px`; g.setTransform(k, 0, 0, k, left * k, EDGE * k); g.lineCap = g.lineJoin = 'round'; return g; };
    const pen = () => Math.max(1.3, plan.thread * 1.05);        // how thick the thread is where it hangs loose
    /* How its loose end lies in the end. */
    const curl = (p) => { const q = plan.long / 48, side = plan.rtl ? -1 : 1, n = plan.long * .105, x = p.x + Math.cos(p.a) * n, y = p.y + Math.sin(p.a) * n, along = (t, a, b, c) => 3 * a * t * (1 - t) ** 2 + 3 * b * t * t * (1 - t) + c * t ** 3; return Array.from({ length: TAIL }, (_, i) => [x + along(i / (TAIL - 1), -5, 3, 13) * q * side, y + along(i / (TAIL - 1), 8, 17, 14) * q]); };

    function* make() {
      const rows = []; for (const r of plan.rows) rows.push(yield* stitches(r.text, plan.size, plan.font, plan.rtl, plan.thread));
      const p = plot(rows, plan, tone, seed); if (!p.list.length) return null; yield;
      const lines = p.runs.length - 1, sewing = 1.5 + .75 * (1 - Math.exp(-many / 12)) - TURN * lines; p.runs.forEach((run, r) => { for (let i = run.from; i < run.to; i++) p.list[i][6] = LEAD + TURN * r + sewing * slow(p.list[i][6] / p.sum); }); yield;
      return { ...p, film: moves(p, plan), end: LEAD + sewing + TURN * lines };
    }
    const clear = () => { cancelAnimationFrame(frame); frame = 0; box.querySelectorAll('canvas').forEach((c) => c.remove()); };
    /* All of it at once. */
    function still() {
      clear(); const { list, film } = piece, g = base = canvas(EDGE), r = film.rest; piece = null; ready = true;
      list.forEach((s) => shadow(g, s, plan.thread)); list.forEach((s) => lay(g, s, plan.thread, 0, 1)); draw(g, needle(plan.long), r, curl(r), tone, pen()); tell(true);
    }
    function plain() { clear(); base = null; ready = true; box.classList.add('is-plain'); tell(true); }
    /* Stitch by stitch. What is laid stays on one canvas. Only what still moves is drawn again and again, on a second one above it. */
    function sew() {
      clear(); const reach = plan.long + 16, g = base = canvas(EDGE), o = canvas(reach), n = needle(plan.long), { list, film, end } = piece, w = plan.thread, tail = []; let before = 0, laid = 0, next = 0, scene = -1, swung = t;
      const moment = (t) => { let r = 0; while (r < film.length - 1 && t >= film[r + 1].from) r++; const { from, to, shots } = film[r], f = (t - from) * RATE, i = Math.floor(f); if (f < 0 || t > to) return null; const a = shots[Math.min(i, shots.length - 1)], b = shots[Math.min(i + 1, shots.length - 1)], now = { run: r }; for (const key in a) now[key] = a[key] + (b[key] - a[key]) * (f - i); return now; };
      /* The loose end is a chain of points. Each follows the one before it, a little late. This is worked out 120 times a second on every screen. */
      const swing = (p, t) => {
        const x = p.x + Math.cos(p.a) * n.eye, y = p.y + Math.sin(p.a) * n.eye, long = plan.long * .62 / (TAIL - 1), late = (t - end - END * .45) / (END * .5), home = late > 0 ? curl(p) : null, by = clamp(0, late, 1) ** 2;
        if (p.run !== scene) { scene = p.run; tail.length = 0; for (let i = 0; i < TAIL; i++) tail.push([x, y, x, y]); }
        for (let i = 1; i < TAIL; i++) { const q = tail[i], vx = (q[0] - q[2]) * .88, vy = (q[1] - q[3]) * .88; q[2] = q[0]; q[3] = q[1]; q[0] += vx - Math.cos(p.a) * .05; q[1] += vy + .15; }
        tail[0][0] = x; tail[0][1] = y;
        for (let r = 0; r < 5; r++) for (const by of [2, 1]) for (let i = by; i < TAIL; i++) {        // it keeps its length, and bends but does not fold
          const a = tail[i - by], b = tail[i], d = far(a[0], a[1], b[0], b[1]) || .01, want = by > 1 ? Math.max(d, long * 1.8) : long, f = (d - want) / d * (i > by ? .5 : 1), dx = (b[0] - a[0]) * f, dy = (b[1] - a[1]) * f; b[0] -= dx; b[1] -= dy; if (i > by) { a[0] += dx; a[1] += dy; }
        }
        if (home) tail.forEach((q, i) => { q[0] += (home[i][0] - q[0]) * by; q[1] += (home[i][1] - q[1]) * by; });
      };
      /* When the thread is pulled tight, light runs once over the finished name. */
      const gleam = () => {
        const q = (t - end - .04) / (END - .04); if (q <= 0 || q >= 1) return;
        const band = 26 + plan.size * .4, x = -band + (plan.wide + band * 2) * (plan.rtl ? 1 - easeBoth(q) : easeBoth(q)); o.lineWidth = w * .5;
        for (const s of list) { const d = Math.abs((s[0] + s[2]) / 2 + (s[1] - plan.high / 2) * .3 - x) / band; if (d >= 1) continue; o.strokeStyle = s[5].shine; o.globalAlpha = (1 - d) ** 2 * .9; o.beginPath(); o.moveTo(s[0] + (s[2] - s[0]) * .22, s[1] + (s[3] - s[1]) * .22 - w * .1); o.lineTo(s[0] + (s[2] - s[0]) * .72, s[1] + (s[3] - s[1]) * .72 - w * .1); o.stroke(); } o.globalAlpha = 1;
      };
      const show = (now) => {
        if (Site.calm) { still(); return; }        // switched off in the middle of it
        t += Math.min(.05, before ? (now - before) / 1000 : 1 / 60); before = now;
        const from = laid; while (laid < list.length && list[laid][6] + GROW <= t) laid++; next = Math.max(next, laid); while (next < list.length && list[next][6] <= t) next++;
        if (laid > from) { g.globalCompositeOperation = 'destination-over'; for (let i = from; i < laid; i++) shadow(g, list[i], w); g.globalCompositeOperation = 'source-over'; for (let i = from; i < laid; i++) lay(g, list[i], w, 0, 1); }
        o.clearRect(-reach, -EDGE, plan.wide + reach * 2, plan.high + EDGE * 2); for (let i = laid; i < next; i++) lay(o, list[i], w, 0, easeOut((t - list[i][6]) / GROW));
        gleam(); for (; swung < t; swung += 1 / 120) { const p = moment(swung); if (p) swing(p, swung); } const p = moment(t); if (p) draw(o, n, p, tail, tone, pen());
        if (t < end + END + .1) { frame = requestAnimationFrame(show); return; }
        const r = film.rest; draw(g, n, r, curl(r), tone, pen()); o.canvas.remove(); frame = 0; piece = null; ready = true; tell(true);
      };
      frame = requestAnimationFrame(show);
    }
    /* It waits until somebody can see it. Half of it is enough, or a small part for a moment. */
    function begin() {
      if (ready) { still(); return; } if (t) { sew(); return; }
      let late = 0; const go = () => { pause(); sew(); }, eye = new IntersectionObserver((all) => { const e = all[all.length - 1]; clearTimeout(late); if (e.intersectionRatio >= .5) go(); else if (e.isIntersecting) late = setTimeout(go, 1200); }, { threshold: [0, .5] }); eye.observe(box); pause = () => { pause = null; eye.disconnect(); clearTimeout(late); };
    }

    /* The place for the name is kept free at once, in the size it will have in the end. */
    function place() {
      if (!names.has(me)) return; if (!box.isConnected) { if (wide) end(); return; } const now = box.clientWidth; if (!now || !said || now === wide && scale === dots()) return;
      const side = { center: .5, right: 1, end: 1 }[getComputedStyle(box).textAlign.replace('-webkit-', '')] || 0, old = plan, size = scale; wide = now; scale = dots(); plan = arrange(said, wide, side);
      const { rows, pitch, keep, rtl } = plan, r = rows[0]; box.style.height = `${plan.high}px`; words.textContent = '';
      rows.forEach((row, i) => { const s = document.createElement('span'); s.textContent = row.text; if (i) words.append(said.includes(`${rows[i - 1].text} ${row.text}`) ? ' ' : document.createElement('wbr')); words.append(s); });        // one text in one piece, so that it is read out and copied like that
      Object.assign(words.style, { fontSize: `${plan.size}px`, lineHeight: `${pitch}px`, top: `${r.y - (pitch - r.ascent - r.descent) / 2 - r.ascent}px`, left: rtl ? `${keep}px` : 0, right: rtl ? 0 : `${keep}px`, textAlign: ['left', 'center', 'right'][side * 2] });
      pause?.(); work?.stop(); work = null; cancelAnimationFrame(frame); frame = 0; piece = null; box.classList.remove('is-plain');
      if (!known) return; if (plan.size < SMALL) { plain(); return; }
      if (old && base) Object.assign(base.canvas.style, { width: `${base.canvas.width / size * plan.size / old.size}px`, height: 'auto' });        // as good as it goes, until it is sewn in the new size. Then it goes on where it was
      const steps = make(), then = (p) => { work = null; piece = p; if (p) begin(); else plain(); }; work = { steps, then, stop: portions(steps, then) };
    }
    function finish() {
      if (ready && !work && !piece) return; ready = true;
      if (work) { const { steps, stop } = work; stop(); work = null; for (let s = steps.next(); ; s = steps.next()) if (s.done) { piece = s.value; break; } if (!piece) { plain(); return; } }
      if (piece) { pause?.(); still(); }
    }
    function end() { names.delete(me); watch.disconnect(); pause?.(); work?.stop(); cancelAnimationFrame(frame); work = piece = null; tell(false); }
    const me = { host, place, end, finish }, watch = new ResizeObserver(() => requestAnimationFrame(place)); if (!said) { tell(false); return { done, finish }; } names.add(me);        // in the next frame, because its own height changes too
    // The place is kept at once. The letters may not have been needed on this page before: then they are on their way now, and it is sewn when they are here.
    place(); Promise.race([document.fonts.load(`300 60px ${face().split(',')[0]}`, said), new Promise((yes) => setTimeout(yes, 1500))]).catch(() => {}).then(() => { if (!names.has(me)) return; known = true; wide = 0; place(); watch.observe(box); });
    return { done, finish };
  }

  /* ================================================================ the grains
     The six kinds that are in every compress, each a small solid body. a and b: half its length and width in millimetres. */
  const KINDS = [
    { a: 7.6, b: 3.3, dye: [122, 18, 36], gloss: .9, bend: .62, parts: 5 },        // red kidney bean
    { a: 5.1, b: 3.4, dye: [30, 30, 42], gloss: 1, bend: .12, parts: 3, mark: [[0, .34, .72, .15], [236, 232, 222]] },        // black bean
    { a: 4.1, b: 3.6, dye: [228, 190, 120], gloss: .4, parts: 3, mark: [[0, .3, .6, .17], [146, 92, 50]] },        // soybean
    { a: 4.3, b: 3.2, dye: [243, 233, 214], gloss: .35, slope: .2, parts: 3, mark: [[-.3, .8, .12, .13], [176, 120, 76]] },        // Job's tears
    { a: 2.8, b: 2.1, dye: [104, 146, 46], gloss: .7, parts: 3 },        // mung bean
    { a: 3.8, b: 1.3, dye: [252, 250, 243], gloss: .4, parts: 5 },        // white sticky rice
  ], HAND = [0, 5, 2, 4, 1, 3, 5, 4, 2, 0, 3, 5, 1, 4, 2, 5, 3, 4, 0, 1, 5, 4, 2, 3];        // the order in which they fall out of the hand
  const ANGLES = 24, SUN = [-.4, -.75, .53], HALF = (() => { const h = [SUN[0], SUN[1], SUN[2] + 1], l = Math.hypot(...h); return h.map((v) => v / l); })(), pictures = new Map();
  /* A picture of one grain, turned by "turn", at k dots per millimetre. The light stays where it is while the grain rolls, so each angle needs its own. */
  function picture(kind, turn, k) {
    const key = `${kind}/${turn}/${k.toFixed(2)}`; if (pictures.has(key)) return pictures.get(key);
    const { a, b, dye, gloss, bend = 0, slope = 0, mark } = KINDS[kind], edge = Math.ceil(k * 2.4), half = Math.ceil(a * k) + 2, size = half * 2, c = sheet(size, size), g = c.getContext('2d'), all = g.createImageData(size, size), { data } = all, cos = Math.cos(turn / ANGLES * Math.PI * 2), sin = Math.sin(turn / ANGLES * Math.PI * 2);
    for (let py = 0; py < size; py++) for (let px = 0; px < size; px++) {
      const X = (px + .5 - half) / k, Y = (py + .5 - half) / k, u = (X * cos + Y * sin) / a, wide = b * (1 + slope * u), v = (Y * cos - X * sin) / wide + bend * (u * u - .3), r2 = u * u + v * v; if (r2 > 1.5) continue;
      const r = Math.sqrt(r2), cover = clamp(0, (1 - r) * r / (Math.hypot(u / a, v / wide) || 1) * k + .5, 1); if (!cover) continue;
      const z = Math.sqrt(Math.max(0, 1 - r2)), n1 = u / a + 2 * bend * u * v / a, n2 = v / wide, n3 = z / wide, l = Math.hypot(n1, n2, n3) || 1, nx = (n1 * cos - n2 * sin) / l, ny = (n1 * sin + n2 * cos) / l, nz = n3 / l;
      const sun = Math.max(0, nx * SUN[0] + ny * SUN[1] + nz * SUN[2]), shine = Math.max(0, nx * HALF[0] + ny * HALF[1] + nz * HALF[2]), day = (.57 - .2 * ny + .54 * sun) * (.7 + .3 * nz), spot = gloss * (.85 * shine ** 60 + .16 * shine ** 9), i = (py * size + px) * 4;
      const m = mark ? clamp(0, (1 - ((u - mark[0][0]) / mark[0][1]) ** 2 - ((v - mark[0][2]) / mark[0][3]) ** 2) * 1.6, 1) * .85 : 0;        // the little scar, or the groove
      for (let j = 0; j < 3; j++) { const base = dye[j] + (m ? (mark[1][j] - dye[j]) * m : 0), dim = Math.min(1.06, day); data[i + j] = Math.min(255, base * dim + (255 - base * dim) * spot + (1 - dim) * [12, 4, 6][j]); }
      data[i + 3] = cover * 255;
    }
    g.putImageData(all, 0, 0);
    const whole = sheet(size + edge * 2, size + edge * 2), h = whole.getContext('2d'); h.shadowColor = 'rgba(52, 16, 30, .38)'; h.shadowBlur = k * 1.7; h.shadowOffsetX = k * .5; h.shadowOffsetY = k * 1.1; h.drawImage(c, edge, edge);
    const it = { c: whole, half: (half + edge) / k }; pictures.set(key, it); return it;
  }

  /* A grain is a row of balls stuck together, the largest that fit into its shape. That makes it roll, rock and lie down like a real one. */
  const PULL = 2600, TICK = 1 / 240;        // the pull of the earth in pixels per second, twice, and the length of one step
  function grain(kind, mm, x, y, rnd) {
    const { a, b, bend = 0, parts } = KINDS[kind], c = (a * a - b * b) / a, balls = Array.from({ length: parts }, (_, i) => { const at = c * (i / (parts - 1) * 2 - 1), u = at / a; return [at * mm, -bend * (u * u - .3) * b * mm, b * Math.sqrt(1 - at * at / (a * a - b * b)) * mm]; }), m = a * b;
    return { kind, x, y, vx: 0, vy: 0, turn: rnd() * 7, spin: (rnd() - .5) * 22, m, i: m * mm * mm * (a * a + b * b) / 4.6, balls, reach: a * mm, quiet: 0, still: false, on: false, gone: false };
  }
  /* The push between two grains, or between a grain and the table (no b). It acts at the point p, in the direction n. */
  function push(a, b, px, py, nx, ny, spring, grip) {
    const ax = px - a.x, ay = py - a.y, bx = b ? px - b.x : 0, by = b ? py - b.y : 0, vx = a.vx - a.spin * ay - (b ? b.vx - b.spin * by : 0), vy = a.vy + a.spin * ax - (b ? b.vy + b.spin * bx : 0), v = vx * nx + vy * ny; if (v >= 0) return 0;
    const ease = (ux, uy) => 1 / a.m + (ax * uy - ay * ux) ** 2 / a.i + (b ? 1 / b.m + (bx * uy - by * ux) ** 2 / b.i : 0), j = -(1 + (v < -70 ? spring : 0)) * v / ease(nx, ny), tx = -ny, ty = nx, f = clamp(-grip * j, -(vx * tx + vy * ty) / ease(tx, ty), grip * j), jx = nx * j + tx * f, jy = ny * j + ty * f;
    a.vx += jx / a.m; a.vy += jy / a.m; a.spin += (ax * jy - ay * jx) / a.i; if (b) { b.vx -= jx / b.m; b.vy -= jy / b.m; b.spin -= (bx * jy - by * jx) / b.i; } return j;
  }
  function tick(all, floor, age, wide) {        // wide: how far the table goes. Whatever rolls over its edge falls
    const tired = clamp(0, (age - 1.35) / .8, 1) * 14;        // after a while they all come to rest
    for (const g of all) { if (g.still) continue; g.vy += PULL * TICK; const slowly = 1 - TICK * (g.on ? 1.1 + tired : .1); g.vx *= slowly; g.spin *= g.on ? 1 - TICK * (3.2 + tired) : 1; g.x += g.vx * TICK; g.y += g.vy * TICK; g.turn += g.spin * TICK; g.on = false; const c = Math.cos(g.turn), s = Math.sin(g.turn); g.at = g.balls.map(([x, y, r]) => [g.x + x * c - y * s, g.y + x * s + y * c, r]); }
    for (let round = 0; round < 3; round++) {
      for (let i = 0; i < all.length; i++) {
        const a = all[i]; if (a.gone) continue;
        for (let j = i + 1; j < all.length; j++) {
          const b = all[j]; if (b.gone || a.still && b.still || Math.abs(a.x - b.x) > a.reach + b.reach || Math.abs(a.y - b.y) > a.reach + b.reach) continue;
          for (const p of a.at) for (const q of b.at) {
            const dx = p[0] - q[0], dy = p[1] - q[1], d = Math.hypot(dx, dy) || .01, deep = p[2] + q[2] - d; if (deep <= 0) continue;
            const nx = dx / d, ny = dy / d, hit = push(a, b, p[0] - nx * p[2], p[1] - ny * p[2], nx, ny, .3, .3); if (hit > 0) { if (a.still && Math.hypot(b.vx, b.vy) > 30) a.still = false; if (b.still && Math.hypot(a.vx, a.vy) > 30) b.still = false; }
            const by = deep * .3, share = a.still ? 0 : b.still ? 1 : b.m / (a.m + b.m); shift(a, nx * by * share, ny * by * share); shift(b, -nx * by * (1 - share), -ny * by * (1 - share)); if (!a.still) a.on ||= ny < -.4; if (!b.still) b.on ||= ny > .4;
          }
        }
        if (!a.still && a.x > 0 && a.x < wide) for (const p of a.at) { const deep = p[1] + p[2] - floor; if (deep <= 0) continue; push(a, null, p[0], floor, 0, -1, .48, .34); shift(a, 0, -deep * .5); a.on = true; }
      }
    }
    for (const g of all) { if (g.still || g.gone) continue; g.quiet = g.on && Math.hypot(g.vx, g.vy) < 16 && Math.abs(g.spin) < .7 ? g.quiet + TICK : 0; if (g.quiet > .1) { g.still = true; g.vx = g.vy = g.spin = 0; } }
  }
  const shift = (g, x, y) => { if (g.still) return; g.x += x; g.y += y; for (const p of g.at) { p[0] += x; p[1] += y; } };

  const spills = new Set(), SIDE = 30;        // SIDE: how far they can be seen rolling away beyond the edge
  function grains(host, { count, floor = 0, at } = {}) {
    stop(host); const rnd = chance(((host.clientWidth * 31 + Date.now()) | 0)); let k = 1, sharp = 0, left = 0, right = 0, canvas = null, g = null, all = [], wide = host.clientWidth, high = host.clientHeight - floor, mm = 1, frame = 0, age = 0, over = false, tell; const done = new Promise((yes) => { tell = yes; });
    host.classList.add('sew-spill');
    /* They fall where there are no words above the lower edge, if there is such a place. */
    const spot = () => {
      const box = host.getBoundingClientRect(), walk = document.createTreeWalker(host, NodeFilter.SHOW_TEXT), range = document.createRange(), taken = [[-1, 0], [wide, wide + 1]];
      while (walk.nextNode()) if (walk.currentNode.data.trim()) { range.selectNodeContents(walk.currentNode); for (const r of range.getClientRects()) if (r.width > 2 && r.bottom > box.bottom - floor - 46) taken.push([r.left - box.left, r.right - box.left]); }
      if (taken.length === 2) return .64; taken.sort((a, b) => a[0] - b[0]); let best = [0, .64], end = 0; for (const [a, b] of taken) { if (a - end > best[0]) best = [a - end, (a + end) / 2 / wide]; end = Math.max(end, b); } return best[0] > 60 ? clamp(.12, best[1], .88) : .64;
    };
    function open(top) {        // a canvas from "top" down to the lower edge
      canvas?.remove(); const h = high - top; [left, right] = beside(host, SIDE); sharp = dots(); k = Math.min(sharp, Math.sqrt(6e6 / ((wide + left + right) * h))); canvas = sheet((wide + left + right) * k, (h + 6) * k); canvas.className = 'sew-grains'; canvas.setAttribute('aria-hidden', 'true'); canvas.style.cssText = `left: ${-left}px; top: ${top}px; width: ${canvas.width / k}px; height: ${canvas.height / k}px`;
      g = canvas.getContext('2d'); g.setTransform(k, 0, 0, k, left * k, -top * k); host.prepend(canvas);
    }
    function paint(top) {
      g.clearRect(-SIDE, top, wide + SIDE * 2, high - top + 6);
      for (const b of all) { if (b.gone) continue; const up = high - b.y - b.balls[b.balls.length >> 1][2] * .6, near = clamp(0, 1 - up / 46, 1), a = fade(b); if (near > 0) { g.globalAlpha = near * near * .26 * a; g.fillStyle = '#34101e'; g.beginPath(); g.ellipse(b.x + 1, high + .6, b.reach * (.62 + .3 * Math.abs(Math.cos(b.turn))), 1.7, 0, 0, 7); g.fill(); } }
      for (const b of all) { if (b.gone) continue; const f = ((b.turn / Math.PI / 2 % 1) + 1) % 1 * ANGLES, turn = Math.round(f) % ANGLES, { c, half } = picture(b.kind, turn, mm * k), rest = (f - Math.round(f)) / ANGLES * Math.PI * 2, s = half * mm; g.save(); g.globalAlpha = fade(b); g.translate(b.x, b.y); g.rotate(rest); g.drawImage(c, -s, -s, s * 2, s * 2); g.restore(); }
      g.globalAlpha = 1;
    }
    const fade = (b) => clamp(0, 1 - Math.max(-b.x / Math.max(8, left - 8), (b.x - wide) / Math.max(8, right - 8), 0), 1);
    let owed = 0; const run = (time) => { for (owed += time; owed > TICK / 2; owed -= TICK) { age += TICK; tick(all, high, age, wide); } all.forEach((b) => { if (!b.gone && (b.x < -SIDE || b.x > wide + SIDE || b.y > high + 30)) b.gone = b.still = true; }); return all.every((b) => b.still) || age > 3.2; };
    /* Only the narrow strip in which they lie is kept. */
    function lie() { all = all.filter((b) => !b.gone); all.forEach((b) => { b.still = true; }); const top = Math.min(high - 4, ...all.map((b) => b.y - b.reach - 6)); open(top); paint(top); frame = 0; }
    function pour() {
      mm = clamp(1.4, wide / 290, 1.85); const n = count ?? Math.round(clamp(13, wide / 26, 22)), x = (at ?? spot()) * wide, span = Math.min(wide * .16, 70);
      all = HAND.slice(0, n).map((kind, i) => { const b = grain(kind, mm, x + (rnd() - .5) * span, -14 - i * 15 - rnd() * 34, rnd); b.vx = (rnd() - .5) * Math.min(420, wide * .7); b.vy = 260 + rnd() * 160; return b; });
    }
    function* warm() { for (let i = 0; i < ANGLES; i++) for (const kind of new Set(all.map((b) => b.kind))) { picture(kind, i, mm * k); yield; } }
    let stopWarm = null; const show = (now, before) => { const last = run(Math.min(.04, before ? (now - before) / 1000 : 1 / 60)); if (last) { lie(); over = true; tell(); return; } paint(0); frame = requestAnimationFrame((t) => show(t, now)); };
    const start = () => { if (!(wide = host.clientWidth)) return; high = host.clientHeight - floor; sharp = k = dots(); pour(); if (Site.calm) { while (!run(.1)); lie(); over = true; tell(); if (canvas.animate) canvas.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300 }); return; } open(0); stopWarm = portions(warm(), () => { stopWarm = null; frame = requestAnimationFrame(show); }); };
    /* The place got wider or narrower: they lie as before, and move apart where they would lie in each other. */
    function place() {
      if (!host.isConnected) { stop(host); return; } const w = host.clientWidth, h = host.clientHeight - floor; if (!w || (w === wide && h === high && sharp === dots())) return; if (!over) { if (w === wide && Math.abs(h - high) < 2) return; cancelAnimationFrame(frame); stopWarm?.(); if (!all.length) { start(); return; } while (!run(.1)); }
      const by = w / wide, down = h - high; wide = w; high = h; all.forEach((b) => { b.x *= by; b.y += down; b.still = false; b.quiet = 0; }); age = 2; for (let i = 0; i < 90; i++) run(TICK); lie(); if (!over) { over = true; tell(); }
    }
    const watch = new ResizeObserver(place), me = { host, place, stop() { spills.delete(me); watch.disconnect(); stopWarm?.(); cancelAnimationFrame(frame); const c = canvas; canvas = null; all = []; tell(); if (!c) return; if (Site.calm || !c.animate) c.remove(); else c.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 180, easing: 'ease-out', fill: 'forwards' }).finished.then(() => c.remove(), () => c.remove()); } };
    spills.add(me); start(); watch.observe(host);
    return { done, stop: me.stop };
  }
  const stop = (host) => [...spills].forEach((s) => { if (!host || s.host === host) s.stop(); });

  /* Moved to another screen, the page can get finer dots without changing its size. */
  (function finer() { matchMedia(`(resolution: ${devicePixelRatio}dppx)`).addEventListener('change', () => { [...names, ...spills].forEach((n) => n.place()); finer(); }, { once: true }); })();
  addEventListener('beforeprint', () => names.forEach((n) => n.finish()));

  window.Sew = { name, grains, stop };
})();
