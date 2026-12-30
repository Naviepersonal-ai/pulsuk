/*
  The booking page: the wish (which massage, how long, how many people), the calendar, the times of one day, the label with the
  name, and what happens after "Book". The rules are in js/times.js, the talking to the server is in js/bookings.js.
  Other scripts use it through window.Book:
    Book.wish                 { kind, minutes, people, day, start }. start is null until a time is chosen
    Book.choose({ … })        changes some of it, as if the visitor had clicked there
    Book.arriving             true until everything has come to its place
    Book.on(fn)               fn('wish') after a change, fn('booked', booking), fn('cancelled', booking), fn('trouble') when it could not be booked
    Book.colour(day)          { dye, deep, ink, glow } of that day of the week
    Book.words                sentences about days and times: date(day), short(day), time(start), span(start, minutes), at(day). Each is { th, en }

  The first half is what the page does, the second half ("on the shelf") is what moves: the seven compresses that head the seven
  columns of the calendar, the light, the patches of cloth under what is chosen, the thread that sews a time shut, and the label on its cord.
*/
(() => {
  const root = document.querySelector('.book'), { Site, Times, Bookings, gsap } = window;
  if (!root || !Site) return;
  const html = document.documentElement, $ = (s, from = root) => from.querySelector(s), $$ = (s, from = root) => [...from.querySelectorAll(s)];
  const both = (pair) => `<span class="th" lang="th">${pair.th}</span><span class="en" lang="en">${pair.en}</span>`;
  const put = (el, pair) => { el.innerHTML = both(pair); Site.thaiLines(el); };        // only for our own words, never for what a visitor wrote
  const make = (tag, name, words) => { const el = document.createElement(tag); if (name) el.className = name; if (tag === 'button') el.type = 'button'; if (words) put(el, words); return el; };
  const { RULES, clock } = Times, form = $('.book-form'), field = (name) => form.elements[name];

  /* ================================================================ days and words */
  const COLOURS = [        // Sunday to Saturday, the same as in the section of the seven day colours
    { dye: '#c8202a', deep: '#8a0f18', ink: '#ffffff', glow: '#ff766d' }, { dye: '#f5c62f', deep: '#b87d0c', ink: '#2a0e26', glow: '#ffd63f' }, { dye: '#f08ab8', deep: '#b24482', ink: '#2a0e26', glow: '#f79ac3' }, { dye: '#157245', deep: '#0d4f2e', ink: '#ffffff', glow: '#4fd08a' },
    { dye: '#f2801f', deep: '#a94309', ink: '#2a0e26', glow: '#ff9f45' }, { dye: '#62b2e6', deep: '#226ca4', ink: '#2a0e26', glow: '#7cc8f5' }, { dye: '#5c2e90', deep: '#3a1a61', ink: '#ffffff', glow: '#b894f2' },
  ];
  const colour = (day) => COLOURS[Times.weekday(day)];
  const LOCALE = { th: 'th-TH-u-ca-buddhist', en: 'en-GB' }, formats = {};
  const write = (lang, day, options) => (formats[lang + JSON.stringify(options)] ||= new Intl.DateTimeFormat(LOCALE[lang], { timeZone: 'UTC', ...options })).format(new Date(day));
  const parts = (lang, day) => ({ weekday: write(lang, day, { weekday: 'long' }), date: +day.slice(8), month: write(lang, day, { month: 'long' }) });
  const words = {
    date(day) { const t = parts('th', day), e = parts('en', day); return { th: `${t.weekday}ที่ ${t.date}\u00a0${t.month}`, en: `${e.weekday} ${e.date}\u00a0${e.month}` }; },
    short(day) { return { th: `${write('th', day, { weekday: 'short' })} ${+day.slice(8)} ${write('th', day, { month: 'short' })}`, en: `${write('en', day, { weekday: 'short' })} ${+day.slice(8)} ${write('en', day, { month: 'short' })}` }; },
    month(day) { return { th: write('th', day, { month: 'long' }) + ' ' + (+day.slice(0, 4) + 543), en: write('en', day, { month: 'long', year: 'numeric' }) }; },
    time: (start) => ({ th: clock(start), en: clock(start) }),
    span: (start, minutes) => ({ th: `${clock(start)}–${clock(start + minutes)}`, en: `${clock(start)} to ${clock(start + minutes)}` }),
    at: (day) => (Times.place(day) === 'market' ? { th: 'ที่ร้านในตลาดน้ำบางน้ำผึ้ง', en: 'at our stall in the floating market' } : { th: 'ที่บ้านลูกประคบ', en: 'at the compress house' }),
  };
  const KINDS = { compress: { th: 'นวดประคบ', en: 'Compress massage' }, toksen: { th: 'นวดตอกเส้น', en: 'Tok sen' }, foot: { th: 'นวดฝ่าเท้า', en: 'Foot massage' }, body: { th: 'นวดตัว', en: 'Body massage' } };
  const what = ({ kind, minutes, people }) => { const k = KINDS[kind] || { th: 'นวด', en: 'Massage' }; return { th: `${k.th} ${minutes}\u00a0นาที ${people}\u00a0คน`, en: `${k.en}, ${minutes}\u00a0minutes, ${people}\u00a0${people > 1 ? 'people' : 'person'}` }; };
  $$('[name="minutes"]', form).forEach((box) => { const baht = RULES.prices[box.value]; put($('small', box.parentElement), { th: `${baht} บาท`, en: `${baht} baht` }); });        // so the prices only stand in js/times.js

  /* ================================================================ the wish */
  const wish = { kind: 'compress', minutes: 60, people: 1, day: null, start: null };
  const listeners = new Set(), tell = (...news) => listeners.forEach((fn) => fn(...news));
  const now = () => Bookings.now(), state = (day, start) => Times.state(day, start, wish.minutes, Bookings.taken(day), now()), free = (day) => Times.free(day, wish.minutes, Bookings.taken(day), now());
  /* The group is away on that day: whatever could still be booked lies in hours it has closed. */
  const away = (day) => { const left = Times.starts(day, wish.minutes).map((t) => state(day, t)).filter((s) => s !== 'past'); return left.length > 0 && left.every((s) => s === 'closed'); };
  /* Nothing is booked there, it is only too late: every time of that day is past. */
  const tooLate = (day) => Times.starts(day, wish.minutes).every((t) => state(day, t) === 'past');
  let view = null;        // the month in the calendar, as its first day
  let live = false;        // true once the server has answered for the first time
  let guess = true;        // until then the first possible day is shown. If it turns out to be full, the page goes on to the next one

  function firstFree() { const t = now(); for (let d = t.day; d <= Times.last(t); d = Times.later(d, 1)) if (free(d).length) return d; return t.day; }
  function choose(more) {
    const before = { ...wish }; Object.assign(wish, more); if (more.day) guess = false;
    if (wish.day && wish.day !== before.day && !('start' in more)) wish.start = null;
    if (wish.start !== null && !free(wish.day).includes(wish.start)) wish.start = null;        // also when it would now go on after closing time
    ['kind', 'minutes', 'people'].forEach((k) => { const box = form.querySelector(`[name="${k}"][value="${wish[k]}"]`); if (box) box.checked = true; });
    const day = wish.day !== before.day, other = day || wish.minutes !== before.minutes;
    if (!$(`[data-day="${wish.day}"]`, grid)) turnTo(monthOf(wish.day)); else if (other) freshDays();
    if (day) dress(before.day);
    if (other) layTimes(before.day); else markTimes();
    under(); sum(); if (['kind', 'minutes', 'people', 'day', 'start'].some((k) => wish[k] !== before[k])) label.tug(wish.start !== before.start && wish.start !== null ? 1 : .55);
    tell('wish');
  }

  /* ================================================================ the calendar */
  const grid = $('.book-days'), page = $('.book-page'), turns = $$('[data-month]');
  function turnTo(next) { const way = view ? Math.sign(next.localeCompare(view)) : 0; if (way) leaf(way); view = next; layMonth(); if (way) unfold(way); }
  /* The weeks begin on Sunday. Those that are over are left out, so that somebody who comes on the 29th does not see four grey rows first.
     A day at the end of a month is shown with the next month, if it already stands in the first week of that one. */
  const week = (day) => Times.later(day, -Times.weekday(day)), monthOf = (day) => { const next = Times.later(day.slice(0, 8) + '01', 32).slice(0, 8) + '01'; return week(next) <= day ? next : day.slice(0, 8) + '01'; };
  function layMonth() {
    const t = now(); if (view < monthOf(t.day)) view = monthOf(t.day);
    const month = view.slice(0, 7), from = week(t.day), first = week(view) > from ? week(view) : from;
    put($('#book-month'), words.month(view));
    turns[0].disabled = first === from; turns[1].disabled = month >= Times.last(t).slice(0, 7);
    grid.textContent = '';
    // Always six weeks, so the page keeps its size.
    for (let k = 0; k < 6; k++) {
      const d = Times.later(first, k * 7), row = document.createElement('div'); row.className = 'book-row'; row.setAttribute('role', 'row');
      for (let i = 0; i < 7; i++) {
        const day = Times.later(d, i), other = day.slice(0, 7) !== month, cell = document.createElement(other && day > Times.last(t) ? 'span' : 'button'); cell.setAttribute('role', 'gridcell');
        if (cell.tagName === 'BUTTON') { cell.type = 'button'; cell.className = 'book-day'; cell.dataset.day = day; cell.tabIndex = -1; cell.innerHTML = `<span class="book-date numeral">${+day.slice(8)}${day.endsWith('-01') && day > first ? ` <small>${both({ th: write('th', day, { month: 'short' }), en: write('en', day, { month: 'short' }) })}</small>` : ''}</span><span class="book-fill" aria-hidden="true">${'<i></i>'.repeat(8)}</span>`; }
        row.append(cell);
      }
      grid.append(row);
    }
    freshDays();
  }
  /* The eight little marks under a date are the eight hours of that day. A mark is sewn when most of its hour is taken. */
  const days = () => $$('.book-day', grid);
  function freshDays() {
    const t = now(), end = Times.last(t), asleep = !live && Bookings.state !== 'waiting';
    days().forEach((cell) => {
      const { day } = cell.dataset, { from, to } = Times.open(day), taken = Bookings.taken(day), out = day < t.day || day > end, count = out || asleep ? 0 : free(day).length;
      if (day === t.day) cell.setAttribute('aria-current', 'date'); else cell.removeAttribute('aria-current');
      cell.setAttribute('aria-disabled', !count); cell.setAttribute('aria-selected', day === wish.day); cell.dataset.free = count;
      cell.classList.toggle('is-out', out); cell.classList.toggle('is-full', !out && !count);
      $$('i', cell).forEach((mark, i) => { const a = from + (to - from) / 8 * i, b = from + (to - from) / 8 * (i + 1); mark.classList.toggle('is-on', !out && taken.reduce((sum, [x, y]) => sum + Math.max(0, Math.min(b, y) - Math.max(a, x)), 0) >= (b - a) / 2); });
      const date = words.date(day), at = words.at(day);
      cell.dataset.labelTh = `${date.th} ${at.th} ${out || asleep ? 'จองไม่ได้' : count ? `ว่าง ${count} เวลา` : tooLate(day) ? 'จองไม่ทันแล้ว' : away(day) ? 'เราปิด' : 'เต็มแล้ว'}`; cell.dataset.labelEn = `${date.en}, ${at.en}, ${out || asleep ? 'cannot be booked' : count ? `${count} ${count === 1 ? 'time' : 'times'} free` : tooLate(day) ? 'too late to book' : away(day) ? 'we’re closed' : 'fully booked'}`;
      cell.setAttribute('aria-label', Site.lang === 'th' ? cell.dataset.labelTh : cell.dataset.labelEn);
    });
    const one = $('.book-day[aria-selected="true"]', grid) || $('.book-day[aria-disabled="false"]', grid) || $('.book-day', grid); days().forEach((c) => { c.tabIndex = c === one ? 0 : -1; });
  }
  grid.addEventListener('click', (e) => { const cell = e.target.closest('.book-day'); if (cell && cell.getAttribute('aria-disabled') !== 'true') choose({ day: cell.dataset.day }); });
  /* Arrow keys walk through the days, also into the next month. */
  grid.addEventListener('keydown', (e) => {
    const cell = e.target.closest('.book-day'); if (!cell) return;
    const { day } = cell.dataset, w = Times.weekday(day), t = now(), step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7, Home: -w, End: 6 - w, PageUp: -28, PageDown: 28 }[e.key]; if (step === undefined) return;
    e.preventDefault(); let to = Times.later(day, step); if (to < t.day) to = t.day; if (to > Times.last(t)) to = Times.last(t);
    if (!$(`[data-day="${to}"]`, grid)) { turnTo(monthOf(to)); under(); }
    const next = $(`[data-day="${to}"]`, grid); days().forEach((c) => { c.tabIndex = c === next ? 0 : -1; }); next.focus();
  });
  function turn(by) { const d = new Date(view); d.setUTCMonth(d.getUTCMonth() + by); turnTo(d.toISOString().slice(0, 10)); under(); }
  turns.forEach((b) => b.addEventListener('click', () => turn(+b.dataset.month)));

  /* ================================================================ the times of the chosen day */
  const starts = $('.book-starts');
  function layTimes(before) {
    const { day } = wish, { from, to } = Times.open(day), at = words.at(day), t = parts('th', day), e = parts('en', day);
    $('.book-times legend').innerHTML = `<span class="book-weekday">${both({ th: t.weekday, en: e.weekday })}</span> <span class="book-when">${both({ th: `${t.date} ${t.month}`, en: `${e.date} ${e.month}` })}</span>`;
    put($('.book-place'), { th: `${at.th} ${clock(from)}–${clock(to)}`, en: `${at.en[0].toUpperCase()}${at.en.slice(1)}, ${clock(from)} to ${clock(to)}` });
    const list = Times.starts(day, wish.minutes).filter((s) => state(day, s) !== 'past'), part = (name, some) => (some.length ? `<div class="book-part"><h3>${both(name)}</h3><div class="book-list">${some.map((s) => `<label class="book-start" data-start="${s}" style="--i: ${list.indexOf(s)}"><input type="radio" name="start" value="${s}" autocomplete="off"><span class="book-clock numeral">${clock(s)}</span><span class="sr"></span></label>`).join('')}</div></div>` : '');
    starts.innerHTML = part({ th: 'ช่วงเช้า', en: 'Morning' }, list.filter((s) => s < 720)) + part({ th: 'ช่วงบ่าย', en: 'Afternoon' }, list.filter((s) => s >= 720)); Site.thaiLines(starts);
    starts.classList.toggle('is-new', before !== day); patches.time.lift(); markTimes();
  }
  /* seen: somebody booked or cancelled while the page is open. Then the thread is sewn before one's eyes. */
  function markTimes(seen) {
    let any = false; const shut = [];
    $$('.book-start', starts).forEach((spot) => {
      const t = +spot.dataset.start, s = state(wish.day, t), box = $('input', spot), was = spot.dataset.state; any ||= s === 'free';
      box.disabled = s !== 'free' || !live; box.checked = t === wish.start; if (was === s) return;
      if (seen && was === 'free' && s === 'taken') shut.push(spot);
      spot.dataset.state = s; spot.hidden = s === 'past';
      put($('.sr', spot), s === 'taken' ? { th: 'จองแล้ว', en: 'booked' } : s === 'closed' ? { th: 'ปิด', en: 'closed' } : { th: '', en: '' });
    });
    if (shut.length) sewShut(shut);
    $$('.book-part', starts).forEach((p) => { p.hidden = !$('.book-start:not([hidden])', p); });
    const none = $('.book-none'), closed = !any && away(wish.day), near = (day) => Times.next({ day, start: wish.start ?? 600, minutes: wish.minutes }, Bookings.days, now()), next = any ? null : near(wish.day) || near(now().day), told = any ? '' : next ? `${next.day} ${next.start} ${wish.minutes} ${closed}` : 'full';
    if (none.dataset.told === told) return; none.dataset.told = told; none.hidden = any; none.textContent = '';
    if (!any) { put(none, next ? { th: `${closed ? 'วันนั้นเราปิด' : `วันนั้นไม่เหลือช่วงว่าง ${wish.minutes}\u00a0นาทีแล้ว`} ${words.date(next.day).th} ${clock(next.start)} ยังว่าง`, en: `${closed ? 'We’re closed on this day.' : `There’s no free ${wish.minutes}\u00a0minutes on this day.`} ${words.date(next.day).en} at ${clock(next.start)} is still free.` } : { th: 'ตอนนี้เต็มทุกวันแล้ว โทรถามเราได้นะ', en: 'Every day is full at the moment. Please call us.' }); if (next) { const b = make('button', 'link', { th: 'ไปวันนั้น', en: 'Go to that day' }); b.addEventListener('click', () => { choose(next); Site.giveFocus($('.book-start input:checked', starts)); }); none.append(' ', b); } }
  }
  starts.addEventListener('change', (e) => { if (e.target.name === 'start') choose({ start: +e.target.value }); });
  form.addEventListener('change', (e) => { const { name, value } = e.target; if (name === 'kind') choose({ kind: value }); if (name === 'minutes' || name === 'people') choose({ [name]: +value }); });

  /* ================================================================ the label */
  const send = $('.book-send'), trouble = $('.book-trouble'), lines = {}; let busy = false;
  /* Only the lines that changed are written again, so a screen reader reads only those and only those move. */
  function sum() {
    const { minutes, people, day, start } = wish, box = $('.book-sum'), list = { day: day && words.date(day), time: start === null ? null : words.span(start, minutes), at: day && words.at(day), what: what(wish) };
    Object.entries(list).forEach(([name, pair]) => {
      const line = lines[name] ||= box.appendChild(make('span', `book-sum-${name}`)), text = pair ? pair.en + pair.th : ''; if (line.dataset.text === text) return;
      const fresh = line.dataset.text !== undefined; line.dataset.text = text; if (pair) put(line, pair); else line.textContent = ''; if (fresh && pair) rise(line);
    });
    put($('.book-price'), { th: `${RULES.prices[minutes]} บาท${people > 1 ? 'ต่อคน' : ''}`, en: `${RULES.prices[minutes]} baht${people > 1 ? ' each' : ''}` });
    put($('.book-send-words'), busy ? { th: 'กำลังจอง…', en: 'Booking…' } : start === null ? { th: 'เลือกเวลาก่อน', en: 'Choose a time first' } : { th: `จอง ${clock(start)}`, en: `Book ${clock(start)}` });
    send.classList.toggle('is-waiting', start === null); send.setAttribute('aria-busy', busy);
    if (day && start !== null) put($('.book-bar-what'), { th: `${words.short(day).th} ${clock(start)}`, en: `${words.short(day).en}, ${clock(start)}` });
    root.classList.toggle('has-time', start !== null);
  }
  const RIGHT = { name: Times.isName, contact: Times.isContact };
  function flag(name, wrong) {
    const box = field(name), why = $(`#book-${name}-why`), note = $(`#book-${name}-wrong`); note.hidden = !wrong; if (why) why.hidden = wrong;
    if (wrong) box.setAttribute('aria-invalid', 'true'); else box.removeAttribute('aria-invalid');
    const told = wrong ? note : why; if (told) box.setAttribute('aria-describedby', told.id); else box.removeAttribute('aria-describedby');
  }
  function good(name) { const yes = RIGHT[name](field(name).value); flag(name, !yes); return yes; }
  ['name', 'contact'].forEach((n) => { field(n).addEventListener('input', () => { if (field(n).getAttribute('aria-invalid') === 'true') good(n); }); field(n).addEventListener('blur', () => { if (field(n).value.trim()) good(n); }); });
  const grow = () => { const box = field('note'); box.style.height = ''; if (box.scrollHeight > box.clientHeight + 2) box.style.height = `${Math.min(box.scrollHeight, 132)}px`; };
  field('note').addEventListener('input', grow);
  // On a phone "next" on the keyboard goes on to the next line of the label instead of sending it.
  field('name').addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.isComposing && !field('contact').value.trim()) { e.preventDefault(); if (good('name')) field('contact').focus(); } });

  const PHONE = '<span class="nb">084 009 2266</span>', TROUBLE = {
    offline: { th: `เว็บยังไม่ตอบ กดอีกครั้งได้เลย จะไม่จองซ้ำ หรือโทร ${PHONE}`, en: `We got no answer. Press again, it won’t be booked twice. Or call ${PHONE}.` }, often: { th: `มีการจองจากที่นี่หลายครั้งแล้ว โทรหาเราได้ที่ ${PHONE}`, en: `There have been many bookings from here already. Please call ${PHONE}.` },
    cancel: { th: `เว็บยังไม่ตอบ ลองกดอีกครั้ง หรือโทร ${PHONE}`, en: `We got no answer. Please try again, or call ${PHONE}.` },
    past: { th: 'เวลานี้จองไม่ทันแล้ว เลือกเวลาอื่นหรือโทรหาเรา', en: 'It’s too late to book this time. Choose another one, or call us.' }, other: { th: `จองไม่สำเร็จ ลองเลือกเวลาอีกครั้ง หรือโทร ${PHONE}`, en: `That didn’t work. Choose a time again, or call ${PHONE}.` },
  };
  /* While the booking is on its way nothing it depends on can be changed. */
  function lock(on) { busy = on; root.classList.toggle('is-busy', on); $$('.book-wish, .book-calendar, .book-times').forEach((el) => { el.inert = on; }); ['name', 'contact', 'note'].forEach((n) => { field(n).readOnly = on; }); sum(); }
  async function book() {
    if (busy) return;
    if (wish.start === null) { const box = $('input[name="start"]:not(:disabled)'); if (box) { box.focus({ preventScroll: true }); box.closest('.book-times').scrollIntoView({ block: 'nearest', behavior: Site.calm ? 'auto' : 'smooth' }); beckon(); } return; }
    const wrong = ['name', 'contact'].filter((n) => !good(n)); if (wrong.length) { field(wrong[0]).focus(); label.tug(-.5); return; }
    trouble.textContent = ''; lock(true);
    const { kind, minutes, people, day, start } = wish, answer = await Bookings.book({ kind, minutes, people, day, start, name: field('name').value, contact: field('contact').value, note: field('note').value, lang: Site.lang });
    if (answer.booking) { const from = label.where(); await leave(); done(answer.booking, from); lock(false); return; }
    lock(false);
    label.tug(-.6);
    if (answer.problem === 'taken' || answer.problem === 'closed') { clash({ ...answer, wish: { day, start, minutes }, sent: true }); return; }
    if (answer.problem === 'name' || answer.problem === 'contact') { flag(answer.problem, true); field(answer.problem).focus(); return; }
    put(trouble, TROUBLE[answer.problem] || TROUBLE.other); tell('trouble');
  }
  form.addEventListener('submit', (e) => { e.preventDefault(); book(); });

  /* Somebody else was faster. js/book-taken.js shows the pop-up and answers with the time that was accepted, or null. */
  let asking = false;
  async function clash(news) {
    if (asking) return; asking = true;
    let yes = null; try { yes = window.Taken ? await window.Taken.open(news) : news.next && confirm(`${clock(news.wish.start)} → ${news.next.day} ${clock(news.next.start)}?`) ? news.next : null; } catch (e) { console.error(e); }
    asking = false; choose(yes ? { day: yes.day, start: yes.start } : { start: null });
    if (yes && news.sent) book();
  }

  /* ================================================================ booked */
  const box = $('.book-done'), acts = $('.book-done-acts'); let sewing = null, grains = null, shown = null;        // shown: { code, day } of the booking on the finished label, or null
  /* from: where the label hung when the booking was made. Without it an earlier booking is only being looked at. */
  function done(b, from) {
    const fresh = !!from, { th, en } = { th: parts('th', b.day), en: parts('en', b.day) }, day = words.date(b.day), at = words.at(b.day), s = words.span(b.start, b.minutes), c = colour(b.day);
    if (fresh) wish.start = null;        // from here on this time is taken, by ourselves
    trouble.textContent = ''; form.hidden = true; box.hidden = false; root.classList.add('is-done'); paint(c);
    put($('h2', box), { th: `แล้วเจอกัน${th.weekday}`, en: `See you <span class="book-keep">on ${en.weekday}</span>` });
    $('.book-done-facts').innerHTML = [[{ th: 'วันเวลา', en: 'When' }, { th: `${day.th}<br>${s.th}`, en: `${day.en}<br>${s.en}` }], [{ th: 'ที่ไหน', en: 'Where' }, { th: at.th, en: at.en[0].toUpperCase() + at.en.slice(1) }], [{ th: 'นวด', en: 'Massage' }, what(b)], [{ th: 'รหัสจอง', en: 'Booking code' }, { th: b.code, en: b.code }]].map(([k, v]) => `<div><dt>${both(k)}</dt><dd>${both(v)}</dd></div>`).join('');
    actions(b); Site.thaiLines(box); ticket.dress(b.day); ticket.fit();
    const name = $('.book-done-name'), mark = shown = { code: b.code, day: b.day }, sew = () => { sewing = window.Sew.name(name, b.name, { colour: c.dye, deep: c.deep }); }; name.textContent = ''; name.classList.toggle('is-plain', !window.Sew); name.classList.toggle('is-long', [...b.name].length > 16); if (!window.Sew) name.textContent = b.name;
    scrollTo(0, 0); box.focus({ preventScroll: true }); if (fresh) tell('booked', b);
    if (!fresh && window.Sew) { sew(); sewing.finish?.(); }        // only looked at again: it has been sewn long ago
    // The name is sewn once the label hangs still, then a few grains fall.
    arriveDone(from).then(async () => {
      if (!fresh || shown !== mark || !window.Sew) return;
      sew(); await sewing.done; if (shown === mark && !Site.calm) grains = window.Sew.grains?.($('.book-label', box), { floor: 11 });        // they come to lie on the hem
    });
  }
  function actions(b) {
    acts.innerHTML = `<a class="button" href="${Bookings.diary(b)}">${both({ th: 'ใส่ในปฏิทิน', en: 'Add to my calendar' })}</a> <a class="link" href="index.html#visit">${both({ th: 'ดูทางไป', en: 'How to get there' })}</a><i></i> <button class="link" type="button" data-more>${both({ th: 'จองอีกเวลา', en: 'Book another time' })}</button> <button class="link" type="button" data-cancel>${both({ th: 'ยกเลิกการจอง', en: 'Cancel this booking' })}</button>`; Site.thaiLines(acts);
    $('[data-more]', acts).onclick = () => back();
    $('[data-cancel]', acts).onclick = () => sure(b);
  }
  /* A booking is only cancelled after a second question. */
  function sure(b) {
    acts.innerHTML = `<p class="book-sure" id="book-sure">${both({ th: 'ยกเลิกการจองนี้ใช่ไหม', en: 'Cancel this booking?' })}</p><button class="button light" type="button" data-yes>${both({ th: 'ใช่ ยกเลิกเลย', en: 'Yes, cancel it' })}</button> <button class="link" type="button" data-no>${both({ th: 'ไม่ เก็บไว้', en: 'No, keep it' })}</button><p class="book-sorry small" role="alert"></p>`; Site.thaiLines(acts); rise(acts);
    const yes = $('[data-yes]', acts), no = $('[data-no]', acts); [yes, no].forEach((el) => el.setAttribute('aria-describedby', 'book-sure')); Site.giveFocus(no);
    no.onclick = () => { actions(b); rise(acts); Site.giveFocus($('[data-cancel]', acts)); };
    yes.onclick = async () => {
      if (yes.getAttribute('aria-busy') === 'true') return; yes.setAttribute('aria-busy', 'true');
      const a = await Bookings.cancel(b); yes.removeAttribute('aria-busy');
      if (a.booking || a.status === 404) { tell('cancelled', b); back(b); } else put($('.book-sorry', acts), TROUBLE.cancel);
    };
  }
  let cancelled = null;
  /* gone: the booking that has just been cancelled here. known: what is booked on this device, if the server has just said so. */
  function back(gone, known) {
    cancelled = gone || null; shown = null; grains?.stop?.(); sewing?.finish?.(); sewing = grains = null;
    box.hidden = true; form.hidden = false; root.classList.remove('is-done'); if (known) listMine(known); else showMine(); scrollTo(0, 0);
    paint(colour(wish.day)); if (!free(wish.day).length) choose({ day: firstFree() }); else choose({ start: null });
    label.fit(); shelf.settle(); patches.day.place(); arriveForm();
    const said = (gone || known) && $('.book-mine-row', mine); if (said) said.tabIndex = -1;        // it says what is cancelled, and it is in view
    Site.giveFocus(said || $('.book-day[tabindex="0"]', grid)); if (!said && document.activeElement.matches(':focus-visible')) document.activeElement.scrollIntoView({ block: 'nearest' });
  }
  /* What was booked on this device before. What the device remembers is there at once, then the server says whether it still stands.
     The group, or another tab, may cancel a booking while its finished label is on the page. Then the label must not go on saying "see you". */
  const mine = $('.book-mine'); let looks = 0;
  async function showMine() {
    const n = ++looks, on = shown; listMine(Bookings.kept()); const list = await Bookings.mine(); if (n !== looks) return;        // an older answer must not come after a newer one
    if (on && shown === on && !busy && !$('[aria-busy="true"]', acts) && !list.some((b) => b.code === on.code && !b.gone)) back(null, list); else listMine(list);
  }
  /* After "OK" the row is gone. The keyboard goes on at the next one, or at the words that stand there now. */
  const onward = () => { const lead = $('.book-lead'); lead.tabIndex = -1; Site.giveFocus($('.book-ticket', mine) || lead); };
  function listMine(list) {
    const told = JSON.stringify([list.map((b) => [b.code, b.gone]), cancelled?.code]); if (mine.dataset.told === told) return; mine.dataset.told = told;
    const tag = (b) => { const t = words.short(b.day); return { th: `${t.th} ${clock(b.start)}`, en: `${t.en}, ${clock(b.start)}` }; }, swatch = (b) => { const s = make('span', 'book-swatch'); s.style.setProperty('--dye', colour(b.day).dye); return s; };
    const row = (say, ...rest) => { const p = make('p', 'book-mine-row'); p.append(make('span', 'book-mine-say', say), ...rest.flatMap((x) => [' ', x])); return p; };
    const one = (b, act, fn) => { const el = make('button', 'book-ticket'), when = make('span', 'book-ticket-when', tag(b)), show = make('span', 'book-ticket-act', act); el.append(swatch(b), when, ' ', show); el.onclick = fn; return el; };
    const over = (b, forget) => one(b, { th: 'รับทราบ', en: 'OK' }, () => { forget(b); showMine(); onward(); }), own = { th: 'ยกเลิกการจองแล้ว', en: 'Your booking is cancelled:' };
    const standing = list.filter((b) => !b.gone), byUs = list.filter((b) => b.gone && b.gone !== 'visitor'), byThem = list.filter((b) => b.gone === 'visitor');        // byThem: cancelled here, and the answer got lost
    mine.textContent = '';
    if (cancelled) mine.append(row(own, over(cancelled, () => { cancelled = null; })));
    if (byThem.length) mine.append(row(own, ...byThem.map((b) => over(b, Bookings.forget))));
    if (byUs.length) mine.append(row({ th: 'ขอโทษนะ เราต้องยกเลิกการจองนี้', en: 'We had to cancel this booking:' }, ...byUs.map((b) => over(b, Bookings.forget))));
    if (standing.length) mine.append(row({ th: 'คุณจองไว้', en: 'You have booked' }, ...standing.map((b) => one(b, { th: 'ดู', en: 'Show' }, () => { cancelled = null; done(b); }))));
    mine.hidden = !mine.children.length; $('.book-lead').hidden = !mine.hidden;
  }

  /* ================================================================ working or not, and what others book meanwhile */
  const off = $('.book-off'); let late = 0;
  function working() {
    const { state: s } = Bookings, down = s === 'offline' || s === 'file'; root.dataset.state = s; clearTimeout(late);
    if (s === 'live' && !live) { live = true; root.classList.add('is-live'); showMine(); }        // only now the day is certain
    root.classList.toggle('is-asleep', down && !live);
    $$('[data-off]').forEach((el) => { el.hidden = el.dataset.off !== (s === 'file' ? 'file' : 'offline'); });
    // A short break in the connection is mended before anybody needs to know.
    if (!down) off.hidden = true; else if (!live) off.hidden = false; else late = setTimeout(() => { off.hidden = false; label.fit(); }, 4000);
    if (s === 'live' && guess) { guess = false; const day = firstFree(); if (day !== wish.day) choose({ day }); }
    freshDays(); markTimes(); sum(); tell('wish');
    label.fit();
  }
  $('[data-again]').addEventListener('click', () => Bookings.reload()); if (Bookings.files) $('[data-again]').remove();
  Bookings.on((news, changed) => {
    if (news === 'state') { working(); return; }
    if (news === 'mine') { showMine(); return; }
    // Its answer was lost, but the booking did arrive.
    if (news === 'found') { if (form.hidden || busy || asking) { showMine(); return; } const from = label.where(); lock(true); leave().then(() => { done(changed, from); lock(false); }); return; }
    if (shown && changed.includes(shown.day) || Bookings.kept().some((b) => changed.includes(b.day))) showMine();        // perhaps one of our own was cancelled
    freshDays(); if (guess || !changed.includes(wish.day)) return;
    const { day, start, minutes } = wish, lost = start !== null && !busy && !form.hidden && state(day, start) !== 'free';
    markTimes(!form.hidden && !busy);
    if (lost) { const taken = Bookings.taken(day), by = Times.clashes(start, minutes, taken); clash({ problem: by[0]?.[2] || 'taken', by: [Math.min(...by.map((b) => b[0])), Math.max(...by.map((b) => b[1]))], next: Times.next(wish, Bookings.days, now()), wish: { day, start, minutes }, sent: false }); }
  });
  let today = null;
  Site.everyMinute(() => { if (!live) return; const { day } = now(); if (today && day !== today) layMonth(); today = day; if (wish.day < day && !form.hidden && !busy && !asking) choose({ day: firstFree() }); freshDays(); markTimes(); if (wish.start !== null && state(wish.day, wish.start) !== 'free' && !busy && !asking) choose({ start: null }); under(); });
  Site.onLang(() => { if (!view) return; freshDays(); requestAnimationFrame(() => { label.fit(); ticket.fit(); under(true); shelf.settle(); }); });

  /* ================================================================
     ON THE SHELF: everything that moves
     Every mover is a small spring that works out its next moment and says when it has come to rest. Then nothing runs any more. */
  const movers = new Set(); let raf = 0, last = 0;
  const wake = (mover) => { movers.add(mover); if (!raf) { last = performance.now(); raf = requestAnimationFrame(run); } };
  function run(t) { const dt = Math.min(40, Math.max(0, t - last)) / 1000 / 3; last = t; movers.forEach((m) => { if (m(dt)) movers.delete(m); }); raf = movers.size ? requestAnimationFrame(run) : 0; }

  /* ---------------------------------------------------------------- colour and light */
  function paint(c) { ['dye', 'deep', 'glow'].forEach((k) => root.style.setProperty(`--${k}`, c[k])); root.style.setProperty('--dye-ink', c.ink); }
  /* While the seven are still falling onto the shelf, the light and the patches wait. Whoever already clicks need not. */
  let arriving = true;
  function settled() { if (!arriving) return; arriving = false; shelf.pick(Times.weekday(wish.day)); under(); }
  ['pointerdown', 'keydown'].forEach((type) => root.addEventListener(type, settled, { capture: true, once: true }));
  function dress() { paint(colour(wish.day)); label.dress(wish.day); if (!arriving) shelf.pick(Times.weekday(wish.day)); }
  /* A line that has just been written comes up into its place. */
  function rise(el) { if (Site.calm) el.animate([{ opacity: 0 }, { opacity: 1 }], 200); else el.animate([{ opacity: 0, transform: 'translateY(.5em)' }, { opacity: 1, transform: 'none' }], { duration: 260, easing: 'cubic-bezier(.23, 1, .32, 1)' }); }
  /* No time is chosen yet: the free ones hop once, from the first to the last. */
  function beckon() { if (!Site.calm) $$('.book-start[data-state="free"]', starts).forEach((el, i) => el.animate([{ transform: 'none' }, { transform: 'translateY(-5px)', easing: 'ease-in' }, { transform: 'none' }], { duration: 320, delay: i * 24, easing: 'cubic-bezier(.23, 1, .32, 1)' })); }

  /* ---------------------------------------------------------------- the seven compresses
     The same springs as in js/days.js, smaller and quicker: they fall onto the shelf, flatten and knock their neighbours.
     The one of the chosen day jumps up and stays in the air, with the light behind it. */
  const shelf = (() => {
    const heads = $$('.book-head'), light = $('.book-light'), GRAVITY = 3300, FLOAT = .3, ORDER = [2, 5, 0, 3, 6, 1, 4];
    const balls = heads.map((head) => { const img = $('img', head), mirror = img.cloneNode(); mirror.className = 'book-mirror'; img.after(mirror); return { head, img, mirror, y: 0, v: 0, s: 0, sv: 0, r: 0, rv: 0, wait: 0, landed: null }; });
    let tall = 100, held = -1, lit = false, x = 0, y = 0;
    const measure = () => { tall = balls[0].img.offsetHeight || tall; };
    function draw(b) {
      const pull = Math.min(.09, Math.abs(b.v) / 12000), sx = 1 + b.s * .62 - pull * .55, sy = 1 - b.s + pull;
      b.img.style.transform = `translate3d(0, ${(-b.y).toFixed(2)}px, 0) rotate(${b.r.toFixed(2)}deg) scale(${sx.toFixed(4)}, ${sy.toFixed(4)})`;
      b.mirror.style.transform = `translate3d(0, ${b.y.toFixed(2)}px, 0) rotate(${(-b.r).toFixed(2)}deg) scale(${sx.toFixed(4)}, ${(-sy).toFixed(4)})`; b.mirror.style.opacity = (.3 * Math.max(.2, 1 - b.y / tall * 2.4)).toFixed(3);
    }
    function step(b, i, dt) {
      if (b.wait > 0) { b.wait -= dt; if (b.wait > 0) return; b.head.classList.add('is-in'); }
      const k = tall / 230;
      if (i === held) b.v += ((tall * FLOAT - b.y) * 130 - b.v * 12) * dt; else b.v -= GRAVITY * dt;
      b.y += b.v * dt;
      if (b.y <= 0 && i !== held) {
        b.y = 0; const hit = -b.v;
        if (b.landed) { b.landed(); b.landed = null; }
        if (hit > 90) {
          b.sv += Math.min(8, hit * .0085); b.v = hit * .28; b.rv += (Math.random() - .5) * hit * .2;
          if (hit > 380) balls.forEach((o, j) => { if (j !== i && j !== held && o.y === 0 && o.wait <= 0) o.v += hit * .2 / (Math.abs(j - i) ** 1.4); });      // the others feel it through the shelf
        } else b.v = 0;
      } else if (i === held && b.y < 0) { b.y = 0; b.v = Math.abs(b.v) * .3; }
      b.sv += (-b.s * 430 - b.sv * 18) * dt; b.s += b.sv * dt; b.rv += (-b.r * 170 - b.rv * 12) * dt; b.r += b.rv * dt;
      return k;
    }
    const quiet = (b, i) => b.wait <= 0 && Math.abs(b.v) < 3 && Math.abs(b.s) < .002 && Math.abs(b.sv) < .03 && Math.abs(b.r) < .06 && Math.abs(b.rv) < .6 && Math.abs(b.y - (i === held ? tall * FLOAT : 0)) < .3;
    function move(dt) {
      for (let k = 0; k < 3; k++) balls.forEach((b, i) => step(b, i, dt));
      const rest = balls.every(quiet); if (rest) balls.forEach((b, i) => Object.assign(b, { y: i === held ? Math.round(tall * FLOAT) : 0, v: 0, s: 0, sv: 0, r: 0, rv: 0 }));
      balls.forEach(draw); return rest;
    }
    const toX = gsap.quickTo(light, 'x', { duration: .9, ease: 'expo.out' }), toY = gsap.quickTo(light, 'y', { duration: .9, ease: 'expo.out' });
    function shine(jump) {        // the light goes to the chosen compress. The first time it comes up where it belongs
      if (held < 0) return; const a = heads[held].getBoundingClientRect(), b = root.getBoundingClientRect(); if (!a.width) return;
      x = a.left - b.left + a.width / 2; y = a.top - b.top + tall * (.55 - FLOAT);
      if (lit && !jump && !Site.calm) { toX(x); toY(y); } else { toX(x, x); toY(y, y); gsap.set(light, { x, y }); }
      if (!lit) { lit = true; root.classList.add('is-lit'); }
    }
    const still = () => { balls.forEach((b, i) => { Object.assign(b, { y: i === held ? Math.round(tall * FLOAT) : 0, v: 0, s: 0, sv: 0, r: 0, rv: 0, wait: 0 }); b.head.classList.add('is-in'); draw(b); }); };
    const api = {
      pick(i) {
        measure(); const same = held === i; heads.forEach((h, j) => h.classList.toggle('is-on', j === i)); held = i; shine();
        if (Site.calm) { still(); return; }
        const b = balls[i], k = Math.sqrt(tall / 230); if (b.wait > 0) return;
        if (same) { b.v += 420 * k; b.sv -= 3; b.rv += 200; } else { b.sv += 5; b.v += 900 * k; b.rv += (Math.random() < .5 ? -1 : 1) * 190; } wake(move);
      },
      hop(i) { const b = balls[i]; if (Site.calm || b.wait > 0 || (b.y > 1 && i !== held)) return; b.v += 430 * Math.sqrt(tall / 230); b.rv += 90; wake(move); },
      press(i) { if (Site.calm) return; balls[i].sv += 3.2; wake(move); },
      fall(landed) {
        measure(); if (Site.calm) { still(); heads.forEach((_, i) => landed(i)); return; }
        balls.forEach((b, i) => { Object.assign(b, { y: tall * 1.6, v: -200, r: (i % 2 ? 1 : -1) * 12, wait: .03 + ORDER.indexOf(i) * .058, landed: () => landed(i) }); draw(b); }); wake(move);
      },
      settle() { const was = tall; measure(); if (held >= 0) { shine(true); if (was !== tall && !movers.has(move)) still(); } },
    };
    /* A compress can be picked too: it stands for the next free day of its column. */
    heads.forEach((head, i) => {
      head.addEventListener('pointerdown', () => api.press(i));
      head.addEventListener('click', () => { const some = days().filter((c) => c.getAttribute('aria-disabled') === 'false' && Times.weekday(c.dataset.day) === i).map((c) => c.dataset.day), next = some.find((d) => d > (wish.day || '')) || some[0]; if (next && next !== wish.day) choose({ day: next }); else api.hop(i); });
    });
    if (matchMedia('(hover: hover) and (pointer: fine)').matches) heads.forEach((head, i) => head.addEventListener('pointerenter', () => { if (i !== held) api.hop(i); }));
    return api;
  })();

  /* ---------------------------------------------------------------- patches of cloth
     One lies under the chosen day, one under the chosen time. They glide from the old place to the new one. */
  function patch(host) {
    const el = make('span', 'book-patch'); el.setAttribute('aria-hidden', 'true'); el.innerHTML = '<span><svg focusable="false"><rect width="100%" height="100%" rx="2" pathLength="100"/></svg></span>'; host.prepend(el);
    let on = null;
    const spot = (to) => ({ x: to.offsetLeft, y: to.offsetTop }), size = (to) => { el.style.width = `${to.offsetWidth}px`; el.style.height = `${to.offsetHeight}px`; };
    return {
      to(target, jump) {
        if (!target) { if (on) { on = null; gsap.to(el, { opacity: 0, duration: .12, ease: 'power2.out', overwrite: true }); } return; }
        if (target === on && !jump) return;
        const at = spot(target), seen = on; on = target; size(target);
        if (!seen) { el.firstChild.style.transition = 'none'; void el.offsetWidth; el.firstChild.style.transition = ''; }        // it comes up in its colour, it does not change into it
        if (!seen || jump || Site.calm) { gsap.set(el, { ...at, overwrite: true }); gsap.to(el, { opacity: 1, duration: jump && seen ? 0 : .16, ease: 'power2.out' }); if (!seen && !Site.calm) el.firstChild.animate([{ transform: 'scale(.9)' }, { transform: 'none' }], { duration: 240, easing: 'cubic-bezier(.23, 1, .32, 1)' }); return; }
        const way = at.x - gsap.getProperty(el, 'x'); gsap.to(el, { ...at, opacity: 1, duration: .3, ease: 'power3.inOut', overwrite: true });
        el.firstChild.animate([{ transform: 'none' }, { transform: `scale(1.07) rotate(${Math.max(-4, Math.min(4, way / 40))}deg)`, offset: .45 }, { transform: 'none' }], { duration: 340, easing: 'ease-out' });
      },
      lift() { on = null; gsap.set(el, { opacity: 0, overwrite: true }); },        // what it lay on is gone
      place() { if (on?.isConnected) { size(on); gsap.set(el, { ...spot(on), overwrite: true, opacity: 1 }); } },
    };
  }
  const patches = { day: patch(page), time: patch(starts.parentNode) };
  function under(jump) { if (arriving) return; patches.day.to(wish.day && $(`.book-day[data-day="${wish.day}"]`, grid), jump); patches.time.to(wish.start === null ? null : $(`.book-start[data-start="${wish.start}"]`, starts), jump); }

  /* The month that leaves slides away as a copy, the next one comes in from the other side. */
  function leaf(way) {
    $$('.book-page.is-old').forEach((el) => el.remove()); if (Site.calm) return;
    const old = page.cloneNode(true); old.classList.add('is-old'); old.inert = true; old.setAttribute('aria-hidden', 'true'); $$('[id]', old).forEach((el) => el.removeAttribute('id')); page.parentNode.append(old);
    old.animate([{ opacity: getComputedStyle(page).opacity, transform: 'none' }, { opacity: 0, transform: `translateX(${-way * 2.5}rem)` }], { duration: 170, easing: 'cubic-bezier(.23, 1, .32, 1)', fill: 'forwards' }).finished.then(() => old.remove(), () => {});
    patches.day.lift();
  }
  function unfold(way) {
    const title = $('#book-month'); if (Site.calm) { page.animate([{ opacity: 0 }, { opacity: 1 }], 200); return; }
    page.animate([{ opacity: 0, transform: `translateX(${way * 3.5}rem)` }, { opacity: 1, transform: 'none' }], { duration: 290, easing: 'cubic-bezier(.23, 1, .32, 1)' });
    title.animate([{ opacity: 0, transform: `translateX(${way * 1.2}rem)` }, { opacity: 1, transform: 'none' }], { duration: 290, easing: 'cubic-bezier(.23, 1, .32, 1)' });
  }
  /* On a phone the month can also be pushed aside with a finger. */
  let push = null;
  page.parentNode.addEventListener('pointerdown', (e) => { push = e.pointerType === 'mouse' ? null : { x: e.clientX, y: e.clientY }; });
  page.parentNode.addEventListener('pointerup', (e) => { if (!push) return; const x = e.clientX - push.x, y = e.clientY - push.y; push = null; if (Math.abs(x) > 56 && Math.abs(x) > Math.abs(y) * 1.8) { const b = turns[x < 0 ? 1 : 0]; if (!b.disabled) { swept = performance.now(); turn(x < 0 ? 1 : -1); } } });
  let swept = -1e3; page.parentNode.addEventListener('click', (e) => { if (performance.now() - swept < 400) { e.stopPropagation(); e.preventDefault(); } }, true);

  /* ---------------------------------------------------------------- a time is sewn shut
     Somebody else has just booked it. The needle goes from the first of these times to the last. What stays behind is
     drawn in css/book.css, so it is there with or without the needle. */
  function sewShut(spots) {
    if (Site.calm) return; const each = Math.min(620, 1500 / spots.length), wait = (i) => i * each * .92;
    // All of them first: measuring one would already close the others.
    spots.forEach((spot, i) => { spot.style.setProperty('--each', `${each}ms`); spot.style.setProperty('--wait', `${wait(i)}ms`); spot.classList.add('is-sewing'); });
    spots.forEach((spot, i) => {
      const needle = make('span', 'book-needle'), w = spot.offsetWidth, frames = [], n = 6; needle.setAttribute('aria-hidden', 'true'); spot.append(needle);
      for (let k = 0; k <= n * 2; k++) { const t = k / (n * 2); frames.push({ transform: `translate(${(-4 + (w - 4) * t).toFixed(1)}px, ${k % 2 ? 4 : -4}px) rotate(${k % 2 ? 13 : -13}deg)`, opacity: k === 0 || k === n * 2 ? 0 : 1 }); }
      needle.animate(frames, { duration: each, delay: wait(i), easing: 'linear', fill: 'both' }).finished.then(() => { needle.remove(); }, () => {});
      setTimeout(() => { spot.classList.remove('is-sewing'); needle.remove(); }, wait(i) + each + 420);
    });
  }

  /* ---------------------------------------------------------------- the label on its cord
     The cord is tied to the knot of the big compress. The cord swings from the knot, the label swings from its eyelet. */
  const cotton = (d, wide) => {        // the same twisted cotton as in the section "Visit"
    const line = document.createElementNS('http://www.w3.org/2000/svg', 'path'); line.setAttribute('d', d); const long = line.getTotalLength(), half = wide / 2, turnsOf = []; if (!long) return '';
    const at = (s) => { const p = line.getPointAtLength(Math.max(0, Math.min(long, s))), q = line.getPointAtLength(Math.max(0, Math.min(long, s + .5))), o = line.getPointAtLength(Math.max(0, Math.min(long, s - .5))), l = Math.hypot(q.x - o.x, q.y - o.y) || 1; return [p.x, p.y, -(q.y - o.y) / l, (q.x - o.x) / l]; }, f = (v) => v.toFixed(1);
    for (let s = wide * .6; s < long; s += wide * .92) { const a = at(s - wide * .5), m = at(s), b = at(s + wide * .5); turnsOf.push(`M${f(a[0] - a[2] * half)} ${f(a[1] - a[3] * half)}Q${f(m[0])} ${f(m[1])} ${f(b[0] + b[2] * half)} ${f(b[1] + b[3] * half)}`); }
    return `<path d="${d}" stroke="#4a3634" stroke-width="${wide + 1.6}"/><path d="${d}" stroke="#e0d5c8" stroke-width="${wide}"/><path d="${d}" stroke="#fffdf8" stroke-width="${wide * .6}" transform="translate(-.4 -.5)"/><path d="${turnsOf.join('')}" stroke="#7a625c" stroke-opacity=".75" stroke-width=".9" stroke-linecap="butt"/>`;
  };
  const COATS = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
  function hanging(hang) {
    const big = $('.book-big', hang), swing = $('.book-swing', hang), tag = $('.book-label', hang), edge = $('.book-edge', hang), [behind, front] = $$('.book-cord', hang), HOLE = 27;
    const m = { a: 0, av: 0, b: 0, bv: 0, y: 0, yv: 0 }; let wears = -1, drawn = '';
    function fit() {
      const w = tag.offsetWidth, h = tag.offsetHeight; if (!w) return;
      // The compress takes the room that the label leaves, so the whole label is in view on every laptop.
      const room = parseFloat(getComputedStyle(hang).getPropertyValue('--room')); if (room) { const f = getComputedStyle(form), tall = Math.min(hang.clientHeight, parseFloat(f.minHeight) - parseFloat(f.paddingBottom) - hang.offsetTop + form.offsetTop); hang.style.setProperty('--big', `${Math.floor(Math.max(104, Math.min(300, (tall - h - 1) / .9)))}px`); }
      const top = tag.offsetTop, B = big.offsetHeight, now = [w, h, top, B].join(); if (now === drawn) return; drawn = now;
      const c = parseFloat(getComputedStyle(tag).getPropertyValue('--cut')) || 32, i = 9, k = c + i * .42, x = swing.clientWidth / 2, y0 = big.offsetTop + B * .527, y1 = top + HOLE, d = y1 - y0, wide = Math.max(3.6, Math.min(5.4, B / 46));
      swing.style.transformOrigin = `${x}px ${y0}px`; tag.style.transformOrigin = `50% ${HOLE}px`;
      const seam = `M${k} ${i}H${w - k}L${w - i} ${k}V${h - i - 3}Q${w - i} ${h - i} ${w - i - 3} ${h - i}H${i + 3}Q${i} ${h - i} ${i} ${h - i - 3}V${k}Z`;
      edge.setAttribute('viewBox', `0 0 ${w} ${h}`); edge.innerHTML = `<path d="${seam}" transform="translate(0 1.2)" stroke="#6b4a3a" stroke-opacity=".28"/><path d="${seam}"/>`;
      const total = edge.lastChild.getTotalLength(), n = Math.round(total / 14); edge.querySelectorAll('path').forEach((p) => p.setAttribute('stroke-dasharray', `${(total / n * .6).toFixed(3)} ${(total / n * .4).toFixed(3)}`));
      behind.innerHTML = cotton(`M${x + 2} ${y0}C${x + 20} ${y0 + d * .32} ${x + 17} ${y0 + d * .8} ${x + 1} ${y1}`, wide);
      front.innerHTML = `<circle cx="${x}" cy="${y1}" r="9.5" fill="#fffdf8" stroke="#2a0e26" stroke-width="2.4"/><circle cx="${x}" cy="${y1}" r="4.6" fill="#160a12"/>` + cotton(`M${x - 2} ${y0}C${x - 21} ${y0 + d * .34} ${x - 17} ${y0 + d * .82} ${x - .5} ${y1 + 1}`, wide);
    }
    function draw() {
      swing.style.transform = m.a || m.y ? `translate3d(0, ${m.y.toFixed(2)}px, 0) rotate(${m.a.toFixed(3)}deg)` : ''; tag.style.transform = m.b ? `rotate(${m.b.toFixed(3)}deg)` : '';
      big.style.transform = m.y || m.a ? `translate3d(0, ${m.y.toFixed(2)}px, 0) rotate(${(-m.a * .35).toFixed(3)}deg) scale(${(1 + m.yv * -.00006).toFixed(4)}, ${(1 + m.yv * .00006).toFixed(4)})` : '';
    }
    function move(dt) {
      for (let k = 0; k < 3; k++) {
        m.av += (-m.a * 70 - m.av * 5.2) * dt; m.a += m.av * dt;
        m.bv += (-(m.a + m.b) * 160 - m.bv * 8.5) * dt; m.b += m.bv * dt;
        m.yv += (-m.y * 190 - m.yv * 15) * dt; m.y += m.yv * dt;
      }
      const rest = Math.abs(m.a) < .012 && Math.abs(m.av) < .08 && Math.abs(m.b) < .012 && Math.abs(m.bv) < .1 && Math.abs(m.y) < .12 && Math.abs(m.yv) < 1.5; if (rest) Object.assign(m, { a: 0, av: 0, b: 0, bv: 0, y: 0, yv: 0 });
      draw(); return rest;
    }
    new ResizeObserver(fit).observe(tag); new ResizeObserver(fit).observe(hang);
    return {
      fit,
      /* The compress is dipped into the dye of the new day, from below. All seven have the same outline, so only the cloth changes. */
      dress(day) {
        const i = Times.weekday(day); if (i === wears) return; const first = wears < 0; wears = i;
        const img = new Image(434, 597); img.alt = ''; img.src = `img/day-${COATS[i]}.webp`; big.append(img);
        const only = () => { while (big.firstChild !== img && big.contains(img)) big.firstChild.remove(); };
        if (first || Site.calm) { only(); return; }
        img.animate([{ clipPath: 'polygon(0 112%, 100% 100%, 100% 100%, 0 112%)' }, { clipPath: 'polygon(0 0%, 100% -12%, 100% 100%, 0 112%)' }], { duration: 620, easing: 'cubic-bezier(.45, .05, .2, 1)' }).finished.then(only, () => {});
      },
      tug(by) { if (Site.calm) return; m.av += 9 * by; m.yv += 105 * Math.abs(by); wake(move); },
      drop() { if (Site.calm) return; Object.assign(m, { y: -(hang.offsetHeight + 40), yv: 0, a: -1.6, av: 0 }); draw(); wake(move); },
      where() { const r = tag.getBoundingClientRect(); return r.width ? { x: r.left + r.width / 2, y: r.top, w: tag.offsetWidth, big: big.offsetHeight } : null; },
      still() { Object.assign(m, { a: 0, av: 0, b: 0, bv: 0, y: 0, yv: 0 }); draw(); },
      m, big, tag, swing,
    };
  }
  const label = hanging($('.book-form .book-hang')), ticket = hanging($('.book-done .book-hang'));

  /* ---------------------------------------------------------------- coming and going */
  const wide = matchMedia('(min-width: 73.75em)');        // the same widths as in css/book.css
  /* Everything is in its place and can be used from the first moment. It only comes into view one after the other:
     the seven fall onto the shelf, each one shakes out the dates of its column, then the light goes on behind the chosen day. */
  function arrive() {
    if (Site.calm) { shelf.fall(() => {}); settled(); return; }
    const column = (i) => $$('.book-row', page).map((row) => row.children[i]).filter(Boolean), shown = new Set();
    const show = (i) => { if (shown.has(i)) return; shown.add(i); column(i).forEach((c, k) => { c.style.opacity = ''; c.animate([{ opacity: 0, transform: 'translateY(-.8rem)' }, { opacity: 1, transform: 'none' }], { duration: 360, delay: k * 26, easing: 'cubic-bezier(.23, 1, .32, 1)', fill: 'backwards' }); }); };
    for (let i = 0; i < 7; i++) column(i).forEach((c) => { c.style.opacity = 0; });
    Site.reveal($('h1'), { duration: .95 });
    gsap.from($$('.book-word, .book-help, .book-wish > *, .book-month, .book-care'), { opacity: 0, y: 14, duration: .7, stagger: .04, delay: .06, ease: 'expo.out', clearProps: 'opacity,transform' });
    gsap.from($$('.book-times legend, .book-place'), { opacity: 0, y: 14, duration: .7, stagger: .05, delay: .3, ease: 'expo.out', clearProps: 'opacity,transform' });
    if (wide.matches) label.drop(); else { const eye = new IntersectionObserver(([e]) => { if (e.isIntersecting) { eye.disconnect(); if (!window.Tour?.on) label.tug(1.1); } }, { threshold: .15 }); eye.observe(label.tag); }
    // The pictures first, so that nobody falls onto the shelf unseen. But not for long.
    Promise.race([Promise.all($$('.book-ball img').map((img) => img.decode().catch(() => {}))), new Promise((go) => setTimeout(go, 400))]).then(() => { shelf.fall(show); setTimeout(settled, 780); setTimeout(() => [0, 1, 2, 3, 4, 5, 6].forEach(show), 1100); });
  }
  /* Booked: the rest of the form has done its work and goes. What was written on the label fades, and it rolls up to the size of the finished one. */
  function leave() {
    const rest = $$('.book-top, .book-wish, .book-calendar, .book-times, .book-care', form), written = [...label.tag.children].filter((el) => !el.matches('.book-edge')), ease = { duration: 240, easing: 'cubic-bezier(.23, 1, .32, 1)', fill: 'forwards' };
    if (Site.calm) return Promise.resolve();
    const all = [...rest.map((el) => el.animate([{}, { opacity: 0, transform: 'translateX(-1.5rem)' }], ease)), ...written.map((el) => el.animate([{}, { opacity: 0 }], { ...ease, duration: 160 })), label.tag.animate([{ clipPath: 'inset(-60px 0 0 0)' }, { clipPath: `inset(-60px 0 ${Math.max(0, label.tag.offsetHeight - (narrow.matches ? 480 : 250))}px 0)` }], { ...ease, duration: 300, easing: 'cubic-bezier(.77, 0, .175, 1)' })];
    return Promise.race([Promise.all(all.map((x) => x.finished)), new Promise((go) => setTimeout(go, 420))]).then(() => { gone = all; });
  }
  let gone = [];        // put back as soon as the form is out of sight
  /* The finished label takes over at the very place and size, then it comes forward. */
  function arriveDone(from) {
    gone.forEach((x) => x.cancel()); gone = []; label.still(); ticket.still();
    if (Site.calm) { box.animate([{ opacity: 0 }, { opacity: 1 }], 300); return Promise.resolve(); }
    const hang = $('.book-hang', box), facts = $$('.book-done-facts > div', box), said = [$('h2', box), ...acts.children], to = ticket.where();
    gsap.from(facts, { opacity: 0, y: 12, duration: .6, stagger: .06, delay: from ? .5 : .1, ease: 'expo.out', clearProps: 'all' });
    gsap.from(said, { opacity: 0, y: 24, duration: .8, stagger: .07, delay: from && narrow.matches ? .5 : .02, ease: 'expo.out', clearProps: 'all' });        // on a phone the label is still where the words will stand
    return new Promise((there) => {
      if (!from || !to) { gsap.from(hang, { opacity: 0, y: -36, duration: .55, ease: 'expo.out', clearProps: 'all', onComplete: there }); ticket.tug(.7); return; }
      const k = from.w / to.w, big = from.big / (ticket.big.offsetHeight * k), top = ticket.tag.offsetTop, at = hang.getBoundingClientRect(), time = { duration: .85, ease: 'expo.inOut' };
      gsap.fromTo(hang, { x: from.x - to.x, y: from.y - to.y, scale: k, transformOrigin: `${to.x - at.left}px ${to.y - at.top}px` }, { x: 0, y: 0, scale: 1, ...time, clearProps: 'all', onComplete: () => { ticket.tug(.9); there(); } });
      gsap.fromTo($$('.book-cord', hang), { scale: big, transformOrigin: `50% ${top}px` }, { scale: 1, ...time, clearProps: 'all' }); gsap.fromTo(ticket.big, { scale: big, transformOrigin: '50% 90%' }, { scale: 1, ...time, clearProps: 'transform,transformOrigin' });
    });
  }
  function arriveForm() { if (Site.calm) { form.animate([{ opacity: 0 }, { opacity: 1 }], 200); return; } form.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260, easing: 'ease-out' }); label.tug(.8); }

  /* ---------------------------------------------------------------- the bar at the foot of a phone */
  const bar = $('.book-bar'), narrow = matchMedia('(max-width: 47.4375em)'), seen = { label: false, typing: false };
  const showBar = () => { const on = narrow.matches && !form.hidden && root.classList.contains('has-time') && !seen.label && !seen.typing; bar.classList.toggle('is-on', on); $('button', bar).tabIndex = on ? 0 : -1; };
  new IntersectionObserver(([e]) => { seen.label = e.isIntersecting || e.boundingClientRect.top < 0; showBar(); }, { rootMargin: '0px 0px -96px 0px' }).observe(label.tag);
  form.addEventListener('focusin', (e) => { seen.typing = /^(text|textarea)$/.test(e.target.type); showBar(); }); form.addEventListener('focusout', () => { seen.typing = false; showBar(); });
  listeners.add(showBar); narrow.addEventListener('change', showBar);
  $('button', bar).addEventListener('click', () => { const h = $('.book-title', label.tag); h.tabIndex = -1; h.focus({ preventScroll: true }); label.tag.scrollIntoView({ block: 'start', behavior: Site.calm ? 'auto' : 'smooth' }); });

  /* ================================================================ begin */
  wish.day = firstFree(); view = monthOf(wish.day); today = now().day;
  new ResizeObserver(() => { shelf.settle(); under(true); }).observe($('.book-calendar'));
  layMonth(); layTimes(); sum(); listMine(Bookings.kept()); Site.thaiLines(root); dress(); label.fit();
  root.classList.add('is-coming'); html.classList.add('is-ready'); working(); showMine();
  (window.Crossing?.covers ?? Promise.resolve()).then(() => { root.classList.remove('is-coming'); arrive(); });        // when the cloth has come down (js/cross.js)
  addEventListener('load', () => { label.fit(); shelf.settle(); }); document.fonts?.ready.then(() => { label.fit(); under(true); });

  window.Book = { wish, choose, get arriving() { return arriving; }, on(fn) { listeners.add(fn); return () => listeners.delete(fn); }, colour, words };
})();
