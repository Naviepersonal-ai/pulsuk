/*
  The walkthrough of the booking page. A small compress hops from place to place and sews a running stitch round the part that is
  explained, while the rest of the page grows quiet. It can be left at any moment, and it leaves nothing behind.
    Tour.start()      starts it. So does every [data-tour-start], and on the first visit it starts by itself
    Tour.stop()       ends it at once
    Tour.on           true while it runs
  It knows nothing about the design of the page. It looks for data-tour="wish", "day", "time", "name" and "send", measures them
  again in every frame, and leaves out what is missing or hidden.
  Everything but the label lies on the page itself, not on the window, so it never lags behind when somebody scrolls.
*/
(() => {
  const { Site, Book, Bookings, Times } = window, html = document.documentElement;
  if (!Site || !Book) return;

  /* ================================================================ the words
     What stands in [ ] stays together in one line. */
  const STEPS = [
    { key: 'wish', title: { th: 'เลือกแบบนวดก่อน', en: 'First, your massage' }, words: { th: 'เลือกว่าอยากนวด[แบบไหน] [นานเท่าไร] ถ้ามากัน[สองคน]ก็บอก[ตรงนี้]ได้เลย', en: 'Pick the massage and how long you’d like it. If two of you are coming, say so here too.' } },
    { key: 'day', title: { th: 'แล้วเลือกวัน', en: 'Then a day' }, words: { th: '[ฝีเข็ม][เล็กๆ] ใต้[วันที่]บอกว่า[วันนั้น]มีคนจองไป[แล้วแค่ไหน] [วันธรรมดา]เราอยู่ที่[บ้านลูกประคบ] [เสาร์อาทิตย์]และ[วันหยุด]อยู่ที่[ตลาดน้ำ]', en: 'The stitches under a date show how full it is. We’re at the compress house on weekdays, at the floating market on weekends and holidays.' } },
    { key: 'time', title: { th: 'ต่อด้วยเวลา', en: 'Now a time' }, words: { th: 'เวลาที่[เย็บปิดไว้]คือมี[คนจองแล้ว] ถ้ามี[คนจอง]ก่อนคุณ[พอดี] เราจะเสนอ[เวลาว่าง][ถัดไปให้]', en: 'A time that’s sewn shut is taken. If somebody is faster than you, we’ll offer you the next free one.' } },
    { key: 'name', title: { th: 'บอกชื่อคุณไว้', en: 'Tell us your name' }, words: { th: 'ใส่[เบอร์โทร]หรือ[ไอดีไลน์][ไว้ด้วย] เผื่อเราต้อง[ติดต่อกลับ]', en: 'Add a phone number or LINE ID too, so we can reach you if something changes.' } },
    { key: 'send', title: { th: 'แล้วกดจอง', en: 'And press Book' }, words: { th: 'เราจะเก็บ[เวลานั้น]ไว้[ให้คุณ] ถ้า[มาไม่ได้] กลับมา[ยกเลิก]ที่[หน้านี้]ได้จาก[เครื่องเดิม]', en: 'We’ll keep the time for you. If you can’t come, cancel it here on this page, on the same phone or computer.' } },
  ];
  const SKIP = { th: 'ข้าม', en: 'Skip' }, BACK = { th: 'ย้อนกลับ', en: 'Back' }, NEXT = { th: 'ต่อไป', en: 'Next' }, DONE = { th: 'เข้าใจแล้ว', en: 'Got it' };
  const both = (pair) => `<span class="th" lang="th">${pair.th.replace(/\[(.+?)\]/g, '<span class="nb">$1</span>')}</span><span class="en" lang="en">${pair.en}</span>`;
  const read = (pair) => pair[Site.lang].replace(/[[\]]/g, '');

  /* ================================================================ the places */
  const { min, max, round, sqrt, abs, sign, PI } = Math, clamp = (v, a, b) => min(max(v, a), max(a, b));
  /* Where a place is in the window, or null when it is not on the page. One without a box of its own ("display: contents") is as large as what is in it. */
  function find(key) {
    for (const el of document.querySelectorAll(`[data-tour="${key}"]`)) {
      const parts = el.getClientRects().length ? [el] : getComputedStyle(el).display === 'contents' ? [...el.children].filter((c) => c.getClientRects().length) : [];
      if (!parts.length || getComputedStyle(parts[0]).visibility === 'hidden') continue;
      const all = parts.map((p) => p.getBoundingClientRect()), l = min(...all.map((r) => r.left)), t = min(...all.map((r) => r.top)), r = max(...all.map((r) => r.right)), b = max(...all.map((r) => r.bottom));
      if (r - l > 12 && b - t > 12) return { el, l, t, r, b };
    }
    return null;
  }
  const there = () => STEPS.filter((s) => find(s.key));
  const shown = (el) => el.getClientRects().length > 0 && getComputedStyle(el).visibility !== 'hidden';
  const held = (el) => { for (let n = el; n && n !== document.body; n = n.parentElement) if (/fixed|sticky/.test(getComputedStyle(n).position)) return true; return false; };
  const popup = () => [...document.querySelectorAll('dialog[open], [role="dialog"], [role="alertdialog"]')].some((d) => !d.closest('.tour') && shown(d));
  const flat = matchMedia('(max-height: 500px), (max-height: 700px) and (max-width: 639px)'), headHeight = () => (T && flat.matches ? 0 : document.querySelector('.header')?.offsetHeight || 0);        // in a low window the header makes room (css/book-tour.css)
  const starter = () => [...document.querySelectorAll('[data-tour-start]')].find(shown);

  /* ================================================================ remembering */
  const known = () => { try { return !!localStorage.getItem('tour'); } catch { return false; } };
  const remember = () => { try { localStorage.setItem('tour', 'seen'); } catch { /* private window: it may come again */ } };

  /* ================================================================ starting and ending */
  const DAYS = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'], today = () => Book.wish.day || (Bookings?.now() || Times.at(new Date())).day;
  const soft = (t) => (t < .5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2), out = (t) => 1 - (1 - t) ** 3, part = (t, long) => clamp(t / long, 0, 1);
  let T = null;        // everything that belongs to the walkthrough that is running. Afterwards it is null again

  function start(from) {
    if (popup()) return;
    quit(); clearTimeout(soon); early.abort();
    const first = there()[0]; if (!first) return;
    const root = document.createElement('div'); root.className = 'tour';
    root.innerHTML = `<div class="tour-veil"></div>
      <svg class="tour-seam" aria-hidden="true" focusable="false">${'<path class="tour-cast"/>'.repeat(3)}<path class="tour-hem" fill-rule="evenodd"/>${'<path class="tour-under"/><path class="tour-thread"/>'.repeat(3)}</svg>
      <div class="tour-gap"></div>
      <div class="tour-card" role="dialog" tabindex="-1"><div class="tour-label">
        <p class="tour-steps"><span class="sr"></span></p>
        <div class="tour-said">${STEPS.map((s) => `<div class="tour-say" data-say="${s.key}"><h2 id="tour-${s.key}">${both(s.title)}</h2><p id="tour-${s.key}-more">${both(s.words)}</p></div>`).join('')}</div>
        <div class="tour-acts"><button class="button quiet tour-skip" type="button"><span>${both(SKIP)}</span></button><button class="link tour-back" type="button">${both(BACK)}</button><button class="button tour-next" type="button"><span class="turn"><span>${both(NEXT)}</span><span>${both(DONE)}</span></span></button></div>
      </div></div>
      <img class="tour-ball" alt="" width="434" height="597" draggable="false">
      <p class="sr" aria-live="polite"></p>`;
    const $ = (s) => root.querySelector(s), end = new AbortController(), paths = [...root.querySelectorAll('.tour-under, .tour-thread')];
    T = {
      root, end, from, key: null, $, veil: $('.tour-veil'), card: $('.tour-card'), gap: $('.tour-gap'), label: $('.tour-label'), pic: $('.tour-ball'), live: root.lastElementChild,
      casts: root.querySelectorAll('.tour-cast'), hem: $('.tour-hem'), ways: [paths.slice(0, 2), paths.slice(2, 4)], trail: paths.slice(4),
      spill: max(0, html.scrollHeight - html.offsetHeight), extra: 0, rect: null, was: null, moved: -1e9, long: 1, sewn: 0, sew: null, scroll: null, slide: null, dip: 0, dipV: 0, foot: .5, theirs: false, hand: -1e9, lost: 0, timer: 0, raf: 0, last: 0, seen: '', drawn: '',
      ball: { x: 0, y: 0, h: 0, v: 0, s: 0, sv: 0, r: 0, rv: 0, lean: 0, size: 1, light: 1, fly: null, thread: [] },
    };
    sizes(); dye(); document.body.append(root); Site.thaiLines(root);

    const on = (what, type, fn, more) => what.addEventListener(type, fn, { signal: end.signal, ...more });
    on($('.tour-skip'), 'click', () => leave('skip')); on($('.tour-back'), 'click', () => step(-1)); on($('.tour-next'), 'click', () => step(1));
    on(T.veil, 'click', reach); on(document, 'keydown', key, { capture: true }); on(document, 'focusin', focused);
    ['wheel', 'touchmove'].forEach((type) => on(window, type, () => { if (T) { T.scroll = null; T.theirs = true; } }, { passive: true }));
    ['pointerdown', 'keydown'].forEach((type) => on(window, type, (e) => { if (T) { T.keys = e.type === 'keydown'; T.arrows = /^Arrow/.test(e.key); } }, { capture: true, passive: true }));
    ['click', 'change'].forEach((type) => on(window, type, (e) => { if (T && find(T.key)?.el.contains(e.target)) T.hand = performance.now(); }, { capture: true }));
    on(window, 'pagehide', quit);
    const deaf = Book.on(heard); end.signal.addEventListener('abort', deaf);

    /* The compress jumps out of the button that starts all this, so that everybody knows where to find it again. */
    const b = T.ball, home = starter()?.getBoundingClientRect(), near = home && home.bottom > 0 && home.top < innerHeight;
    if (near) Object.assign(b, { x: home.left + home.width / 2, y: home.top + scrollY + home.height * .7, size: .5, light: 0 }); else Object.assign(b, { x: html.clientWidth * .6, y: scrollY - 20 });
    T.rect = { l: -40, t: scrollY - 40, r: html.clientWidth + 40, b: scrollY + innerHeight + 40 };        // the cloth closes in on the first place from the edges of the window
    go(first.key, true); T.last = performance.now(); frame(T.last); void root.offsetWidth; root.classList.add('is-on');
  }

  function sizes() {
    const small = html.clientWidth < 640 || flat.matches, tall = small ? 62 : clamp(html.clientWidth * .062, 84, 108);
    Object.assign(T, { small, tall, wide: tall * 434 / 597, band: small ? 11 : 14, pad: small ? 8 : 14 }); T.pic.style.width = `${T.wide}px`;
  }

  /* how: 'done' and 'skip' by the visitor, 'booked', 'trouble' when that did not work, 'popup', or 'gone' when there is nothing left to explain */
  function leave(how) {
    if (!T || T.over) return;
    const t = performance.now(), { root, end } = T, byHand = how === 'done' || how === 'skip', home = starter(), top = there()[0], ours = root.contains(document.activeElement) || document.activeElement === document.body, { taken } = T; clearTimeout(T.timer);
    T.over = how; end.abort(); root.classList.add('is-leaving');
    const { signal } = T.end = new AbortController(); addEventListener('pagehide', quit, { signal }); ['wheel', 'touchmove'].forEach((type) => addEventListener(type, () => { if (T) T.scroll = null; }, { signal, passive: true }));        // their own scrolling always wins
    if (how !== 'gone') remember();
    if (!byHand && ours && taken?.el.isConnected && t - taken.t < 600) taken.el.focus({ preventScroll: true });        // the page wanted to have the focus there
    T.scroll = T.slide = null; T.sew = { t, from: T.sewn, to: 0 }; if (byHand) T.home = home;
    let to = min(scrollY, max(0, html.offsetHeight + T.spill - innerHeight));        // the room that was added below for the label goes away again
    // Whoever has seen it all and chosen nothing yet begins at the top. With a keyboard the page follows the focus, which goes back to the button, unless it is in the part itself: then somebody is at work there.
    if (home && (how === 'done' && Book.wish.start === null || how === 'skip' && T.keys && ours)) { const y = home.getBoundingClientRect().top, first = top ? find(top.key).t : y; to = clamp(scrollY + min(y, first) - headHeight() - 24, 0, to); if (to < innerHeight * .35) to = 0; }
    if (Site.calm || !byHand) { if (abs(to - scrollY) > 1) jump(to); T.pic.animate([{}, { opacity: 0 }], { duration: 200, easing: 'ease-out', fill: 'forwards' }); T.timer = setTimeout(quit, 220); return; }
    if (abs(to - scrollY) > 1) T.scroll = { from: scrollY, to, t, long: clamp(320 + abs(to - scrollY) * .3, 320, 700) };
    const h = home?.getBoundingClientRect(), y = h && h.top + scrollY - to; T.aim = h && y > -20 && y < innerHeight ? home : null;        // there it goes back into, if it can be seen
    launch(t, T.scroll ? clamp(T.scroll.long / 1000, .36, .6) : .36); T.timer = setTimeout(quit, max(420, (T.scroll?.long || 0) + 60));
  }
  function quit() {
    if (!T) return; const { root, end, raf, timer, home } = T, had = root.contains(document.activeElement) || document.activeElement === document.body; T = null;
    end.abort(); cancelAnimationFrame(raf); clearTimeout(timer); root.remove();
    if (home && had) Site.giveFocus(home);
  }

  /* ================================================================ from step to step */
  function step(by) {
    if (!T || T.over) return; const list = there(), i = list.findIndex((s) => s.key === T.key), next = list[i + by];
    // The second half of a double click must not end what has only just been shown.
    if (!next) { if (by > 0 && performance.now() - T.at > 350) leave('done'); return; }
    go(next.key);
  }
  function go(key, first = false) {
    const t = performance.now(), { label, card, $, live } = T, list = there(), i = list.findIndex((s) => s.key === key), last = i === list.length - 1; if (i < 0) return;
    clearTimeout(T.timer); Object.assign(T, { key, at: t, theirs: false, lost: 0, seen: '' });
    const order = STEPS.findIndex((s) => s.key === key); label.querySelectorAll('.tour-say').forEach((el, k) => { el.classList.toggle('is-now', k === order); el.classList.toggle('is-past', k < order); });
    card.setAttribute('aria-labelledby', `tour-${key}`); card.setAttribute('aria-describedby', `tour-${key}-more`);
    const seam = $('.tour-steps'), marks = seam.querySelectorAll('i'); if (marks.length !== list.length) { marks.forEach((m) => m.remove()); seam.insertAdjacentHTML('beforeend', '<i></i>'.repeat(list.length)); void seam.offsetWidth; }
    seam.querySelectorAll('i').forEach((m, k) => m.classList.toggle('is-sewn', k <= i));
    const which = { th: `ขั้นที่ ${i + 1} จาก ${list.length}`, en: `Step ${i + 1} of ${list.length}` }; seam.firstElementChild.innerHTML = both(which);
    const back = $('.tour-back'), skip = $('.tour-skip'), next = $('.tour-next'), had = document.activeElement; back.classList.toggle('is-off', !i); skip.classList.toggle('is-off', last); next.classList.toggle('is-done', last);
    next.querySelectorAll('.turn > span').forEach((s, k) => s.setAttribute('aria-hidden', !!k !== last));

    /* The focus stays on a button that is still there. Then the new words are read out from a place of their own. */
    if (first) { if (T.from) Site.giveFocus(next); else card.focus({ preventScroll: true }); live.textContent = ''; }
    else if (label.contains(had) && !had.classList.contains('is-off')) live.textContent = [which, STEPS[order].title, STEPS[order].words].map(read).join('. ');
    else { live.textContent = ''; card.focus({ preventScroll: true }); }

    T.was = { ...(T.rect) }; layout(t, first ? 'first' : 'step');
    if (Site.calm) { T.moved = -1e9; T.sew = null; T.sewn = 1; T.ball.fly = null; T.ball.size = T.ball.light = 1; return; }
    const dist = Math.hypot(T.was.l - T.goal.l, T.was.t - T.goal.t); T.moved = t; T.sew = { t, from: T.sewn, to: 0 };
    launch(t, T.long = first ? .6 : clamp(.42 + dist / 5000, .44, .6));
  }

  /* Something was chosen in the part that is explained. */
  function heard(what) {
    if (!T || T.over) return;
    if (what === 'booked' || what === 'trouble') { leave(what); return; }        // what went wrong stands on the label, under the button
    if (what !== 'wish') return;
    dye(); if (!Site.calm && !T.ball.fly) { T.ball.sv += 2.6; if (T.key === 'day') T.ball.v += 330; }
    // Only if it was the visitor, not the page itself after news from the server. And with the arrow keys somebody is still walking through the times.
    if (performance.now() - T.hand < 800 && (T.key === 'day' || T.key === 'time' && Book.wish.start !== null && !T.arrows)) { clearTimeout(T.timer); T.timer = setTimeout(() => step(1), Site.calm ? 300 : 560); }
  }
  /* The dark part of the page was touched. */
  function reach(e) {
    const under = document.elementsFromPoint(e.clientX, e.clientY), flag = under.map((el) => el.closest('[data-lang-switch]')).find(Boolean);
    if (flag) { flag.click(); return; }
    const other = under.map((el) => el.closest('[data-tour]')).find(Boolean); if (other && other.dataset.tour !== T.key && find(other.dataset.tour)) { go(other.dataset.tour); return; }
    if (!Site.calm && !T.ball.fly) { T.ball.sv += 3; T.ball.v += 420; }
  }
  /* The page itself may send the focus somewhere else, for example to the name that is still missing. Then that part is next. */
  function focused({ target }) {
    const here = T && !T.over && find(T.key); if (!here || T.root.contains(target) || here.el.contains(target)) return;
    if (popup()) { leave('popup'); return; }
    const other = target.closest?.('[data-tour]')?.dataset.tour;
    if (other && other !== T.key && find(other)) { const el = target; go(other); el.focus({ preventScroll: true }); } else { T.taken = { el: target, t: performance.now() }; T.card.focus({ preventScroll: true }); }
  }
  function key(e) {
    if (e.isComposing || !T) return;
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); leave('skip'); return; }
    if (/^(PageUp|PageDown|Home|End)$/.test(e.key)) { T.scroll = null; T.theirs = true; }
    if (e.key !== 'Tab' || e.ctrlKey || e.metaKey) return;        // Safari walks through all buttons with Option and Tab
    // Tab goes round between the label and the part that is explained. Of radio buttons only one is a stop, as browsers do it.
    const place = find(T.key)?.el, all = [...T.label.querySelectorAll('button'), ...(place ? [place, ...place.querySelectorAll('a[href], button, input, select, textarea, [tabindex]')] : [])].filter((el) => el.matches('a[href], button, input, select, textarea, [tabindex]') && el.tabIndex >= 0 && !el.disabled && shown(el));
    const group = (el) => (el.type === 'radio' ? all.filter((x) => x.type === 'radio' && x.name === el.name) : [el]), stops = all.filter((el) => { const g = group(el); return el === (g.find((x) => x.checked) || g[0]); });
    const now = document.activeElement, i = stops.findIndex((el) => el === now || group(el).includes(now)), n = stops.length; if (!n) return;
    e.preventDefault(); const next = stops[i < 0 ? (e.shiftKey ? n - 1 : 0) : (i + (e.shiftKey ? n - 1 : 1)) % n]; next.focus({ preventScroll: true }); if (!T.label.contains(next)) clear(next);
  }
  /* Whatever has the focus must not be hidden behind the label or the header. */
  function clear(el) {
    if (!el) return; const r = (el.closest('label') || el).getBoundingClientRect(), high = headHeight() + 12, low = T.docked ? T.card.getBoundingClientRect().top - 12 : innerHeight - 24, by = r.bottom > low ? min(r.bottom - low, r.top - high) : r.top < high ? r.top - high : 0;
    if (abs(by) < 2) return;
    // At the end of the page there may not be enough room to scroll, above all when the keyboard of a phone covers half of the window.
    const to = scrollY + by, most = html.offsetHeight + T.spill - innerHeight; if (to > most + T.extra) { T.extra = to - most; fit(); }
    T.scroll = null; jump(to);
  }

  /* ================================================================ room for the label
     Beside the place if there is room, or else below it, or else at the lower edge of the window. The page only scrolls as far as it has to. */
  const jump = (y) => window.scrollTo({ top: y, left: scrollX, behavior: 'instant' });
  /* The window in the cloth: the place and a little air around it, in the measure of the page. Rounded to whole dots of the screen, so that its edges are sharp. */
  function pageBox(p, y = scrollY) {
    const w = html.clientWidth, d = devicePixelRatio || 1, n = (v) => round(v * d) / d, { band } = T, pad = p.b - p.t < 90 ? min(T.pad, 7) : T.pad;
    return { l: n(max(band + 1, p.l - pad)), t: n(p.t + y - pad), r: n(min(w - band - 1, p.r + pad)), b: n(p.b + y + pad) };
  }
  /* Where the label goes, and how far the page has to scroll for it, when the place is at p while the page is scrolled to y. "stays": it does not move when the page scrolls. */
  function plan(p, y, stays) {
    const { card, label, band, tall } = T, g = pageBox(p, y), vw = html.clientWidth, vh = innerHeight, head = headHeight(), GAP = 18, EDGE = 18, L = g.l - band, R = g.r + band, top = g.t - band, low = g.b + band, H = low - top;
    card.classList.remove('is-docked', 'is-bar', 'is-typing'); card.style.bottom = card.style.margin = ''; T.typing = false; if (vw < 640) card.classList.add('is-docked'); let how = 'dock', ch = label.offsetHeight; const cw = label.offsetWidth;
    if (vw >= 640 && ch < vh - head - 24) { if (R + GAP + cw <= vw - EDGE) how = 'right'; else if (L - GAP - cw >= EDGE) how = 'left'; else if ((stays ? low - y : head + 10 + H) + GAP + ch <= vh - EDGE) how = 'below'; }
    const dock = how === 'dock'; if (dock && vw >= 640) { card.classList.add('is-docked', 'is-bar'); ch = label.offsetHeight; }
    const x = how === 'right' ? R + GAP : how === 'left' ? L - GAP - cw : clamp(L, EDGE, vw - EDGE - cw), cy = how === 'below' ? low + GAP : H >= ch ? top : max(4, (top + low - ch) / 2);
    const edge = dock ? parseFloat(getComputedStyle(card).bottom) || 8 : EDGE, floor = dock ? vh - edge - ch - 10 : vh - EDGE, hi = dock ? top : min(top, cy), lo = dock ? low : max(low, cy + ch); let to = null;
    for (const roof of [head + tall + 4, max(head + 10, tall - 2)]) { const a = lo - floor, b = min(top - roof, hi - head - 8); if (a <= b) { to = clamp(y, a, b); break; } }
    if (to === null) to = min(top - max(head + 10, tall - 2), hi - head - 8);        // larger than the window: its upper part
    return { how, x, cy, ch, cw, L, w: R - L, top, floor, to: max(0, round(to)) };
  }
  function layout(t, why) {
    const p = find(T.key); if (!p) return;
    const { card, label } = T, y = scrollY, old = label.getBoundingClientRect(), move = !T.theirs || why === 'step' || why === 'first'; let is = plan(p, y), to = move ? is.to : y, lift = 0;
    T.extra = max(0, max(to, y) - (html.offsetHeight + T.spill - innerHeight)); fit();
    // What is fixed to the window does not go along when the page scrolls. So it is tried out where it will be.
    if (held(p.el)) { jump(to); const q = find(T.key), { to: again, ...rest } = plan(q, scrollY, true); jump(y); is = rest; if (rest.how === 'dock' && rest.top - to + 60 > rest.floor) lift = innerHeight - (rest.top - to) + T.tall; }
    const { how, x, cy, cw, L, w } = is; T.docked = how === 'dock'; T.lift = lift;
    T.gap.style.height = T.docked ? '' : `${cy}px`; card.style.margin = T.docked ? '' : `0 0 0 ${x}px`; card.style.bottom = lift ? `${lift}px` : '';
    /* The compress stands near the label, and in turn a little to the left or to the right, so that it always has somewhere to hop. */
    const far = T.wide * .5 + 26, even = STEPS.findIndex((s) => s.key === T.key) % 2, by = even ? T.wide * 1.9 : 0;
    T.foot = (w < T.wide * 3.2 ? w / 2 : clamp(how === 'right' ? w - far - by : how === 'left' ? far + by : how === 'below' ? x - L + cw - far + by : even ? w * .24 : w * .76, far, w - far)) / w; T.goal = pageBox(find(T.key));
    if (why === 'first' || !old.width || Site.calm || why === 'turn') T.slide = null; else T.slide = { x: old.left, y: old.top, t, long: why === 'step' ? 520 : 260 };
    if (!move) return;
    if (abs(to - y) < 2) T.scroll = null; else if (Site.calm || why === 'turn') { T.scroll = null; jump(to); } else T.scroll = { from: y, to, t: why === 'step' ? t + 50 : t, long: clamp(460 + abs(to - y) * .32, 480, 760) };        // the page follows the compress, a moment later
  }
  /* The layer is as long as the page. At the end of a page there may be a little more room, or the label would lie over the last part. */
  function fit() { const h = `${max(html.offsetHeight + T.spill, innerHeight) + T.extra}px`; if (h !== T.height) { T.height = h; T.root.style.height = h; } }

  /* ================================================================ the compress
     The same small spring as on the shelf of the seven day colours (js/days.js). x and y are its foot on the page, h is how high it is above the seam. */
  const GRAVITY = 3300;
  function dye() {
    const day = today(), { glow, deep } = Book.colour(day), name = DAYS[Times.weekday(day)]; if (T.day === name) return;
    const first = !T.day, src = `img/day-${name}.webp`; T.day = name;
    const put = () => { if (!T || T.day !== name) return; T.pic.src = src; T.root.style.setProperty('--thread', glow); T.root.style.setProperty('--thread-deep', deep); };
    if (first) { put(); return; } const img = new Image(); img.src = src; const wait = T.ball.fly || Site.calm ? 0 : 90; (img.decode ? img.decode() : Promise.resolve()).then(() => setTimeout(put, wait), put);
  }
  /* Thrown up at the height "from", it comes down at "to" after "long" seconds. "rise" is how far it goes up beyond the higher of the two. */
  function thrown(from, to, rise, long, q) {
    const up = rise + max(0, from - to), down = max(0, up + to - from), g = 2 * (sqrt(up) + sqrt(down)) ** 2 / long ** 2, v = sqrt(2 * g * up);
    return { y: from - v * q + g * q * q / 2, v: v - g * q };
  }
  const scrollAt = (t) => { const s = T.scroll; return s ? s.from + (s.to - s.from) * soft(part(t - s.t, s.long)) : scrollY; };
  function launch(t, long) {
    const b = T.ball, to = spot(), y = b.y - b.h, dir = sign(to.x - b.x) || 1; let rise = T.tall * (T.over ? .5 : T.small ? .55 : .8);
    // Not so high that it leaves the window, also while the page moves along.
    const peak = () => { let least = 1e9; for (let k = 1; k <= 14; k++) least = min(least, thrown(y, to.y, rise, long, long * k / 15).y - scrollAt(t + long * k / 15 * 1000)); return least - T.tall; };
    while (rise > 14 && peak() < 4) rise *= .8;
    b.fly = { x: b.x, y, t, long, dir, rise }; b.h = b.v = 0; b.sv += 4.2; b.rv += dir * 90; b.lean = dir * 9; b.thread.push([b.x, y - T.tall * .3, t]);
  }
  function spot() {
    if (T.over) { const h = T.aim?.getBoundingClientRect(), f = T.ball.fly; return h ? { x: h.left + h.width / 2, y: h.top + scrollY + h.height * .7 } : { x: f?.x ?? T.ball.x, y: (f?.y ?? T.ball.y) - 60 }; }
    const { l, r, t } = T.goal; return { x: l + (r - l) * T.foot, y: t - T.band * .45 };
  }
  function move(now, dt) {
    const b = T.ball, to = spot();
    if (b.fly) {
      const f = b.fly, p = part((now - f.t) / 1000, f.long), at = thrown(f.y, to.y, f.rise, f.long, p * f.long);
      b.x = f.x + (to.x - f.x) * p; b.y = at.y; b.speed = at.v;
      if (T.over) { b.size = 1 - .5 * out(p); b.light = 1 - part(p - .55, .45); } else { b.size = max(b.size, .5 + .5 * out(part(p, .5))); b.light = max(b.light, part(p, .25)); }
      if (p >= 1) {
        b.fly = null; b.lean = 0; b.size = 1;
        if (!T.over) { const hit = min(-b.speed, 1000); b.sv += min(7.5, hit * .0085); b.v = hit * .27; b.rv -= f.dir * hit * .12; T.dipV += hit * .24; T.sew = { t: now, from: T.sewn, to: 1 }; }
      }
      b.thread.push([b.x, b.y - T.tall * .3, now]);
    } else if (!T.over) {
      b.x = to.x; b.y = to.y;
      for (let k = 0; k < 3; k++) { const d = dt / 3; b.v -= GRAVITY * d; b.h += b.v * d; if (b.h <= 0) { b.h = 0; const hit = -b.v; if (hit > 90) { b.sv += min(6, hit * .0075); b.v = hit * .28; T.dipV += hit * .2; } else b.v = 0; } }
      b.speed = b.v;
    }
    for (let k = 0, d = dt / 3; k < 3; k++) {
      b.sv += (-b.s * 430 - b.sv * 17) * d; b.s += b.sv * d; b.rv += ((b.lean - b.r) * 170 - b.rv * 11) * d; b.r += b.rv * d;
      const rest = b.fly || b.h > 0 ? 0 : 2; T.dipV += ((rest - T.dip) * 520 - T.dipV * 17) * d; T.dip = clamp(T.dip + T.dipV * d, -4, T.band * .5);
    }
    while (b.thread.length && now - b.thread[0][2] > 300) b.thread.shift();
    if (T.sew) { const p = part(now - T.sew.t, T.sew.to ? clamp(420 + T.round * .1, 480, 800) : 170); T.sewn = T.sew.from + (T.sew.to - T.sew.from) * (T.sew.to ? out(p) : p); if (p >= 1) T.sew = null; }
  }

  /* ================================================================ drawing */
  const F = (v) => v.toFixed(2);
  /* A rounded frame as a path. It begins under the compress, which presses the upper edge down a little, and runs round once: to the right, or for "back" to the left. */
  function outline({ l, t, r, b }, rad, x, dip, back) {
    rad = min(rad, (r - l) / 2, (b - t) / 2); x = clamp(x, l + rad + 2, r - rad - 2);
    const X = back ? (v) => F(l + r - v) : F, k = back ? 0 : 1, m = back ? l + r - x : x, a = min(58, r - rad - m), c = min(58, m - l - rad), y = F(t + dip), A = `A${F(rad)} ${F(rad)} 0 0 ${k} `;
    return `M${X(m)} ${y}C${X(m + a * .42)} ${y} ${X(m + a * .5)} ${F(t)} ${X(m + a)} ${F(t)}L${X(r - rad)} ${F(t)}${A}${X(r)} ${F(t + rad)}L${X(r)} ${F(b - rad)}${A}${X(r - rad)} ${F(b)}L${X(l + rad)} ${F(b)}${A}${X(l)} ${F(b - rad)}L${X(l)} ${F(t + rad)}${A}${X(l + rad)} ${F(t)}L${X(m - c)} ${F(t)}C${X(m - c * .5)} ${F(t)} ${X(m - c * .42)} ${y} ${X(m)} ${y}Z`;
  }
  const grow = ({ l, t, r, b }, by) => ({ l: l - by, t: t - by, r: r + by, b: b + by });
  const UP = 700;        // the cloth reaches this far above the page, for browsers that let it be pulled down
  function draw(now) {
    const { rect: q, band, ball: b, dip, sewn, small } = T, x = b.fly ? (T.dipX ?? b.x) : (T.dipX = b.x), sum = `${F(q.l)} ${F(q.t)} ${F(q.r)} ${F(q.b)} ${F(dip)} ${F(sewn)} ${F(x)} ${T.height}`;
    if (sum !== T.drawn) {
      T.drawn = sum; const e = grow(q, band * .4), P = (h, v) => `${F(h)}px ${F(v + UP)}px`;
      T.veil.style.clipPath = `polygon(evenodd, 0 0, 100% 0, 100% 100%, 0 100%, 0 0, ${P(e.l, e.t)}, ${P(e.r, e.t)}, ${P(e.r, e.b)}, ${P(e.l, e.b)}, ${P(e.l, e.t)})`;
      const inner = small ? 5 : 7; T.hem.setAttribute('d', outline(grow(q, band), inner + band, x, dip) + outline(q, inner, x, dip)); const under = outline({ ...q, t: q.t + 1, b: q.b + 2 }, inner, x, dip); T.casts.forEach((c) => c.setAttribute('d', under));
      /* The stitches run off to both sides from the foot of the compress and meet on the far side. */
      const mid = grow(q, band / 2), rad = inner + band / 2, w = mid.r - mid.l, h = mid.b - mid.t, total = T.round = 2 * (w + h) - (8 - 2 * PI) * min(rad, w / 2, h / 2), half = total / 2, n = max(2, round(half / (small ? 14 : 17))), P2 = half / n, d = P2 * .58, gap = P2 - d, end = half * sewn;
      T.ways.forEach((pair, i) => {
        let dashes; if (sewn >= 1) dashes = i ? null : `${F(d)} ${F(gap)}`;
        else if (sewn > .002) { dashes = ''; for (let k = 0; k < n; k++) { const s = k * P2 + gap / 2; if (s >= end) break; dashes += `${F(min(d, end - s) || .01)} ${F(gap)} `; } dashes = dashes && dashes.replace(/[\d.]+ $/, '99999'); }
        pair.forEach((path) => { path.style.display = dashes ? '' : 'none'; if (!dashes) return; path.setAttribute('d', outline(mid, rad, x, dip, i)); path.setAttribute('pathLength', F(total)); path.setAttribute('stroke-dasharray', dashes); path.setAttribute('stroke-dashoffset', F(-gap / 2)); });
      });
    }
    const line = b.thread, trail = line.length > 1 ? `M${line.map(([h, v, at]) => `${F(h)} ${F(v + 230 * ((now - at) / 1000) ** 2)}`).join('L')}` : '';
    T.trail.forEach((p) => { p.style.display = trail ? '' : 'none'; if (trail) p.setAttribute('d', trail); });
    const pull = min(.09, abs(b.speed || 0) / 15000), sx = (1 + b.s * .62 - pull * .55) * b.size, sy = (1 - b.s + pull) * b.size, look = `translate3d(${F(b.x - T.wide / 2)}px, ${F(b.y - b.h - T.tall + (b.fly ? 0 : dip))}px, 0) rotate(${F(b.r)}deg) scale(${sx.toFixed(4)}, ${sy.toFixed(4)})`;
    if (look !== T.look) { T.look = look; T.pic.style.transform = look; } if (b.light !== T.light) { T.light = b.light; T.pic.style.opacity = b.light; }
  }

  function frame(now) {
    if (!T) return; T.raf = requestAnimationFrame(frame);
    const dt = clamp(now - T.last, 0, 40) / 1000; T.last = now;
    if (!T.over) {
      if (popup()) { leave('popup'); return; }
      const p = find(T.key);
      if (!p) { if (++T.lost > 3) { const rest = there(); if (rest.length) go((rest.find((s) => STEPS.indexOf(s) > STEPS.findIndex((x) => x.key === T.key)) || rest[0]).key); else leave('gone'); } return; }
      T.lost = 0;
      // The window, the language or the place itself has another size now.
      const sum = [html.clientWidth, innerHeight, Site.lang, round(p.r - p.l), round(p.b - p.t), html.offsetHeight].join(); if (T.seen && sum !== T.seen) { const [w, h, l] = T.seen.split(','), turn = w !== `${html.clientWidth}` || l !== Site.lang || abs(h - innerHeight) > 120; if (turn) sizes(); layout(now, turn ? 'turn' : 'grown'); } T.seen = sum;
    }
    if (T.scroll) { const s = T.scroll, k = part(now - s.t, s.long); jump(s.from + (s.to - s.from) * soft(k)); if (k >= 1) T.scroll = null; }
    if (!T.over) { const p = find(T.key); if (p) T.goal = pageBox(p); }
    const k = Site.calm ? 1 : part((now - T.moved) / 1000, T.long), e = soft(k), a = T.was, g = T.goal; T.rect = k < 1 && !T.over ? { l: a.l + (g.l - a.l) * e, t: a.t + (g.t - a.t) * e, r: a.r + (g.r - a.r) * e, b: a.b + (g.b - a.b) * e } : T.over ? T.rect : g;
    if (Site.calm) { const s = spot(); if (!T.over) Object.assign(T.ball, { x: s.x, y: s.y, fly: null, h: 0, thread: [], size: 1, light: 1 }); T.dip = 2; } else move(now, dt);
    draw(now);
    if (T.slide) { const s = T.slide, q = part(now - s.t, s.long), r = T.card.getBoundingClientRect(), rest = 1 - soft(q); T.label.style.transform = q < 1 ? `translate(${F((s.x - r.left) * rest)}px, ${F((s.y - r.top) * rest)}px)` : ''; if (q >= 1) T.slide = null; }
    else if (T.label.style.transform) T.label.style.transform = '';
    if (!T.over) keyboard();
  }
  /* The keyboard of a phone lies over the page without making it smaller. The label moves up onto it and keeps only its buttons while somebody types. */
  function keyboard() {
    const v = window.visualViewport; if (!v || !T.docked) { if (T.typing) { T.typing = false; T.card.classList.remove('is-typing'); } return; }
    const hidden = abs(v.scale - 1) < .05 ? round(innerHeight - v.offsetTop - v.height) : 0, typing = hidden > 120 && !!document.activeElement?.matches('textarea, input:not([type="radio"], [type="checkbox"])');
    if (typing === T.typing && hidden === T.hidden) return;
    T.hidden = hidden; if (typing !== T.typing) { T.typing = typing; T.card.classList.toggle('is-typing', typing); } T.card.style.bottom = typing ? `${hidden + 8}px` : T.lift ? `${T.lift}px` : ''; if (typing && T.root.contains(document.activeElement) === false) clear(document.activeElement);
  }
  Site.onLang(() => { if (T && !T.over) T.seen = T.drawn = 'new words'; });        // laid out again in the next frame, when js/app.js has put the page back where it was

  /* ================================================================ when it starts */
  document.addEventListener('click', (e) => { const b = e.target.closest?.('[data-tour-start]'); if (b) start(b); });

  /* By itself on the first visit: when the times are there, the page has arrived and stands still, and nobody has begun to choose yet. */
  let soon = 0, still = ''; const early = new AbortController();
  const wait = (ms) => { clearTimeout(soon); soon = setTimeout(greet, ms); };
  function greet() {
    if (T || known() || early.signal.aborted || Bookings?.state !== 'live') return;
    if (document.hidden || document.readyState !== 'complete' || popup() || Book.arriving) { wait(700); return; }
    const p = there()[0] && find(there()[0].key); let light = 1; for (let n = p?.el; n; n = n.parentElement) light *= getComputedStyle(n).opacity;
    const now = p && light > .98 ? `${round(p.t + scrollY)} ${round(p.b - p.t)}` : ''; if (!now || now !== still) { still = now; wait(280); return; }
    start(null);
  }
  if (!known() && Bookings) {
    const deaf = Bookings.on((what) => { if (what === 'state' && Bookings.state === 'live') wait(1300); });
    early.signal.addEventListener('abort', () => { deaf(); clearTimeout(soon); });
    ['pointerdown', 'keydown'].forEach((type) => document.addEventListener(type, (e) => { if (e.target.closest?.('[data-tour]')) early.abort(); }, { capture: true, passive: true, signal: early.signal }));
    if (Bookings.state === 'live') wait(1300);
  }

  Book.on((what) => { if (what === 'booked') { remember(); early.abort(); } });        // whoever has booked knows how it works

  window.Tour = { start: () => start(null), stop: quit, get on() { return !!T && !T.over; } };
})();
