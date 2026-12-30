/*
  Somebody else was faster. This pop-up says so, shows why, and offers the next time.
    const answer = await Taken.open({ problem: 'taken' | 'closed', by: [from, to], next: { day, start } | null, wish: { day, start, minutes }, sent })
  answer is { day, start } if the offer was accepted, or null to choose another time. sent: the visitor had already pressed Book.

  The picture is a tailor's tape with the hours of the day on it. A booking is a piece of cloth sewn onto the tape. The small compress
  of that day stands where the visitor wants to be, the other booking is sewn on under it, and it hops to the next free place.
  If that is on another day there are two tapes, one below the other: it jumps over to the second one and puts on the colour of that day.
  While it is open it listens to js/bookings.js. What it offers is always still free.
*/
(() => {
  const { gsap, Site, Times, Bookings } = window;
  if (!gsap || !Site || !Times || !Bookings || !window.HTMLDialogElement) return;        // then js/book.js asks in its own plain way
  const { clock } = Times, PHONE = '084 009 2266', NS = 'http://www.w3.org/2000/svg', NAMES = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
  const both = (pair) => `<span class="th" lang="th">${pair.th}</span><span class="en" lang="en">${pair.en}</span>`;
  const put = (el, pair) => { el.innerHTML = pair ? both(pair) : ''; el.hidden = !pair; if (pair) Site.thaiLines(el); };
  const make = (name, into, tag = 'div') => { const el = document.createElement(tag); el.className = name; into?.append(el); return el; };
  const art = (tag, more, into) => { const el = document.createElementNS(NS, tag); Object.entries(more).forEach(([k, v]) => el.setAttribute(k, v)); into?.append(el); return el; };
  const same = (a, b) => a?.day === b?.day && a?.start === b?.start;

  const box = make('taken', document.body, 'dialog');
  box.setAttribute('role', 'alertdialog'); box.setAttribute('aria-labelledby', 'taken-title'); box.setAttribute('aria-describedby', 'taken-text');
  box.innerHTML = `<div class="taken-cloth">
    <h2 class="taken-title" id="taken-title"></h2>
    <div class="taken-picture" aria-hidden="true">
      <svg class="taken-slit"><rect/></svg><svg class="taken-slit"><rect/></svg>
      <div class="taken-window"><div class="taken-strip"></div><i class="taken-dive"></i><i class="taken-dive"></i></div>
      <i class="taken-shade"></i><span class="taken-ball"><img alt="" width="434" height="597"><img alt="" width="434" height="597"></span>
    </div>
    <div class="taken-say">
      <div class="taken-text" id="taken-text"><p class="taken-why"></p><p class="taken-at"></p><p class="taken-note small"></p></div>
      <p class="taken-acts"><button class="button taken-yes" type="button"></button><a class="button taken-call" href="tel:+66840092266"></a><button class="link taken-no" type="button"></button></p>
      <p class="sr" role="status"></p>
    </div>
  </div>`;
  const $ = (s) => box.querySelector(s), $$ = (s) => [...box.querySelectorAll(s)];
  const picture = $('.taken-picture'), strip = $('.taken-strip'), ballBox = $('.taken-ball'), [dress, other] = $$('.taken-ball img'), shade = $('.taken-shade'), yes = $('.taken-yes'), call = $('.taken-call'), no = $('.taken-no'), said = $('[role="status"]'), text = $('.taken-text');
  put(call, { th: `โทร ${PHONE}`, en: `Call ${PHONE}` });

  let it = null;        // what is being told, as long as it is open: { wish, by, problem, sent, offer, lost, nearer, yes, leaving, answer }
  const now = () => Bookings.now(), state = (t) => Times.state(t.day, t.start, it.wish.minutes, Bookings.taken(t.day), now());

  /* ================================================================ the words */
  function tell() {
    const { wish, by, problem, offer, lost, sent } = it, { day, start, minutes } = wish, { words } = window.Book, hours = Times.open(day), min = { th: `${minutes}\u00a0นาที`, en: `${minutes}\u00a0minutes` };
    const from = Math.max(by[0], hours.from), to = Math.min(by[1], hours.to), long = to - from, shut = problem === 'closed', allDay = shut && long === hours.to - hours.from, back = same(offer, wish), away = offer && offer.day !== day;
    const many = !shut && segments(day).filter(([a, b]) => a < to && b > from).length > 1, nb = (t) => `<span class="nb">${t}</span>`, date = (d) => ({ th: nb(words.date(d).th), en: nb(words.date(d).en) }), say = ({ day: d, start: s }) => (d === day ? { th: clock(s), en: clock(s) } : { th: `${date(d).th} ${clock(s)}`, en: `${date(d).en} at ${clock(s)}` });
    put($('.taken-title'), back ? { th: `${clock(start)} กลับมาว่างแล้ว`, en: `${clock(start)} is free again` }
      : allDay ? { th: 'ขอโทษนะ วันนั้นเราปิด', en: 'Sorry, we’re closed that day' }
      : from > start ? { th: `${clock(start)} ไม่ว่างครบ ${min.th}แล้ว`, en: `${clock(start)} is no longer free for ${min.en}` }
      : shut ? { th: `ขอโทษนะ ${clock(start)} เราปิด`, en: `Sorry, we’re closed at ${clock(start)}` }
      : { th: `${clock(start)} เพิ่งมีคนจองไป`, en: `${clock(start)} has just been taken` });

    // First why, then what is free instead.
    const why = back ? { th: 'เวลาที่คุณอยากได้ว่างเหมือนเดิมแล้ว', en: 'You can have the time you wanted after all.' }
      : lost ? (lost.why === 'closed' ? { th: `${say(lost).th} เราก็ปิดเหมือนกัน`, en: `We’re now closed ${lost.day === day ? 'at' : 'on'} ${say(lost).en} too.` } : lost.why === 'past' ? { th: `${say(lost).th} ใกล้เกินไป จองไม่ทันแล้ว`, en: `It’s now too late to book ${say(lost).en}.` } : { th: `${say(lost).th} ก็เพิ่งมีคนจองไปอีก`, en: `${say(lost).en} has just gone too.` })
      : it.nearer ? { th: 'เพิ่งมีเวลาว่างที่ใกล้กว่าเดิม', en: 'A closer time has just become free.' }
      : shut ? (allDay ? null : { th: `วันนั้นเราปิดตั้งแต่ ${clock(from)} ถึง ${clock(to)}`, en: `We’re closed from ${clock(from)} to ${clock(to)} that day.` })
      : many ? { th: `${clock(from)} ถึง ${clock(to)} มีคนจองแล้ว`, en: `${clock(from)} to ${clock(to)} is taken.` }
      : from > start ? { th: `เพิ่งมีคนจอง ${clock(from)} ไว้ ${long}\u00a0นาที ถึง ${clock(to)}`, en: `Someone has just booked ${clock(from)} for ${long}\u00a0minutes, until ${clock(to)}.` }
      : { th: `คิวนั้น ${long}\u00a0นาที ถึง ${clock(to)}`, en: `That booking takes ${long}\u00a0minutes, until ${clock(to)}.` };
    // Another day can be the better offer although something is left on this one, for example only in the evening. Then the words must not deny it.
    const known = allDay || lost && lost.day !== day || Times.free(day, minutes, Bookings.taken(day), now()).length > 0, then = back ? null
      : !offer ? { th: `ตั้งแต่วันนั้นไปไม่มีช่วงว่าง ${min.th}เหลือเลย โทรถามเราได้นะ`, en: `From that day on there’s no free ${min.en} left in the calendar. Please call us.` }
      : away && offer.day < day ? { th: `ตั้งแต่วันนั้นไปไม่มีช่วงว่าง ${min.th}เหลือแล้ว แต่ก่อนหน้านั้นยังว่าง${say(offer).th}`, en: `From that day on there’s no free ${min.en} left, but ${say(offer).en} is still free.` }
      : away ? { th: `${known ? '' : `วันนั้นไม่เหลือช่วงว่าง ${min.th}แล้ว `}${say(offer).th} ${it.nearer ? 'ว่างแล้ว' : 'ยังว่าง'}`, en: `${known ? '' : `There’s no other free ${min.en} that day. `}${say(offer).en} is ${it.nearer ? 'free now' : 'still free'}.` }
      : offer.start < start ? { th: `เวลาที่ใกล้ที่สุดที่ว่างครบ ${min.th}คือ ${clock(offer.start)} เร็วขึ้น${start - offer.start > 60 ? '' : 'นิดเดียว'}`, en: `The closest time with room for your ${min.en} is ${start - offer.start > 60 ? '' : 'a little '}earlier, ${clock(offer.start)}.` }
      : offer.start === to && !lost && !it.nearer ? { th: `ต่อจากนั้นว่างครบ ${min.th}`, en: `Right after it there’s room for your ${min.en}.` }
      : { th: `เวลาถัดไปที่ว่างครบ ${min.th}คือ ${clock(offer.start)}`, en: `The next time with room for your ${min.en} is ${clock(offer.start)}.` };
    put($('.taken-why'), { th: [why?.th, then?.th].filter(Boolean).join(' '), en: [why?.en, then?.en].filter(Boolean).join(' ') });
    // Another day can also mean another place.
    put($('.taken-at'), away && Times.place(offer.day) !== Times.place(day) ? { th: `วันนั้นเราอยู่${words.at(offer.day).th} ไม่ใช่${words.at(day).th}`, en: `On that day we’re ${words.at(offer.day).en}, not ${words.at(day).en}.` } : null);
    put($('.taken-note'), !offer ? null : sent ? { th: 'ยังไม่ได้จองนะ ถ้าเอาเวลานี้ เราจองให้เลยด้วยชื่อที่คุณใส่ไว้', en: 'Nothing is booked yet. If you take this one, we’ll book it with the name you gave.' } : { th: 'ยังไม่ได้จอง แค่เปลี่ยนเวลาให้ก่อน', en: 'This only changes the time. Nothing is booked yet.' });

    if (offer) put(yes, away ? { th: `เอา${words.date(offer.day).th} ${clock(offer.start)}`, en: `Take ${words.date(offer.day).en}, ${clock(offer.start)}` } : { th: `เอา ${clock(offer.start)} นี้เลย`, en: `Take ${clock(offer.start)}` });
    yes.hidden = !offer; call.hidden = !!offer;
    put(no, offer ? { th: 'ขอเลือกเวลาอื่น', en: 'Choose another time' } : { th: 'กลับไปที่ปฏิทิน', en: 'Back to the calendar' });
  }
  const keep = () => { text.style.minHeight = `${text.offsetHeight}px`; };        // the buttons stay where they are if the next message is shorter
  const main = () => (yes.hidden ? call : yes);
  const announce = () => { said.textContent = ''; requestAnimationFrame(() => { if (it) said.textContent = ['.taken-title', '.taken-why', '.taken-at'].map((s) => $(`${s}:not([hidden]) .${Site.lang}`)?.textContent).filter(Boolean).join(' '); }); };

  /* ================================================================ what is taken, as pieces of cloth
     One piece for each booking. If the group can take several people at once, only the time when all of them are busy counts. */
  function segments(day) {
    const { from, to } = Times.open(day), list = Bookings.taken(day).slice(), bits = [];
    if (day === it.wish.day && !Times.clashes(it.wish.start, it.wish.minutes, list).length && !same(it.offer, it.wish)) list.push([...it.by, ...(it.problem === 'closed' ? ['closed'] : [])]);
    const cuts = [...new Set(list.flatMap(([a, b]) => [a, b]))].map((t) => Math.min(to, Math.max(from, t))).sort((a, b) => a - b);
    cuts.slice(1).forEach((b, i) => {
      const a = cuts[i], there = list.filter(([x, y]) => x < b && y > a), kind = there.some((t) => t[2]) ? 'closed' : there.length >= Times.RULES.atOnce ? 'taken' : null, last = bits[bits.length - 1];
      if (!kind || a === b) return; if (kind === 'closed' && last?.[2] === kind && last[1] === a) last[1] = b; else bits.push([a, b, kind]);
    });
    return bits;
  }

  /* ================================================================ the tape */
  let k = 1, zero = 0, wide = 0, end = 0, brief = false, tapes = [], marks = [];        // k: pixels for one minute. zero: the minute at the left edge. end: what the tape has on both sides beyond the hours. brief: only "14", not "14:00"
  const X = (minute) => (minute - zero) * k;
  function lay() {
    const { wish, offer, by } = it, two = offer && offer.day !== wish.day, days = two ? [wish.day, offer.day].sort() : [wish.day], open = days.map(Times.open);
    picture.classList.toggle('is-two', !!two); picture.classList.toggle('is-whole', !!two || !offer); wide = picture.clientWidth; end = 33; strip.textContent = ''; tapes = []; marks = []; mark = null;
    if (two || !offer) {        // the whole day
      const from = Math.min(...open.map((o) => o.from)), to = Math.max(...open.map((o) => o.to)); brief = (wide - 70) / (to - from) * 60 < 58; if (brief) end = 17;
      k = (wide - 2 * end - 4) / (to - from); zero = from - (end + 2) / k;
    } else {        // the part of the day it is about, as large as it goes
      const { from, to } = open[0], a = Math.max(from, Math.min(wish.start, by[0], offer.start)), b = Math.min(to, Math.max(wish.start + wish.minutes, by[1], offer.start + wish.minutes));
      k = Math.min(wide / Math.max(b - a + 90, wish.minutes * 3.5), 124 / wish.minutes); brief = 60 * k < 58; const span = wide / k; zero = (a + b - span) / 2;
      zero = Math.max(from - span * .16, Math.min(to + span * .16 - span, zero));
    }
    art('svg', { class: 'taken-way' }, strip); days.forEach((day, i) => tapes.push(tape(day, open[i], !!two, i)));
  }
  function tape(day, { from, to }, two, i) {
    const el = make('taken-tape', strip), w = (to - from) * k + 2 * end, tall = el.offsetHeight, hour = 60 * k, step = hour >= 58 ? 10 : hour >= 42 ? 15 : 30; let d = '';
    el.style.left = `${X(from) - end}px`; el.style.width = `${w}px`; if (two) el.classList.add(i ? 'is-lower' : 'is-upper');
    for (let t = from; t <= to; t += step) d += `M${(end + (t - from) * k).toFixed(2)} 0v${(tall * (t % 60 ? t % 30 ? .16 : .27 : .4)).toFixed(1)}`;
    art('path', { d }, art('svg', { class: 'taken-ticks', width: w, height: tall }, el));
    for (let t = Math.ceil(from / 60) * 60; t <= to; t += 60) { const b = make('', el, 'b'); b.textContent = brief ? t / 60 : clock(t); b.style.left = `${end + (t - from) * k}px`; marks.push({ b, x: X(t), seen: 1 }); }
    make('taken-tip', el, 'i'); make('taken-tip is-end', el, 'i');
    if (two) { const there = day === it.wish.day ? it.wish : it.offer, name = make('taken-day', el, 'span'); put(name, window.Book.words.short(day)); name.classList.toggle('is-left', X(there.start) > wide * .55); }
    return { day, el, from, left: X(from) - end, right: X(to) + end, ground: el.offsetTop, tall, pieces: new Map() };
  }

  /* Stitches along the edge of a piece, as many as fit, each a short thread with its shadow. */
  function seam(el, w, h, two) {
    const svg = art('svg', { class: 'taken-seam', width: w, height: h }, el), inset = two ? 3 : 4.5, size = two ? 4.5 : 6.5, gap = two ? 3 : 4, sides = [[inset, inset, w - inset, inset], [w - inset, inset, w - inset, h - inset], [w - inset, h - inset, inset, h - inset], [inset, h - inset, inset, inset]], all = [];
    sides.forEach(([x1, y1, x2, y2], turn) => {
      const long = Math.abs(x2 - x1) + Math.abs(y2 - y1), n = Math.max(1, Math.round((long - gap) / (size + gap))), one = long / n, dx = Math.sign(x2 - x1), dy = Math.sign(y2 - y1), a = (one - Math.min(size, one * .64)) / 2, b = one - a;
      for (let i = 0; i < n; i++) all.push({ x: x1 + dx * (one * i + a), y: y1 + dy * (one * i + a), to: [x1 + dx * (one * i + b), y1 + dy * (one * i + b)], turn });
    });
    return all.map(({ x, y, to, turn }) => { const g = art('g', {}, svg), d = `M${x.toFixed(2)} ${y.toFixed(2)}L${to[0].toFixed(2)} ${to[1].toFixed(2)}`; art('path', { d, class: 'is-under' }, g); art('path', { d }, g); return { g, x, y, turn }; });
  }
  function piece(t, kind, from, to) {
    const el = make(`taken-piece is-${kind}`, t.el), w = (to - from) * k - 1.5; el.style.left = `${end + (from - t.from) * k + .75}px`; el.style.width = `${w}px`;
    make('taken-stuff', el, 'i'); el.stitches = seam(el, w, el.offsetHeight, picture.classList.contains('is-two')); return el;
  }
  /* A needle goes round the piece once and leaves a stitch behind at every step. */
  function sew(el, time, late = 0) {
    const { stitches } = el, needle = make('taken-needle', el, 'i'), n = stitches.length, run = { p: 0 }; let turned = 0;
    stitches.forEach(({ g }) => { g.style.opacity = 0; }); el.classList.add('is-sewing', 'is-sewn');
    el.needle = gsap.to(run, { p: 1, duration: time, delay: late, ease: 'sine.inOut', onUpdate() {
      const at = run.p * n, i = Math.min(n - 1, Math.floor(at)), a = stitches[i], b = stitches[(i + 1) % n], part = Math.min(1, at - i); turned += ((a.turn + (part > .4 && b.turn !== a.turn ? 1 : 0)) * 90 - turned) * .4;
      stitches.forEach(({ g }, j) => { g.style.opacity = j < at - .3 ? 1 : 0; });
      needle.style.opacity = run.p > 0 ? 1 : 0; needle.style.transform = `translate(${(a.x + (b.x - a.x) * part).toFixed(1)}px, ${(a.y + (b.y - a.y) * part).toFixed(1)}px) rotate(${turned.toFixed(1)}deg)`;
    }, onComplete() { stitches.forEach(({ g }) => { g.style.opacity = ''; }); needle.classList.add('is-gone'); setTimeout(() => needle.remove(), 220); } });
  }
  const sewn = (el) => { el.needle?.progress(1); el.classList.add('is-sewn'); };
  /* Puts the pieces on the tapes that belong there. "but" is left out, "sew" shows how the new ones are sewn on. */
  function cover({ but = () => false, slow = false } = {}) {
    tapes.forEach((t) => {
      const list = segments(t.day), keys = new Set(list.map(String));
      t.pieces.forEach((el, key) => { if (!keys.has(key)) { t.pieces.delete(key); el.classList.add('is-gone'); setTimeout(() => el.remove(), 260); } });
      list.forEach((s) => { const key = String(s); if (t.pieces.has(key) || but(t.day, s)) return; const el = piece(t, s[2], s[0], s[1]); t.pieces.set(key, el); if (slow) sew(el, .42, .06); else sewn(el); });
    });
  }
  const at = (t) => { const on = tapes.find((x) => x.day === t.day); return on ? { minute: t.start + it.wish.minutes / 2, ground: on.ground, tape: on } : null; };

  /* The place that is being offered: only basted at first, sewn on once it is taken. */
  let mark = null;
  function basted() {
    const { offer, wish } = it, on = offer && at(offer); unmark(); if (!on) return;
    mark = piece(on.tape, 'yours', offer.start, offer.start + wish.minutes); const c = window.Book.colour(offer.day); mark.style.setProperty('--dye', c.dye); mark.style.setProperty('--deep', c.deep);
    const label = make('taken-label numeral', mark, 'span'); label.textContent = clock(offer.start);
    void mark.offsetWidth; mark.classList.add('is-basted');
  }
  function unmark() { const el = mark; mark = null; if (el) { el.classList.add('is-gone'); setTimeout(() => el.remove(), 260); } }

  /* ================================================================ the small compress: a spring, like the seven on their shelf */
  const ball = { minute: 0, y: 0, s: 0, sv: 0, r: 0, rv: 0, low: 0, fly: null, tall: 80, wide: 58, shown: false };
  let pan = { x: 0 }, dip = { y: 0, v: 0 }, play = null;
  const wear = (img, day) => { const src = `img/day-${NAMES[Times.weekday(day)]}.webp`; if (!img.src.endsWith(src)) img.src = src; return img.decode?.().catch(() => {}); };
  const dressed = (second, fast) => { ballBox.classList.toggle('is-changed', second); ballBox.classList.toggle('is-now', !!fast); };
  function stand(t) { const p = at(t); if (!p) return; Object.assign(ball, { minute: p.minute, y: p.ground, s: 0, sv: 0, r: 0, rv: 0, low: 0, fly: null }); draw(0); }
  /* One leap in T seconds, "high" pixels over the higher one of the two places. Gravity follows from that, so it always arrives exactly.
     "side" is how far it swings out to one side when both places lie one below the other. */
  function flight(from, to, { T, high, side = 0 }) {
    const D = to.ground - from.ground, up = high + Math.max(0, -D), g = ((Math.sqrt(2 * up) + Math.sqrt(2 * (up + D))) / T) ** 2;
    return { t: 0, T, g, v: -Math.sqrt(2 * g * up), y: from.ground, from: from.minute, to: to.minute, side: side / k, end: to.ground };
  }
  const spot = (f) => { const p = f.t / f.T; return { minute: f.from + (f.to - f.from) * p + f.side * Math.sin(Math.PI * p), y: f.y + f.v * f.t + f.g * f.t ** 2 / 2 }; };
  function leap(to, how, done) {
    const was = ball.fly, f = flight({ minute: ball.minute, ground: ball.y }, to, how); ball.low = 0; f.done = done; ball.fly = f;
    if (was) { f.v = was.v + was.g * was.t; f.g = 2 * (f.end - f.y - f.v * f.T) / f.T ** 2; if (f.g < 900) { f.g = 900; f.v = (f.end - f.y - f.g * f.T ** 2 / 2) / f.T; } }        // turned round in the air
  }
  function tick(time, delta) {
    if (!it) return;
    const dt = Math.min(delta, 40) / 1000, f = ball.fly; let v = 0, side = 0;
    if (f) {
      const was = ball.minute; f.t = Math.min(f.T, f.t + dt); v = f.v + f.g * f.t; Object.assign(ball, spot(f)); side = dt ? (ball.minute - was) * k / dt : 0;
      if (f.t === f.T) {
        ball.y = f.end; ball.minute = f.to; ball.fly = null; ball.sv += Math.min(8.5, v * .0085); ball.rv += side * .22; dip.v += Math.min(150, v * .14); side = 0;
        if (v > 260) ball.fly = { t: 0, T: 2 * v * .2 / f.g, y: f.end, v: -v * .2, g: f.g, from: f.to, to: f.to, side: 0, end: f.end };        // a small second bounce
        v = 0; f.done?.();
      }
    }
    for (let i = 0; i < 3; i++) {
      const h = dt / 3; ball.sv += ((ball.low - ball.s) * 430 - ball.sv * 17) * h; ball.s += ball.sv * h;
      ball.rv += ((Math.max(-13, Math.min(13, side * .05)) - ball.r) * 170 - ball.rv * 12) * h; ball.r += ball.rv * h;
      dip.v += (-dip.y * 520 - dip.v * 22) * h; dip.y += dip.v * h;
    }
    draw(v);
  }
  function draw(v) {
    const pull = Math.min(.1, Math.abs(v) / 12000), sx = 1 + ball.s * .62 - pull * .55, sy = 1 - ball.s + pull, x = X(ball.minute) + pan.x, ground = ball.fly ? Math.max(ball.fly.end, ball.y) : ball.y, far = Math.min(1, (ground - ball.y) / 90);
    ballBox.style.transform = `translate3d(${(x - ball.wide / 2).toFixed(2)}px, ${(ball.y - ball.tall + dip.y).toFixed(2)}px, 0) rotate(${ball.r.toFixed(2)}deg) scale(${sx.toFixed(4)}, ${sy.toFixed(4)})`;
    shade.style.transform = `translate3d(${x.toFixed(2)}px, ${(ground + dip.y).toFixed(2)}px, 0) scale(${(1 - far * .45).toFixed(3)}, 1)`; shade.style.opacity = (1 - far * .75).toFixed(3);
    strip.style.transform = `translate3d(${pan.x.toFixed(2)}px, ${dip.y.toFixed(2)}px, 0)`;
    if (tapes.length !== 1 || !it?.offer) return;
    const { left, right } = tapes[0]; picture.classList.toggle('is-in-left', left + pan.x < 0); picture.classList.toggle('is-in-right', right + pan.x > wide);
    // Half of 13:00 in a buttonhole could be read as 3:00, so a number is gone before it gets there.
    marks.forEach((m) => { const half = brief ? 10 : 24, seen = Math.max(0, Math.min(1, (Math.min(m.x + pan.x, wide - m.x - pan.x) - half + 8) / 10)); if (seen !== m.seen) m.b.style.opacity = m.seen = seen; });
  }

  /* The way it went stays as a thread, so the picture can still be read when everything has come to rest. */
  function way(from, to, how) {
    const f = flight(from, to, how), svg = $('.taken-way'), old = [...svg.children]; old.forEach((g) => { g.style.opacity = 0; setTimeout(() => g.remove(), 200); });
    const pts = [], group = art('g', {}, svg); for (let i = 0; i <= 60; i++) { f.t = i / 60 * f.T; const p = spot(f); pts.push([X(p.minute), p.y, f.t]); }
    let run = 0, on = true, bit = [pts[0]];
    for (let i = 1; i < pts.length; i++) { run += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); bit.push(pts[i]); if (run >= (on ? 6 : 5)) { if (on) art('path', { d: `M${bit.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L')}`, style: `transition-delay:${bit[0][2].toFixed(3)}s` }, group); on = !on; run = 0; bit = [pts[i]]; } }
    void group.getBoundingClientRect(); group.classList.add('is-on');
  }

  /* ================================================================ the story */
  function go(from, to, { late = 0, still = Site.calm } = {}) {
    play?.kill(); play = null;
    const a = at(from), b = to && at(to), jump = b && !same(from, to), away = tapes.length > 1, far = b ? Math.abs(b.minute - a.minute) * k : 0, colour = away && to.day !== it.wish.day;
    const how = !jump ? null : from.day === to.day ? { T: Math.min(.68, .48 + far / 1500), high: 42 + Math.min(20, far * .08) } : { T: .72, high: 34, side: far > 60 ? 0 : (X(a.minute) > wide / 2 ? -1 : 1) * 46 };
    if (still) { cover(); stand(b ? to : from); dressed(colour, true); if (jump) way(a, b, how); basted(); look(to, 0); return; }
    play = gsap.timeline().add(() => cover({ slow: true }), late).add(() => { ball.sv += 3.2; }, late + .1);
    if (jump) { look(to, .5); play.to(ball, { low: .2, duration: .12, ease: 'power2.out' }, late + .38).add(() => { ball.sv -= 3; leap(b, how, basted); way(a, b, how); }, late + .5).add(() => dressed(colour), late + .5 + how.T * .3); }
    else play.add(basted, late + .5);
  }
  /* The tape is pulled further through when the next place is not in view. */
  function look(to, time) {
    if (!to || tapes.length > 1) return; const a = X(to.start) + pan.x, b = X(to.start + it.wish.minutes) + pan.x, x = pan.x - Math.max(0, b - wide + 24) + Math.max(0, 24 - a);
    if (x !== pan.x) gsap.to(pan, { x, duration: time, ease: 'power3.inOut' });
  }
  const size = () => { ball.tall = ballBox.offsetHeight; ball.wide = ballBox.offsetWidth; };
  function begin(still) {
    const { wish, offer } = it, clash = (day, [a, b]) => day === wish.day && a < wish.start + wish.minutes && b > wish.start;
    gsap.killTweensOf(pan); pan.x = 0; dip.y = dip.v = 0; ball.shown = true; lay(); size(); dressed(false, true); stand(wish);
    if (Site.calm || still) { go(wish, offer, { still: true }); return; }
    cover({ but: clash });
    // The tape is pulled through until the wished time is there. The compress rides on it.
    if (tapes.length === 1) { pan.x = wide * .5; ball.r = -9; ball.rv = 60; } go(wish, offer, { late: .46 }); gsap.to(pan, { x: 0, duration: .72, ease: 'expo.out', delay: .06 });
  }

  /* ================================================================ still true? */
  function fresh() {
    if (!it || it.yes || it.leaving || Bookings.state !== 'live') return;
    const { wish, offer } = it, clash = Times.clashes(wish.start, wish.minutes, Bookings.taken(wish.day)), was = String([it.by, it.problem]);
    if (clash.length) { it.by = [Math.min(...clash.map((c) => c[0])), Math.max(...clash.map((c) => c[1]))]; it.problem = clash[0][2] || 'taken'; }
    const next = state(wish) === 'free' ? { day: wish.day, start: wish.start } : find();
    if (same(next, offer)) { if (String([it.by, it.problem]) !== was) tell(); if (!it.turn) cover({ slow: !Site.calm }); return; }
    const gone = offer && state(offer); it.lost = gone && gone !== 'free' ? { ...offer, why: gone } : null; it.nearer = gone === 'free'; it.offer = next; it.changed = performance.now();
    if (next && next.day !== wish.day) wear(other, next.day);
    keep(); const parts = [$('.taken-title'), ...text.children, yes], old = parts.map((el) => el.textContent); tell(); announce();
    parts.forEach((el, i) => { if (el.textContent !== old[i]) [...el.children].forEach((words) => words.animate?.([{ opacity: 0 }, { opacity: 1 }], { duration: 260, easing: 'ease' })); }); if (!box.contains(document.activeElement) || document.activeElement.hidden) Site.giveFocus(main());
    unmark(); if (!it.turn && next && at(next) && ball.shown) go(offer || wish, next); else turn();
  }
  /* The other day is not in the picture yet: it is changed while nobody can see it. */
  function turn() {
    if (!it) return; clearTimeout(it.turn); play?.kill(); picture.classList.add('is-turning');
    it.turn = setTimeout(() => { if (!it || it.leaving) return; it.turn = 0; begin(it.yes); picture.classList.remove('is-turning'); }, Site.calm ? 0 : 160);
  }
  /* The next free time or, if there is nothing at all from that day on, the last one before it. */
  function find() {
    const { wish } = it, { days } = Bookings, t = now(); let next = Times.next(wish, days, t);
    for (let d = Times.later(wish.day, -1); !next && d >= t.day; d = Times.later(d, -1)) if (Times.free(d, wish.minutes, days[d], t).length) next = Times.next({ ...wish, day: d }, days, t);
    return next;
  }

  /* ================================================================ open and close */
  let opened = 0, before = null, typed = 0, aimed = null;
  function open(news) {
    if (it) return it.promise;        // one pop-up, one answer
    it = { wish: { ...news.wish }, by: news.by || [news.wish.start, news.wish.start + news.wish.minutes], problem: news.problem, sent: news.sent, offer: news.next || null, answer: null };
    const mine = it; mine.promise = new Promise((done) => { mine.done = done; });
    if (Bookings.state === 'live' && (!it.offer || state(it.offer) !== 'free')) it.offer = find();        // it may have changed on the way here
    before = document.activeElement; opened = performance.now(); said.textContent = '';
    wear(dress, it.wish.day); if (it.offer) wear(other, it.offer.day);
    tell(); Site.halt();
    // Safari scrolls to whatever has the focus a moment after opening, but then the cloth is still on its way up. So the dialog itself has it first, and the button gets it after that.
    const cloth = box.firstElementChild; cloth.style.visibility = 'hidden'; box.showModal(); cloth.style.visibility = ''; box.scrollTop = 0;
    requestAnimationFrame(() => setTimeout(() => { if (it === mine) Site.giveFocus(main()); }, 30));
    begin(); gsap.ticker.add(tick);        // in this order: GSAP calls a new function at once if it was asleep
    return mine.promise;
  }
  function leave(answer) {
    if (!it || it.leaving) return;
    it.leaving = true; it.answer = answer; play?.kill();
    if (Site.calm) { box.close(); return; }
    box.classList.add('is-closing'); it.timer = setTimeout(() => box.close(), 250);
  }
  box.addEventListener('close', () => {
    if (!it) return;
    const { answer, yes: sure, offer, done } = it; clearTimeout(it.timer); clearTimeout(it.turn); play?.kill(); gsap.killTweensOf([pan, ball]); gsap.ticker.remove(tick);
    box.classList.remove('is-closing', 'is-taken'); picture.classList.remove('is-turning'); text.style.minHeight = ''; ball.shown = false; it = null; Site.lenis?.start();
    Site.giveFocus(before?.isConnected ? before : null); done(answer || (sure ? { day: offer.day, start: offer.start } : null));        // Escape twice closes it at once, also after "Take"
    // The time that had the focus may be gone. Then the new one gets it, or the first that is free.
    setTimeout(() => { if (!it && document.activeElement === document.body) Site.giveFocus(document.querySelector('[data-tour="time"] input:checked:not(:disabled)') || document.querySelector('[data-tour="time"] input:not(:disabled)')); }, 60);
  });
  /* Two halves of a double click, a key that is still held down, and an offer that changed under the finger are not an answer. */
  const early = (e) => performance.now() - opened < 450 || performance.now() - (it.changed || 0) < 500 || !e.detail && performance.now() - typed < 600;
  function accept() {
    const { offer } = it; it.yes = true; box.classList.add('is-taken');
    const end = () => { if (it?.yes && !it.leaving) { if (Bookings.state === 'live' && state(offer) !== 'free') { it.yes = false; box.classList.remove('is-taken'); fresh(); } else leave({ day: offer.day, start: offer.start }); } };
    if (Site.calm) { end(); return; }
    if (it.turn) { clearTimeout(it.turn); it.turn = 0; begin(true); picture.classList.remove('is-turning'); }
    play?.kill(); cover(); tapes.forEach((t) => t.pieces.forEach(sewn)); if (!mark) basted(); sew(mark, .36);
    const p = at(offer), here = !ball.fly && Math.abs(ball.minute - p.minute) < 1 && ball.y === p.ground; dressed(tapes.length > 1 && offer.day !== it.wish.day); ball.low = 0;
    leap(p, { T: .34, high: here ? 24 : 34 }); play = gsap.delayedCall(.56, end);
  }
  yes.addEventListener('click', (e) => { if (it?.offer && !it.yes && !it.leaving && !early(e)) accept(); });
  no.addEventListener('click', (e) => { if (it && !it.yes && !early(e)) leave(null); });
  box.addEventListener('cancel', (e) => { e.preventDefault(); if (it && !it.yes) leave(null); });
  box.addEventListener('pointerdown', (e) => { aimed = e.target; });
  box.addEventListener('click', (e) => { if (e.target === box && aimed === box && it && !it.yes && !early(e)) leave(null); });
  box.addEventListener('keydown', (e) => { if (e.repeat && (e.key === 'Enter' || e.key === ' ')) e.preventDefault(); });
  addEventListener('keydown', (e) => { if (e.key !== ' ' && e.key !== 'Enter' && e.key.length === 1) typed = performance.now(); }, true);

  Bookings.on((what) => { if (what === 'days' || Bookings.state === 'live') fresh(); });
  Site.everyMinute(fresh);
  document.addEventListener('visibilitychange', () => { if (document.hidden && it?.yes) leave({ ...it.offer }); });
  /* A turned phone, another window, larger letters: drawn again where everything has got to. */
  new ResizeObserver(() => { if (it && !it.yes && !it.leaving && !it.turn && picture.clientWidth && (picture.clientWidth !== wide || ballBox.offsetHeight !== ball.tall)) begin(true); }).observe(picture);

  /* Whoever has chosen a time may need the pop-up in the next moment: the cloths and the compress of that day are fetched early. */
  let fetched = false;
  window.Book?.on((what) => { const { day, start } = window.Book.wish; if (what !== 'wish' || start === null) return; wear(dress, it ? it.wish.day : day); if (!fetched) { fetched = true; ['cloth-linen', 'cloth-check', 'label'].forEach((n) => { new Image().src = `img/${n}.webp`; }); } });

  window.Taken = { open };
})();
