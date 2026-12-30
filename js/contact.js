/*
  Contact. The telephone number and the LINE code are cross-stitched into the cloth of this section.
    the number  is read from the page itself, so a new number in index.html is stitched by itself
    the code    is read from the small drawing in .contact-code, which is also what paper and a page without scripts show
  The cloth, the number and the code share one grid of holes. "u" is the size of one square of it, in CSS pixels.
*/
(() => {
  const root = document.querySelector('.contact'), { gsap, ScrollTrigger, Site } = window;
  if (!root || !Site) return;
  const $ = (s) => root.querySelector(s), dots = () => Math.min(3, Math.max(1, devicePixelRatio || 1));

  /* The digits on squared paper: # is one stitch. Drawn after the typeface of the headings. */
  const PAPER = [`
......######......  ......##  .....#######.....  .....#######.....  ............##...
....##########....  .....###  ...###########...  ...###########...  ...........###...
...###......###...  ....####  ..####.....####..  .####......####..  ...........###...
..###........###..  ########  .###........####.  .###........####.  ..........####...
.####.........###.  ########  .###.........###.  ###..........###.  .........#####...
.###..........###.  .....###  ###..........###.  ###..........###.  ........######...
.###..........###.  .....###  .##..........###.  ............####.  .......###.###...
###............###  .....###  .............###.  ...........####..  ......###..###...
###............###  .....###  ............####.  .....#..######...  ......##...###...
###............###  .....###  ...........####..  .....#########...  .....###...###...
###............###  .....###  ..........####...  .....#....#####..  ....###....###...
###............###  .....###  ........#####....  .............###.  ...###.....###...
###............###  .....###  .......####......  .............####  ..###......###...
.###..........###.  .....###  .....#####.......  ..............###  .###.......###...
.###..........###.  .....###  ....####.........  ###...........###  .###.......####..
.###..........###.  .....###  ..####...........  ###...........###  #################
..###........###..  .....###  ..###............  .###.........###.  ...........####..
...####....####...  .....###  .###.............  .####.......####.  ...........###...
....##########....  .....###  .################  ...############..  ...........###...
......######......  .....###  .###############.  .....#######.....  ...........###...
`, `
..#############..  ......#######.....  .###############.  .....########.....  .....#######......
..##############.  ....###########...  ################.  ...############...  ...###########....
..###............  ...####.....####..  .............###.  ..####......####..  ..####.....####...
..###............  ..####.......###..  ............####.  ..###........###..  .####........###..
.###.............  ..###.........###.  ............###..  .###.........####.  .###.........####.
.###.............  .###..............  ...........###...  .####........###..  .###..........###.
.###.............  .###....####......  ..........###....  ..####......####..  ####..........###.
.###########.....  .###.##########...  .........###.....  ..######...####...  ####..........###.
.#############...  .######....#####..  .........###.....  ....##########....  .###..........####
.####......####..  ######.......####.  ........###......  ....##########....  .###.........#####
............####.  #####.........###.  .......###.......  ..#####..#######..  .####.......######
.............###.  ####..........###.  .......###.......  .####.......#####.  ..#####....######.
.............####  .###..........####  ......###........  .###..........###.  ...##########.###.
..............###  .###..........####  .....####........  ###...........####  ......####....###.
###..........####  .###..........###.  .....###.........  ###............###  ..............###.
.###.........###.  .####.........###.  .....###.........  ####..........####  .###.........###..
.###........####.  ..###........####.  ....####.........  .###..........###.  .####.......####..
..####.....####..  ...####.....####..  ....###..........  .#####......####..  ..####.....####...
...###########...  ....###########...  ....###..........  ...############...  ...###########....
.....#######.....  ......#######.....  ....###..........  .....########.....  .....#######......
`];
  const HIGH = 20, digit = {};
  PAPER.forEach((sheet, s) => sheet.trim().split('\n').forEach((line) => line.trim().split(/\s+/).forEach((bit, i) => (digit[s * 5 + i] ||= []).push(bit))));

  /* ================================================================ thread and cloth */
  const SILK = '#c4124a', PALM = '#17564a', DAYS = ['#d3222f', '#eeb02f', '#e8649a', '#2f8a58', '#ea7a26', '#3f97d3', '#7a48b0'];
  const tint = (hex, by) => { const to = by < 0 ? 0 : 255, k = Math.abs(by); return `rgb(${[1, 3, 5].map((i) => { const v = parseInt(hex.slice(i, i + 2), 16); return Math.round(v + (to - v) * k); }).join()})`; };
  function chance(seed) { return () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  const sheet = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };

  /* One strand from hole to hole, thinner where it goes into the cloth. s: the square in screen dots; way 1 is /, -1 is \ */
  function strand(g, s, way, colour, rnd) {
    const m = s * .05, w = s * (.44 + rnd() * .05), bend = (rnd() - .5) * s * .08, x0 = m, x1 = s - m, y0 = way > 0 ? s - m : m, y1 = way > 0 ? m : s - m;
    const l = Math.hypot(x1 - x0, y1 - y0), nx = (y1 - y0) / l * way, ny = -(x1 - x0) / l * way, cx = s / 2 + nx * bend, cy = s / 2 + ny * bend, e = w * .25, b = w * .74, up = way > 0 ? 1 : -1;
    const p = new Path2D();
    p.moveTo(x0 + nx * e, y0 + ny * e); p.quadraticCurveTo(cx + nx * b, cy + ny * b, x1 + nx * e, y1 + ny * e); p.lineTo(x1 - nx * e, y1 - ny * e); p.quadraticCurveTo(cx - nx * b, cy - ny * b, x0 - nx * e, y0 - ny * e); p.closePath();
    const light = (rnd() - .5) * .12 + (way > 0 ? -.07 : .05);
    g.save(); g.shadowColor = 'rgba(52, 16, 30, .5)'; g.shadowBlur = s * .1; g.shadowOffsetX = s * .045; g.shadowOffsetY = s * .075; g.fillStyle = tint(colour, light); g.fill(p); g.restore();
    const q = g.createLinearGradient(cx - nx * w * .5, cy - ny * w * .5, cx + nx * w * .5, cy + ny * w * .5), top = ny < 0;        // the light comes from above
    [[0, -.36], [.3, -.06], [.62, .2], [.82, .05], [1, -.18]].forEach(([at, by]) => q.addColorStop(top ? at : 1 - at, tint(colour, Math.max(-.9, by + light)))); g.fillStyle = q; g.fill(p);
    // the twist of the floss
    g.save(); g.clip(p); g.lineWidth = Math.max(.6, s * .035); for (let i = 1; i < 6; i++) { const t = i / 6, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t, dx = (x1 - x0) / l * w * .35, dy = (y1 - y0) / l * w * .35;
      g.strokeStyle = 'rgba(30, 4, 14, .2)'; g.beginPath(); g.moveTo(x - nx * w * .5 - dx * up, y - ny * w * .5 - dy * up); g.lineTo(x + nx * w * .5 + dx * up, y + ny * w * .5 + dy * up); g.stroke(); } g.restore();
  }
  /* A little store of stitches of one colour, no two quite alike: row 0 the first strand, row 1 the second, row 2 both. */
  const KINDS = 9, store = new Map();
  function stitches(colour, s) {
    const key = colour + s; if (store.has(key)) return store.get(key);
    const o = Math.ceil(s * .35), z = s + o * 2, c = sheet(z * KINDS, z * 3), g = c.getContext('2d'), rnd = chance(s * 7 + parseInt(colour.slice(1), 16));
    for (let k = 0; k < KINDS; k++) {
      const a = sheet(z, z), b = sheet(z, z), ga = a.getContext('2d'), gb = b.getContext('2d'); ga.translate(o, o); gb.translate(o, o); strand(ga, s, 1, colour, rnd); strand(gb, s, -1, colour, rnd);
      g.drawImage(a, k * z, 0); g.drawImage(b, k * z, z); g.drawImage(a, k * z, z * 2); g.drawImage(b, k * z, z * 2);
    }
    const it = { c, z, o }; store.set(key, it); return it;
  }
  /* The cloth: squares of four by four threads with a hole at every corner. Its colour is --cotton in css/contact.css; this only adds light and shade. */
  function weave(s) {
    const n = 12, c = sheet(n * s, n * s), g = c.getContext('2d'), rnd = chance(41), T = 4, t = s / T, shade = (by) => `rgba(150, 84, 8, ${by})`;
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      g.fillStyle = shade(rnd() * .06); g.fillRect(x * s, y * s, s, s);
      for (let j = 0; j < T; j++) for (let i = 0; i < T; i++) { const over = (i + j) % 2; g.fillStyle = over ? 'rgba(255, 255, 255, .3)' : shade(.09); g.fillRect(x * s + i * t, y * s + j * t, t * (over ? 1 : .86), t * (over ? .86 : 1)); }
    }
    for (let y = 0; y <= n; y++) for (let x = 0; x <= n; x++) { const r = s * .27, q = g.createRadialGradient(x * s, y * s, 0, x * s, y * s, r); q.addColorStop(0, shade(.62)); q.addColorStop(.42, shade(.34)); q.addColorStop(1, shade(0)); g.fillStyle = q; g.fillRect(x * s - r, y * s - r, r * 2, r * 2); }
    return c.toDataURL();
  }

  /* ================================================================ a piece of stitching
     cells: [column, row, moment], in the order in which they are sewn. */
  function piece(host, cells, cols, rows, colour, ready = () => {}, ground = false) {
    const canvas = host.appendChild(document.createElement('canvas')), g = canvas.getContext('2d'), turns = new Map();
    canvas.setAttribute('aria-hidden', 'true');
    let s = 0, u = 0, begun = 0, sewn = 0, frame = 0, done = false;
    const stamp = (i, row, kind = colour, wide = 1) => {
      const [x, y] = cells[i], { c, z, o } = stitches(kind, s), k = (x * 7 + y * 13 + (x * y) % 5) % KINDS, w = z * wide;
      if (wide > .02) g.drawImage(c, k * z, row * z, z, z, (x + 1) * s + s / 2 - w / 2, (y + 1) * s - o, w, z);
      // Cloth between the threads makes many scanners fail, so every square of the code is also filled behind its stitch.
      if (ground) { g.save(); g.globalCompositeOperation = 'destination-over'; g.fillStyle = tint(colour, -.12); g.fillRect((x + 1) * s, (y + 1) * s, s, s); g.restore(); }
    };
    const all = () => { g.clearRect(0, 0, canvas.width, canvas.height); cells.forEach((_, i) => stamp(i, 2)); };
    function sew(now) {
      begun ||= now; const t = (now - begun) / 1000;
      // every stitch is two strands, the second a moment after the first
      while (sewn < cells.length * 2) { const i = sewn >> 1, second = sewn & 1; if (cells[i][2] + second * .05 > t) break; stamp(i, second); sewn++; }
      if (sewn < cells.length * 2) frame = requestAnimationFrame(sew); else { frame = 0; done = true; ready(); }
    }
    /* Under a pointer the stitches turn over and show the seven colours of the days for a moment. */
    const TURN = 150, STAY = 420;
    function play(now) {
      g.clearRect(0, 0, canvas.width, canvas.height);
      cells.forEach(([x], i) => {
        const from = turns.get(i); if (from === undefined || now < from) { stamp(i, 2); return; }
        const t = now - from, back = t - TURN * 2 - STAY, other = DAYS[Math.min(6, Math.floor(x / cols * 7))];
        if (t < TURN) stamp(i, 2, colour, 1 - t / TURN); else if (t < TURN * 2) stamp(i, 2, other, t / TURN - 1); else if (back < 0) stamp(i, 2, other);
        else if (back < TURN) stamp(i, 2, other, 1 - back / TURN); else if (back < TURN * 2) stamp(i, 2, colour, back / TURN - 1); else { turns.delete(i); stamp(i, 2); }
      });
      frame = turns.size ? requestAnimationFrame(play) : 0;
    }
    return {
      canvas, cells,
      size(size) { u = size; const k = dots(); s = Math.round(u * k); canvas.width = (cols + 2) * s; canvas.height = (rows + 2) * s; canvas.style.cssText = `width: ${(cols + 2) * u}px; height: ${(rows + 2) * u}px; margin: ${-u}px`; if (done || sewn) { if (!done) { cancelAnimationFrame(frame); done = true; ready(); } frame = 0; turns.clear(); all(); } },
      sew() { if (done || begun || frame) return; if (Site.calm) { done = true; all(); ready(); return; } frame = requestAnimationFrame(sew); },
      finish() { cancelAnimationFrame(frame); frame = 0; done = true; all(); },
      touch(x, y, reach) {
        if (!done || Site.calm) return; const now = performance.now(), r = canvas.getBoundingClientRect(), cx = (x - r.left) / u - 1.5, cy = (y - r.top) / u - 1.5;
        cells.forEach(([a, b], i) => { const d = Math.hypot(a - cx, b - cy); if (d < reach && !turns.has(i)) turns.set(i, now + d * 22); });
        if (turns.size && !frame) frame = requestAnimationFrame(play);
      },
    };
  }

  /* ================================================================ the number */
  const link = $('.contact-number'), groups = $('.contact-plain').textContent.trim().split(/\s+/);
  const NEXT = 3, WORD = 11, LINE = 6;        // empty squares between two digits, two groups, two lines
  function lay(lines) {
    const cells = []; let cols = 0, order = 0;
    lines.forEach((line, l) => { let x = 0; line.forEach((group, i) => { if (i) x += WORD - NEXT; [...group].forEach((ch) => {
      const map = digit[ch]; if (!map) return; const mine = [], start = order++ * .085;
      map.forEach((row, y) => { const bits = [...row].flatMap((c, k) => (c === '#' ? [k] : [])); (y % 2 ? bits.reverse() : bits).forEach((k) => mine.push([x + k, l * (HIGH + LINE) + y])); });
      mine.forEach((c, k) => cells.push([...c, start + k / mine.length * .9])); x += map[0].length + NEXT; }); }); cols = Math.max(cols, x - NEXT); });
    return { cells: cells.sort((a, b) => a[2] - b[2]), cols, rows: lines.length * (HIGH + LINE) - LINE };
  }
  const ways = [[groups], [groups.slice(0, -1), groups.slice(-1)], groups.map((group) => [group])].filter((w, i) => !i || groups.length > i).map(lay);
  const low = matchMedia('(max-height: 520px)');
  /* One line if the digits get tall enough that way, or else two or three. */
  function fit(room) {
    const k = dots(), sizes = ways.map((w) => Math.min(9, Math.floor(room / w.cols * k) / k));
    let i = sizes.findIndex((u) => u * HIGH >= (low.matches ? 56 : 84)); if (i < 0) i = ways.length - 1;
    return { way: i, u: sizes[i] };
  }

  /* ================================================================ the code */
  const drawing = $('.contact-code svg'), code = []; let frame = null, codePiece = null;
  if (drawing) {        // the section also works when the code has been taken out of index.html
    drawing.querySelector('path').getAttribute('d').replace(/M(\d+) (\d+)h(\d+)/g, (_, x, y, n) => { for (let i = 0; i < +n; i++) code.push([+x + i, +y, 0]); });
    const side = Math.max(...code.map(([x]) => x)) + 1;
    code.forEach((c) => { c[2] = c[1] / side * 1.5 + (c[1] % 2 ? side - c[0] : c[0]) / side * .16; }); code.sort((a, b) => a[2] - b[2]);
    frame = drawing.parentNode.insertBefore(document.createElement('div'), drawing); frame.className = 'contact-hoop'; frame.append(drawing);
    codePiece = piece(frame, code, side, side, PALM, undefined, true);
  }

  /* ================================================================ the needle
     Once the number is sewn, the needle comes up out of its last digit, draws the rest of the thread behind it, and is left in the cloth beside the buttons.
     Seen from the needle, its eye is at 0 and its point at "long". "gone" is how far the eye has come along the thread. */
  const NS = 'http://www.w3.org/2000/svg', art = (tag, more, into) => { const el = document.createElementNS(NS, tag); Object.entries(more).forEach(([k, v]) => el.setAttribute(k, v)); into?.append(el); return el; };
  const svg = art('svg', { class: 'contact-needle', 'aria-hidden': 'true', focusable: 'false' }), way = art('path', { fill: 'none' }), rest = { on: false };
  svg.innerHTML = `<defs><linearGradient id="contact-steel" gradientUnits="userSpaceOnUse" x1="0" x2="0"><stop stop-color="#77838d"/><stop offset=".3" stop-color="#fbfdff"/><stop offset=".55" stop-color="#b3bec7"/><stop offset="1" stop-color="#48535d"/></linearGradient><clipPath id="contact-out"><rect/><rect/></clipPath></defs>`;
  const thread = [['rgb(130 72 0 / .32)', 1.05, 1.6], [tint(SILK, -.38), 1, 0], [SILK, .74, 0], ['rgb(255 214 222 / .34)', .2, -.16]].map(([stroke, wide, down]) => { const p = art('path', { fill: 'none', stroke, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 2' }, svg); return { p, wide, down }; });
  const [shade, steel] = [0, 1].map(() => { const g = art('g', {}, svg), inner = art('g', { 'clip-path': 'url(#contact-out)' }, g); return { g, body: art('path', { 'fill-rule': 'evenodd' }, inner) }; }), pit = art('g', {}, svg), holes = [0, 1].map(() => art('ellipse', { fill: 'rgb(110 60 4 / .55)' }, pit));
  shade.body.setAttribute('fill', 'rgb(130 72 0 / .34)'); steel.body.setAttribute('fill', 'url(#contact-steel)'); steel.body.setAttribute('stroke', 'rgb(40 34 40 / .55)'); steel.body.setAttribute('stroke-width', '.4'); shade.g.before(pit);
  const bounds = svg.querySelectorAll('clipPath rect');
  /* Where the thread leaves the number, and where the needle is to lie. There is always room beside the shorter lines of the number or, if it is all in one line, beside the buttons. */
  function route(at) {
    const n = number.canvas.getBoundingClientRect(), X = (x) => n.left - at.left + (x + 1) * u, Y = (y) => n.top - at.top + (y + 1) * u, all = number.cells, most = (list) => Math.max(...list);
    const last = most(all.map(([, y]) => y)) + 1 - HIGH, line = all.filter(([, y]) => y >= last), edge = most(line.map(([x]) => x)), end = link.getBoundingClientRect().left - at.left + roomy(), spot = (p) => p.map((v) => v.toFixed(1));
    let from, eye, long, turn, bends, free = 0; const dir = () => [Math.cos(turn), Math.sin(turn)], behind = (by) => [eye[0] - dir()[0] * by, eye[1] - dir()[1] * by];
    if (shown < 2) from = [X(edge) + u, Y(most(line.filter(([x]) => x > edge - 2).map(([, y]) => y))) + u];
    if (!shown) {
      const c = $('.contact-copy').getBoundingClientRect(), late = new DOMMatrix(getComputedStyle($('.contact-acts')).transform).m42; free = end - (c.right - at.left); long = Math.min(124, Math.max(60, free * .14)); turn = Math.PI - .2;
      eye = [c.right - at.left + free * .36 + long, c.top - late - at.top + c.height / 2 - 6];
      const side = [end - 3, from[1] + (eye[1] - from[1]) * .55], sag = [eye[0] + (side[0] - eye[0]) * .56, eye[1] + 44];
      bends = [[from[0] + 7, from[1] + 5], [side[0], side[1] - 20], side, [side[0], side[1] + (sag[1] - side[1]) * .7], [sag[0] + (side[0] - sag[0]) * .55, sag[1]], sag, [sag[0] - (sag[0] - eye[0]) * .4, sag[1]], behind((sag[0] - eye[0]) * .45), eye];
    } else if (shown === 1) {
      free = end - from[0]; long = Math.min(96, Math.max(48, free * .27)); turn = -.24; eye = [from[0] + free * .56, from[1] - HIGH * u * .3];
      bends = [[from[0] + free * .2, from[1] + 14], behind(free * .3), eye];
    } else {
      const [x, y] = line.filter(([, y]) => y < last + 5).reduce((p, c) => (c[0] > p[0] ? c : p)), from0 = X(most(all.filter(([, y]) => y < last).map(([x]) => x)) + 1); free = end - from0; from = [X(x) + u, Y(y) + u * .5];
      long = Math.min(72, Math.max(44, free * .62)); turn = -Math.PI / 2 - .3; eye = [from0 + free * .66, Y(last) - (last * u) * .42]; bends = [[from[0] + 16, from[1] - 30], behind(56), eye];
    }
    svg.style.display = free < [260, 120, 60][shown] ? 'none' : '';        // a longer number may need the room itself
    way.setAttribute('d', `M${spot(from)}${bends.map((p, i) => (i % 3 ? ' ' : 'C') + spot(p)).join('')}`);
    const w = Math.max(3.1, long * .046), h = w / 2, e = long * .17; Object.assign(rest, { long, turn, w, total: way.getTotalLength() });
    const body = `M0 0C0 ${-h * .9} ${e * .15} ${-h * 1.2} ${e * .5} ${-h * 1.2}C${e * .8} ${-h * 1.2} ${e} ${-h} ${e * 1.3} ${-h}L${long * .66} ${-h}C${long * .84} ${-h * .9} ${long * .95} ${-h * .3} ${long} 0C${long * .95} ${h * .3} ${long * .84} ${h * .9} ${long * .66} ${h}L${e * 1.3} ${h}C${e} ${h} ${e * .8} ${h * 1.2} ${e * .5} ${h * 1.2}C${e * .15} ${h * 1.2} 0 ${h * .9} 0 0Z`, slit = `M${e * .2} 0C${e * .3} ${-h * .5} ${e * .8} ${-h * .5} ${e} 0C${e * .8} ${h * .5} ${e * .3} ${h * .5} ${e * .2} 0Z`;
    [shade, steel].forEach(({ body: b }) => b.setAttribute('d', body + slit)); const g = svg.querySelector('linearGradient'); g.setAttribute('y1', -h); g.setAttribute('y2', h);
    thread.forEach(({ p, wide, down }) => { p.setAttribute('d', way.getAttribute('d')); p.setAttribute('stroke-width', Math.max(2.2, u * .5) * wide); p.setAttribute('transform', `translate(${down * .5} ${down})`); });
  }
  /* part: 0 is under the last stitch, 1 is at rest. pinned: how far it has gone through the cloth again. */
  function draw(part, pinned) {
    const { long, w, turn, total } = rest, gone = -long + (total + long) * part, on = Math.max(0, gone), p = way.getPointAtLength(on), q = way.getPointAtLength(Math.min(total, on + 1.5)), o = way.getPointAtLength(Math.max(0, Math.min(total, on + 1.5) - 3)), a = part > .995 ? turn : Math.atan2(q.y - o.y, q.x - o.x), back = Math.min(0, gone), x = p.x + Math.cos(a) * back, y = p.y + Math.sin(a) * back, deg = a * 180 / Math.PI;
    thread.forEach(({ p: line }) => { line.setAttribute('stroke-dashoffset', 1 - on / total); line.style.opacity = on > 1 ? 1 : 0; });
    const lift = 1 - pinned * .5; [pit, steel.g].forEach((g) => g.setAttribute('transform', `translate(${x} ${y})rotate(${deg})`)); shade.g.setAttribute('transform', `translate(${x + 1.2 + 2 * lift} ${y + 1.6 + 4 * lift})rotate(${deg})`);
    const half = long * .09 * pinned, dip = [long * .56 - half, long * .56 + half], cut = [[-back, dip[0]], [Math.max(dip[1], -back), long + 2]]; bounds.forEach((r, i) => { r.setAttribute('x', cut[i][0]); r.setAttribute('width', Math.max(0, cut[i][1] - cut[i][0])); r.setAttribute('y', -w * 2); r.setAttribute('height', w * 4); });
    holes.forEach((h, i) => { h.setAttribute('cx', dip[i]); h.setAttribute('rx', w * .3 * pinned); h.setAttribute('ry', w * .52 * pinned); });
  }
  function leave() {        // the number is finished
    if (rest.on) return; rest.on = true; place(); svg.style.visibility = 'visible';
    if (Site.calm) { draw(1, 1); return; }
    const now = { part: 0, pinned: 0 }, show = () => draw(now.part, now.pinned); show();
    rest.play = gsap.timeline({ onUpdate: show, onComplete: () => { rest.play = null; } }).to(now, { part: 1, duration: 1.5, ease: 'power3.inOut' }).to(now, { pinned: 1, duration: .28, ease: 'power2.out' }, '-=.16');
  }

  /* ================================================================ on the page */
  let number = null, shown = -1, u = 0, seen = false;
  const roomy = () => link.parentNode.clientWidth - parseFloat(getComputedStyle(link.parentNode).paddingLeft) * 2;
  function place() {
    const next = fit(roomy());
    if (next.way !== shown) { number?.canvas.remove(); const w = ways[next.way]; number = piece(link, w.cells, w.cols, w.rows, SILK, () => setTimeout(leave, 120)); if (shown >= 0 && seen) { number.size(next.u); number.finish(); leave(); } shown = next.way; u = 0; }
    if (next.u !== u) {
      u = next.u; number.size(u); codePiece?.size(u); root.style.setProperty('--u', `${u}px`);
      const s = Math.round(u * dots()); root.style.setProperty('--cloth-size', `${u * 12}px`); root.style.setProperty('--cloth-holes', `url(${weave(s)})`);
    }
    // One grid for everything: the cloth starts at the number, and the code moves over by less than one square, to the left and down.
    const at = root.getBoundingClientRect(), n = link.getBoundingClientRect(), off = (a) => { const r = ((a % u) + u) % u; return u - r < .01 ? 0 : r; };
    root.style.setProperty('--cloth-x', `${off(n.left - at.left)}px`); root.style.setProperty('--cloth-y', `${off(n.top - at.top)}px`); root.style.setProperty('--cloth-end', `${off(at.bottom - n.top)}px`);
    if (frame) { const whole = frame.parentNode; whole.style.translate = ''; const f = frame.getBoundingClientRect(); whole.style.translate = `${-off(f.left - n.left)}px ${off(n.top - f.top)}px`; }
    // The needle moves along when the window or the words change.
    if (rest.on) { route(at); if (!rest.play) draw(1, 1); }
  }
  root.classList.add('is-live'); root.append(svg); place();
  // One frame later, because the code may change its size here, and with it the section that is being watched.
  new ResizeObserver(() => requestAnimationFrame(place)).observe(root);
  // Moved to another screen, the page can get finer pixels without changing its size.
  (function finer() { matchMedia(`(resolution: ${devicePixelRatio}dppx)`).addEventListener('change', () => { u = 0; place(); finer(); }, { once: true }); })();
  ScrollTrigger.create({ trigger: link, start: 'top 78%', once: true, onEnter: () => { seen = true; number.sew(); } });
  if (frame) ScrollTrigger.create({ trigger: frame, start: 'top 82%', once: true, onEnter: () => codePiece.sew() });
  link.addEventListener('pointermove', (e) => { if (e.pointerType !== 'touch') number.touch(e.clientX, e.clientY, 4.2); });
  link.addEventListener('pointerdown', (e) => number.touch(e.clientX, e.clientY, 9));

  /* ================================================================ taking the number along */
  const button = $('.contact-copy'), said = $('.contact-said'); let back = 0;
  button.addEventListener('click', async () => {
    const ok = await Site.copy(button.dataset.copy);
    clearTimeout(back); said.textContent = ''; said.classList.toggle('sr', ok); button.classList.toggle('is-done', ok);
    // Emptied first, so that a second copy is announced as well.
    requestAnimationFrame(() => { said.textContent = Site.say(ok ? { th: 'คัดลอกแล้ว', en: 'Copied' } : { th: 'คัดลอกไม่ได้ในเบราว์เซอร์นี้', en: 'This browser does not allow copying' }); });
    if (ok) { for (let i = 0; i < 4; i++) sparkle(i); }
    back = setTimeout(() => { button.classList.remove('is-done'); said.textContent = ''; }, ok ? 2600 : 6000);
  });
  /* The copied number answers: its stitches turn over once, from left to right. */
  function sparkle(i) { const r = number.canvas.getBoundingClientRect(); if (r.bottom > 0 && r.top < innerHeight) setTimeout(() => number.touch(r.left + r.width * (i + .5) / 4, r.top + r.height / 2, 40), i * 90); }
})();
