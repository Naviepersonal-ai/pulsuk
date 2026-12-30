/*
  Visit: a painted map of the river bend with three ways to get here, and a message to send before you come.

  Message   where we are today, and the visit planner. It comes first and stands alone, so it works even where the map cannot be drawn
  Shapes    real outlines from OpenStreetMap, packed small
  Painting  river, trees and roofs in brush strokes (WebGL2), the same painter as the opening, looking straight down
  Threads   roads, the cord and the boat, on a second canvas above the painting
  Map       camera, labels, and choosing a way

  Positions on the map are metres from the compress house: x to the east, y to the south.
*/

/* ================================================================ today, and the message */
(() => {
  const root = document.querySelector('.visit');
  if (!root) return;
  const { Site } = window, $ = (s) => root.querySelector(s), $$ = (s) => [...root.querySelectorAll(s)];
  const both = (pair) => `<span class="th" lang="th">${pair.th}</span><span class="en" lang="en">${pair.en}</span>`;

  /* ---------------------------------------------------------------- days, by the clock in Bangkok
     A day is kept as noon UTC of that date, so no time zone can turn it into the day before or after. */
  const DAY = 864e5, HOUR = 36e5;
  const clock = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Bangkok', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', hourCycle: 'h23' });
  function bangkok() {
    const p = Object.fromEntries(clock.formatToParts(new Date()).map((x) => [x.type, +x.value]));
    return { today: Date.UTC(p.year, p.month - 1, p.day, 12), hour: p.hour };
  }
  // app.js knows the opening hours. Asked about the first minute of a day, it tells where we are that day and from when to when.
  const placeOn = (day) => Site.today(new Date(day - 19 * HOUR));

  /* ---------------------------------------------------------------- where to find us now
     The house on weekdays, the market on weekends and holidays. Once we have closed, tomorrow is what counts. */
  let shown = '';
  function markPlace() {
    const now = Site.today(), place = now.over ? now.next : now.place, day = now.over ? 'tomorrow' : 'today';
    if (shown === place + day) return; shown = place + day;
    $$('[data-place]').forEach((el) => {
      const here = el.querySelector('.visit-here'); if (!here) return;
      const on = el.dataset.place === place; el.classList.toggle('is-here', on); here.hidden = !on;
      here.querySelectorAll('[data-day]').forEach((s) => { s.hidden = s.dataset.day !== day; });
    });
    $$('.visit-place .button').forEach((b) => b.classList.toggle('quiet', b.closest('.visit-place').dataset.place !== place));
    root.dispatchEvent(new Event('visit-here'));
  }
  markPlace();

  /* ---------------------------------------------------------------- the planner: which day */
  const plan = $('.visit-plan');
  if (!plan) return;
  const DAYS = 10, NOON = 12;
  const LOCALE = { th: 'th-TH-u-ca-buddhist', en: 'en-GB' }, wordings = {};
  const wording = (lang, style, day) => {
    const f = wordings[lang + style] ||= new Intl.DateTimeFormat(LOCALE[lang], { timeZone: 'UTC', weekday: style, day: 'numeric', month: style, year: 'numeric' });
    return Object.fromEntries(f.formatToParts(new Date(day)).map((p) => [p.type, p.value]));
  };
  const wish = { day: 0, time: 'morning', people: 2, wants: [] };
  const LOOP = '<svg class="visit-loop" viewBox="0 0 64 64" aria-hidden="true" focusable="false"><path pathLength="1" d="M42 7.500C27 2 8.500 10.500 5.500 28.500 2.800 46 16.500 60 34 59 51.500 58 61.500 43 59 27 56.700 12.500 43.500 3.500 26.500 8.500"/></svg>';
  const label = (el) => el.setAttribute('aria-label', Site.lang === 'th' ? el.dataset.labelTh : el.dataset.labelEn);
  let first = 0;
  function layDays() {
    const { today, hour } = bangkok(), start = today + (hour >= placeOn(today).closes - 1 ? DAY : 0); if (start === first) return false; first = start;
    const days = Array.from({ length: DAYS }, (_, i) => start + i * DAY); if (!days.includes(wish.day)) wish.day = start;
    $('.visit-days').innerHTML = days.map((t, i) => {
      const th = wording('th', 'long', t), en = wording('en', 'long', t), ths = wording('th', 'short', t), ens = wording('en', 'short', t), market = placeOn(t).place === 'market';
      return `<label class="visit-day${market ? ' is-market' : ''}"><input type="radio" name="visit-day" value="${t}" autocomplete="off"${t === wish.day ? ' checked' : ''} data-label-th="${th.weekday}ที่ ${th.day} ${th.month} ${th.year}${market ? ' มีตลาด' : ''}" data-label-en="${en.weekday} ${en.day} ${en.month} ${en.year}${market ? ', market day' : ''}"><span>
        <span class="visit-weekday">${both({ th: ths.weekday, en: ens.weekday })}</span><span class="visit-date numeral">${en.day}${LOOP}</span><span class="visit-month">${i === 0 || en.day === '1' ? both({ th: ths.month, en: ens.month }) : '&nbsp;'}</span>${market ? `<span class="visit-mark">${both({ th: 'มีตลาด', en: 'market day' })}</span>` : ''}</span></label>`;
    }).join('');
    const months = {};
    for (const lang of ['th', 'en']) {
      const a = wording(lang, 'long', days[0]), b = wording(lang, 'long', days[DAYS - 1]);
      months[lang] = a.month === b.month ? `${a.month} ${a.year}` : `${a.month}${a.year === b.year ? '' : ` ${a.year}`}${lang === 'th' ? ' ถึง ' : ' to '}${b.month} ${b.year}`;
    }
    $('.visit-months').innerHTML = both(months); $$('.visit-day input').forEach(label); Site.thaiLines($('.visit-days'));
    return true;
  }
  /* where we are on the chosen day, and whether the morning is still to come */
  const where = $('.visit-where'), [morning, afternoon] = $$('input[name="visit-time"]'); let asked = 'morning', said = '';
  function lookUpDay() {
    const { place, opens, closes } = placeOn(wish.day), { today, hour } = bangkok(), late = wish.day === today && hour >= NOON, from = Site.time(opens), to = Site.time(closes);
    if (said !== place) {
      const words = place === 'market' ? { th: `ปกติวันนั้นเราอยู่ที่ร้านในตลาดน้ำ ${from}–\u2060${to}`, en: `On that day we’re usually at our stall in the floating market, ${from}\u00a0to\u00a0${to}.` } : { th: `ปกติวันนั้นเราอยู่ที่บ้านลูกประคบ ${from}–\u2060${to}`, en: `On that day we’re usually at the compress house, ${from}\u00a0to\u00a0${to}.` };
      where.innerHTML = both(words); Site.thaiLines(where); if (said && !Site.calm) where.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 220, easing: 'ease-out' }); said = place;
    }
    morning.disabled = late; wish.time = late ? 'afternoon' : asked; (wish.time === 'morning' ? morning : afternoon).checked = true;
  }

  /* ---------------------------------------------------------------- the words
     A message is a list of lines, a line is a list of words, a word is [name, text, space after it].
     A list in the place of the text is a few words that stay on one line together.
     A word that keeps its name and its text stays where it is on the page. */
  const WANTS = { compress: ['นวดประคบ', 'a compress massage'], toksen: ['นวดตอกเส้น', 'a tok sen massage'], foot: ['นวดฝ่าเท้า', 'a foot massage'], body: ['นวดตัว', 'a body massage'], buy: ['ซื้อลูกประคบ', 'a compress to take home'], make: ['ลองทำลูกประคบ', 'a go at making one'] };
  const plain = (text, end) => text.split(' ').map((w, i, all) => [w + i, w, !end || i < all.length - 1]);
  /* the polite word at the end: one for telling, one for asking. Until the sender picks theirs, both are there to choose from. */
  const ENDING = { khrap: ['ครับ', 'ครับ'], kha: ['ค่ะ', 'คะ'], open: ['ครับ/ค่ะ', 'ครับ/คะ'] };
  function inThai({ day, time, people, wants, ending }) {
    const d = wording('th', 'long', day), n = wants.length, [telling, asking] = ENDING[ending || 'open'];
    const list = wants.map((k, i) => [k, [...(n > 1 && i === n - 1 ? [['and', 'และ']] : []), ['wish', WANTS[k][0]]], n > 2 && i < n - 1]);
    return [
      ['hello', [['hello', 'สวัสดี'], ['polite', telling]]],
      ['when', [['go', 'อยากไปที่พูลสุข'], ['weekday', d.weekday], ['date', [['at', 'ที่', 1], ['day', d.day, 1], ['month', d.month]], 1], ['time', time === 'morning' ? 'ช่วงเช้า' : 'ช่วงบ่าย']]],
      ['who', people > 1 ? [['with', 'ไปกัน', 1], ['people', `${people}`, 1], ['unit', 'คน']] : [['alone', 'ไปคนเดียว']]],
      ...(n ? [['what', [['want', 'อยาก'], ...list]]] : []),
      ['ask', [['ask', 'วันนั้นสะดวกไหม'], ['polite', asking]]],
    ];
  }
  function inEnglish({ day, time, people, wants }) {
    const d = wording('en', 'long', day), n = wants.length, we = people > 1 ? 'we’d' : 'I’d', list = [];
    // "one" only makes sense straight after "a compress"
    const words = (k) => (k === 'make' && !wants.includes('buy') ? 'a go at making a compress' : WANTS[k][1]);
    wants.forEach((k, i) => { if (n > 1 && i === n - 1) list.push(['and', 'and', 1]); list.push([k, [['wish', words(k)], ...(i === n - 2 ? [] : [['mark', i === n - 1 ? '.' : ',']])], i < n - 1]); });
    return [
      ['when', [['hello', 'Hello,', 1], ['we', we, 1], ...plain('like to come to Pulsuk on'), ['weekday', d.weekday, 1], ['date', [['day', d.day, 1], ['month', d.month]], 1], ['in', 'in', 1], ['the', 'the', 1], ['time', `${time}.`]]],
      ['who', people > 1 ? [['there', 'There', 1], ['are', 'are', 1], ['people', `${people}`, 1], ['of', 'of', 1], ['us', 'us.']] : [['alone', 'It’s just me.']]],
      ...(n ? [['what', [['want', we[0].toUpperCase() + we.slice(1), 1], ['like', 'like', 1], ...list]]] : []),
      ['ask', plain('Is that a good day?', true)],
    ];
  }
  const lineText = (words) => words.map(([, text, space]) => (Array.isArray(text) ? lineText(text) : text) + (space ? ' ' : '')).join('');
  const asText = (lines) => lines.map(([, words]) => lineText(words).trim()).join(' ');

  /* ---------------------------------------------------------------- writing it down
     Words that changed are written again in wet ink, one after the other. Words that only have to make room slide along. The rest stay still. */
  function letter(box, longest) {
    const make = (tag, name) => { const el = document.createElement(tag); if (name) el.className = name; return el; };
    const paper = make('p'), faded = make('div', 'visit-faded'), size = make('p', 'visit-size is-longest'), room = make('p', 'visit-size'), words = new Map(), rows = new Map(), waiting = new Set();
    // The longest message there can be lies unseen behind the real one and holds the space, so nothing below it ever moves.
    // On a phone the tag lies below the form and would look half empty. There it only holds room for both polite words.
    const spans = (list) => list.map(([, text, space]) => (Array.isArray(text) ? `<span class="visit-together">${spans(text)}</span>` : `<span class="visit-word">${text}</span>`) + (space ? ' ' : '')).join('');
    const rowsOf = (lines) => lines.map(([, list]) => `<span class="visit-row">${spans(list)}</span>`).join('');
    size.innerHTML = rowsOf(longest);
    [size, room, faded].forEach((el) => el.setAttribute('aria-hidden', 'true')); box.append(size, room, paper, faded);
    let started = false, inView = false;
    const blank = () => words.forEach((el) => el.classList.toggle('is-waiting', waiting.has(el)));

    function ink(list, limit) {
      const long = list.map((el) => 110 + el.textContent.length * 17), k = Math.min(1, limit / (long.reduce((a, b) => a + b, 0) * .72)); let wait = 0;
      list.forEach((el, i) => {
        const duration = Math.max(90, long[i] * k); el.dataset.word = el.textContent; el.getAnimations({ subtree: true }).forEach((a) => a.cancel());
        el.animate([{ clipPath: 'inset(-.4em 100% -.4em 0)' }, { clipPath: 'inset(-.4em -.15em -.4em 0)' }], { duration, delay: wait, easing: 'cubic-bezier(.35,.45,.4,1)', fill: 'backwards' });
        el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 1100, delay: wait + duration * .8, easing: 'ease-in-out', fill: 'backwards', pseudoElement: '::after' });
        wait += long[i] * k * .72;
      });
    }
    function write(lines, open = lines) {
      room.innerHTML = rowsOf(open);
      const move = started && !Site.calm && box.offsetWidth > 0, home = box.getBoundingClientRect(), was = new Map();
      if (move) words.forEach((el, key) => { const r = el.getBoundingClientRect(); was.set(key, { x: r.left - home.left, y: r.top - home.top, text: el.textContent }); });
      const keep = new Set(), changed = []; let last = null;
      // Only spaces are laid again. A word that is already in its place is not touched, so its ink goes on drying.
      function lay(into, name, list) {
        [...into.childNodes].forEach((n) => { if (n.nodeType === 3) n.remove(); });
        let next = into.firstChild;
        for (const [id, text, space] of list) {
          const key = `${name} ${id}`, several = Array.isArray(text), kind = several ? rows : words; let el = kind.get(key); keep.add(key);
          if (!el) kind.set(key, el = make('span', several ? 'visit-together' : 'visit-word'));
          if (several) lay(el, key, text); else if (el.textContent !== text) { el.textContent = text; el.classList.toggle('numeral', /^\d/.test(text)); changed.push(el); }
          if (el === next) next = next.nextSibling; else into.insertBefore(el, next);
          if (space) into.insertBefore(document.createTextNode(' '), next);
        }
      }
      for (const [name, list] of lines) {
        let row = rows.get(name); if (!row) rows.set(name, row = make('span', 'visit-row'));
        const place = last ? last.nextSibling : paper.firstChild; if (row !== place) paper.insertBefore(row, place); last = row; keep.add(name);
        lay(row, name, list);
        // Nobody sees this space, but whoever copies the message by hand gets it.
        if (name !== lines[lines.length - 1][0]) row.append(' ');
      }
      words.forEach((el, key) => { if (!keep.has(key)) { el.remove(); words.delete(key); waiting.delete(el); } });
      rows.forEach((row, name) => { if (!keep.has(name)) { row.remove(); rows.delete(name); } });
      if (Site.calm) return;
      if (!move) { changed.forEach((el) => waiting.add(el)); blank(); return; }

      was.forEach((from, key) => {
        const el = words.get(key);
        if (!el || el.textContent !== from.text) {
          const gone = make('span', 'visit-word'); gone.textContent = from.text; gone.style.cssText = `left:${from.x}px;top:${from.y}px`; faded.append(gone);
          gone.animate([{ opacity: .7 }, { opacity: 0 }], { duration: 130, easing: 'ease-out', fill: 'forwards' }).finished.finally(() => gone.remove()); return;
        }
        const dx = from.x - el.offsetLeft, dy = from.y - el.offsetTop; if (Math.hypot(dx, dy) < .8) return;
        // A word that goes over to another line fades in there. Sliding across the whole message would be a mess.
        const wraps = Math.abs(dy) > 4 && Math.abs(dx) > 40;
        el.animate(wraps ? [{ opacity: 0 }, { opacity: 1 }] : [{ transform: `translate(${dx}px, ${dy}px)` }, { transform: 'none' }], { duration: wraps ? 220 : 290, easing: 'cubic-bezier(.23,1,.32,1)' });
      });
      if (inView) ink(changed, 430); else { changed.forEach((el) => waiting.add(el)); blank(); }
    }
    /* What changed while the message was off screen is written as it comes into view. */
    new IntersectionObserver(([e]) => {
      inView = e.isIntersecting; if (!inView) return;
      const list = [...words.values()].filter((el) => waiting.has(el)); waiting.clear(); blank(); if (list.length && !Site.calm) ink(list, started ? 700 : 1500); started = true;
    }, { rootMargin: '-8% 0px -20% 0px' }).observe(box);
    return write;
  }
  const LONGEST = { time: 'afternoon', people: 20, wants: Object.keys(WANTS) };
  const thai = letter($('.visit-thai'), inThai({ ...LONGEST, day: Date.UTC(2026, 10, 26, 12) })), english = letter($('.visit-english'), inEnglish({ ...LONGEST, day: Date.UTC(2026, 8, 30, 12) }));
  function update() { lookUpDay(); thai(inThai(wish), inThai({ ...wish, ending: '' })); english(inEnglish(wish)); }

  /* ---------------------------------------------------------------- filling it in */
  const seen = () => plan.classList.add('is-seen');
  plan.addEventListener('change', (e) => {
    const { name, value, type } = e.target;
    seen();
    if (name === 'visit-day') wish.day = +value; else if (name === 'visit-time') asked = value; else if (name === 'visit-ending') wish.ending = value; else if (type === 'checkbox') wish.wants = $$('.visit-wants input:checked').map((c) => c.value); else return;
    update();
  });

  /* how many people: the number rolls the way it is going */
  const count = $('.visit-count'), steps = $$('.visit-step'), OUT = 'cubic-bezier(.23,1,.32,1)';
  function people(by) {
    const n = Math.min(20, Math.max(1, wish.people + by)), el = count.firstElementChild;
    if (n === wish.people) { if (!Site.calm) el.animate([{ transform: 'none' }, { transform: `translateY(${by > 0 ? -6 : 6}px)`, offset: .3 }, { transform: 'none' }], { duration: 260, easing: OUT }); return; }
    wish.people = n;
    const next = document.createElement('span'); next.textContent = n; count.replaceChildren(next);
    if (!Site.calm) {
      const time = { duration: 210, easing: OUT }, away = document.createElement('span'); away.textContent = el.textContent; away.className = 'visit-away numeral'; away.setAttribute('aria-hidden', 'true'); count.after(away);
      away.animate([{ transform: 'none', opacity: 1 }, { transform: `translateY(${by > 0 ? -60 : 60}%)`, opacity: 0 }], { ...time, fill: 'forwards' }).finished.finally(() => away.remove());
      next.animate([{ transform: `translateY(${by > 0 ? 60 : -60}%)`, opacity: 0 }, { transform: 'none', opacity: 1 }], time);
    }
    steps.forEach((b) => b.setAttribute('aria-disabled', String(n === (+b.dataset.step < 0 ? 1 : 20)))); update();
  }
  steps.forEach((b) => {
    // Holding the button down keeps counting.
    let hold = 0, held = false; const by = +b.dataset.step, stop = () => clearTimeout(hold), again = () => { held = true; people(by); hold = setTimeout(again, 95); };
    b.addEventListener('pointerdown', (e) => { if (e.button) return; held = false; stop(); hold = setTimeout(again, 420); });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach((type) => b.addEventListener(type, stop));
    addEventListener('blur', stop); // of the window: Safari takes the focus off a button that is being pressed
    b.addEventListener('contextmenu', (e) => { if (held) e.preventDefault(); });
    b.addEventListener('click', () => { if (!held) people(by); held = false; });
  });

  /* ---------------------------------------------------------------- taking it with you */
  const button = $('.visit-copy'), hint = $('.visit-hint'); let back = 0;
  button.addEventListener('click', async () => {
    const ok = await Site.copy(asText(inThai(wish)));
    clearTimeout(back); hint.textContent = ''; hint.classList.toggle('sr', ok); button.classList.toggle('is-done', ok);
    // Emptied first, so that a second copy is announced as well.
    requestAnimationFrame(() => { hint.innerHTML = both(ok ? { th: 'คัดลอกแล้ว', en: 'Copied' } : { th: 'เลือกข้อความไว้ให้แล้ว กดคัดลอกเองได้เลย', en: 'The text is selected, so you can copy it yourself' }); Site.thaiLines(hint); });
    if (ok) back = setTimeout(() => { button.classList.remove('is-done'); hint.textContent = ''; }, 2600);
    else { const range = document.createRange(), chosen = getSelection(); range.selectNodeContents($('.visit-thai > p:not(.visit-size)')); chosen.removeAllRanges(); chosen.addRange(range); }
  });

  /* ---------------------------------------------------------------- ready */
  layDays(); plan.hidden = false; update();
  // The first day is ringed as the calendar comes into view. Whoever jumps past it finds the rings drawn as well.
  const eye = new IntersectionObserver((all) => { if (all.some((e) => e.isIntersecting)) { eye.disconnect(); seen(); } }, { rootMargin: '0px 0px -25% 0px' });
  ['.visit-days', '.visit-pair', '.visit-note'].forEach((s) => eye.observe($(s)));
  // The page may stay open past closing time, or past midnight.
  const tick = () => { markPlace(); const was = wish.time; if (layDays()) { said = ''; update(); } else { lookUpDay(); if (wish.time !== was) update(); } };
  Site.everyMinute(tick);
})();

/* ================================================================ the map */
(() => {
  const root = document.querySelector('.visit');
  if (!root) return;
  const { gsap, ScrollTrigger, Site } = window;
  const $ = (s) => root.querySelector(s), $$ = (s) => [...root.querySelectorAll(s)];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mix = (a, b, t) => a + (b - a) * t;
  const step = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };

  /* ---------------------------------------------------------------- shapes
     © OpenStreetMap contributors, ODbL. Read on 28 December 2026, simplified, and packed as distances from point to point. */
  const PACKED = {
    water: 'Z_HnqIn7Y68W1t6i5l9y9v1ESAVk1t4o4p4q6MIZ1GGSt3y8JJKQp4oANoBc1KZ1SKST1Lo30W1a12f1m4Oc4P06g1g10e2sGo4sGs2s5Y1DKe1VGg1g2m4u4s1y3u1s1KDY4q6W8u7y6-3Ba2-Dq6u7q18g18Z1yFu4o1n12o1w1Ii9q1Ad1AY1w347Mw7Y3g35q3i1APk4s2m3i1GTs2c28Lg7q3W1Bw1u1m1Dq7w6i1MW1b1MMNKMQOHs1m2-2c2QNy4YAw1e1c3g9O0Gs2Q5m4kGc2c14e1v1i1w2k9g1yMRs1SGTGK-6Fq9p1u6Mc1v5qJAy4P7X1m2Z1D9Y1o1k2f24Is2d2Iy2e1DW1b3PAW2x2a3Pq2d4-3m1a1_AwEKc1X1Lr4k4z1q2KCZ5i5i1Y1n2PX8i8c1W1LKj1X1ZG-GZ2b1_ByAn6-4v3o1j2y2RTd7u4Z1h1Km1p1PEc1l2k1b1Z1Ia1b1Y1Z9c4z1-1FLVq1_2DY1o1p1Y1v109TFq2j6o3j6u6p1Z1Pa1u1UJY1l27q1c1X1-1X2b1HQw1a1Vm1_1d1JQY2c1Po1f2f19W1c2a1_1y40q3r22OwCIO8X1o15g1o5e1a1_1o1o2g3m13NUMW1e6i3X1i1c2W2Y1Pg2i1RUs1GJMy1y1Y4GVi1z1X1Z1K4m1k1Ol1Sw5g3o2Z2_1v1Mf1u8c5m1a2s2QCe1e1b2s6Y5c1n1k1g2Y2QHs1c1CKp1q2Y14TMe1k193c1i3Ok1l20q2a5o1Mf1e3s1Y1N5Y1g1J4Y1i4PW4g1g3Hc2c1Op1Y1A7u1gLY1gAc3k3Z1s8c1s4nBp3sBg1-1-5k1a1t1g13j1c3c2UW3RVX1s2X1sDY5Y27m1p1g1KPw1MS-3Sy9s6U12d1h1v1m23a1O7g1Z130u1e5u3Y1X1i1QX1m1a1Y1ELk6w3YKaGONy1i17k1q3k3l1USW1Ul1w1i2UHY3k4k6Y5JSy1y1Z1Y1KKY1b1W1a1Z1W1IQW1d1Y3w15o1m2Hc1c3q1Bi4a3d2-2X15W1Uq2h3q2Y2x3e3g1c1c2n3USGc2W2-1l1o1b2n1W2g2-1_1a1Y1l2k1e1i1m1p2a2c2Fq1s11Y3e2-2u3QVy4W4W1VFk1c1W2U9e2m2e1Ru7w5o1f1Bu1u3UBs1g1UUb2Ow1q5o2qDi2w9Gi7JgIf5y6h5Y1m1w8r61r1QUSLl1Dc3d1HJm3p2-1f3g1W14_1o3h2PPc2v1JVW24o1l2X1h2g3f4f2p1q2Uk1n2q1CFh2o3vBa3h7e18W3lFNt8S64t2m1BHp3e15Z123h1a14W1Z3p1Z1Jz6d12e1D3p3f120t1k3j12r1d1k1l1f13Pc1A1h1Z1KFx2SRq260RNMz2Nf1f4e1H4j3X1FBx2W2E5n1x1QRX4b2n1i1X1x1t5It3d163Rg13l1h1e1Rd125p2w1W13_1v14f1p3Y2x49v1k1I1h1h8I2p2u36FnHv1BIZ1i1AGd2y2i1Ap2t2QCx2T5UNNr1g12Gt1i1Dn3x11t2p7Z7p3x65t3a1r5o9jBa1q1X9qAPY54-2a3i6o6k7W15c3dBO6DW2g2p2PDg1r2d1s1NBs1X4u1x2y1c1ALZ2Hc1l1UCS_1Pd1YFxEs6X4i5b1m9f5e8j2gBSq4b1o93g2i1iEc3Cj1Y189i1Y2EEv1W4Uy3y2uz1wJkm1gNWPmPmPkX1c1Ti212SR27EJe3D6KW2E2Y1f4Q4n1m6Gu1W17Fx1Q5Su1Ei2Q3Gg4TAMW2i1w1Y3cQj1o8_1Y8V73QUCFm1i6W2k2Ei3m1y1Cf1A9Mh2K_1r2t8X2FUr2-9M4_2m7r2q5X2Y3x5mBr3k595Pa1IIt2g4Y1S5Cf3X1VY1j8sCt4g6hDeJl7eB48Na1RBN8HSLA6QHW1Z1Mj5g70Y1NUZ1KTi1JGDSD0p1Y2k1y1J8HSb3Y3f1K0OBIJ0DC4Qr2s2Z267LPFh2q2L1DLb2y2W1k1Tg1n2y191RY11y29K1g1x3v3JILHl8q8q3W4NKp3x3d9y7x4W7z7i43SVGNt1fJkAKc1X1A0f1z9k5x7a28Ub4g1t1w1n6u1BVh167d1x8-16W2z8UZKGl5R2l1f9TZOh65k1a4IBa1d6RPDu1d4vDl4v1a3H_1XHX7x2_1Kj1j4Z2_1s3z1Nw1f2Z2f1Kr1hMt5x24DW1NX1f2W17X1b4c1g1s4PGz2t4X4y2p4q5LFd1W2Y1Ch10Tg1Mg2d5qDm2a1Z1e1_2b1q2g1r1GQe4Z3MCeOg1c1W5h2e9TvBa2l2s1v1BBWCu3Bv3W1Dg3g210Pa1Y1Ba7s4Ay3q6-1A4a1n2Vn3j5b25Ra4o1Ab38Bg2a1g2KYBo1-3g1OSs3PW3c1Q2a3o6WHw4sAm3q5s2c2Po1i3o8h1Iq2s5e1Fo1k3k1Dq7eDBc2e4c5Mk2e5Ax2QW1o2n1g1d1n1LIc3u3IFd1n1m1h1m4m8-3W1-2s5g2q2SHW4s5sFyDeEoEk1d1g1q1j3u1k1q1e2X3k3Ud3Sy5W5d3w1GKg5l3KY1n1W2iEmDa7e4Ni1k1SSd1o2m1Pg1c4k2Sh1e6q3o1l2QGz1g3c2i1KPW3w1DQUHm6w3Rc1a5v7a17c1Y1r1-4a1-1q5k3u1j3KAx1m3kEi66Ng3c1a1b1g1a2m4e1m2Am1Z1-1-1m2Di6g1y1z1a2KOd2i1k2m3c1Y3Fk6e1y1z1a1i1a1h1s1q1s25Th1W1x1Y2m3u8Uu4X1W1HBh1s3Y2k3X1-2UgX1n3k7W1q1f1g1a1W1Pq3Sy2h1Ue2e1Pc5c1k1T-1k1g5G5c1MX1Y2UBu1Fe1n24w4Up1RQr3g4UY1X1o2o1Ho1aFg6mEqAu2m4g4w3PUn1NW3i2Z1j1ORi5o4W9oBa1k4k5k8k1k5TQY17Cg1VCY171Y4a2s4g2n1k1v2CKt2u41k2X24Mq2Y103l1Me1v2Y1l1k2k2u2s2qLn1u1o1kB_24Iu3TD2g1UHj1-6L1Cu6j4c94y3-1A2s1v190Uw1B6-1j192Ss28m3t2MGf5s5f2CIW1n1UW16Z2y1Oa1d16QEn1s3Y2o1v2G1i1i1Kr17g2k1x1e2SC9u1h2Fc1Y1l3w6NB4u1t2Vd1w2W2x1c1Gp3c6s2w1X3f1f4m7b3l1BOW3o1v4i6s1UCu1Vg1b2Z1TQk2o2z3_2u1s2l2l1e1w2z2Z1i1c1X1m1l11SQh1k1Oo1n2y2z2X2z7o9N9y1k1V-1X2b2NKk2-1NUr2d1c2a2_1e2j2Z2k2e2VUt1d1o1m1Pq2f2Y2g3i3Z2Hh3l3z1OX2Y3r1d10u2d2_1s2o2t10Ue1n1FUS1o2n4z2p2a3c4o3Y1m1POz4r2x3u3DLc2_1HLb3y2q1Sj1m1Z-10SX2f2b18Ps2d22v1u130l1g108t3b6z34Pq8-4Y3Vg1Kc8vHg2NLBs1f4X2d3z5l1Y1d1o3u1i5Ow2x5p1HEd2g3X2Y24Bt1W4d5e3Qn1f2Gd1y2p4w19Lp1g1DSl3e2Di2Z4Qz2RPq4Ps2d5q5Sf5r1c1d2g1Oc3r7b4v1W5CmDpMm2X7t21e2x1AX2r1b4n16Ox1VR0d4i1l6d5X2c5e18r2c16R_1Y2M_1Rm3X8e1Ao1Z3e2vDm2Dq3d5e1t5Gx6t5tJp1X1h1OFb3n7f3b67He1Vn1X9z1t16Lw1Jj1VOp3f2n25Pq1f3Nb3g1Z2Z1v1a2o1l3X10Gv1z12Su1nJCf2i3Y1b25d4lKk1_1a5j1Z2c1t2ZBl18y2h1e1tBx1VKS_4lGn24e2z12X2D8v1a1FjGb3n3W9n3y2Nr1q2f4f1X3j5Z1Ij1j1JFe1LZ1HM9_1ZNv9j1e3Fd1q1Z2p7d3b2o2r2A6f2z2b1f3c4d2Y1b5g9h2X1-5d9Z1h2k5h6XA_6z9y8h31t1y1p7g1s3z1i37k2Z2Y36Y6_4k3t4ZGz9l1m1t1b1VY1Ct1dCp8j1q1HLo1t1f2t1AZ1Z4l1rAX9j2w2JRc2t2h5b5SVj5f5NM2h1x6n6b2c1v9XBROCp1n3_3W1BGc1s1b1j6r7z1o1p3X4v2NPZ1Gl3x4n7x1a1l5b6_3w1e3z14t1z6_AZ2d1d2h4s1Pf2b4n2I-2X2X9zHv1If1h1X6fDj2o2c1x3ZAnTr6zX1JpBq13Bj8j36Z1h7W2bLu3bBWBjMU3w2l7OEKd10x1OEY6r9kFpC6X1KGOl1o5p1m57a2X1j1t1W1Ny1o1y1b1o66IZ2i1m1w1p1Kg2c5De1i1i2Fs1X2SUAz1k2k1e50k4y2i1x1o1K7m5q20s6s2m2e2St1o3Ew3-2o3S-6-3k4Y1m3Pp2e1W1o4Y1OgC5c2r1Du1u3i23g2Y3s1q3s4-256a1-2Bq3q1c1h3a11Bi2Km1W1V9Y2Q07Z2o17W1W1u2Z1i7UY3j1k3Eo1n1q1a2c2Ri1Mu2t2UKi3z1a1Ka1V5e1i22Y5b3Cf1W1Iu3f19h1a3Oo2_22B75c6Z4K1Kc1a1R79JAHPG9W1IS2MKe1v13JQQg1X188A5DNm2X2Nj1h2h2w1b1Me1G4Op1i17NDFX1E3GEa1F1RD0Y4_2OOs2d2c1r1c1NERe1NId1k1F8Ky13a1Pc1p18b1m12g4x3Q1A9g1Es1N0BHL6Lc2k1MLRRALy1b2K4ATQH3PKX1j2v1Y18W1VE5q16g1X1ADB9EDAA6797c2b2EPTR8FQGSa1KDBZ1k1IG72DDBIHI4K9Db1X1l1OLQKg17Mf1DF0Po1S3PY139L4BBDS91NJ9AJIGMNe1SEp1Q3u1v12Nm2t2i1z1s4_4X1DFJZ6n4CFi8k5k2l23l1Y1LIAIVDDAr1Hl1UFY1W1o1Cc1p15HOZ16f1CDh1Z1SFa1SA72PVF0BE0AHS8A7GOk1PEX13JHRJA3FMh1a1Te1OW1FEB5Ng1X1AX1G5I8W1DIZ11FO76Ti1d2E6SX1BHCPI7ITi1b1a1AUt1K3q2x3Hx1SLa1Z2k2i1k1b2K56Js1n1ET5t1I7EKEF3DVTK9Ue1a15Kl2MFj2t1q1f2-1Y1Y1v1c1KSl1KAKX1HF8NNH4VJD6LMCAVOy1a1JUEEHX1b1EVOIMN6Nb1NELMEY1X1KZ1OF3LH7GZ13Fs3b7Y1K-1d4Qv2x2X1Kr1a1I2GS8ID1JC5OGE9P_1u1JBFk1T1v1If2W1NBl1H06JO1Nx1c1B7Pn1IBF6HS6Y195DJBi1Z2HV1FC97JJJMx21Jl1VBLOZ18Z2n29Y2N891_1v1A2Nc15IBX1h17Z14x1M78Hh1_1Ln3JBH45Ll1497Ad1G1AH5JJHF7JAT00NM0GP0NZ1l2d1BKB4b1X1j13X1Z1B0VRX1v14AJG99h1HFPEN9x1A0LHX1i1D2NLVZ1HCb1v1f1F63b1f1F0Fr1HDBHp1JNH2Nn1H9Nd1n1Z1BCKI3ELBD87BIVFRZ2HJ6BRPJ4h1J9R8X17HIBFCX11NJ5X1CGTHF_1k2RX1EFOCUf1d1RP6JDVY1F9If1PNh14LB7UB07v2l15FUF9Kj1b1JRIZ192Tb1BAPPBLUFHX1o19FIx1j5b3p2i1n3v1Id2X3VNm1El1d5r17f1j2Ov2t2h20_1X2l6d1Pp1VIx6v3r147VDQd5f2f1Md1x1xAb2Jd1Z1EIX1z2l1v7p2_2b3d1SDh1r37_3b2NK0VZ2Z1l1o1Kt1z1Z1d1W10h1XDz5CX1TFLe1_2X2Bm1z14Lx1b3c2Dt2f1OAv1n179e1Rz1VQf4z1x4g1Dl1r128X1f1H1W1h3d1b3M1k29h2v3Bf2a1X3DVk1f27Z1Y2t1LEo1VJh4w1l5y4Hk3TFl1k1h3kAUi6l14X1e36a2w1W1Z1a25u5y2y7f1S-2y3Dk2u1Sh2Ie1q1X1Mw1Mh1U-1c2RSw1Y6Z1m1MW6y1OTo1MY1b1Om1w2R-3k2s1d176W3S6f1e2k2w4X38Lq5g2W1To3QSn1Y17d2n1i9S99e2y2u13Y1l1BGa3_2Du3U9e2b1MY1k1b35d1o1Ts8Q25w1c3GTa2b2Ld1q1z2sFq1Cp1y3-1GZ1GKg2h1a1m2Qd21d1i13q3f2c6GW1Z5o5z4WAW1Ch1-2fAeEZ4o2f3u48-1v2i3t1Nn3c5v17v2m1JJ2ULNGSt1Se1m2j1_1v3i2HX1bQsAEy1T8BX2ZBg2bB8b5VCSr11l3z1Ec1d2Cr1TGb1b7r11Ut3Lx3r1DW2P5Cd2xCb30Tt3JdBp53j1Z3l1LQj7v2Pf1RIJh1X2L9t2X1F3Sp3h2Ab1l2Z2zBv7xDZHl4t2_1a2_3b2X3Z5j3v1l3z4jIvEl8t4e1_1t1s1j1TSf2X2c3_1j1y1z2Z2w2t6z2d1l1X1Ae1z1TDLe2r7X3d1o1vHf8_99j7t1Y1v2j173y2n7Z2f2c1p2Z1d4Al6l1Gl1t1FERP51W1j2JCTPQj2HETP50Y1h2HCVR50Y1l2JITd196a1_1DMVf196c1vHn3BZ3NY1X3d14d1Bc1j2G0h1j3t1u2DpAb47i1z1Nf5d4z3n1Cf1x1f1EVNQzCf8URX5f5v5RPw1h1Dy1x5r1Z1Y1Rz2z1At3f3b46n1n1D5r2v1Fj3v7k2Z5d1j7Md6c1PJt1m1p1FX3a2f8W1l1i10f1HKf1q18JRe5fAX1h1iCrDq2Ha8n7KOk3h1wJzCq36x8ZDOFa9eDs7x1i1W1Jn1e4h29Nw4JiDt8Y1Y1o5r5c4r1LX1e3l2u7_3f1j1w1p1i1Q_1h2KPW3s2KNl1b1EVg3b1Bn1i2f1k3n5Y9b9y7nDc2f6q3d5y5dRe1hIp1HR_2Cd3s13Z1jIv1b8Mf1x4xDX6dAQn1d3Z3PK_5p7Z22_4d4h2b1FU_1v1FUx2h1ARx6r2x33d4_1fTz6p5FhCv4rEx3j1_1fFp7t1l16f1NSf5f4n1j2Ed4d4j3l9lEp2t1fAlIl2_CM_5v2T0Vs1LRn2At8i2fW1u3bAy1x8h3l3W1_2s7o1e3Z4f4h3s4a2n1d3i2Y2Y4x35x1u4t3q1OiEzDg7p5c3t4r2d2OLu2e1gEjRa1f3LX1u2f6a1Ff1f1-3l9k1Eq5jGVDq13c3dBq1r3e12g4_9Z1Pc4x8s5p9q2j7W1CYDdJaNrOWO0ZGYHRJj1c2Fr1Te1c1i1n5c7d1BW1Ol1e2l1Bv1o1XAyGh15d1g5b1Hf1-2a1W1h1i3z1k3h1b1BMq1Kx1s2Qi1f3s6Lk2e1I_2m4b8WNh1n16m1f1VDW1q1Ad1Om1KQTVk2h2Z1j2a4O4Jk1Y3KFQs2k1d5Fe1g2b2BZ3g9TTVY13q1o1KNa1b1HZ1q1e1OX2q3V1S8Ts1JDh1c4n1TBMm1W1X1y1X2g2VLUQf7eBj5m5KM',
    flow: 'bjGbeMv3o8n3s8b3w8X3y8Z3w8j3u8v3o8b4i8j4e8v4Y8b5w7n5o7x5g7X6Y7h6-6p6q6p6q6b6Y7_4y7v3o8p2W9l1e9Ng95i9Ei9Y1g9-1c9-2y8W4m8y4W8k5q7-5e7m6u6e7-5W8y4q8o3-8y2Y9o2Y9i2Y9i2Y9k2W9o2-8w2u8i3i8e4m7m5k6y6Y5y7W4k8e3w8m2W9u1e9Y1g9Eg95i9Ji9b1g9t1c9l2Y9f3u8X4k8p4a8Z5y7l5q7z5e7f6-6p6o6X7c6j7s5x7a5X8w4Z8o4d8o4Z8o4X8w4z7Y5p7k5Z7Y6j6w6n5m7h4g8r2-8Bi9s1c9i3s8-4W8i6w6i7w5y7a5Y8u4e8i4q8w3w8a3W9m2c9W2e9k1g9c1g9a1g9Y1g9e1c9q1c9Y2-8s2u8k3g8i4y7W5q7m5k7s5i7w5c7W6Y7c6Y7c6Y7a6a7a6c7-5g7y5i7w5o7o5u7e5Y8u4k8a4u8i3W9m2e9q1g9Ki9Je9p1W9p2s8l3c8l4q7j5w6j6Y6b7i5r7s4X8W4l8e3t8s2_8a2Z9s1d9i1d9W1f9Ih94h9Dh9Nf9Rh9Tf9Z1f9d1d9Z1f9Jh9Ch9u1b9i3t8W5z7o6p6-7z4u8f3c9v1i9Fg9Ie9o1Y9i2-8w2y8Y3y8a3w8c3u8e3w8g3u8i3s8m3q8s3m8y3o8y3k8Y4i8e4W8w4s7i5e7-5y6k6k6u6-5e7e5u7u4a8W4k8Y3y8y1c9Qg9Bi9r1c9x2-8n3s8X4k8l4e8z4-7f5u7n5o7t5i7v5i7v5g7v5i7x5g7_5c7Z6Y7d6W7f6-6h6y6l6u6r6o6x6i6X7c6d7W6j7q5t7i5x7W5d8m4l8y3x8Y3Z9c2d9g1h9Gh9Bf9Z1Z9_1_8t2v8b3r8j3r8n3n8x3l8x3p8r3x8X3Z9Z2f9Rh9E_8k2Z8o4v6m6j5q7h4e8p3q8z2-8X2a9Z1g93i9Ig9W1g9c1g9k1e9q1e9-1c9i2Y9-2y8i3u8u3q8-3m8a4i8e4i8g4i8k4c8y4Y8g5s7u5k7Y6a7e6W7i6w6q6s6u6m6w6k6w6k6w6k6W7e6g7y5s7i5y7W5Y8w4a8s4c8o4e8k4k8a4o8w3u8i3W9s2a9a2c9q1g9g1g9a1g9Qi9Ei92i97i99i9Bi97i96g9Me9k1c9W2-8y2m8y3y7a5u6k6m5o7g4g8e3w8c2a9g1e9Ei97i9Vg9p1e9b2a9p2W9z2y8f3u8z3o8f4e8p4c8b2u3',
    bend: [125, 237],
    canals: 'u3fq8ce2e2kb1 e3Y5r_4f1jBs2t4sGd3ue1XAs4r3Y7ZCi6_6uP_7s5X3o6rA-2t1e9y1g8m4m38q1Z1g1z9c2j4e4n1cHb3W3t1k3n5Y6h4WAHwEk2-6Hi1IUu11m5w1uAW2m1-4Mm2Bo4x3k2Hg3Ue2W2u4-9Pg2h3-29k1m1a3q2m1eB_3u2d2q2b4u2b1y4Oq6k7y2AIt1Tz7Ml4u4f6g1h7W1X1k40c5z1k16a1Ue3mBc7y3w2X4a4t2u7Z7W1h4g4NW3v1 e3on3Z_6Lk3d2k4j2s1rFr1 a2vu1uc4FyAW1c1u1Hs2n3s4d1a6t5w2w1u8gAm3y25W3h5Kb4c3s1s4o4q4e1w4y2m3e2Nu1h2-1H-3o3q9n1k2G-4i3i2Ky4ByFY4W22a2X1g1Ii1e3Y6g2s3g3i5Rs6Y2-5Fa2g1e3s3uAi2u1g2i1Ge1d19z4u1Tm64e1Q1-1b3i2Te26k1k1i1kJk1YMiGk9o4y6e7u9-3e7a6eNsBmAWAwLYBcHaCkJgAs5w4e9e2eEuBc6w1qCW6sCW8w2a1y7Ua5W4w2e3 Sft1Xb1j6Hz7b1_72l8HxAj1_44_17b5z2l28h1_1PHv2Tb2_1 Qhv1pSc6-1W4Ii1Ik8c6s6a2-5i5g6Y7sBk9w14q1x1U7m7y2c3a3q5W2g1O Oix6ye2_2x1j3DX3p1jBZ1v1Rl1f1TBx1Kl10j6r2v7t1j7_2z9Tv2Vt3j2V1x2Kj7Z1n2n1XBp4T5v1QV5f1X2RFz24Z2d1j2J9Bz27z4j2x3Rr1v1p1b1l40X5Z2fA_1v7h3xDX4XBt4 GyEdt3t1W3h8c9b3Y5_3-2v1k2j1g1r2k1j1W2z2y1Ii29Qh2Kz1e2n3a1 GWl6jY4b7_F G-c2Zj2m22a1SE0w9t1m34kHZ1k2Nk39g4h1k3Do7z3a5X6Y2Y2Y2i1Y3-3w3-5Ug2k1W2 G-X2pX3y9p1yCj1m47W9_2w2X2Qb1q6h5k2j2a3l2u1VaTjEW37y3V Gim2aZ3le2tS Gvs2er3l1f1f1d3x2Z4t2x2X5j7Bj2d2p2X7lFx2d5v7jF Gap2fRg2OW29Y3m1-5EoRY9W6k2k6SySX8oF_8k2Eo1u1g6j6gDv7sEX6 GxX2rm4h1u3t2-28SOMk2COM3SZ1q14Ey1OKO3Gd2Y17E1Ci1m18SHSd1M8CUAI-15Uz1e2Ei10k1b1OB9V8PKd1c3n1o2Ck3v2c2p1k2z3Y3Ju1QI Gre3cBg5u2q8W4iAs3a5c30QVa1f1e3Vw3Z1w2N-48SQ7k1Gc3k2e2Y1s6e5k8g5i4g3i2K-4e4YBw6 GjIZf4b2m4_2W4d3a3x2k34Qo1e16Ev9m8h2q2dBsAb1SrCuJ7-1p3W6t3e9z2g6w2Y12Cl2eD CWl6jY4W4wB1W3c2k4mCuX1 C-Z5xq1h5u2n5c2bJq5pHu5n6k2rEi6x2QPI9S Cct5dTx2Z4bStX1x1r1p4b5 Chu1e_2l3p3d2X1z1n1f2p2Z2h1T7V4RB_DrF_4x4x5j7t4Z5Nf1j6_6Z3x3Z6Z5d5_4 Cfr3YY1k3l5c9hH Cin1vX2j7Gz2K_3AbF-4ZN-Bz9s4l8g4 Ctz1Vq8w6iAu7u1W1Y7o5i1Kq3s2Y1o1k1Ik13MMKg1QIy3Y1Y2k1e3a1i3a2KQy2i2 C-o6np3X1Y1jJ-7j6c2 CfNrd3GR0j1ABo9X8w6f7e6v7 Chd1lo1cCl4wGr7YBv5iBb5Y3r1q1b1k17sCX7o7n2o5d3 CzRpz2sKXI6BFRt3b3 CuMvZ1q1y1-1Kq1a1UCi22y1q1c9-3 Cx-2Yf2-9oFg3W3a1s1s5y4k5a5 Cru3cy2i2c3s7sFy3s8i1a2s1s4i3o5 CZt3Wc4e1s22m2 Cxj2Wk3n8XBzBdH Czq2up1kCWDy7Y9q7m6g4k2c4w2 C_o2gn1qAy9W6e5u5-3m3g4uCcB Cjz2o2X2Z2lDtGv1_2j1h1d5v3n7n2',
    roads: '0z-K-zBmt1WHy9c2-7Mcg4zAwGf5qp2dg1-b1tFyg3xm1i8X3-Dd3YETwBQc8g1yAe3qw2uX1ga3iHmDq3sBs4us1kVcAu4ie1iFYm1wQqDk9ah1qX1mVaX1-9g8WBu6 0mo6ZrOjKyk1l1i6l6Yr1d4oPX2g6j5Y9nBmDnl1ky1l5i9r1-6AW7Y2g6w1s3W7i8o8W7wUsIa8k8i3Y7q1o8o1-X1z5sRTcCY1-c1-4se1Z1s9r3w9jJgd1xW2ia3p3w87Y7a3w7k6w6ul1cX1u4m4e3s4q3c7c2w7wFYt2Y4s8o7q8q8m5e9W3iu4-T 0ZmKgMkx1oLkJo4ka2i4WBn1cBj4q7Z5k7l7ax2ht3-8XAY9Z5Yi2XTYAz5i9dAiLdZ1u4z3gDl5u9_Buq1Xs1g1v3d1d5h2z2fCXAb3l4n1X5h4_p1bIZ_4h3z8n3r4hDnAX4X5x6XGv1j60p5y1f5sGjLwEdY1 0khBnzDrw1-Cl6MzW2t6Z7j2vD_8l8h7pJlDpDf7zZ3hY1va1rBfMX4ZG8hf1gDlCi2xBCjL_2hq2jItFb4d9l4j8h6hY1pc1t5t3bCz5l6t4r5t6r7_Bd3X3b4Z3nQxEt7r5v1_2Df4Y4ZDBZH 0kf5dYFYEY7-FcB 0XWA_uLb-1ow4l7aY1xAqTv7ar1dDyk1f2eH5iOc1wKi5-Mw7YQ-2WG2s8b1y7_9kf11qBm1-8m5sEw6aAqJsIWDYE 0pX5Zf8a7c4uX1eQWAW5s90ap1zBq9VW8W2ih1sIeX1yIa9u7k7cBWCgS 0vh6XgJuGvVYFzP 0nbCXa2li1kx1X8y8 1_-FXWGo75wLW2ec2gPcj2aEk_3qLoFc3w7s2i7c4ga8gy5ag1WVe3y3me2-t4e3aDCWF_1-Ar4-C_y3ut9xGwc1n1e65a8e4yDWr1mq4s5gLe4a3mt1oQW3q2o4m7 1p4wYIto2-6p9Z2X8l5dn7Zm8ls2hz6l4_7n7t6fW4to2tb1ZRxBr7l7j6xOxH 1bhKpq4uNbc2 1an9onBaAzKoHnU 1zf8nmIsFu7gRz7a8g1cq1eQ-1c2g7YEq5s4y5g2mz4iCkAy1wMy6W-3oh1yPaGmPoHi6k3W5q1sy1W7o6LaRz5 1diKfu8e9n3oEl3YLZ7kJ_2iIFat1a1gDY1qf2gIc34qo5xr1w2j1a1p1 1xX7X-5sBnEc_1xX2i3v5wDZg16v9X4pUBrJy1l5w5_8w1f5s4XPe2hRYOxm3s3d9m4l7gc1zo1Y4dBu1ZT 1W_2zo7gAfUy1ba2-1XDaItb2g2d3gExAMl2Jx8OZ2ax2rz2WGXF-4l2u6x1wa2z7 1od3YY7-Y1yCuLgFkUaQak4wj2 1gTrY9k1dTy6lRch1Xe4-Jjx1q1bCq1p5k1x2u-1xk2a8bFi3nH 1_fKv-5sUmIyIi8sGiAa9Y8qm1or1e6Y5m7w3k6w1aY1i2m9m1Ya1qCkIw9-OgG-OqJYQqQ 1_X7lx5l5oFX1-ES-8o8wVu1q9a5ua2h1cEn3oEX5yAh7WB 1sjAlz6zr2g8XRj6xZ1jJZNo7fUkI 1aq2zv7v4q5vC-4py1d2ze3jj1X34bCw4x61rc4pu1 1beGdyEo8q2og2cx1y7k2mx1uOwl3ol1 1rgKptAit1e9s1Ka2w3m2c1y29q1b1a1h4_1x2n3Lf3W2Po3 1Wm9ypBhX1cZ2xY1uv1pDsVf4mK_1w4r2o3b4a3hNgA 1xlKzeK-X2is2oAaCs3s1WAr1cW1s6W2W1 1Zx6hr1jEm1b7y1X8y3r6W5t8YBf5cBl4iEz5gg1j3yo1m1e8YFgv1k2wEe2YW1 1kt5nYLX1cBQ-8h1W5r2q3xEuDv5y6 1ep4ZZJvZ1cl1r2-6l1iDv7wC 1Xc4niFsVe3qVk4cZ6qi1kDe3y2Y2 1ijAi_1bp3hN 1tdBrpGe_2wX1aGa3kAY1iW2j3eb1e4 1ZfAY8oIWEuJY9u8Y2 1nr8kX1cB9e9Z3kEh9s6X7 1fgKXc1cFx4w8j5q4J 1zsCbu8UmJHkMj5-OX7sNr8-Jdd1if2h9mE 1zv8rqIl4s3pd1Yf2l7oi1dEiX3 1liIdoAu1d1YM_W2eNjVsHXRuH_b2Fd5 1Xi8doIr8f4j2t36z2mG_VmDhb1 1xnAtj9ck1i-2uLoe1-DWKuBkDoEcCk4Aa1f1 1lqDhYImY1YUeJe8kKk7 1fkEfhLmj5ol2W4A 1voJty6YOvd2 1vuIdg9u9hS 1puFdnEfB-DfAuEb3w1_AW2 1huFpwGm4r2sY2l1wTd3 1hz8a-2r2d1_21fa1q5zESjDh1pc1b9jAInAy3 1ns4lkMz9aIX6u8rV-x1h8cE 1rmFXWHoIt9kd1bN 1haEfvC9i1_11Op2Fb2Z7p9fFj9j7j3X8t6f7j8t9n5 1yj4bnDi4y2ce1kE 1Y2jrGsC5YA-2 2doB-pK_6pTxSlj1nHro1lEtFbAjIzGtX1_BnF8h2cEZNx1rLh2nAb2d4_8XBzGrEzDpGpFtm1tGfe1dAbX1h1l1zAf6jCf5dP_Gb13b2c2b10fIt8l8X2zBb1h5o2 2_vCab2f5ZTv2d6XAdHvL_Dbb1ZLtMd8fS_2jIt7vKhAf4j3fJrJrDx5_9v5d3h6t3vCx2tUCt1cEvb1yIxOY2z1al1XSwQnBYW1_SuArOc2vVv2lZ1 2eDf_6gY1aKi3y2-4i8-2wCaCmc3k2o5w1mJW1wQn1cs1cFYd5f4YLd6WMXSws2x2i77a4u7oK 2tlKo_Bcm1mEs9SwDHWz3v9aF_4cX1xG 2lfAxnHWMaAkw1qDo2Dg6t4u2PcIf1sRe8e4m2k7s1oP-4W5j1m22ce1g8YOw1u2Oe6u3-3SiKt1wAd3uZ1vCs7h1g73Y8o1-Fu4ie1-Cc3u1u7k2W2R 2dvCcd2s1a1W7f4c23mLmAc5e4-2G-5H 2js9aa4cCdFqCdHe5f9g2p1sJ0qKp3mFp4a8QmHZ7sGv7i4v2aMdLm5x6m4z8uAzOq4r7e8lAWAf9YAW1u7h1y2_1Y8_7u3nHc7x4c8jEsAjEsTlSs1b5-8lC 2yg2-Coe3oKsB7oj4qS 2ws5wZ1q8k2ii4eS 2mW3-p7Ze8rs1XX1h1_f2hZ1nDb7 2zw7_fIn2e1Vq19uh1v8wc1Jy8lEcX3lEub1j2u2p4W2pu3ai1j8s3 2ui4zoDi5a4oZ1yCuPqAcEc4q58sW1X2ae1p2wCl1gA4wAe1 2tX8X-6jLwGX9o4rEy8t4q1t9m1pHf1Zv2nHl7z1rX1pBrW3sv2 2_q1_WGv2Y1r6KtC4h6a2l48nMz7vTl7nCh2 2bW6_sGhY1p7 2fhArnHnSfD 2XoGfyAZf1fEl8b4fX1_Ql5X4jAt5Z8h6jDfL 2fmJcjCWGi4mFc1cc4zAu6p1o9n3cKn9W2z1-Jp8s7Sw6-2c48g5Tu3n2o2h43xAGx1-7p4 2Ym7xbHxKdHh5v2XBt3_1d1re1lY1f9X5nNn5_Iz2jOp6dX1X2n5X2zNjBbZ1_7 2jyCbqCQr9i3hJY7_n1yJl-1-n1py3 2wiAHhe4r4 2miAio6rW6bj2 2ZrDn_CMjQq7vl1c2dIKZGf1d7p7nEjf1rf1h1_1x2b2_Z1bf1 2pfJZi1x4TvDw5xIc5 2zhItpCXJlEnFrJlLZa1b6_F 2egAoYAX3Upq1nP_Hj9Z-2bz1zOxEZ2z1ZL_A 2fsJZs1m1k26s2h2i3x8g3tFi4 2vqC_q19p1Q_1sAlDy4_BuAzEa4f4m3b2Y4f1YCJY4h1i8x3sQx9oa1nFw5j4e5x5qKxY1W5b3wDz4s3n3 2hgKzr9uIhJa3lA 2rg9vmEzEoZ3f1c2jt2-RtMW7x5ONY1 2luFyq1xA2zq1h3pCj1XFt3ze1zEpF_4 2ZhFvsHZ9z3n5v3j2p2xIxVz8z5xm1ZQXAd8_2h4r2X2d3Lx3a1XBsAbD-Ep1o6n1s1d38Z2n1p1j6b3v5 2ts8lc8iW1m-1c6-Fz6s7hKsZ1p5W6j4k3p6y3hd1oF 2ztHZeCg1o2s9-3ge2YP 2vsFvg9_2a1zW2j1pKOdGy2fJw6hG-3x7y2 2lu4Ze99a1q3yJY1s2gj2wW1o28qHX4m59gl1gJs4c2i3k2 2XtFXY9l1v2v4P_a2z1tBK_Kk3hGa6_Go4r7u3 2_nFmZ1XBuT_8uR_8oLf7wCx8YDp8yGp9cFt1u45u5d4yOZ3m5 2XxFfZKqf4Y_1 2sy8ngGgZ1_Bc52o5-1o3Y2 2fkEfhLtMcm1 2pcFttJd9sJ 2pnFtWJjDkN 2lXGlbIhBiJh3qEd1m1 2gf1bhEtY1ae3d2uDr8yE8oB 2rvHxdHr3Jt1f1Hz2a1l3e5h6yFvEcIXV 2XrGldJiFjG 2zwFhbKuBzO 2gd2zWGj4DjIj6XAv2nFp2_5X3rFPZ8a1 2iq7_pCl1tl1m8Xx1-Ap5WMx54X1 2lhCzkCsGjx2-AfKa8_K 2lbAvk3pY1WCtFsCzQYX1 2hvAz5YKlNu3bNmCxb1XDlZ1 2tyCloCp6iZ1g1W5e3WQ 2Zy6nYEv8sr1v1m5Fu3Gu1t5YY1r3aI 2d-Jft5uGYA 2fgJfh5cd1kNi5a4gAyA 2zmHXY4aGgH 2f_3zqNf2w5rA-IrKee1fLmb1 2ZkDbk9rX1il2 2px9vb2w7e4y8Y3g4e2o2o2o7eBk6Y7eRoLq7-3-Ki7 2_n4pzJd7t2j3x2tMnBx2CxDcPtBaOx7gD 2vpH_oCk1j7s6rJITw2f1w1_4TZ5y2f9s5pRm4xT 2js9aa4ZCv6xDh5nGKtGRdDp1n5i1zDm8XCs4 2leFnrHq6g3i6iBv3oVt2y7fFwY1x5q9 2b1gXIeSpLm9p9e4l14Lv10Z2a1rCwB_PyJ 2ww7xWGdOdL 2fdIpjAa1Teo1hC 2fmGxxA-g1rA 2lnCteL_m1ix2 2ztJZkJaNkU4Mz2i2b1HjKvQb3Z3 2lzFZXKaIwF 2neFvkJoa1cW1 2XzFdfDy9bCgUxf1u8ZN 2lsFhzGiAfN 2bgFtuHa9lK 2vxA_vBTg1d2a1xq2cF 2h-EphIh9kK 2ffFtpHnAgM 2vYAv_3XOf-1 2dbAwfAtG-7zHi7v14X1X13Z1W1Tc8t3cR_9 2_lDbfAp3_S 2XqDxfBTl7b1v1t2d1v8_S 2rvHxdHj5a3l2s2r7cTW5sa1 2oh3auIz1r1X1z3i6pAf1dIm5h8s2jC7_7 2vY3fXLhHPpGwAb1m2P-Gn1k8 2xu8gX1a1d1Gv2g5bZ1y2p9s4tA2r2 2beHraIcQoH 2lhGjnHW7o5W9yF 2jc9xw9u9-OWEaM0a1X8c4 2fYIb_E-W1s1 2pzGfzEkLY1 2aq3cmHo1o6Ck7LWCr2W7 2laIX_EBy1o4aTi1e1qHs5k1g12w1 2Xz5bfKqAzLiBxKc4b6 2lbIpuFWf1l4 2ptCdw8p3lR 2Zl2hbFm5ZO 2fe2ZaGg3ZG5_2Z1f2 2XWB_gAYEYT 2jxAzcAyBeO 2h-Aua9y1w1u2q5e2m2o9s2W3a2e1i3f1e4Ae3w4a9 2_lDpyCl1c4SkA3m7Z4eI 2feBur3u3fBp5tL 2l1djLxBWU 2tm7_n1X7m2X5a3X6q5t5w7 2xp7xk1XBq7n4W5b3Y5 2ztGt-F-5pSu1x1 2xbCqu2mSk6 2zpIjyHwDwGi4H 2fwHZaCj41v4_1_3n9p2p2 2aRpn7r1u8_9W9 2pk6lfJtBqKv1y1 2ZsGd_Fu6MiGl1 2tgE_kDi6sL 3lj2Xu1h6r3r2Z1X1Kn1o3NGh5h2n3b1j8j4f4_2r4X4Z3p5 3Ys2qt4dDl3j1a3NCbHv3hCr3x5Z2r7f3Z5j3tN_D_3X3X5z4 3h3eW1t9Z5n4z2jRfMdGXCd5d3n7h3_4t2v8Z3_3r3 3ks4ij3wQu5aSm5o9m2S9i3dC 3es4pl1Sy6k1W4i2WCg1s9c1c62s2p1s42w1k3oIY2k3u1Y2i5e4Ec13s1 3Wk6dh1eE5 3nu3bY1u5i3e5s4 3kj5Xw3_5c2rMWAr4q2ZBs4t14t1Bx1b1d3_2N3X1Q 3ms3fg3b6Z4f2Z2j1h2h7p5h2f2f1RZ20h1C_2q1X4u2j1Gp3GUw7 3yg2qDpK_30H65u1AsIu3 3eToh4j3a7b3kA 3uW6dq2YKBa4Vg2h1 3Yo2Xk3_Eg2 4WOll2u2k5s1-3y1a52QD-7r1a5p1u5X2-5Lc1v1Y2BAF3r3d3v2d2D3J4_CYEdLaMr6k7p7W8 4Xt1l5s8Z9CHo2x5q1l2 4_j1bFu2i2m2k2s5p5 4di2sc1o4x7g1n3Sl1y2X3m2r3A1O8W6s4Q8-1f2W2v2k3l68b1Md1a5f6s7d8e1W1-5d5 4rc1aa2i2x239Z2h1r6z4zFfAl9z6d6x2P4Ru1h207I7Y37O0GKY11EDK_3-3j4q3 4x-2en1s2s2q2s3y1c2c7w7m7u7 4xn2hm2v3o8h4j176Pq2z6h2 4z-2aVW2Z6 4l8iBpOlPx3t3 4hz1bAe4n5 4xm1mCkEqAe3Y2 4rW3k5i4i2G0GF82y2Y1C9q2_4UFQ4 4vOvZ2i1-2Kw2s1-3 4Avo1n2n4n6hDf1b5v1n4 4y7pk2i2o4o1q1Y4m8jCY6FA5Ea2g4c1OEKe1a3Qe3s3c1y1-12A 4_NZk2p3c2HIs1g4s1e3j3y1p9s4d28f2Kx5s26u68As1186IY55KPABo4 4jCzV7b449u1J29l1Z4 4vk2rj1uAY2g27W4i1a2IM7O_2W3KAA3k1Om1g1Cc6W1g5m2i7u5s2q1c2q1o2v2 4_h1fk2d5c4 4zCwA2Ip2g2B8H90Jq2l2E3EEy1Z2 4n3ZNs9e8C0Y3h3 4d-2dDSS4Cb2q2 4p5_Y1Bo22m1OKw5y2 4zD7p2g3 4bKsk1g3v3AH6f15Lb1d2DHz1b1b1X1b1v1RRPDz1Fh3z2x1r2VHR6b2Y3b1Ut1Kt34d1EF0X5l2r1Dh16b1Ev2i3m6y48E1Et5o73G6Eq5q4q11o2g1W1TI1W4g3k2_1Y1Z3W1Z1G5KE6Qo1g1o3W4QKa2h2y2x3k1DQV 4hY1_Io1l4EDs6g6k3n3w1W1k4f4a2X6 4XIlVYCT 4_m2Qz2p1n4_2D1JMp2r1 4xs2ZIY1p3 4nu2tb1y3Qc3Y1 4X-2f7-1i18EZ2y2 4rg2jUn2yB 4eEpf16Tq9XAU5Q8k2k1 4hW1zNz3h3e2h4 4ti1ma2w1w1a1O1ENS 4hm2uX2g2b2c1Ru2w2 4nz1xf2r3d2 4d2ht1z3q2Z2e1v4a2n7w31A-1g4c1Ii2-4Ae16m2 4Zn2gk1Y1IW7y5iSgM 4jt1ly12Fb1b2z2x6r2t2 4dz2bCI2g1z1z6r6 4da2n-1i2k10k1CEw6g3c3y16ALm10s1 4fCzV2I7Er1Eh73d2u1X6f5 4lAxg2x2c1 4dTlX2X2x4 4rY2jX2a3q2k7k4 4br2fGo1t4 4Xu2ne15e1Y5O9W2 4dd2p5CP3Fq3x6 4pw2x3w1v2 4xx2l5e3f4k1r2PP 4vW2-1Y7l9 4zn1p1_3o5X1MJO5QJU 4tk1n8_2r2 4f-1ZKY2n2 4dy1fIq1h2I1AB 4dw1rGq2f3 4fr1nIx2k3p6h5 4li1zc1s4n3 4lf1cJz7r5 4ho1iFy5o4 4Zu1sFi1t1E1k3m2 4lf2WY1y7w3G3c1Z2 4Zd2kTy2w1 4p-2-m1m2d2 4ZX3ir1m3z2 4dPaI-4d51Bh1b1 4vf1nNZ3x1 4tX1m1e1a12G7E4Ew1u1 4bNuX1TNJ3B2DEv1g2r1k1Lq1Ai1GIa1Gi10c1JQNc1z1S1i4o3o16 4xPye1FNZ1R3729c1LKd1QFu1l2M9 4nY1qVm1l1CZ1W1Rm19 4bKeMh5k6 4rc2if1k2x4 4vQtIY2b2 4dZ2iNc9u7g16OI 4_QySD9HOOKKNB9MPg1Y12MP-1 4v_1-ILTp1d1r6n4p4p2 4hKol1NHGLOKFK 4jj2o9a3x4 4ub1oW1-9i4 5wr6hh1OW8m2g4e2wA 5mb2cY1dSpA 5kz3bb3X7o6Y5c6h3s2 5cX4ZMyX1hBc3Z1W2h1k1f1Gl1Pf2X5t6Dn1Y1d4YGz9sGn7 5ix3ZZ3Y7m8 5ot4tZ1i1i4t5u1p2j8w5t1c1Y4 5qh4Zh1W5yF 5ih3sj2nEj4 5cq3Wl1f6wMd7gN 5it2kx1c3hD 5yd2aDo7Yq29Ef10xp1bL 5wh2Wg1-5Fo1o2iCk34W1f5WKw2g1t1-JqIw5Hs3YVW7 5cX4bf3c6m4W6e6g3e5c5wC 5um4xj3d5rD 5od5me4v1Tk5tL 5gb5Yb3Y5c1Z2-A 5cm5cc4j4yB 5wj5yY4W8zf1 5sZ6s7qLk1 5uv6mHtMp4Mb5 5i-6YD_Vd3 5uw6l4Nh5v1t3dB_F 5ar6xx3s5cG 5Wl5fv3g7v2Rr2 5-j5px3WRtBKK 5ix6lY3z8jP 5sW5oj4b8iJ 5ep4Ye4j8yK 5ci5Y_4k3lB 5gd5em4X4-9 5Yw4yg4t7mI 5-q6rW2fHZh1 5eg6jq2c8-K 5aq6nq2k6cH 5Wd6jq2h1z4W1Rl1z3_17Z5ZB 5ed6jq2q8cL 5qi6nj3w9uO 5iW6xf3u8kL 5yb6pi3cAcOa7mI 5co6pl3Y9qO 5mW6dIjCg9 5-Z5bh3Y3v1j3X9r4d9_2h8 5wv4zb2Y8_3gHd7 5Yx5hOr8g6 5cn5jb3w4sA 5oh5rr2h3v7HB_Kk9 5cY6X_1h5zD 5We5X2oBp2u1T 5gf5xw2rLm9 5-f6ny1b4k1bDm7v2r4bDi8 5ed5t4yAj2w3k7Ak5 5el5fGX9i31Gf4c1 5sj4zz2wMzBf3v6 5cl5xb2c1q2tGa9 5ef6rKp8ZC 5-_5_q1rEWA 5el5n6Lf2t7u1s1g7MEkBz2 5kg6_NX7z9 5u-5-5xPHh1d9b3zD 5um4Zv2mFv7uKd9 5cY5hk3bOYC 5Wb6xi1h6bA 5sm5tt2vQiB 5wx5vw1ZBzSz4jB 5as5ZW2tCXY1 5iu5-IbCb3Ol4oF8 5cp5cBv1y5d2a5 5kY4fq3Z9o4t1x2 5Wx3fq3n1X3Sb1tAjI 5mh4nx3hAc4ZBi5d4p2h3X3h2P 5gp4lW4w4mF 5ak3nd4m7eC 5yr4xt3_O-A 5eb5vg4_6Y3z8MZQgBGq1o7t3BZ1 5We3-k3ji1rEZAv3RIZ1q2t9b4f9Z5 5-x3yy4zNfAg3p9Y3Iu3q1v3aA 5is4vLX2_5W4p1 5oZ4w8i1ZI 5on4aHf7l1Eh4 5yx4l1dFs20q3 5il4mQ-3fG 5wy4a5tJ9tCh1 5it3sLk2X6i5rRG9i4O 5uw3cNr7YJ 5wh3qd1e3f9e1x4DD 5ay3q4p8X29Dy3rGU7q2M 5ge4yPj8eM2s4 5qh3eKX6aK 5oj4yQZ7mL 5oc4oPj5aF_1y3v2Ux1DVx1U_1c2L-18-1g1 5Wf2kOb6h1_9n33Z1f2P 5ci3gY1m2Z9c15W1t3 5wX4g4j2gC 5Wl2kEVyAh3F 5yw3rFb4aJ 5kr3eMZDqh1FAp1H9Ja6dK 5Yq4lDQk2u7x1 5el4eRl3gA 5wd5aW1p3mJ 5yl2-Dc1zV 5ck4wUe2Mx3iH 5ue2iLtHh5 5yu1aAr1k5t2q6 5ke2iI_Bt3 5We2YFn1Cl9j24_1 5Wm2mBkBY1Bo3 5un6Yh4_Y1_C 5qw2yZ2Z5Z18f5k3CW3S 5a-5cv4m6ZJ 5ku3em1Na6l3kFBk4p5gL 5Ym2Ys2o6DW5o1 5e_3md3n4cH 5it6ax36SZ4yAt9-M 5mg4e-1-2QAKn7kc1j5JBFy8Zn1 5um3-Z3d3-G 5ke6st3f4mB 5Wa4om2X2HFEX4uK 5kx5Yr3_5iJtAz4 5Yb6Yy4W8vI 5mi3ob2jEp4 5uh3kq3t1Hm3vG 5kq4ut1dAYn1 5-c4cv1_8t18p2k9u1 5Wq3sa3Z4qJ 5g-5gy2Z6aO 5se3yi2z4kF 5oq6ia3fCYZ1 5qW6cw4w6XJ 5wf3c-2c7dM0f2z2d1 5Ws3qe2gDs3 5ku5ys4k7lI 5ca3io2nCx2 5Yp4cb1f2iB 5c-3ox3q4fJ 5-i3ia3nLr6 5aa4ol2lFh4 5sx4gt1q2xB 5km4mVW7s18TJb1Eb2 5ac3ai2_4kF 5oq6ia3k4OAGlAeV 5yh4ks1_8kl1 5Wz4cz2lP_9 5os2Wj1f2WA0m5 5--3Yk2c5pQ 5ge4wj4bFl5l3o6t3z1 5q-2iu3i8o28IF-1V8Z8t2 5ay1uW4x4kAv1T 5sa3cw3e1n4j5l1l4WAb8O 5wg3W-4g5xC 5cy1ic3vBZ5 5yj3--4-4vC 5g_2-Z4z5kJh3N 5sY3Wc4v5wHOc1x1W5 5oe2op3f7iFn6Z3FGr8gI 5ks2kx4zCd3 5ot3ch4x6t3y1j4 5Yx1ki3cG-5nEcZ1 5oc2go3XGuX1 5yW2WZ4h8mH 5yi1cn4x3eJ 5eg2-q3e4w1AMX8uJ 5ia2ag4g8ZK 5we2aq4q4p9Y3pE 5qu1wm3i4W2t3u7 5wi3st3eAw2Y9q3k9e2n1w8w1S 5YX2wo3h6WD 5ei2qj4dAr4 5-v1mj3Z3a7n8sDl10z9z3 5op2wx3z31jFX7 5oq2-c4xAz2x4Z2 5ee2qr4d7x1Kl2q5q1o1e1 5-y1YX4i7jF 5cg5vc1o16k8u8-2a1qE-G 5kt5wm4bFb7 5-a5rr1l2Ot4m2p9g3x5g1v4A 5ms3fg3-6a5w3Fa1Kq4-3q4k5Y2g3q1y36u2Mc2 5mq6fh14m5DEf391n5 5w_3gq3oAY1-3X1u3k1 5kZ4gm3i6Y2g1z3p6Z2Mj3 5qk4nQi2k6W8r2k11QI 5kh4jPb5dG 5wd5bh1eKlD 5cs5df2hBo5bDc7 5iy5qEmLg4 5qz4_m1w4v1W1k3z8e3 5if4lj1v1pD 5sm4_n1b3tQCLJT 5uk4nY2r5SCg3u5N 5ms3fg3d6u5p4k2v1l2 5-s2_s3Y5Hi1s8 5mr2ls3-1cBO-65y1W1o8CC-2DEz6k1B9f1 5ah3Xi3Sc1e2n1g4y5 5mk2lj3Ss8X2G 5-f3xq3z5i4Km2-1y3p1W1 5wu2Zu3SW1i1g8g21 5qt2vs3m1g8Qk9 5uy2zW3D52d1cBt2m3p2X1v1W2f1u3g5 5qb2dt2y2p1eAt1a6F 5md2rg2gLj2K9Az1 5om3du2f2b5r7y1 5wi6ts1qGx5 5Y-3YNc1Z5-3IACPY5 5sq3ox3t1y3u4i2d2e5u2g1s2l5M_3_8f4Ch1 5W-2cz4y7tLb1Lv5qFk1M 5qe4We3q3hH 5gX6k2sA6IQ-C4 5cq2v_3Y2X1u4a7 5wd5er2d1o9p3cH 5Wr3-Y4p3v1c2r5Z4r1t1m5s3y1 5gf4z3eKh3 5sn4tDd5g1QY8 5cn6ak3Z9Ht5T 5o-5yh3q4XF 5ix4sTb2iB 5we5sf1l1W8k4KUj1s1b6n5V 5qt2jt3h5r3X3v6c4v2 5kX6no1xEq9 5mt5fSdDY8a1g2 5ac5jCe1i2y7Z2 5or6jDz4X8j3t4TD 5mx5dn2u3r1d1z2b6y2c2o5w1PLd2 5cu2ba3t6QSw8 5ua2np3aDj2 5mp5w-3Y1x23n2g1Z2MZ3 5gw3cx2_1qA 5ey3Yu3a4fG 5ai5Wo3i4tP 5kb5om3v1u8v4Z1 5mb3eo1h3YB 5Wi3gKv1o6UMz1m5 5-x3kNBW2n6oG 5am2YUa2zE 5iy3eY1Qx2Lr1Aj1w1d4 5ip3tRg2a5LW3D8vCb4Z2f5JBn7W3Vu37yFHAXG0 5ud3nNJY4l88 5qx2rv2Z1rA 5kt4cX1b3cG 5in2wZ3vm1lJ 5qm4eu2k2r9-3x1 5-k5pQl2t3W2p1q2-3 5ad5dZ1Z2Fb3Y2X5s16-2c1W4 5up5dCYBx7 5sh6s-4-5lD 5Yl6nk3y9-O 5gs4qb1h19z1-9 5it4ih1u1Cx1Y9d5Z1Gv2 5ug4y43_5DVHHh39Af8W22 5mx2qv2l4b1OW8mHw4 5sn3eo2YDg3b1i5hDZ3 5-b2sX1AX3xDd4n7d3 5-h2ZImGG 5qf3vMYAf4 5ye4xm1m7Ti4_1a1UCe3 5qY6ho2S-1k3h1P_1h4u1 5u-2wh3Pi2u9e3 5-z2ck3Na2u9e3 6nEpBs8c8w3w1O0s8a4m7q4u1e1e3w1 6hJl6p2l2HZ1PR_6t6t6_1x4p3 6j7WUk6d8k1l1U8g2r2s2Y2s1r1m1Lw1d1c3x4KDq2z4Y5x5v2z1zDd8r3b3b1g1l8d7 6eSZp1W2m1u2m1O6-10a2Ke12Ly2n19h1Hj3TRc2Bk1Rg17-1 6pKf5E065e4i3Qa1i8g6a24OJSp1I3q4c2a3QW1SMi1c1Qk3W1e1Mm1I 6bVcPk1KSd1k1SO8c14C5UO2Y1a1Sm1Ai12i1O-1k1w1Cc2e1GCf2q3w2m1 6bTjSy1W2Y3t2 6rZ2e1v3s6 6x5j3h3o5j1V87x1n1 6r1nSAd5o37p1x2s1n1 6f1p1y1X3o5h5e9lAa3i2k3t3-4a3a7u3b2a5b2q3l1R36d4j2n2k3e1Sh2g3 6h7q5z6h5 6l8iB4CJi1g3g3s2g2-2l2-2Z38H1Fd3h29HIj1g2j2 6fg1vBs3z8 6Zm1zo17KMw5e12 6rl1li10Eb6V1Jx7r205j3d11BX4T 6-LzLt6p5N1l7v6 6hj1_i1k3Nq2-2FA 6pd1Za1yIZ9 6jP_g1h2Z4D7x1_3 6pLvi1_3n845Z3f9 6d2ht1W5t1 6fi1_Tj3b1Qh46h4 6sc1pj1y9o1 6q3qMf1k1f3f2d4j3h4p4Nf1d1V 6W7yMFB47r2X2Z18RJ 6i1k6j4Z2JUb1UZ12h1JTo2f1W2 6mTnH-2l5s5u2s3t64F0l1Qn2 6ZDgb1s2Z3 6pAkY1W1UPKy1w1 6vGyUi1p2C6W1x1 6so1uAY1h1e2G 6bc2Dm2s1k2p4-2w1 6ju1a7o7i5 6wv1uf1bK_80B61yH-7 6-g1fY16IBa2a2CEz19FX2JHFr2TrE_4 6sW1ge1-9u3 6eUki1s6bB 6kg1ui1XAx3 6ks1kHZ3LFLr1N7Ji2b4Y1Di1083 6-f1nRS1O8i1l31B 6vf1nNEDs4-1 6pe1x8OM2Ax3g470j2b20Dq4X5 6mQwh1SX1u2Z4 6pY2jD_1u326w1W1 6rp1b9n2X2B0DE 6nl1jDW3m2 6mCnh1In11X2 6y4xi1o1b1s1N 6k7_m1O5s2KI189W16 6-6xr1z1v3 6i9pt1b2z3 6l8xh1r1z2l1b3 6fGdg17BD0v4q2 6xKtUj4b4p1i3 6hf1_Ni1h5 6le1nNe1t3 6zf1rb1W4h2A188 6_6tQ-1d2IV 6nAXW14g2w1-1 6bDjIw2o2 6ZY2uGa2x2 6xp1aIo2q2E6 6tc2yKm3m2 6lb2uP-3-2 6tZ2ih1c3j4 6iMja1k2k2y1Oi1Ug1E-17w1k1UE 6sLxZ16Ur4q5u4u3 6oZ1bb10Oe3W1g4s1 6wc1jZ1Li2q4k1 6_OHX1THX1d1l1D1Z2w1 6yg1yNy1d337Z1D 6ve1i5w3b4 6tu1gVD91Dm1X2 6nGge1E5g1h1EPG7C0QO 6Zh1r96C1-1r1W2 6mi1oZ1X3s6D2X7b3w3n6 6ug1gd1m6W3 6cd1mf1a7bG 6kZ1wd1m3v5 6qZ1kd1RFQj147C2KC 6Wo1ag1J717Y1h2A1G82Ad1i2 6gi1-To9a4 6gp1gh1u1z3 6Ws1aY1_1u4 6ko1YY1Py16EK1Sx1 6wb1oW1Or1y1d1a1r1AT0v1 6ce1WPo2AY3a1 6yf1WQg1Aa2c1 6ef1oNz7kB1IEE 6-r1wQv5h2',
    rail: 'rl9foE-c3yIgBm2y9e4en5u_3e-3Yy2e4k4s2e4wb2oo4W3g9g1w76gBTY7p2k9zGwg1f2oAh7kD_d2eo5nVem2d3a6hCaGn2w5b1y6Co6m1g5ew1yZ5y5uKo4W4eq1YPe5i3-2y3eHsW1Iw3Fa5zW1uv2j1u8',
    roofs: 'nj1t9i1MY8Zi1rQe2i1c7bh1XTi1W1a1Zh1XSy1Ik1_g1ZPm1Sk1pg1dTa2y1e1zf1z8w1o1s2zf1hCMEm2xf1ZQq1e1s6nf1nDKG-2jf1rVMKGjf1xBOGo2bf1nUe1Qa6Xf1v7UIe8Xf1pEMEo2Xf1bDKG-2_e1dBKEW3re1tFMGq2le1XEME-2le1nCOEW3fe1pPUSw6_d1fFMGo2zd1tGOEo2xd1pDKEY3xd1XCKGs2vd1lRo1Ou6jd1pEMEo2hd1dGOGW3fd1XDKEY3_c1zIMEu2zc1bEOEu2zc1ZHc2W2q8xc1pFKEs2hc1pDOGu2fc1XFKGa3_b1dGKGq2tb1nEMEm2db1dHMG-2db1vFKGa3va1tGKEY3ra1dFOEy2Za1XGMEm2e5aMs1Sk2o7wJQKe2o9mGSMg2aAwFc1GW2-BXh1QMo7WCbf1QQi2gDlRW1Me8gEjh1UMg8oFxQIGm2oFzKKGq2gGdLQKs2kGxNQQ-7-GrKEEe8iHfKKGk2iI_SQMs2WJpSUAa8kKjSOK-7kKfMKIc8mKb5c1Qu7cNbMSIg2eNZa1GGw1yNla1KCs6yNXb1KCe1-NtZ1OGs6cOja1G6w6mOnZ1MIq6qOha1OIo6wOjLW1Mq7-OzPOEu1WPfZ1EEs6aPrZ1E8a1gPha1Y1Io6kP_d1KCc1yPba1OIq6yPld1i1Gs6uQpd1MIY1wQxOo1k1y1wRvX1g1OUyRhd1QOY1mSrW1SIm6ySrX1OMk6-ShY1QIUWTfW1GGo6YTZc1-1u1o6YTvW1IEk6cTzZ1ICQkTjW1UIm6qThX1W1Oo6sTZY1MGW1WUfW1GEUYUzW1IAy6aUhX1EAc1cUra1k1Is6kUdW1GEo6oUpW1SAY1qU_b1Y1Ew6yU_Z1g2Ou6aVXc1SAw6sVzc1Y1Ie1sVbb1GAY1wVzX1q2Y1Y1gW1vVQIy6oW1vc1MEc1qW1lZ1o2o1s6sW1dMSGm7YX1nc1EAc1eX1zVy1e1o6kX1xLW1Se7oX1jX1W1QY1qX1bd1CCQwX1xCe1Mu1YY1lDOGg7aY1nLW1Gi7aY1bVa1Gq6aY1tFKG-1cY1jEQGi7eY1xa1i1QY1oY1xUs1Cq6qY1_W1s1i1o6sY1fd1w1g1Y1-Y1fGUI-1gZ1zUc1Kq6iZ1zKW2a1s1qZ1hW1s1Sq6yZ1zUQ8w6Wa1jIs2Ue7Wa1nc1a1Mo6Ya1rVMAs6aa1xTMGe1ca1jGMMm7ga1nUQKy6ia1vY1IIs6oa1fVQK-6sa1nFe1OW2-a1_VOIg1-a1pTKGe1Yb1pW1MIe1cb1oUm1Ss7eb1bb1SCc1eb1xIOAe7eb1Xc1c1Y1u6gb1tUg1Iw6qb1ZGQOW2sb1tJw2W1q1ub1fTMIg1wb1nb1QMa1Yc1zTKI-6ac1bc1OKm6gc1rUMIy6qc1nVMIy6uc1hb1UQy6uc1bW1IIc1Yd1bc1QGg1Yd1tX1a1Qw6cd1_VO8y6gd1XUSGu6md1ja1GEY7ge1dY1GCw6qe1ra1y1g1-6cf1ZVo1OY1if1ZX1a2i1Y1mf1jZ1MCe1Yg1fZ1EEw6ag1mTc6w3q7og1ZZ1EEe1sg1sMy1Om7wg1hTW1Ca1-g1zY1ECu6kh1hX1KIq6mh1WLo1o1m7sh1fW1W1Qa1wh1sNc1G-1Yi1zUm1ESai1bRCCW7gi1jX1QGY1gi1dY1i1ESqi1xW1IAc1gj1YVQIm1ij1wNg1e1k7ij1-VY3Sk1ij1oIUSq7qj1aMc2g1y1sj1zX1ECW1Yk1mHm1Ss7qk1WOc2QW7yk1cGo1Sq7-k1jX1GAg1Wl1qVOGk1Yl1sLQIs7cl1XY1OO-6el1iW1G8o1il1cMs1Iu6kl1sOm1Q-6',
    ways: { a1: 'Yc5ua293WBlRy1f5Rt1xu3zNp2FHEh10X1E7Cx1R', ferry: 'an1WAThe1', a2: 'cm1hUf3R2Ch1m3N7R23Gr3u6r5t2z2m5p2d1z4Z3j3u3Z3h2d9mAn5i5x1Y3g1q1', b: '_f1_B9k1ILUS60o5p5-1y1mA-AY8j8s8c8w3w1O0g1q1', c: 'Yc5ua2g8vLm2r88_2l1_2z7Z7Z6fEl1X5f1xA_AnY2b2rAv1v4l3Z6d6l6lZ1nOpCZAb3j3t6zA_EZZ1l4l7r4n5X7t5tOtEt8f4ll1ZKl5Np3Ads1kCv5Qd5FX8p3zRfL_6_4Z2Fz3m1rAaA_e1-g1bAuDf5Y3rCc4f5Y4l4o6_GWT_4a6t5W5X9e5ti2gTz8o5z3c4ly1wk2tSsb1h5g8x6q7Ha2Ms1i2e2yX1aMc6W7w3c7kHYl1aBj4-Dl8o5h1eDq1uGSoGJyDi5aCw6cCdFqCdHe5f9g2p1sJ0qKp3mFp4a8QmHZ7sGv7w3h2sMrLm3Z4o3d5gDpUk4p7w8fBWAf9YAW1u7h1g3a3o1W1-7s2W5u2o7i3e5e3eGYCcAe8q7_7s6j7Y6f6s8c8w3w1O0g1q1' },
    places: { house: [0, 0], market: [-672, -192], nok: [771, -486], bangna: [786, 160], bts: [2657, 1100] },
  };
  const ABC = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-_';
  const numbers = (text) => {
    const out = []; let n = 0, k = 0;
    for (const c of text) { const v = ABC.indexOf(c); n += (v & 31) << k; k += 5; if (v < 32) { out.push(n & 1 ? -(n + 1) / 2 : n / 2); n = k = 0; } }
    return out;
  };
  const line = (text) => { let x = 0, y = 0; const n = numbers(text), out = []; for (let i = 0; i < n.length; i += 2) out.push([x += n[i], y += n[i + 1]]); return out; };
  const MAP = {
    river: line(PACKED.water),
    flow: line(PACKED.flow),
    canals: PACKED.canals.split(' ').map((t) => { const n = numbers(t), out = []; let x = 0, y = 0; for (let i = 1; i < n.length; i += 2) out.push([x += n[i], y += n[i + 1]]); return { width: n[0], line: out }; }),
    roads: PACKED.roads.split(' ').map((t) => ({ kind: +t[0], line: line(t.slice(1)) })),
    rail: line(PACKED.rail),
    roofs: (() => { const n = numbers(PACKED.roofs), out = []; for (let i = 0; i < n.length; i += 5) out.push(n.slice(i, i + 5)); return out; })(),
  };
  // The green lung: everything inside the bend. Its edge runs down the middle of the river, so the water covers the join.
  MAP.green = MAP.flow.slice(...PACKED.bend);
  const PLACES = PACKED.places;

  /* the three ways here. A cord runs along each one, and each stop is an eyelet it is threaded through. */
  const lengths = (l) => { const out = [0]; for (let i = 1; i < l.length; i++) out.push(out[i - 1] + Math.hypot(l[i][0] - l[i - 1][0], l[i][1] - l[i - 1][1])); return out; };
  /* pull: how far the cord has been pulled through, 0 to 1. pace: how much of that is spent on each part, so the river gets its due. */
  function way(parts, stops, pace) {
    const l = parts.flatMap((q, i) => (i ? q.slice(1) : q)), far = lengths(l), total = far[far.length - 1]; let sum = 0;
    const joints = [0, ...parts.map((q) => (sum += lengths(q).pop()) / total)];
    return {
      line: l, far, total, joints, stops: stops.map((place, i) => ({ place, at: joints[i] })), pull: 0, tail: 0, slack: 0,
      get head() { let i = 1; while (i < pace.length - 1 && this.pull > pace[i]) i++; return mix(joints[i - 1], joints[i], clamp((this.pull - pace[i - 1]) / (pace[i] - pace[i - 1]))); },
    };
  }
  // The ferry swings a little downstream on its way over.
  const ferry = (() => { const [a, b] = [PLACES.bangna, PLACES.nok]; return Array.from({ length: 13 }, (_, i) => { const t = i / 12, bow = Math.sin(t * Math.PI) * 46; return [mix(a[0], b[0], t) + bow * .97, mix(a[1], b[1], t) + bow * .1]; }); })();
  const WAYS = {
    boat: way([line(PACKED.ways.a1), ferry, line(PACKED.ways.a2)], ['bts', 'bangna', 'nok', 'house'], [0, .33, .7, 1]),
    walk: way([line(PACKED.ways.b)], ['market', 'house'], [0, 1]),
    car: way([line(PACKED.ways.c)], ['bts', 'house'], [0, 1]),
  };

  /* ---------------------------------------------------------------- painting
     Every stroke belongs to a square of ground. Its square decides its place, size and angle, the shapes decide its colour,
     so the same strokes are always there when the camera comes back.
     There are five sets of strokes, from the whole bend to a single lane. Coming closer, the next finer set is painted over the last. */
  const NOISE = `
float h1(vec2 p){ p=fract(p*vec2(443.897,441.423)); p+=dot(p,p.yx+19.19); return fract((p.x+p.y)*p.x); }
float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y); }`;
  const GROUND = 0, WATER = 1, CANAL = 2, TREE = 3, TOWN = 4, ROOF = 5, RIPPLE = 6, LIGHT = 7, WASH = 8;
  const BANK_FAR = 260, BANK_NEAR = 90, LANE_FAR = 60, LANE_NEAR = 34;
  const STROKE_VS = `#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
layout(location=0) in vec2 aCorner;
layout(location=1) in vec2 aSlot;                      // which square, before wrapping round
layout(location=2) in vec4 aAt; layout(location=3) in vec2 aSize;   // canals and roofs have a fixed place: x, y, angle, half length, half width
uniform sampler2D uNear,uFar,uFlow; uniform vec4 uNearBox,uFarBox;
uniform vec2 uView,uGrid,uCell,uStroke,uRun; uniform vec3 uCam; uniform vec4 uEdge;
uniform int uKind,uPer; uniform float uSeed,uMade,uGrow,uNew;
out vec2 vL; flat out vec3 vC; flat out vec4 vR; flat out vec2 vG;
${NOISE}
vec4 dice(vec2 c,float k){ uvec4 v=uvec4(ivec4(c,int(k),int(uSeed))+40000); v=v*1664525u+1013904223u;
  v.x+=v.y*v.w; v.y+=v.z*v.x; v.z+=v.x*v.y; v.w+=v.y*v.z; v^=v>>16u; v.x+=v.y*v.w; v.y+=v.z*v.x; v.z+=v.x*v.y; v.w+=v.y*v.z; return vec4(v>>8u)/16777216.; }
/* x: metres to the river bank (more than 0 is water), y: how green, z: metres to the nearest lane */
vec3 land(vec2 p){ vec2 a=(p-uNearBox.xy)*uNearBox.zw; bool near=a.x>.01&&a.y>.01&&a.x<.99&&a.y<.99;
  vec4 t=near?textureLod(uNear,a,0.):textureLod(uFar,(p-uFarBox.xy)*uFarBox.zw,0.);
  return vec3((t.r-.50196)*2.*(near?${BANK_NEAR}.:${BANK_FAR}.),t.g,t.b*(near?${LANE_NEAR}.:${LANE_FAR}.)); }
vec3 hex(int c){ return vec3(float(c>>16&255),float(c>>8&255),float(c&255))/255.; }
void main(){
  gl_Position=vec4(2.,2.,2.,1.); vL=vec2(0.); vC=vec3(0.); vR=vec4(0.); vG=vec2(0.);
  bool fixedPlace=uKind==${CANAL}||uKind==${ROOF}; vec2 pos,size=uStroke; vec4 r; float ang=0.;
  if(fixedPlace){ pos=aAt.xy; ang=aAt.z; size=vec2(aAt.w,aSize.x); r=dice(floor(pos),float(uKind)); }
  else{ vec2 base=floor(uCam.xy/uCell-uGrid*.5), c=base+mod(aSlot-base,uGrid); r=dice(c,float(uKind));
    pos=(c+.5+vec2(mod(c.y,2.)*.5-.25,0.)+(r.xy-.5)*vec2(.95,.9))*uCell; size*=vec2(.72+.56*r.z,.75+.5*r.w); }
  vec3 L=land(pos); vec4 F=textureLod(uFlow,(pos-uFarBox.xy)*uFarBox.zw,0.); vec2 run=normalize(F.xy+1e-5);
  float px=uCam.z, near=1.-smoothstep(0.,1.,-L.x/(120.+uView.x*.35/px)), wet=L.x, tone=r.z, first=0., late=0.;
  float wide=vn(pos*.0017+3.), patchy=vn(pos*uMade*.011+uSeed); vec3 k;

  if(uKind==${WATER}||uKind==${RIPPLE}||uKind==${LIGHT}){
    if(wet<size.y*(uKind==${WATER}?.25:.8)) return;
    float a=vn(vec2(F.z*1.7,F.w*13.)), b=vn(vec2(F.z*4.6+9.,F.w*31.+4.));
    ang=atan(run.y,run.x)+(r.x-.5)*.17+.10*sin(F.z*4.+F.w*9.);
    k=mix(hex(0x3e93c8),hex(0x74b9dc),smoothstep(.18,.72,a)); k=mix(k,hex(0xa5d5ee),smoothstep(.42,.86,b)*(uKind==${WATER}?.55:.95));
    vec3 over=land(pos+vec2(-run.y,run.x)*sign(F.w)*(wet+45.)); k=mix(k,hex(0x35906d),.42*over.y*(1.-smoothstep(0.,95.,wet))*step(.25,r.y));
    if(uKind==${RIPPLE}){ float glint=vn(vec2(F.z*.9+3.,F.w*4.)); if(r.w>.985-.17*glint) k=mix(k,hex(0xfff2cf),.6); else if(r.w>.95-.18*(1.-glint)) k=mix(k,hex(0xf2bccd),.42); else if(r.w<.14) k=mix(k,hex(0x2a78ad),.65); }
    if(uKind==${LIGHT}){ if(r.y>.6*vn(vec2(F.z*.9+3.,F.w*4.))) return; k=r.z<.4?hex(0xfffaf0):r.z<.75?hex(0xfff2cf):hex(0xfbe3d6); }
    first=0.; late=uKind==${WATER}?0.:uKind==${RIPPLE}?.09:.20;
  }
  else if(uKind==${CANAL}){
    ang+=(r.x-.5)*.12; k=mix(hex(0x3e93c8),hex(0xa5d5ee),L.y>.5?r.y*r.y:.45+.5*r.y); if(L.y>.5&&r.w>.92) k=hex(0xfff2cf); first=.16; late=.06;
  }
  else if(uKind==${WASH}){
    if(L.y<.5||wet>size.y*.5) return;
    ang=.5+(r.x-.5)*1.4; k=mix(hex(0x6fae6a),hex(0xb9d174),smoothstep(.25,.8,wide*.6+r.y*.45)); first=.10;
  }
  else if(uKind==${GROUND}){
    if(wet>size.y*.9) return;
    if(L.y>.5){ ang=6.283*vn(pos*uMade*.006+11.)+r.x*1.3; k=mix(hex(0x20624f),hex(0x4d9d6d),wide*.8+patchy*.5-.15); k=mix(k,hex(0x93c069),smoothstep(.55,.9,patchy)*.7); first=.13; }
    else{ ang=-.19+(r.x>.5?1.571:0.)+(r.y-.5)*.12; k=mix(hex(0xf2f6f8),hex(0xf8f2ee),patchy); k=mix(k,hex(0xebf1f5),step(.66,r.w)); first=.12; }
  }
  else if(uKind==${TOWN}){
    if(L.y>.4||wet>-size.y*1.6||r.w<.52||L.z<size.y*1.6) return;
    ang=-.19+(r.x>.5?1.571:0.)+(r.y-.5)*.10; float t=fract(r.z*7.3);
    k=t<.4?hex(0xe6edf1):t<.7?hex(0xf3e8e1):t<.86?hex(0xeee5ea):hex(0xfffefb); first=.18; late=.10;
  }
  else if(uKind==${ROOF}){
    if(wet>size.y) return; float t=r.x; k=t<.27?hex(0xd9553f):t<.38?hex(0xb8483f):t<.60?hex(0xf0c878):t<.83?hex(0xf8f1e6):hex(0x7fb4cf); size=max(size,vec2(1.7,1.3)/px); first=.3; late=.18;
  }
  else{
    /* Trees from above. In some groves they are palms, fronds round a crown. In others they are round and leafy.
       The dabs in shadow come first and those towards the light last. */
    int n=gl_InstanceID%uPer; vec4 f=dice(floor(pos)+float(n)*17.,9.); float t=float(n)/float(uPer-1), big=.6+.95*r.z*r.z+.35*step(.92,r.w), lit;
    if(L.y<.5||wet>-size.x*.3||L.z<min(size.x*.62,24.)) return;
    if(vn(pos*.0042+31.)+.3*r.w<.33) return;
    float leafy=smoothstep(.30,.72,vn(pos*uMade*.0068+17.)*.7+vn(pos*.0023+5.)*.3), bright=.35+.65*vn(pos*uMade*.013+41.);
    if(vn(pos*uMade*.0085+57.)*.7+.3*r.x>.47){
      float side=mod(float(n),2.)*2.-1., turn=side*floor(float(n+1)*.5)/float(uPer)*6.283; ang=8.53+turn+(f.x-.5)*.5+(r.x-.5)*.6;
      lit=dot(vec2(cos(ang),sin(ang)),vec2(-.55,-.84))*.5+.5;
      pos+=vec2(cos(ang),sin(ang))*size.x*big*.74; size*=vec2(big*(.8+.4*f.y),.8+.5*f.z);
    } else {
      lit=t; float a=f.x*6.283; pos+=(vec2(cos(a),sin(a))*sqrt(f.y)*(1.05-.4*t)+vec2(-.42,-.55)*t)*size.x*big*1.05;
      ang=-.85+(f.z-.5)*1.5+(r.y-.5)*.9; size*=vec2(.60+.2*big,1.05+.55*f.w)*(1.-.2*t);
    }
    k=mix(hex(0x124a41),hex(0x2f8a66),clamp(lit*1.5-.25+(f.w-.5)*.3,0.,1.)); k=mix(k,mix(hex(0x76b05a),hex(0xc9da77),leafy),smoothstep(.50,1.,lit+(f.y-.5)*.34)*bright); k=mix(k,hex(0x3f9a78),.25*(1.-leafy)*lit);
    if(r.y>.982) k=mix(k,hex(0xe8ae45),.55*lit); else if(r.y<.007) k=mix(k,hex(0xe57f9d),smoothstep(.35,.7,lit));
    first=.17; late=.12*lit+.05;
  }

  /* when it is painted: the water first, along the current; the land follows outwards from the banks */
  float along=clamp((F.z-uRun.x)/(uRun.y-uRun.x),0.,1.), due=along*.64+first*.8+late*.85+r.w*.07+(wet>0.?0.:.22*(1.-near));
  float g=clamp((uGrow-due)/.12,0.,1.);
  if(uNew<1.){ vec2 d=abs(pos-uCam.xy)*uMade/(uView*.5); g=min(g,clamp((uNew*1.06-.18*fract(r.w*9.7)-.56*max(d.x,d.y))/.22,0.,1.)); }
  vec2 at=(pos-uCam.xy)*px+uView*.5;
  /* the ragged edge where the painting stops and the paper begins */
  vec4 far=vec4(at,uView-at), ragged=uEdge*(.25+.75*vec4(vn(vec2(at.y*.011,1.)),vn(vec2(at.x*.011,2.)),vn(vec2(at.y*.011,3.)),vn(vec2(at.x*.011,4.)))+.22*r.w);
  vec4 edge=clamp((far-ragged)/16.,0.,1.); g*=min(min(edge.x,edge.y),min(edge.z,edge.w));
  if(g<=0.) return; g=1.-pow(1.-g,3.);

  vec2 half_=size*px; float cs=cos(ang),sn=sin(ang), pad=1.18+.9/half_.y; vec2 q=aCorner*half_*vec2(1.06,pad);
  vL=aCorner*vec2(1.06,pad); vR=r; if(uKind==${TREE}) vR=dice(floor(pos),float(gl_InstanceID%uPer)); vG=vec2(g,half_.y);
  k*=1.+(vR.w-.5)*(uKind==${TOWN}||uKind==${GROUND}&&L.y<.5?.03:.13); k+=vec3(.030,-.004,-.026)*(vR.y-.5)*(L.y>.5||wet>0.?1.8:.5); vC=k;
  at+=vec2(cs*q.x-sn*q.y,sn*q.x+cs*q.y); gl_Position=vec4(at.x/uView.x*2.-1.,1.-at.y/uView.y*2.,0.,1.);
}`;
  const STROKE_FS = `#version 300 es
precision highp float; in vec2 vL; flat in vec3 vC; flat in vec4 vR; flat in vec2 vG; out vec4 o;
${NOISE}
void main(){
  float hairs=clamp(vG.y*.62,1.4,6.), along=vL.x*.5+.5, across=vL.y+.16*sin(vL.x*1.9+vR.x*6.28);
  float br=vn(vec2(across*hairs+vR.x*40.,along*1.6+vR.y*9.)), fine=vn(vec2(across*hairs*3.1+vR.y*70.,along*3.));
  float a=smoothstep(0.,.07,along-.03*fine)*smoothstep(vG.x+.02,vG.x-.05-.22*br,along+.10*(1.-vG.x));
  a*=smoothstep(1.02,1.02-clamp(1.2/vG.y,.24,.9),abs(across)+.22*(br-.5));
  a*=mix(1.,smoothstep(.14,.50,fine+.6*(1.-along)),.62*along);
  if(a<.004) discard;
  vec3 k=vC*(1.+(br-.5)*.15+(fine-.5)*.08); k+=smoothstep(.35,.95,-across)*.045-smoothstep(-.35,-.95,-across)*.055;
  o=vec4(clamp(k,0.,1.)*a,a);
}`;

  /* squares and strokes in pixels, at the distance each set was made for: across, down, half length, half width, strokes in one square */
  const LAYERS = [
    [WASH, 40, 22, 38, 17, 1],
    [GROUND, 28, 15, 25, 9.5, 1],
    [TOWN, 15, 11, 7, 2.9, 1],
    [WATER, 26, 9, 31, 6.4, 1],
    [RIPPLE, 21, 7.4, 23, 2.9, 1],
    [LIGHT, 40, 13, 21, 1.4, 1],
    [CANAL], [ROOF],
    [TREE, 16.5, 14.5, 6.6, 2.05, 7],
  ];

  const FAR = [-10400, -12400, 5300, 11400], NEAR = [-2300, -2500, 3700, 2700];

  /* ---------------------------------------------------------------- what the painting needs to know
     Working this out takes about a twentieth of a second, too long to do between two frames. So these are generators:
     they stop every fraction of a millisecond, and the page decides when to go on. */
  const WAIT = 1;   // a longer stop: the graphics card is busy, or what comes next takes a few milliseconds by itself

  /* A small picture that tells the strokes where they are: distance to the river bank, green or town, distance to a lane. */
  function* survey(box, width, bankReach, laneReach, lanes) {
    const k = width / (box[2] - box[0]), height = Math.round((box[3] - box[1]) * k), X = (x) => (x - box[0]) * k, Y = (y) => (y - box[1]) * k;
    const c = document.createElement('canvas'); c.width = width; c.height = height;
    const g = c.getContext('2d', { willReadFrequently: true });
    const fill = (pts, colour) => { g.fillStyle = colour; g.beginPath(); pts.forEach(([x, y], i) => g[i ? 'lineTo' : 'moveTo'](X(x), Y(y))); g.closePath(); g.fill(); };
    g.globalCompositeOperation = 'lighter'; fill(MAP.green, '#0f0'); yield WAIT; fill(MAP.river, '#f00'); yield WAIT;
    const seen = g.getImageData(0, 0, width, height).data, size = width * height; yield;
    /* how far every spot is from the nearest line, squared, as far as it matters */
    function* near(lines, R) {
      const d = new Float32Array(size).fill(R * R); let count = 0; yield;
      const mark = (ax, ay, bx, by) => {
        const dx = bx - ax, dy = by - ay, len = dx * dx + dy * dy || 1;
        const x0 = Math.max(0, Math.floor(Math.min(ax, bx) - R)), x1 = Math.min(width - 1, Math.ceil(Math.max(ax, bx) + R)), y0 = Math.max(0, Math.floor(Math.min(ay, by) - R)), y1 = Math.min(height - 1, Math.ceil(Math.max(ay, by) + R));
        for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
          const px = x + .5 - ax, py = y + .5 - ay, t = clamp((px * dx + py * dy) / len), qx = px - t * dx, qy = py - t * dy, q = qx * qx + qy * qy, n = y * width + x;
          if (q < d[n]) d[n] = q;
        }
      };
      // Long pieces are measured in short lengths, which leaves far fewer empty squares to look at.
      for (const pts of lines) for (let i = 1; i < pts.length; i++) {
        const ax = X(pts[i - 1][0]), ay = Y(pts[i - 1][1]), bx = X(pts[i][0]), by = Y(pts[i][1]), n = Math.ceil(Math.hypot(bx - ax, by - ay) / (R * 2)) || 1;
        for (let k = 0; k < n; k++) { mark(mix(ax, bx, k / n), mix(ay, by, k / n), mix(ax, bx, (k + 1) / n), mix(ay, by, (k + 1) / n)); if (!(++count % 30)) yield; }
      }
      return d;
    }
    const B = bankReach * k, L = laneReach * k, bank = yield* near([[...MAP.river, MAP.river[0]]], B), lane = yield* near(lanes, L), out = new Uint8Array(size * 4); yield;
    for (let n = 0; n < size; n++) {
      const m = n * 4, side = seen[m] > 127 ? 127 : -127;
      out[m] = 128 + (bank[n] < B * B ? Math.sqrt(bank[n]) / B * side : side); out[m + 1] = seen[m + 1]; out[m + 2] = lane[n] < L * L ? Math.sqrt(lane[n]) / L * 255 : 255; out[m + 3] = 255;
      if (!(n % 24000)) yield;
    }
    return { box, width, height, data: out };
  }
  /* Which way the water runs near each point, how far along the river that is (km), and how far from the middle (km). */
  function* current(width) {
    const f = MAP.flow, height = Math.round(width * (FAR[3] - FAR[1]) / (FAR[2] - FAR[0])), out = new Float32Array(width * height * 4), far = lengths(f);
    for (let j = 0; j < height; j++) {
      for (let i = 0; i < width; i++) {
        const x = mix(FAR[0], FAR[2], (i + .5) / width), y = mix(FAR[1], FAR[3], (j + .5) / height); let best = 1e12, close = 0, vx = 0, vy = 0, s = 0, side = 0;
        // First roughly where along the river this is, then exactly.
        for (let n = 0; n < f.length; n += 4) { const dx = x - f[n][0], dy = y - f[n][1], d = dx * dx + dy * dy; if (d < best) { best = d; close = n; } }
        best = 1e12;
        for (let n = Math.max(1, close - 6), end = Math.min(f.length - 1, close + 7); n <= end; n++) {
          const ax = f[n - 1][0], ay = f[n - 1][1], dx = f[n][0] - ax, dy = f[n][1] - ay, len = far[n] - far[n - 1];
          const t = clamp(((x - ax) * dx + (y - ay) * dy) / (len * len)), qx = x - ax - t * dx, qy = y - ay - t * dy, d = qx * qx + qy * qy, w = 1 / ((d + 9e3) * (d + 9e3));
          vx += dx / len * w; vy += dy / len * w;
          if (d < best) { best = d; s = far[n - 1] + t * len; side = Math.sign(dx * qy - dy * qx) * Math.sqrt(d); }
        }
        const m = (j * width + i) * 4, l = Math.hypot(vx, vy) || 1; out[m] = vx / l; out[m + 1] = vy / l; out[m + 2] = s / 1000; out[m + 3] = side / 1000;
      }
      yield;
    }
    return { width, height, data: out };
  }

  const facts = {};
  // Trees keep clear of the roofs as they do of the lanes.
  const ridge = ([x, y, a, , t]) => { const dx = Math.cos(t * Math.PI / 180) * a / 2, dy = Math.sin(t * Math.PI / 180) * a / 2; return [[x - dx, y - dy], [x + dx, y + dy]]; };
  function* homework() {
    facts.river = yield* current(100);
    facts.near = yield* survey(NEAR, 1024, BANK_NEAR, LANE_NEAR, MAP.roads.map((r) => r.line).concat([MAP.rail], Object.values(WAYS).map((v) => v.line), MAP.roofs.map(ridge)));
    facts.far = yield* survey(FAR, 880, BANK_FAR, LANE_FAR, MAP.roads.filter((r) => r.kind < 3).map((r) => r.line));
  }
  function* createPainting(canvas) {
    const gl = canvas.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false });
    if (!gl) return null;
    let p, u, slots, quads, fixed = [], lost = false, w = 1, h = 1, made = [], fine = [];
    yield WAIT;

    function* begin() {
      p = gl.createProgram();
      const shaders = [[gl.VERTEX_SHADER, STROKE_VS], [gl.FRAGMENT_SHADER, STROKE_FS]].map(([type, src]) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(p, s); return s; });
      gl.linkProgram(p); yield;
      // Asking how that went holds up the page until the graphics card has finished. So it gets some time first.
      for (let n = 0; n < 10; n++) yield WAIT;
      const card = gl.getExtension('KHR_parallel_shader_compile');
      for (let n = 0; card && n < 60 && !gl.getProgramParameter(p, card.COMPLETION_STATUS_KHR); n++) yield WAIT;
      if (!gl.getProgramParameter(p, gl.LINK_STATUS) && !gl.isContextLost()) throw new Error(shaders.map((s) => gl.getShaderInfoLog(s)).join(' ') || gl.getProgramInfoLog(p));
      yield WAIT;
      u = {}; for (let i = 0, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i < n; i++) { const name = gl.getActiveUniform(p, i).name; u[name] = gl.getUniformLocation(p, name); }
      const picture = (unit, { width, height, data }, floats) => {
        gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
        gl.texImage2D(gl.TEXTURE_2D, 0, floats ? gl.RGBA16F : gl.RGBA8, width, height, 0, gl.RGBA, floats ? gl.FLOAT : gl.UNSIGNED_BYTE, data);
        for (const [a, b] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, a, b);
      };
      yield; picture(0, facts.near); yield WAIT; picture(1, facts.far); yield WAIT; picture(2, facts.river, true); yield;
      quads = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, quads); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
      gl.bindVertexArray(gl.createVertexArray());
      gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
      slots = new Map(); fixed = [];
      gl.useProgram(p);
      gl.uniform1i(u.uNear, 0); gl.uniform1i(u.uFar, 1); gl.uniform1i(u.uFlow, 2);
      gl.uniform4f(u.uNearBox, NEAR[0], NEAR[1], 1 / (NEAR[2] - NEAR[0]), 1 / (NEAR[3] - NEAR[1])); gl.uniform4f(u.uFarBox, FAR[0], FAR[1], 1 / (FAR[2] - FAR[0]), 1 / (FAR[3] - FAR[1]));
      gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.clearColor(0, 0, 0, 0);
    }
    /* The squares, in an order that jumps about, so strokes overlap like strokes and not like roof tiles. */
    function grid(nx, ny) {
      const key = `${nx}x${ny}`; if (slots.has(key)) return slots.get(key);
      const n = nx * ny, out = new Float32Array(n * 2), gcd = (a, b) => (b ? gcd(b, a % b) : a); let hop = Math.round(n * .381966); while (gcd(hop, n) !== 1) hop++;
      for (let i = 0, c = 0; i < n; i++, c = (c + hop) % n) { out[i * 2] = c % nx; out[i * 2 + 1] = Math.floor(c / nx); }
      const buffer = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buffer); gl.bufferData(gl.ARRAY_BUFFER, out, gl.STATIC_DRAW);
      const item = { buffer, n }; slots.set(key, item); return item;
    }
    /* Canals and roofs are laid stroke by stroke where they really are. */
    function lay(scale, n) {
      const canals = [], roofs = [];
      for (const { width, line: l } of MAP.canals) {
        const f = fine[n], rows = Math.max(1, Math.round(width * scale / 7 / f)), half = Math.max(width / rows / 2 * 1.25, 1.5 * f / scale), hop = 9 * f / scale, reach = 12 * f / scale, far = lengths(l), total = far[far.length - 1];
        const at = (d) => { let i = 1; while (i < l.length - 1 && far[i] < d) i++; const t = clamp((d - far[i - 1]) / (far[i] - far[i - 1] || 1)); return [mix(l[i - 1][0], l[i][0], t), mix(l[i - 1][1], l[i][1], t)]; };
        // A stroke runs from one point of the canal to another, so it goes round the bends with the water.
        for (let d = hop * .4; d < total; d += hop) {
          const [ax, ay] = at(d - reach), [bx, by] = at(d + reach), a = Math.atan2(by - ay, bx - ax), long = Math.hypot(bx - ax, by - ay) / 2 + half * .6;
          for (let q = 0; q < rows; q++) { const o = ((q + .5) / rows - .5) * width; canals.push((ax + bx) / 2 - Math.sin(a) * o, (ay + by) / 2 + Math.cos(a) * o, a, long, half, 0); }
        }
      }
      for (const [x, y, a, b, t] of MAP.roofs) roofs.push(x, y, t * Math.PI / 180, a * .56, b * .56, 0);
      return [canals, roofs].map((list) => { const buffer = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buffer); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(list), gl.STATIC_DRAW); return { buffer, n: list.length / 6 }; });
    }
    try { yield* begin(); } catch (e) { console.warn('Map painting:', e.message); return null; }
    canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); lost = true; });
    canvas.addEventListener('webglcontextrestored', () => { lost = false; for (const _ of begin()); api.onrestore?.(); });

    const api = {
      /* scales: pixels per metre each set of strokes is made for. sizes: how large its strokes are, smaller on a small screen */
      resize(cssW, cssH, ratio, scales, sizes) {
        w = cssW; h = cssH; const wide = Math.round(w * ratio), high = Math.round(h * ratio);
        if (canvas.width !== wide) canvas.width = wide; if (canvas.height !== high) canvas.height = high;
        if (scales.join() !== made.join() || sizes.join() !== fine.join()) { fixed.flat().forEach((f) => gl.deleteBuffer(f.buffer)); made = scales; fine = sizes; fixed = []; }
      },
      draw(cam, level, grow, run, edge) {
        if (lost) return;
        gl.viewport(0, 0, canvas.width, canvas.height); gl.clear(gl.COLOR_BUFFER_BIT);
        gl.uniform2f(u.uView, w, h); gl.uniform3f(u.uCam, cam.x, cam.y, cam.s); gl.uniform4f(u.uEdge, ...edge); gl.uniform2f(u.uRun, ...run); gl.uniform1f(u.uGrow, grow);
        const base = Math.min(made.length - 1, Math.floor(level + .004)), part = level - base;
        for (const [n, fresh] of part > .004 && base + 1 < made.length ? [[base, 1], [base + 1, part]] : [[base, 1]]) {
          const f = fine[n]; gl.uniform1f(u.uMade, made[n] / f); gl.uniform1f(u.uSeed, n * 7 + 1); gl.uniform1f(u.uNew, fresh);
          for (const [kind, cx, cy, len, wid, per] of LAYERS) {
            gl.uniform1i(u.uKind, kind);
            if (kind === CANAL || kind === ROOF) {
              const { buffer, n: many } = (fixed[n] ||= lay(made[n], n))[kind === CANAL ? 0 : 1]; if (!many || (kind === ROOF && n < 2)) continue;
              gl.disableVertexAttribArray(1); gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
              gl.enableVertexAttribArray(2); gl.vertexAttribPointer(2, 4, gl.FLOAT, false, 24, 0); gl.vertexAttribDivisor(2, 1);
              gl.enableVertexAttribArray(3); gl.vertexAttribPointer(3, 2, gl.FLOAT, false, 24, 16); gl.vertexAttribDivisor(3, 1);
              gl.uniform1i(u.uPer, 1); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, many); continue;
            }
            // Half as wide again as the view, so there are strokes ready beyond the edges.
            const nx = Math.ceil(w * 1.34 / cx / f) + 3, ny = Math.ceil(h * 1.34 / cy / f) + 3, g = grid(nx, ny);
            gl.disableVertexAttribArray(2); gl.disableVertexAttribArray(3); gl.bindBuffer(gl.ARRAY_BUFFER, g.buffer);
            gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 2, gl.FLOAT, false, 0, 0); gl.vertexAttribDivisor(1, per);
            gl.uniform2f(u.uGrid, nx, ny); gl.uniform2f(u.uCell, cx * f / made[n], cy * f / made[n]); gl.uniform2f(u.uStroke, len * f / made[n], wid * f / made[n]); gl.uniform1i(u.uPer, per);
            gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, g.n * per);
          }
        }
      },
    };
    return api;
  }

  /* ---------------------------------------------------------------- threads: roads and the cord */
  const INK = '42,14,38';
  // how wide each kind of road is, in pixels, at the three distances (whole bend, river crossing, lanes), and the scale at which it appears
  const ROADS = [
    { wide: [2.6, 4, 5], from: 0 }, { wide: [1.9, 3.2, 4.2], from: 0 }, { wide: [1.1, 2.4, 3.4], from: 0 }, { wide: [.9, 2, 2.8], from: .07 },
    { wide: [.6, 1.2, 2.2], from: .12 }, { wide: [.5, .9, 1.6], from: .12 }, { wide: [.4, .8, 1.5], from: .17 },
  ];
  const trail = (l) => { const p = new Path2D(); l.forEach(([x, y], i) => p[i ? 'lineTo' : 'moveTo'](x, y)); return p; };
  const roadPaths = ROADS.map((_, k) => { const p = new Path2D(); MAP.roads.forEach((r) => r.kind === k && p.addPath(trail(r.line))); return p; });
  const railPath = trail(MAP.rail), farEnd = [...MAP.rail].sort((a, b) => a[1] - b[1])[0];

  function drawRoads(g, cam, level, show, view) {
    const { x, y, s } = cam, wide = (w) => (level < 2 ? mix(w[0], w[1], clamp(level / 2)) : mix(w[1], w[2], clamp(level / 2 - 1)));
    g.save(); g.translate(view.w / 2 - x * s, view.h / 2 - y * s); g.scale(s, s); g.lineJoin = g.lineCap = 'round';
    for (let k = ROADS.length - 1; k >= 0; k--) {
      const alpha = show * (ROADS[k].from ? step(ROADS[k].from * .8, ROADS[k].from * 1.5, s) : 1); if (alpha < .01) continue;
      const w = wide(ROADS[k].wide);
      g.globalAlpha = alpha; g.strokeStyle = `rgba(${INK},.17)`; g.lineWidth = (w + 1) / s; g.stroke(roadPaths[k]);
      g.strokeStyle = '#fffaf2'; g.lineWidth = w / s; g.stroke(roadPaths[k]);
    }
    // The skytrain goes on to the north, past what is drawn here, so its thread fades out.
    const w = wide([1.6, 2.6, 4]), thread = (colour) => { const c = g.createLinearGradient(farEnd[0], 0, farEnd[0] + 4200, 0); c.addColorStop(0, `rgba(${colour},0)`); c.addColorStop(1, `rgb(${colour})`); return c; };
    g.globalAlpha = show * .5; g.strokeStyle = thread('23,86,74'); g.lineWidth = (w + 1.2) / s; g.stroke(railPath); g.globalAlpha = show; g.strokeStyle = thread('181,207,106'); g.lineWidth = w / s; g.stroke(railPath);
    g.restore();
    // threads fade out where the painting ends
    g.globalCompositeOperation = 'destination-in';
    for (const [x1, y1, a, b, size] of [[view.w, 0, view.edge[0], view.edge[2], view.w], [0, view.h, view.edge[1], view.edge[3], view.h]]) {
      const fade = g.createLinearGradient(0, 0, x1, y1), at = (px) => clamp(px / size); fade.addColorStop(0, a ? 'transparent' : '#000'); fade.addColorStop(at(a * .3), a ? 'transparent' : '#000'); fade.addColorStop(at(a * 1.5), '#000'); fade.addColorStop(at(size - b * 1.5), '#000'); fade.addColorStop(at(size - b * .3), b ? 'transparent' : '#000');
      g.fillStyle = fade; g.fillRect(0, 0, view.w, view.h);
    }
    g.globalCompositeOperation = 'source-over';
  }

  /* The part of a way between tail and head, as evenly spaced points on screen with rounded corners. */
  function lie(w, cam, view, time) {
    const pts = w.line.map(([x, y]) => [(x - cam.x) * cam.s + view.w / 2, (y - cam.y) * cam.s + view.h / 2]), soft = [pts[0]];
    for (let i = 1; i < pts.length - 1; i++) {
      const [px, py] = pts[i], [ax, ay] = pts[i - 1], [bx, by] = pts[i + 1], la = Math.hypot(ax - px, ay - py) || 1, lb = Math.hypot(bx - px, by - py) || 1, r = 9;
      const p = Math.min(r, la / 2) / la, q = Math.min(r, lb / 2) / lb, x0 = px + (ax - px) * p, y0 = py + (ay - py) * p, x1 = px + (bx - px) * q, y1 = py + (by - py) * q;
      for (let k = 0; k <= 4; k++) { const t = k / 4, a = (1 - t) * (1 - t), b = 2 * t * (1 - t), c = t * t; soft.push([a * x0 + b * px + c * x1, a * y0 + b * py + c * y1]); }
    }
    soft.push(pts[pts.length - 1]);
    const far = lengths(soft), total = far[far.length - 1], from = w.tail * total, to = w.head * total, out = [], gap = 2.5;
    if (to - from < 1) return { pts: out, total };
    let i = 1;
    for (let d = from; ; d = Math.min(to, d + gap)) {
      while (i < far.length - 1 && far[i] < d) i++;
      const a = soft[i - 1], b = soft[i], len = far[i] - far[i - 1] || 1, t = (d - far[i - 1]) / len; let x = mix(a[0], b[0], t), y = mix(a[1], b[1], t);
      const nx = -(b[1] - a[1]) / len, ny = (b[0] - a[0]) / len;
      if (w.slack) {
        // Before it is pulled tight the cord lies in loose waves, held at the eyelets and at both ends.
        const at = d / total; let hold = Math.min(1, (d - from) / 26, (to - d) / 26); for (const s of w.stops) hold = Math.min(hold, Math.abs(at - s.at) * total / 22);
        const o = w.slack * hold * (5.5 * Math.sin(d * .052 - time * 7) + 3 * Math.sin(d * .023 + 1.3)); x += nx * o; y += ny * o;
      }
      out.push([x, y, nx, ny, d]);
      if (d >= to) break;
    }
    return { pts: out, total, from, to };
  }

  /* Twisted white cotton. The twist belongs to the cord, so it slides along with the end that is being pulled. */
  function drawCord(g, w, cam, view, time, thick) {
    const { pts, to } = lie(w, cam, view, time); if (pts.length < 3) return null;
    const run = new Path2D(); pts.forEach((p, i) => run[i ? 'lineTo' : 'moveTo'](p[0], p[1]));
    g.save(); g.lineJoin = 'round'; g.lineCap = 'round';
    g.save(); g.translate(1.2, 2.6); g.strokeStyle = `rgba(${INK},.16)`; g.lineWidth = thick + 4.5; g.stroke(run); g.strokeStyle = `rgba(${INK},.22)`; g.lineWidth = thick + 1.5; g.stroke(run); g.restore();
    g.strokeStyle = '#6b5350'; g.lineWidth = thick + 2; g.stroke(run);
    g.strokeStyle = '#e9ded0'; g.lineWidth = thick; g.stroke(run);
    g.save(); g.translate(-.5, -.8); g.strokeStyle = '#fffdf8'; g.lineWidth = thick * .62; g.stroke(run); g.restore();
    // one short slanting mark for every turn of the strands
    const twist = new Path2D(), pitch = thick * .92, half = thick / 2, gap = 2.5; let next = Math.ceil((to - pts[0][4]) / pitch) * pitch;
    const at = (d) => { const i = clamp((d - pts[0][4]) / gap, 0, pts.length - 1.001), k = Math.floor(i), t = i - k, a = pts[k], b = pts[k + 1]; return [mix(a[0], b[0], t), mix(a[1], b[1], t), a[2], a[3]]; };
    for (; next > 0; next -= pitch) {
      const d = to - next, a = at(d - pitch * .62), m = at(d), b = at(d + pitch * .62);
      twist.moveTo(a[0] - a[2] * half, a[1] - a[3] * half); twist.quadraticCurveTo(m[0], m[1], b[0] + b[2] * half, b[1] + b[3] * half);
    }
    g.lineCap = 'butt'; g.strokeStyle = 'rgba(122,98,92,.78)'; g.lineWidth = 1; g.stroke(twist);
    // both ends are bound with red thread
    g.strokeStyle = '#c4124a'; g.lineWidth = thick + 1;
    for (const part of [pts.slice(-3), w.tail > 0 ? pts.slice(0, 3) : []]) if (part.length) { g.beginPath(); part.forEach((p, i) => g[i ? 'lineTo' : 'moveTo'](p[0], p[1])); g.stroke(); }
    g.restore();
    return pts;
  }

  function drawEyelet(g, x, y, r) {
    g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = '#fffdf8'; g.fill(); g.lineWidth = 2.4; g.strokeStyle = '#2a0e26'; g.stroke();
    g.beginPath(); g.arc(x, y, r * .36, 0, 7); g.fillStyle = '#2a0e26'; g.fill();
  }

  /* Without WebGL2 the map is simply filled in. */
  function drawFlat(g, cam, view, show) {
    g.save(); g.globalAlpha = show; g.translate(view.w / 2 - cam.x * cam.s, view.h / 2 - cam.y * cam.s); g.scale(cam.s, cam.s);
    for (const [pts, colour] of [[MAP.green, '#8fbf83'], [MAP.river, '#7bbad8']]) { const p = trail(pts); p.closePath(); g.fillStyle = colour; g.fill(p); }
    g.strokeStyle = '#7bbad8'; for (const c of MAP.canals) { g.lineWidth = Math.max(c.width, 2 / cam.s); g.stroke(trail(c.line)); }
    g.restore();
  }

  /* ---------------------------------------------------------------- the map */
  const figure = $('.visit-map'), paper = $('.visit-paint'), cordCanvas = $('.visit-cord'), g = cordCanvas.getContext('2d');
  const labels = $$('.visit-labels [data-place]').map((el) => ({ el, place: el.dataset.place, x: 0, y: 0, w: 0, h: 0, on: false }));
  const pin = $('.visit-pin'), boat = $('.visit-boat'), wake = $('.visit-wake');
  root.classList.add('is-live');
  const view = { w: 0, h: 0, ratio: 1, wide: true, edge: [0, 0, 0, 0], room: [0, 0, 0, 0] };
  const cam = { x: 0, y: 0, s: .2 }, state = { paint: 0, roads: 0, pin: 0, across: 0, wake: 0, quality: 1 };
  let painting = null, chosen = $('input[name="visit-way"]:checked')?.value || 'boat', begun = false, scales = [], shots = {}, run = [0, 1];

  /* where the camera stands to see one way whole */
  function fit(w, west = 0, east = 0) {
    const xs = w.line.map((p) => p[0]), ys = w.line.map((p) => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), [left, t, right, b] = view.room, l = Math.max(left, west), r = Math.max(right, east);
    const s = Math.min((view.w - l - r) / (x1 - x0), (view.h - t - b) / (y1 - y0));
    return { x: (x0 + x1) / 2 + (r - l) / 2 / s, y: (y0 + y1) / 2 + (b - t) / 2 / s, s };
  }
  /* 0 is the whole bend, 2 the river crossing, 4 the lanes */
  function levelOf(s) {
    const v = Math.log(s), last = scales.length - 1; let i = 1; while (i < last && s > scales[i]) i++;
    const a = Math.log(scales[i - 1]), b = Math.log(scales[i]); return clamp(i - 1 + (v - a) / (b - a), 0, last);
  }
  const spot = ([x, y], c = cam) => [(x - c.x) * c.s + view.w / 2, (y - c.y) * c.s + view.h / 2];

  function measure() {
    view.w = figure.clientWidth; view.h = figure.clientHeight; if (!view.w || !view.h) return false;
    view.wide = matchMedia('(min-width: 1000px)').matches; view.ratio = Math.min(devicePixelRatio || 1, 2);
    view.edge = view.wide ? [0, 46, 90, 46] : [0, 34, 0, 34];
    view.room = view.wide ? [104, 150, 110, 140] : [44, 86, 48, 74];
    cordCanvas.width = Math.round(view.w * view.ratio); cordCanvas.height = Math.round(view.h * view.ratio);
    shots = { boat: fit(WAYS.boat, view.wide ? view.w * .28 : 0), walk: fit(WAYS.walk, 0, view.wide ? 168 : 0), car: fit(WAYS.car) };
    const a = shots.car.s, b = shots.boat.s, c = shots.walk.s; scales = [a, Math.sqrt(a * b), b, Math.sqrt(b * c), c];
    sizePainting(); return true;
  }
  /* The smaller the river lies on the page, the finer the strokes, or its narrow stretches would be left open. */
  const sharpness = () => Math.min(view.ratio, Math.sqrt((view.wide ? 2.6e6 : 1.5e6) / (view.w * view.h))) * state.quality;
  function sizePainting() {
    const large = clamp((scales[0] - .028) / .031), sizes = [.52, .64, .78, .9, 1].map((small, i) => mix(small, [.86, .94, 1, 1, 1][i], large));
    painting?.resize(view.w, view.h, sharpness(), scales, sizes);
  }

  /* ---------------------------------------------------------------- labels
     Each label keeps to one side of its place. The side is chosen for where the camera will stop: inside the map, clear of the other labels and off the cord. */
  const hits = (a, b, gap = 5) => a[0] < b[0] + b[2] + gap && a[0] + a[2] + gap > b[0] && a[1] < b[1] + b[3] + gap && a[1] + a[3] + gap > b[1];
  /* The market is shown from the river too, and in the wide view on the days we are there. */
  const nearby = () => (chosen === 'boat' || (chosen === 'car' && labels.find((l) => l.place === 'market').el.classList.contains('is-here')) ? ['market'] : []);
  function arrange() {
    const c = shots[chosen], w = WAYS[chosen], stops = w.stops.map((s) => s.place), extra = nearby();
    const cord = lie({ line: w.line, tail: 0, head: 1, stops: w.stops }, c, view, 0).pts.filter((_, i) => !(i % 3));
    // Close by, the market's awnings are worth seeing.
    const roofs = chosen === 'walk' ? MAP.roofs.map((r) => spot(r, c)) : [];
    const all = [...new Set(['house', ...stops, ...extra])], dots = all.map((k) => { const [x, y] = spot(PLACES[k], c); return k === 'house' ? [x - 17, y - 46, 34, 50] : [x - 8, y - 8, 16, 16]; });
    const lots = all.map((place) => {
      const l = labels.find((q) => q.place === place), house = place === 'house', [x, y] = spot(PLACES[place], c), W = l.w = l.el.offsetWidth, H = l.h = l.el.offsetHeight, out = house ? 22 : place === 'nok' || place === 'bangna' ? 19 : 14, up = house ? -22 : 0, over = house ? -50 : -14;
      const sides = [[out, up - H / 2], [-out - W, up - H / 2], [-W / 2, 14], [-W / 2, over - H], [out, 12], [-out - W, 12], [out, -10 - H], [-out - W, -10 - H], [-W / 2, 30], [-W / 2, over - 17 - H]];
      // The pier on the Bangkok side keeps its name on the Bangkok side when there is room above the cord.
      const first = place === 'bangna' ? 6 : 0, pad = view.wide ? 14 : 8, spots = [];
      sides.forEach(([side, dy], i) => {
        // Above and below, a label may lean to one side to stay on the map.
        const dx = side === -W / 2 ? clamp(x + side, pad, view.w - pad - W) - x : side, box = [x + dx, y + dy, W, H];
        if (box[0] < pad || box[1] < view.edge[1] || box[0] + W > view.w - pad || box[1] + H > view.h - view.edge[3]) return;
        let cost = i === first ? 0 : i * .6 + .6; for (const d of dots) if (hits(box, d, 2)) cost += 40;
        for (const p of roofs) if (p[0] > box[0] && p[0] < box[0] + W && p[1] > box[1] && p[1] < box[1] + H) cost += .4;
        for (const p of cord) if (p[0] > box[0] - 7 && p[0] < box[0] + W + 7 && p[1] > box[1] - 7 && p[1] < box[1] + H + 7) cost += 3;
        spots.push({ dx, dy, box, cost });
      });
      return { l, house, spots: spots.sort((a, b) => a.cost - b.cost), without: extra.includes(place) ? 7 : 150 };
    });
    // Of all the ways to choose a side for each label, the one that hides least and where no label touches another.
    let best = { cost: Infinity, picked: [] };
    (function search(i, picked, cost) {
      if (cost >= best.cost) return;
      if (i === lots.length) { best = { cost, picked }; return; }
      for (const s of lots[i].spots) if (!picked.some((p) => p && hits(p.box, s.box, 7))) search(i + 1, [...picked, s], cost + s.cost);
      search(i + 1, [...picked, null], cost + lots[i].without);
    })(0, [], 0);
    labels.forEach((l) => { l.fits = false; });
    lots.forEach(({ l, house }, i) => {
      const s = best.picked[i]; l.fits = !!s; if (!s) return;
      if (house && l.on) gsap.to(l, { x: s.dx, y: s.dy, duration: Site.calm ? 0 : .6, ease: 'power3.out', overwrite: 'auto', onUpdate: ask }); else { gsap.killTweensOf(l); l.x = s.dx; l.y = s.dy; }
    });
  }
  function showLabels() {
    const w = WAYS[chosen], reached = w.head * w.total + 1, seen = [];
    for (const l of labels) {
      const [x, y] = spot(PLACES[l.place]), stop = w.stops.find((s) => s.place === l.place), box = [x + l.x, y + l.y, l.w, l.h];
      // A label comes up as the cord reaches its place, and waits if another label is still in the way.
      const due = l.place === 'house' ? state.pin > .5 : stop ? w.pull > 0 && w.tail < .02 && reached >= stop.at * w.total : nearby().includes(l.place) && w.pull > .98 && w.tail < .02;
      const on = !!l.fits && due && !seen.some((b) => hits(box, b, 3)); if (on) seen.push(box);
      if (on !== l.on) { l.on = on; l.el.classList.toggle('is-on', on); }
      l.el.style.transform = `translate(${box[0].toFixed(1)}px, ${box[1].toFixed(1)}px)`;
    }
  }

  /* ---------------------------------------------------------------- drawing */
  let due = 0, slow = 0;
  const ask = () => { if (!due) due = requestAnimationFrame(draw); };
  function draw(now = performance.now()) {
    due = 0; if (!view.w) return;
    const level = levelOf(cam.s), time = now / 1000;
    painting?.draw(cam, level, state.paint, run, view.edge);
    g.setTransform(view.ratio, 0, 0, view.ratio, 0, 0); g.clearRect(0, 0, view.w, view.h);
    if (!painting) drawFlat(g, cam, view, Math.min(1, state.paint));
    drawRoads(g, cam, level, state.roads, view);
    const thick = view.wide ? 7.5 : 6.5;
    for (const k in WAYS) {
      const w = WAYS[k]; if (w.head <= w.tail) continue;
      drawCord(g, w, cam, view, time, thick);
      for (const s of w.stops) if (s.place !== 'house' && s.at <= w.head && s.at >= w.tail) { const [x, y] = spot(PLACES[s.place]); drawEyelet(g, x, y, 5.5); }
    }
    showLabels();
    const near = labels.find((l) => l.place === 'market'); if (near.on && nearby().length) { const [x, y] = spot(PLACES.market); drawEyelet(g, x, y, 4.2); }
    const [px, py] = spot(PLACES.house); pin.style.transform = `translate(${px.toFixed(1)}px, ${py.toFixed(1)}px)`;
    moveBoat();
  }

  /* ---------------------------------------------------------------- the ferry */
  const ferryFar = lengths(ferry);
  function moveBoat() {
    const w = WAYS.boat, [, j1, j2] = w.joints;
    if (w.pull < 1) { const at = clamp((w.head - j1) / (j2 - j1)); state.wake = at > 0 && at < 1 ? 1 : 0; state.across = at; }
    const show = step(0, .06, w.pull) * (1 - step(0, .4, w.tail)); boat.style.opacity = show.toFixed(2); if (!show) return;
    const whole = ferryFar[ferryFar.length - 1], berth = Math.min(whole * .3, 21 / cam.s), d = mix(berth, whole - berth, state.across); let i = 1; while (i < ferry.length - 1 && ferryFar[i] < d) i++;
    const a = ferry[i - 1], b = ferry[i], t = clamp((d - ferryFar[i - 1]) / (ferryFar[i] - ferryFar[i - 1])), [x, y] = spot([mix(a[0], b[0], t), mix(a[1], b[1], t)]);
    boat.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) rotate(${(Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI + state.turn * 180).toFixed(1)}deg)`;
    wake.style.opacity = state.wake.toFixed(2);
  }
  /* Once the cord is through, the ferry goes on working: over, wait, turn round, back again. */
  state.turn = 0;
  let service = null, inView = false;
  function ferryService(on) {
    service?.kill(); service = null; if (!on || Site.calm) return;
    const cross = (to) => ({ across: to, duration: 7.5, ease: 'sine.inOut' });
    service = gsap.timeline({ repeat: -1, onUpdate: moveBoat, paused: !inView, delay: 2.4 });
    for (const to of [0, 1]) service.to(state, { turn: 1 - to, duration: 1.5, ease: 'sine.inOut' }).to(state, cross(to)).to(state, { wake: 1, duration: .8 }, '<').to(state, { wake: 0, duration: 1.2 }, '>-1.2').to({}, { duration: 3.2 });
  }

  /* ---------------------------------------------------------------- camera
     Zooming keeps one point still, so a move reads as coming closer and not as sliding about.
     A new move starts with the speed of the one it interrupts and lets go of it gently. */
  let flight = null; const trace = { t: 0, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0 };
  function glide(to, time = 1.1) {
    flight?.kill(); gsap.killTweensOf(cam);
    const from = { ...cam }, z0 = Math.log(from.s), z1 = Math.log(to.s), moving = performance.now() - trace.t < 80, v = moving ? { ...trace } : { vx: 0, vy: 0, vz: 0 }, go = { t: 0 }, hold = .34;
    if (time <= 0) { Object.assign(cam, to); ask(); return; }
    flight = gsap.to(go, {
      t: 1, duration: time, ease: 'none',
      onUpdate() {
        const t = go.t, e = t < .5 ? 8 * t ** 4 : 1 - 8 * (1 - t) ** 4, sec = t * time, carry = sec < hold ? sec * (1 - sec / hold) ** 2 : 0;
        const s = Math.exp(mix(z0, z1, e)), u = Math.abs(z1 - z0) < .03 ? e : (1 / from.s - 1 / s) / (1 / from.s - 1 / to.s), before = { ...cam }, now = performance.now(), dt = Math.max(.004, (now - trace.t) / 1000);
        cam.s = s * Math.exp(v.vz * carry); cam.x = mix(from.x, to.x, u) + v.vx * carry; cam.y = mix(from.y, to.y, u) + v.vy * carry;
        if (dt < .2) { trace.vx = (cam.x - before.x) / dt; trace.vy = (cam.y - before.y) / dt; trace.vz = Math.log(cam.s / before.s) / dt; }
        trace.t = now; draw();
      },
      onComplete() { flight = null; trace.vx = trace.vy = trace.vz = 0; Object.assign(cam, to); draw(); },
    });
  }

  /* ---------------------------------------------------------------- choosing a way */
  const radios = $$('input[name="visit-way"]'), details = $$('.visit-steps > [data-way]'), list = $('.visit-steps ol'), stepsOf = list ? [...list.children] : [];
  const ALT = {
    boat: { th: 'ภาพวาดแผนที่คุ้งน้ำเจ้าพระยา เส้นทางเริ่มจาก BTS บางนา ไปท่าเรือวัดบางนานอก ลงเรือข้ามแม่น้ำไปท่าเรือวัดบางน้ำผึ้งนอก แล้วเดินตามทางในสวนจนถึงบ้านลูกประคบ ตลาดน้ำบางน้ำผึ้งอยู่ทางทิศตะวันตกของบ้านลูกประคบ', en: 'Painted map of the bend in the Chao Phraya river. The way runs from BTS Bang Na to Wat Bang Na Nok pier, over the river by ferry to Wat Bang Nam Phueng Nok pier, then along the paths between the trees to the compress house. The floating market is a little to the west.' },
    walk: { th: 'ภาพวาดแผนที่ซอยในบางน้ำผึ้ง เส้นทางเริ่มจากตลาดน้ำบางน้ำผึ้ง ไปตามซอยบัวผึ้งพัฒนา ข้ามคลอง แล้วเดินตามทางในสวนจนถึงบ้านลูกประคบ', en: 'Painted map of the lanes in Bang Nam Phueng. The way runs from the floating market, along Soi Bua Phueng Phatthana and over the canal, then between the trees to the compress house.' },
    car: { th: 'ภาพวาดแผนที่คุ้งน้ำเจ้าพระยาทั้งคุ้ง ถนนจาก BTS บางนาอ้อมขึ้นไปทางเหนือ ไปทางตะวันตก ข้ามสะพาน แล้ววกกลับเข้าบางน้ำผึ้งถึงบ้านลูกประคบ', en: 'Painted map of the whole river bend. The road from BTS Bang Na goes north, then west, over a bridge, and turns back into Bang Nam Phueng to the compress house.' },
  };
  const describe = () => { cordCanvas.setAttribute('aria-label', ALT[chosen][Site.lang]); };

  function lightSteps() { const p = WAYS.boat.pull; [.02, .33, .7].forEach((at, i) => stepsOf[i]?.classList.toggle('is-in', p > at)); list?.style.setProperty('--pull', p.toFixed(3)); }
  function pullThrough(w, wait) {
    gsap.killTweensOf(w);
    if (!w.pull) { w.tail = 0; w.slack = 1; }
    const left = 1 - w.pull, move = () => { if (w === WAYS.boat) lightSteps(); ask(); };
    if (w.tail) gsap.to(w, { tail: 0, duration: .3, ease: 'power2.out', onUpdate: ask });
    gsap.to(w, { pull: 1, duration: .35 + .75 * left, delay: wait, ease: 'power1.inOut', onUpdate: move, onComplete() { move(); press(); if (w === WAYS.boat && chosen === 'boat') ferryService(true); } });
    gsap.to(w, { slack: 0, duration: 1.15, delay: wait + .15 + .62 * left, ease: 'elastic.out(1, .38)', onUpdate: ask });
  }
  function pullAway(w) {
    gsap.killTweensOf(w); if (!w.pull) return;
    gsap.to(w, { tail: 1, duration: .45, ease: 'power2.inOut', onUpdate: ask, onComplete() { w.pull = w.tail = w.slack = 0; if (w === WAYS.boat) lightSteps(); ask(); } });
  }
  /* The compress marks our place. The cord arriving presses it, and it springs back. */
  const press = () => { if (!Site.calm) gsap.fromTo(pin.firstElementChild, { scaleX: 1.17, scaleY: .78 }, { scaleX: 1, scaleY: 1, duration: 1, ease: 'elastic.out(1.1, .36)', overwrite: true }); };

  function choose(name) {
    chosen = name; ferryService(false); state.turn = state.wake = 0;
    describe(); arrange();
    details.forEach((d) => d.classList.toggle('is-on', d.dataset.way === name));
    if (!begun) return;
    for (const k in WAYS) if (k !== name) pullAway(WAYS[k]);
    if (Site.calm) { settle(); return; }
    glide(shots[name]); pullThrough(WAYS[name], WAYS[name].pull ? 0 : .5);
  }
  /* everything in its place at once */
  function settle() {
    flight?.kill(); flight = null; gsap.killTweensOf(cam);
    for (const k in WAYS) { gsap.killTweensOf(WAYS[k]); Object.assign(WAYS[k], { pull: k === chosen ? 1 : 0, tail: 0, slack: 0 }); }
    gsap.killTweensOf(state); Object.assign(state, { paint: 2, roads: 1, pin: 1, across: 1, wake: 0, turn: 0 }); Object.assign(cam, shots[chosen]);
    begun = true; pin.classList.add('is-on'); lightSteps(); draw(); labels.forEach((l) => gsap.killTweensOf(l)); arrange(); draw();
  }
  radios.forEach((r) => r.addEventListener('change', () => { if (r.checked) choose(r.value); }));

  /* ---------------------------------------------------------------- the first time it is seen */
  let work = null, ready = false, wanted = false, turn = 0;
  function* getReady() {
    yield* homework(); yield WAIT;
    // The canvas gets its size before its context, so its memory is only claimed once.
    if (view.w) { paper.width = Math.round(view.w * sharpness()); paper.height = Math.round(view.h * sharpness()); }
    painting = yield* createPainting(paper); yield WAIT;
    if (!painting) return;
    painting.onrestore = draw; sizePainting(); yield WAIT;
    // Drawn once with nothing on it yet, so the graphics card has met the strokes before they are needed.
    const c = shots[chosen]; if (c) painting.draw(c, levelOf(c.s), 0, run, view.edge);
  }
  /* A few milliseconds at a time, in the pauses between frames, and only while the page rests: the first time ever, the graphics card needs a moment
     for the strokes. Someone who jumps straight to the map gets it as fast as the page can go on answering. */
  function later() {
    const mine = ++turn, go = (pause) => { if (mine !== turn) return; if (!wanted && Site.lenis?.isScrolling) setTimeout(go, 150); else prepare(pause); };
    if (wanted) setTimeout(go, 0); else if (window.requestIdleCallback) requestIdleCallback(go, { timeout: 200 }); else setTimeout(go, 30);
  }
  function prepare(pause) {
    if (ready) return;
    const start = performance.now(), slice = wanted ? 10 : pause?.didTimeout === false ? clamp(pause.timeRemaining() - 1, .5, 5) : 5; let step;
    work ||= getReady();
    try { do step = work.next(); while (!step.done && step.value !== WAIT && performance.now() - start < slice); } catch (e) { console.warn('Map painting:', e.message); painting = null; step = { done: true }; }
    if (!step.done) { later(); return; }
    ready = true; if (wanted) begin();
  }

  function begin() {
    if (begun) return;
    if (!view.w && !measure()) return;
    if (!ready) { if (!wanted) { wanted = true; prepare(); } return; }
    begun = true; arrange();
    if (Site.calm) { settle(); return; }
    // The brush follows the river from where it comes into view to where it leaves.
    const c = shots[chosen], seen = MAP.flow.map((p, i) => [spot(p, c), i]).filter(([[x, y]]) => x > -30 && y > -30 && x < view.w + 30 && y < view.h + 30).map(([, i]) => i);
    const far = lengths(MAP.flow); run = seen.length ? [far[seen[0]] / 1000, far[seen[seen.length - 1]] / 1000] : [0, 40];
    Object.assign(cam, c, { s: c.s * .93 });
    gsap.to(cam, { s: c.s, duration: 1.7, ease: 'power2.out', onUpdate: ask, overwrite: true });
    gsap.fromTo(state, { paint: .02 }, { paint: 1.42, duration: 1.5, ease: 'none', onUpdate: ask, onComplete() { state.paint = 2; } });
    gsap.to(state, { roads: 1, duration: .7, delay: .75, ease: 'power1.out', onUpdate: ask });
    gsap.to(state, { pin: 1, duration: .01, delay: 1.05, onComplete() { pin.classList.add('is-on'); ask(); } });
    pullThrough(WAYS[chosen], 1.2);
  }

  const resized = () => { if (!measure()) return; if (!begun) return; flight?.kill(); flight = null; gsap.killTweensOf(cam); Object.assign(cam, shots[chosen]); arrange(); draw(); };
  if (measure()) choose(chosen);
  if (!Site.calm) lightSteps();
  new ResizeObserver(() => { if (figure.clientWidth !== view.w || figure.clientHeight !== view.h) resized(); }).observe(figure);
  Site.onLang(() => { describe(); if (view.w) { arrange(); if (begun) ask(); } });
  root.addEventListener('visit-here', () => { if (view.w) { arrange(); if (begun) ask(); } });
  document.fonts?.ready.then(() => { if (view.w) { arrange(); if (begun) ask(); } });
  new IntersectionObserver(([e], me) => { if (e.isIntersecting) { me.disconnect(); later(); } }, { rootMargin: '4000px 0px' }).observe(figure);
  new IntersectionObserver(([e]) => { inView = e.isIntersecting; service?.paused(!inView); if (e.intersectionRatio >= .38) begin(); }, { threshold: [0, .38, .6] }).observe(figure);
})();
