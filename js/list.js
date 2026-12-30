/*
  The group's own list: who is coming, day by day, with names and numbers. It opens with the group's code.
  The rules are in js/times.js, the server's part is "the group's own list" in server/bookings.mjs.
    - The list is asked for again whenever the server says that something has changed, and once a minute in any case.
      So a page that is left open for days stays right, and it knows when it may not be.
    - What is on the page stays where it is. Only what has changed is added, marked or taken away.
    - What a guest has written is only ever put on the page as text, and never into the address, the title or a log.
*/
(() => {
  const root = document.querySelector('.list'), { Site, Times } = window;
  if (!root || !Site) return;
  const $ = (s, from = document) => from.querySelector(s), $$ = (s, from = document) => [...from.querySelectorAll(s)];
  const { clock, later } = Times;

  /* ================================================================ words */
  const both = (pair) => `<span class="th" lang="th">${pair.th}</span><span class="en" lang="en">${pair.en}</span>`, said = new WeakMap();
  /* put() is only for our own words. Saying the same thing again changes nothing, so screen readers stay quiet. */
  function put(el, pair) { const words = both(pair); if (said.get(el) !== words) { el.innerHTML = words; said.set(el, words); Site.thaiLines(el); } return el; }
  const make = (tag, name, pair) => { const el = document.createElement(tag); if (name) el.className = name; return pair ? put(el, pair) : el; };
  const broken = (el, text) => { el.replaceChildren(...(text.match(/[^@._-]+[@._-]*|[@._-]+/g) || [text]).flatMap((bit) => [bit, document.createElement('wbr')])); return el; };        // an address may go on in the next line behind a dot or an @
  const typed = (tag, name, text) => { const el = make(tag, name); el.textContent = text; return el; };        // what a guest wrote
  function label(el, pair) { el.dataset.labelTh = pair.th; el.dataset.labelEn = pair.en; el.setAttribute('aria-label', pair[Site.lang]); }        // js/app.js changes it along with the language

  const LOCALE = { th: 'th-TH-u-ca-buddhist', en: 'en-GB' }, formats = {};
  const write = (lang, day, options) => (formats[lang + JSON.stringify(options)] ||= new Intl.DateTimeFormat(LOCALE[lang], { timeZone: 'UTC', ...options })).format(new Date(day));
  const each = (fn) => ({ th: fn('th'), en: fn('en') });
  const date = (day) => each((l) => `${write(l, day, { weekday: 'long' })}${l === 'th' ? 'ที่' : ''} ${+day.slice(8)}\u00a0${write(l, day, { month: 'long' })}`);
  const short = (day) => each((l) => `${l === 'th' ? write(l, day, { weekday: 'long' }).replace('วัน', '') : write(l, day, { weekday: 'short' })} ${+day.slice(8)} ${write(l, day, { month: 'short' })}`);
  const brief = (day) => ({ th: 'อา. จ. อ. พ. พฤ. ศ. ส.'.split(' ')[Times.weekday(day)], en: write('en', day, { weekday: 'short' }) });        // browsers do not agree on the short Thai names
  const month = (day) => ({ th: `${write('th', day, { month: 'long' })} ${+day.slice(0, 4) + 543}`, en: write('en', day, { month: 'long', year: 'numeric' }) });
  const called = (day) => { const d = date(day); return day === today ? { th: `วันนี้ ${d.th}`, en: `Today, ${d.en}` } : day === later(today, 1) ? { th: `พรุ่งนี้ ${d.th}`, en: `Tomorrow, ${d.en}` } : d; };
  const heading = (day) => { const d = date(day), near = day === today ? { th: 'วันนี้', en: 'Today,' } : day === later(today, 1) ? { th: 'พรุ่งนี้', en: 'Tomorrow,' } : null; return near ? each((l) => `<span class="strip-near">${near[l]}</span> <span class="nb">${d[l]}</span>`) : d; };        // on paper "today" would be wrong tomorrow
  const span = (a, b) => `${clock(a)}–\u2060${clock(b)}`, many = (n, one, more) => `${n} ${n === 1 ? one : more}`;
  const count = (n) => ({ th: `${n} คิว`, en: many(n, 'booking', 'bookings') });
  const KINDS = { compress: { th: 'นวดประคบ', en: 'Compress massage' }, toksen: { th: 'นวดตอกเส้น', en: 'Tok sen' }, foot: { th: 'นวดฝ่าเท้า', en: 'Foot massage' }, body: { th: 'นวดตัว', en: 'Body massage' } };
  const what = (b) => { const k = KINDS[b.kind] || { th: 'นวด', en: 'Massage' }, more = b.people > 1 ? ' is-more' : ''; return { th: `${k.th} <span class="nb">${b.minutes} นาที</span> <span class="nb${more}">${b.people} คน</span>`, en: `${k.en}, <span class="nb">${b.minutes} minutes</span>, <span class="nb${more}">${many(b.people, 'person', 'people')}</span>` }; };
  function place(day) {
    const { place: p, from, to } = Times.open(day), off = p === 'market' && Times.weekday(day) % 6;        // a public holiday in the middle of the week
    return p === 'market' ? { th: `${off ? 'วันหยุด ' : ''}อยู่ตลาดน้ำ ${span(from, to)}`, en: `${off ? 'Public holiday, at' : 'At'} the market, ${span(from, to)}` } : { th: `อยู่บ้านลูกประคบ ${span(from, to)}`, en: `At the compress house, ${span(from, to)}` };
  }
  const picture = (day) => `img/day-${['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'][Times.weekday(day)]}.webp`;

  /* A guest leaves a phone number or a LINE ID in one field. Numbers may be written in any way, also ๐๘๑. */
  const plain = (text) => text.replace(/[๐-๙]/g, (c) => c.charCodeAt(0) - 0x0e50);
  function contact(text) {
    const words = plain(text), m = words.match(/(^|[^\p{L}\d._@+-])(\+?\(?\d[\d\s().-]{6,}\d)(?![\p{L}\d_@])/u), digits = m?.[2].replace(/\D/g, '');
    if (!digits || digits.length < 9 || digits.length > 15) return { id: text, line: !/\S@\S/.test(text) };
    const shown = digits.length === 10 && digits[0] === '0' ? digits.replace(/(...)(...)(....)/, '$1 $2 $3') : m[2].trim(), rest = `${words.slice(0, m.index)}${m[1]} ${words.slice(m.index + m[0].length)}`.trim();
    return { tel: (m[2][0] === '+' ? '+' : '') + digits, shown, rest: /[\p{L}\d]/u.test(rest) ? rest : '' };
  }
  function reach(b) {
    const { tel, shown, rest, id, line } = contact(b.contact), box = make('div', 'reach');
    if (tel) {
      const a = make('a', 'button quiet reach-call'); a.href = `tel:${tel}`;
      a.append(make('span', 'reach-word', { th: 'โทร', en: 'Call' }), ' ', typed('span', 'reach-number numeral', shown)); box.append(a);
      if (rest) box.append(typed('p', 'reach-rest', rest));
      return box;
    }
    const p = make('p', 'reach-id'); if (line) p.append(make('span', 'reach-word', { th: 'ไลน์', en: 'LINE' }), ' '); p.append(broken(make('span', 'reach-name'), id));
    const copy = make('button', 'button quiet reach-copy'); copy.type = 'button'; let back = 0;
    copy.innerHTML = `<span class="turn"><span>${both({ th: 'คัดลอก', en: 'Copy' })}</span><span aria-hidden="true">${both({ th: 'คัดลอกแล้ว', en: 'Copied' })}</span></span>`;
    copy.addEventListener('click', async () => {
      if (!await Site.copy(id)) { getSelection().selectAllChildren($('.reach-name', box)); return; }        // then the ID is at least marked, ready to be copied by hand
      copy.classList.add('is-done'); say({ th: 'คัดลอกแล้ว', en: 'Copied' }); clearTimeout(back); back = setTimeout(() => copy.classList.remove('is-done'), 1600);
    });
    box.append(p, copy); return box;
  }

  /* ================================================================ talking to the server */
  const FILE = location.protocol === 'file:', HOME = 'http://localhost:4280';
  let ahead = 0;        // how far the server's clock is ahead of the one in this device
  const now = () => Times.at(new Date(Date.now() + ahead));
  async function ask(path = '', { method = 'GET', body } = {}) {
    const stop = new AbortController(), late = setTimeout(() => stop.abort(), 12000), sent = Date.now();
    try {
      const r = await fetch(`api/list${path}`, { method, cache: 'no-store', signal: stop.signal, headers: body && { 'Content-Type': 'application/json' }, body: body && JSON.stringify(body) });
      const words = await r.text(), answer = words ? JSON.parse(words) : {}, told = Date.parse(r.headers.get('Date'));        // anything but JSON is not our server
      if (told) { const by = told + 500 - (sent + Date.now()) / 2; ahead = Math.abs(by) < 2500 ? 0 : by; }
      return { status: r.status, ...answer };
    } catch { return { status: 0, problem: 'offline' }; } finally { clearTimeout(late); }
  }

  let data = null, last = 0, today = '', line = null, again = 0, tries = 0, asking = null, more = false;
  /* One question at a time. If something changes while the answer is on its way, it is asked once more. */
  function load() {
    if (asking) { more = true; return asking; }
    const slow = setTimeout(() => { if (data && Date.now() - last > 150000) old(true); }, 900);        // back from sleep, and no answer yet
    return asking = (async () => { let a; do { more = false; a = await ask(); } while (more); clearTimeout(slow); asking = null; take(a); return a; })();
  }
  function take(a) {
    clearTimeout(again); if (barred) return;        // an answer from before it was locked
    if (a.status === 401) { lock(); return; }
    if (a.bookings) { tries = 0; last = Date.now(); old(false); enter(); render(a); listen(); return; }
    // One question may get lost when a phone wakes up. If the next one does too, the list may be old.
    if (data) { if (tries) old(true); } else if (gate.hidden) nothing();
    again = setTimeout(load, Math.min(20000, 1200 * 1.8 ** tries++));
  }
  /* A line that stays open: the server says at once when something changes. A page nobody looks at lets go of it, because a
     browser allows only a few of them. It goes on asking once a minute, so that its title can count. */
  function listen() {
    if (line || document.hidden) return;
    line = new EventSource('api/live'); line.addEventListener('hello', load); line.addEventListener('day', load);
    line.onerror = () => { if (line?.readyState === 2) line = null; load(); };
  }
  const quiet = () => { line?.close(); line = null; clearTimeout(again); };
  document.addEventListener('visibilitychange', () => { if (document.hidden) { line?.close(); line = null; } else if (data) { fold(); render(data, true); } });
  addEventListener('pageshow', (e) => { if (e.persisted) { line?.close(); line = null; if (data || gate.hidden) load(); } });
  addEventListener('online', () => { if (owed) leave(); else if (data || gate.hidden) load(); });
  Site.everyMinute(() => { if (data) { if (now().day > today) render(data); else tick(); load(); } else if (owed) leave(); });        // also each time the page is looked at again

  /* ================================================================ the cover, with the code */
  const gate = $('.gate'), off = $('.list-off'), book = $('.list-book'), code = $('#gate-code'), cells = $('.gate-cells'), told = $('.gate-said'); let trying = null;
  const GATE = {
    pin: { th: 'รหัสไม่ถูก ลองใส่อีกครั้ง', en: 'That isn’t the right code. Please try again.' }, few: { th: 'รหัสมี 6 ตัว ใส่ให้ครบก่อนนะ', en: 'The code has six digits.' },
    often: { th: 'มีคนใส่รหัสผิดหลายครั้งแล้ว รอ 10 นาทีแล้วค่อยใส่ใหม่ อาจต้องรอถึงหนึ่งชั่วโมง', en: 'There were too many wrong codes. Wait ten minutes, then try again. It can take up to an hour.' },
    nopin: { th: 'ยังไม่ได้ตั้งรหัสของกลุ่ม ถามคนที่ดูแลเว็บไซต์นะ', en: 'No code has been set yet. Please ask the person who looks after the website.' },
    offline: { th: 'ยังต่อกับเว็บไซต์ไม่ได้ ดูก่อนว่าเครื่องนี้มีอินเทอร์เน็ตไหม', en: 'The website can’t be reached. Is this device online?' },
    cookie: { th: 'เครื่องนี้ไม่ยอมให้เว็บไซต์จำรหัส ลองเปิดด้วยแอปอื่น เช่น Chrome หรือ Safari', en: 'This browser doesn’t let the website remember the code. Try another one, such as Chrome or Safari.' }, busy: { th: 'กำลังเปิด…', en: 'Opening…' }, none: { th: '', en: '' },
  };
  function blank() { code.value = ''; cells.innerHTML = '<i><b></b></i>'.repeat(6); }        // the digits must not stay behind, not even where nobody sees them
  blank();
  function spell() { [...cells.children].forEach((c, i) => { const d = code.value[i] || ''; if (d) c.firstChild.textContent = d; c.classList.toggle('is-on', !!d); c.classList.toggle('is-here', i === Math.min(5, code.value.length)); }); }
  function answer(name) {
    put(told, GATE[name]); if (name !== 'offline') return;
    const b = make('button', 'link', { th: 'ลองอีกครั้ง', en: 'Try again' }); b.type = 'submit'; told.append(' ', b); said.delete(told);
  }
  code.addEventListener('input', () => { code.value = trying ?? plain(code.value).replace(/\D/g, '').slice(0, 6); spell(); if (code.value.length === 6) open(); });
  // There is only one place to type: behind the last digit.
  code.addEventListener('focus', () => requestAnimationFrame(() => code.setSelectionRange(9, 9))); code.addEventListener('click', () => code.setSelectionRange(9, 9));
  gate.addEventListener('submit', (e) => { e.preventDefault(); open(); });
  async function open() {
    if (trying !== null) return;
    if (code.value.length < 6) { answer('few'); code.focus(); return; }
    trying = code.value; answer('none'); const wait = setTimeout(() => answer('busy'), 400);        // most answers come before that
    let a = await ask('/open', { method: 'POST', body: { pin: trying } }); if (a.status === 204) { a = await ask(); if (a.status === 401) a.problem = 'cookie'; }
    clearTimeout(wait); trying = null;
    if (a.bookings) { barred = false; owe(false); code.blur(); take(a); Site.giveFocus($('.list-title')); return; }
    const kind = GATE[a.problem] ? a.problem : 'offline';
    if (kind !== 'offline') { code.value = ''; spell(); if (!Site.calm) cells.animate([0, -7, 6, -4, 2, 0].map((x) => ({ transform: `translateX(${x}px)` })), { duration: 320, easing: 'ease-out' }); }
    answer(kind); code.focus();
  }
  /* The cover is lifted off the list, and laid on it again. */
  const MOVE = 'cubic-bezier(.32, .72, 0, 1)'; let lift = null;
  function cover(on) {
    lift?.cancel(); lift = null; const was = !gate.hidden, rest = () => { gate.hidden = !on; if (!on) { blank(); spell(); } }; gate.hidden = false; gate.inert = !on;
    if (Site.calm || !on && !was || !gate.animate) { rest(); return; }
    gate.classList.add('is-moving'); const a = lift = gate.animate(on ? [{ transform: 'translateY(-103%)' }, { transform: 'none' }] : [{ transform: 'none' }, { transform: 'translateY(-103%)' }], { duration: on ? 420 : 680, easing: MOVE, fill: 'both' });
    a.onfinish = () => { rest(); a.cancel(); gate.classList.remove('is-moving'); lift = null; };
  }
  const waiting = () => { document.documentElement.classList.add('is-ready'); };
  function enter() { if (!book.hidden) return; off.hidden = true; book.hidden = false; scrollTo(0, 0); const covered = !gate.hidden; cover(false); if (!covered && !Site.calm) book.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 220, easing: 'ease-out' }); waiting(); }
  function lock() {        // no names stay behind on the page, and no code
    const shown = !book.hidden; quiet(); data = null; news.clear(); $$('dialog[open]').forEach((d) => d.close()); book.hidden = off.hidden = true;
    [days, shelf, voice, $('.ask-who'), $('.ask-reach'), $('.away-there')].forEach((el) => { el.textContent = ''; }); tag.hidden = true; title(); old(false);
    blank(); spell(); answer('none'); if (shown) { scrollTo(0, 0); cover(true); code.focus({ preventScroll: true }); } else if (gate.hidden) { gate.hidden = false; gate.inert = false; if (matchMedia('(pointer: fine)').matches) code.focus({ preventScroll: true }); } waiting();
  }
  function nothing() {
    book.hidden = true; off.hidden = false; waiting(); $('.button', off).hidden = FILE;
    put($('h1', off), FILE ? { th: 'เปิดหน้านี้จากไฟล์ เลยยังดูสมุดไม่ได้', en: 'This page was opened as a file, so it can’t show the list' } : { th: 'ตอนนี้ยังดูสมุดไม่ได้', en: 'The list can’t be reached right now' });
    put($('p', off), FILE ? { th: 'ดับเบิลคลิก Start website.command ในโฟลเดอร์เดียวกัน แล้วเปิดหน้านี้จากตรงนั้น', en: 'Double-click Start website.command in the same folder and open the page from there.' } : { th: 'ดูว่าเครื่องนี้ต่ออินเทอร์เน็ตอยู่ไหม หน้านี้จะลองใหม่เองเรื่อยๆ', en: 'Check that this device is online. The page keeps trying by itself.' });
  }
  $$('[data-again]').forEach((b) => b.addEventListener('click', () => { tries = Math.max(1, tries); load(); }));
  /* The names go at once, also without a connection. The website hears of it as soon as it can be reached. Until then this device
     remembers that it still has to say so (owed), and answers that are still on their way do not open the list again (barred). */
  let barred = false, owed = false; try { barred = owed = !!localStorage.getItem('list-lock'); } catch { /* private window */ }
  function owe(yes) { owed = yes; try { if (yes) localStorage.setItem('list-lock', '1'); else localStorage.removeItem('list-lock'); } catch { /* see above */ } }
  async function leave() { const a = await ask('/leave', { method: 'POST', body: {} }); if (a.status === 204 || a.status === 401) owe(false); }
  $('[data-lock]').addEventListener('click', () => { barred = true; owe(true); lock(); leave(); });

  /* ================================================================ the list on the page */
  const days = $('.list-days'), shelf = $('.list-shelf'), tag = $('.list-tag'), aged = $('.list-old'), voice = $('[data-say]');
  const say = (pair) => { voice.textContent = ''; setTimeout(() => { voice.textContent = pair[Site.lang]; }, 60); };
  function old(yes) {
    root.classList.toggle('is-old', yes); aged.hidden = !yes; if (!last) return;
    const { day, minute } = Times.at(new Date(last + ahead)), at = day === now().day ? { th: clock(minute), en: clock(minute) } : each((l) => `${short(day)[l]} ${clock(minute)}`);
    put($('p', aged), { th: `ต่อกับเว็บไซต์ไม่ได้ รายการนี้อาจเก่าแล้ว ดูล่าสุดเมื่อ ${at.th}`, en: `The website can’t be reached, so this list may be old. Last checked at ${at.en}.` });
    put($('.list-last'), { th: `รายการนี้เปลี่ยนตามเอง ไม่ต้องโหลดหน้าใหม่ ดูล่าสุดเมื่อ ${at.th}`, en: `This list keeps itself up to date. Last checked at ${at.en}.` });
  }

  /* Keeps what is there, adds what is new, takes away what is gone. */
  let added = [];        // what has just been put on the page
  function sync(host, items, build, fresh = () => {}) {
    const want = new Set(items.map((i) => i.key)), have = new Map(); [...host.children].forEach((el) => { if (want.has(el.dataset.key)) have.set(el.dataset.key, el); else el.remove(); });
    let at = host.firstElementChild;
    items.forEach((i) => { let el = have.get(i.key); if (!el) { el = build(i); el.dataset.key = i.key; added.push(el); } if (el === at) at = at.nextElementSibling; else host.insertBefore(el, at); fresh(el, i); });
  }
  const keyed = (list) => list.map((b) => ({ ...b, key: String(b.code || b.id) }));

  function row(b) {
    const li = make('li', 'row'), cut = make('div', 'row-in'), when = make('div', 'row-when'), who = make('div', 'row-who'), end = make('div', 'row-end'), foot = make('div', 'row-foot'), kind = make('p', 'row-what'), stop = make('button', 'link row-cancel', { th: 'ยกเลิก', en: 'Cancel' });
    li.id = `b-${b.code}`; li.tabIndex = -1; stop.type = 'button'; stop.append(typed('span', 'sr', ` ${b.name}`)); stop.addEventListener('click', () => cancel(b.code, stop));
    when.append(typed('p', 'row-time numeral', span(b.start, b.start + b.minutes)), make('p', 'row-state'));
    const name = make('h3', 'row-name'); name.append(typed('span', '', b.name)); put(kind, what(b)); who.append(name, kind);
    if (b.note) who.append(typed('p', 'row-note', b.note)); if (b.lang === 'en') who.append(make('p', 'row-lang', { th: 'จองจากหน้าภาษาอังกฤษ', en: 'Booked on the English page' }));
    const id = make('p', 'row-code', { th: 'รหัส', en: 'Code' }); id.append(' ', typed('span', 'numeral', b.code)); foot.append(id, stop); end.append(reach(b), foot);
    const seam = make('span', 'row-seam'); seam.setAttribute('aria-hidden', 'true'); seam.innerHTML = '<i></i><svg class="needle" viewBox="0 0 64 10" focusable="false"><use href="#needle"/></svg>';
    cut.append(when, who, end); li.append(cut, seam); return li;
  }
  const STATE = { now: { th: 'ตอนนี้', en: 'Now' }, next: { th: 'คนต่อไป', en: 'Next' }, over: { th: 'ผ่านไปแล้ว', en: 'Over' }, visitor: { th: 'คนจองยกเลิกแล้ว', en: 'Cancelled by the guest' }, group: { th: 'เรายกเลิกแล้ว', en: 'Cancelled by us' }, '': { th: '', en: '' } };
  function freshRow(li, b, at) {
    const over = at && b.start + b.minutes <= at.minute, state = b.gone || (!at ? '' : over ? 'over' : b.start <= at.minute ? 'now' : b.start === at.next ? 'next' : ''), is = news.get(b.code), soon = b.start - (at?.minute || 0);
    li.dataset.state = b.gone ? 'gone' : state; li.classList.toggle('is-new', !!is);
    const words = STATE[state], extra = state === 'next' && soon <= 90 ? { th: ` <span class="nb">อีก ${soon} นาที</span>`, en: ` <span class="nb">in ${many(soon, 'minute', 'minutes')}</span>` } : { th: '', en: '' }, fresh = is === 'new' ? { th: `ใหม่${words.th ? ' ' : ''}`, en: `New${words.en ? ', ' : ''}` } : { th: '', en: '' };
    put($('.row-state', li), each((l) => fresh[l] + (l === 'en' && fresh.en && words.en ? words.en[0].toLowerCase() + words.en.slice(1) : words[l]) + extra[l]));
    $('.row-cancel', li).hidden = !!b.gone || !!over;
    // How much of this massage is over, sewn stitch by stitch. A stitch and its gap are 21 pixels.
    if (state === 'now') { const wide = li.clientWidth, n = Math.max(1, Math.round((at.minute - b.start) / b.minutes * wide / 21)); li.style.setProperty('--sewn', `${Math.min(wide, n * 21 - 8)}px`); } else li.style.removeProperty('--sewn');
  }

  function day(it) {
    const el = make('section', 'day-sheet'); el.id = `day-${it.day}`; el.dataset.week = Times.weekday(it.day); el.setAttribute('aria-labelledby', `name-${it.day}`);
    const strip = make('div', 'strip'), img = make('img', 'strip-ball'), h = make('h2', 'strip-day'), past = make('button', 'link day-past'), gone = make('ol', 'rows rows-past'); img.src = picture(it.day); img.alt = ''; img.width = 434; img.height = 597; img.decoding = 'async'; h.id = `name-${it.day}`; h.tabIndex = -1;
    strip.append(img, h, make('p', 'strip-place', place(it.day)), make('p', 'strip-count')); past.type = 'button'; gone.id = `past-${it.day}`; past.setAttribute('aria-controls', gone.id);
    past.addEventListener('click', () => { opened = !opened; render(data); });
    el.append(strip, make('div', 'day-shut'), past, gone, make('ol', 'rows rows-main'), make('p', 'day-none', { th: 'วันนี้ยังไม่มีใครจอง', en: 'Nobody has booked for today yet.' })); return el;
  }
  const whole = (c) => { const o = Times.open(c.day); return c.from <= o.from && c.to >= o.to; };
  const shutWords = (c) => (whole(c) ? { th: 'ปิดรับจองทั้งวัน', en: 'Closed for bookings all day' } : { th: `ปิดรับจอง ${span(c.from, c.to)}`, en: `Closed for bookings, ${span(c.from, c.to)}` });
  function shut(c) {
    const p = make('p', 'shut'), b = make('button', 'link', { th: 'เปิดรับจองอีกครั้ง', en: 'Open again' }); b.type = 'button'; b.append(' ', make('span', 'sr', date(c.day))); b.addEventListener('click', () => reopen(c, b));
    p.append(make('span', 'shut-words', shutWords(c)), ' ', b); return p;
  }
  let past = new Set(), opened = false;        // today's bookings that were over when the page was last opened. They are folded away.
  /* Not while somebody is reading: what is under their finger must not move because the clock has moved on. */
  function fold() { const { minute } = now(); past = new Set(data.bookings.filter((b) => b.day === today && b.start + b.minutes <= minute).map((b) => b.code)); past.forEach((id) => news.delete(id)); }

  function freshDay(el, it) {
    const live = it.bookings.filter((b) => !b.gone), before = it.bookings.filter((b) => past.has(b.code)), rest = it.bookings.filter((b) => !past.has(b.code)), hide = $('.day-past', el), list = $('.rows-past', el);
    el.classList.toggle('is-today', it.day === today); el.classList.toggle('is-quiet', !it.bookings.length && it.day !== today);
    put($('.strip-day', el), heading(it.day)); const n = $('.strip-count', el); n.hidden = !live.length; put(n, count(live.length));
    sync($('.day-shut', el), keyed(it.closed), shut);
    hide.hidden = !before.length; list.hidden = !opened; hide.setAttribute('aria-expanded', opened);
    put(hide, opened ? { th: 'ซ่อนคิวที่ผ่านไปแล้ว', en: 'Hide what is over' } : { th: `ดู ${before.length} คิวที่ผ่านไปแล้ว`, en: `Show ${many(before.length, 'booking that is', 'bookings that are')} over` });
    sync(list, keyed(before), row); sync($('.rows-main', el), keyed(rest), row);
    $('.day-none', el).hidden = it.day !== today || it.bookings.length > 0 || it.closed.some(whole);
  }
  function gap(el, it) {
    const a = short(it.from), b = short(it.to), one = it.from === later(today, 1) ? { th: 'พรุ่งนี้', en: 'Tomorrow' } : a;
    put(el, it.from === it.to ? { th: `${one.th} ยังไม่มีใครจอง`, en: `${one.en}: no bookings yet` } : { th: `${one.th} ถึง ${b.th} ยังไม่มีใครจอง`, en: `${one.en} to ${b.en}: no bookings yet` });
  }

  /* What the page shows, from what the server said. */
  function render(a, still = !data) {        // still: nothing moves into its place
    const first = !data, before = new Map((data?.bookings || []).map((b) => [b.code, b])), t = now(); today = t.day > a.today ? t.day : a.today;        // past midnight without a connection our own clock goes on
    a.bookings = a.bookings.filter((b) => b.day >= today); a.closed = a.closed.filter((c) => c.day >= today); const turned = !first && days.dataset.today !== today; data = a; days.dataset.today = today;
    learn(a.bookings, before, first); if (first || turned) { opened = false; fold(); }
    const by = new Map(), at = (d) => by.get(d) || by.set(d, { key: d, day: d, bookings: [], closed: [] }).get(d); at(today); a.bookings.forEach((b) => at(b.day).bookings.push(b)); a.closed.forEach((c) => at(c.day).closed.push(c));
    const end = [...by.keys()].sort().pop(), items = []; let empty = null;
    for (let d = today; d <= end; d = later(d, 1)) { if (by.has(d)) { items.push(by.get(d)); empty = null; } else if (empty) empty.to = d; else items.push(empty = { key: `none-${d}`, from: d, to: d }); }
    if (end < Times.last(now())) items.push({ key: 'end', end });
    move(still, () => sync(days, items, (it) => (it.day ? day(it) : make('p', 'day-gap')), (el, it) => {
      if (it.day) freshDay(el, it); else if (it.from) gap(el, it); else put(el, it.end === today && !a.bookings.length ? { th: 'วันอื่นก็ยังไม่มีใครจอง', en: 'There are no bookings for other days either.' } : { th: `หลังจาก${date(it.end).th} ยังไม่มีใครจอง`, en: `No bookings after ${date(it.end).en} yet.` });
    }));
    pegs(by); title();
  }
  /* What the clock changes: which booking is now, which is next, and how far it has come. */
  function tick() {
    const { minute } = now(), live = data.bookings.filter((b) => b.day === today && !b.gone), next = live.find((b) => b.start > minute)?.start, going = live.some((b) => b.start <= minute && b.start + b.minutes > minute), rows = new Map($$('.row', days).map((el) => [el.dataset.key, el]));
    data.bookings.forEach((b) => { const li = rows.get(b.code); if (li) freshRow(li, b, b.day === today && { minute, next }); });
    const n = live.length, c = count(n);
    put($('.list-sum'), !n ? { th: 'วันนี้ยังไม่มีใครจอง', en: 'Nobody has booked for today yet.' } : next ? { th: `วันนี้มี ${c.th} คนต่อไป ${clock(next)}`, en: `${c.en} today. The next is at ${clock(next)}.` } : going ? { th: `วันนี้มี ${c.th} นี่คือคิวสุดท้าย`, en: `${c.en} today. This is the last one.` } : { th: `วันนี้มี ${c.th} ครบแล้ว`, en: `${c.en} today, all over.` });
  }
  /* The next seven days on a shelf. Each one leads to its day. */
  function pegs(by) {
    sync(shelf, [0, 1, 2, 3, 4, 5, 6].map((i) => ({ key: later(today, i) })), ({ key }) => {
      const b = make('button', 'peg'), img = make('img', 'peg-ball'); b.type = 'button'; b.dataset.week = Times.weekday(key); img.src = picture(key); img.alt = ''; img.width = 434; img.height = 597; b.append(img, make('span', 'peg-day', each((l) => `${brief(key)[l]} ${+key.slice(8)}`)), typed('span', 'peg-count numeral', ''));
      b.addEventListener('click', () => go($(`#day-${key}`), $(`#name-${key}`))); return b;
    }, (el, { key }) => {
      const it = by.get(key), n = it?.bookings.filter((b) => !b.gone).length || 0, off = it?.closed.some(whole); el.disabled = !it || !n && !it.closed.length && key !== today; el.classList.toggle('is-empty', !n);
      if (off && !n) put($('.peg-count', el), { th: 'ปิด', en: 'closed' }); else { said.delete($('.peg-count', el)); $('.peg-count', el).textContent = n || '–'; }
      const c = count(n); label(el, each((l) => `${called(key)[l]}, ${off && !n ? { th: 'ปิดรับจอง', en: 'closed' }[l] : n ? c[l] : { th: 'ยังไม่มีใครจอง', en: 'no bookings' }[l]}`));
    });
  }
  const glide = (y) => scrollTo({ top: Math.max(0, y), behavior: Site.calm ? 'instant' : 'smooth' });
  function go(el, focus) { if (!el) return; Site.giveFocus(focus); glide(el.getBoundingClientRect().top + scrollY - 30); }        // the compress stands a little above its strip

  /* ================================================================ movement: things make room, and the new line is sewn in */
  const inView = (el, by = 0) => { const r = el.getBoundingClientRect(); return r.height > 0 && r.bottom > by && r.top < innerHeight - by; };
  function move(first, work) {
    added = [];
    if (first || document.hidden) { work(); tick(); look(); return; }
    const top = (el) => el.getBoundingClientRect().top, parts = (el) => $$('.row, .shut, .day-past, .day-none', el), all = [...days.children].map((el) => [el, parts(el)]), was = new Map(all.flatMap(([el, inner]) => [el, ...inner]).map((el) => [el, top(el)]));
    // Whoever has scrolled keeps the line they are reading in its place, also when something comes in above it.
    const hold = scrollY > 60 ? [...was].filter(([el]) => !el.matches('.day-sheet') && el.getClientRects().length).find(([, y]) => y > 60)?.[0] : null;
    work(); tick(); [...was.keys()].forEach((el) => el.getAnimations?.().forEach((a) => { if (a.id === 'room') a.cancel(); }));
    let held = false; if (hold?.isConnected) { const by = top(hold) - was.get(hold); if (Math.abs(by) > 1) { scrollBy({ top: by, behavior: 'instant' }); held = true; } }
    const above = (el) => held && !(hold.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING);        // what lies above that line moves up at once, or it would slide across what is being read
    look(); const seen = added.filter((el) => inView(el));        // both go by where things will be, so they are asked before anything moves
    if (!Site.calm) {
      const shift = (el, by) => { if (Math.abs(by) > 1) el.animate([{ transform: `translateY(${by}px)` }, { transform: 'none' }], { id: 'room', duration: 380, easing: 'cubic-bezier(.77, 0, .175, 1)' }); };
      [...days.children].forEach((el) => { const by = was.has(el) && !above(el) ? was.get(el) - top(el) : 0; const inner = parts(el).filter((p) => was.has(p) && !above(p)).map((p) => [p, was.get(p) - top(p) - by]); if (Math.abs(by) < innerHeight) shift(el, by); inner.forEach(([p, d]) => { if (Math.abs(d) < innerHeight) shift(p, d); }); });
      seen.forEach((el) => { if (el.matches('.row')) { if (!past.has(el.dataset.key)) sew(el); } else if (el.matches('.shut, .day-gap')) el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, easing: 'ease-out' }); else if (el.matches('.day-sheet')) $('.strip', el).animate([{ clipPath: 'inset(-5rem 100% 0 0)' }, { clipPath: 'inset(-5rem -1rem 0 0)' }], { duration: 460, easing: 'cubic-bezier(.77, 0, .175, 1)' }); });
      setTimeout(look, 420);        // scrolling asks as well, and may have asked while the rows were still moving
    }
  }
  function sew(li) {
    const time = { duration: 950, delay: 140, easing: 'cubic-bezier(.6, 0, .3, 1)', fill: 'backwards' }, wide = li.clientWidth, [thread, needle] = $('.row-seam', li).children;
    [$('.row-in', li), thread].forEach((el) => el.animate([{ clipPath: 'inset(-6px 100% -6px -6px)' }, { clipPath: 'inset(-6px -6px -6px -6px)' }], time));
    needle.animate([{ transform: 'translate(-8px, 0)', opacity: 1 }, { transform: `translate(${wide - 8}px, 0)`, opacity: 1 }], time).onfinish = () => needle.animate([{ transform: `translate(${wide - 8}px, 0)`, opacity: 1 }, { transform: `translate(${wide + 40}px, -10px)`, opacity: 0 }], { duration: 220, easing: 'cubic-bezier(.23, 1, .32, 1)' });
  }

  /* ================================================================ what is new
     "until" is the moment of the newest booking this device knows, so what came in while the page was closed is new as well. */
  const news = new Map(); let until = 0, kept = [];
  try { ({ until = 0, kept = [] } = JSON.parse(localStorage.getItem('list')) || {}); } catch { /* private window: new is only what comes in while the page is open */ }
  const remember = () => { try { localStorage.setItem('list', JSON.stringify({ until, kept: [...news].filter(([, is]) => is === 'new').map(([id]) => id) })); } catch { /* see above */ } };
  function learn(list, before, first) {
    const newest = Math.max(until, ...list.map((b) => b.made)), fresh = until ? list.filter((b) => b.made > until && !b.gone) : [], heard = [];
    if (first && until) list.filter((b) => kept.includes(b.code) && !b.gone).forEach((b) => news.set(b.code, 'new'));
    fresh.forEach((b) => { news.set(b.code, 'new'); heard.push({ th: `คิวใหม่ ${date(b.day).th} ${clock(b.start)} ${b.name}`, en: `New booking: ${date(b.day).en}, ${clock(b.start)}, ${b.name}` }); });
    list.forEach((b) => { if (b.gone && before.get(b.code)?.gone === null) { news.delete(b.code); if (b.gone === 'visitor') { news.set(b.code, 'gone'); heard.push({ th: `คนจองยกเลิก ${date(b.day).th} ${clock(b.start)} ${b.name}`, en: `Cancelled by the guest: ${date(b.day).en}, ${clock(b.start)}, ${b.name}` }); } } });
    const there = new Set(list.map((b) => b.code)); [...news.keys()].forEach((id) => { if (!there.has(id)) news.delete(id); });
    until = newest > 0 ? newest : Date.now() + ahead; remember(); if (!first && heard.length) say(each((l) => heard.map((h) => h[l]).join('. ')));
  }
  function title() { const n = news.size; document.title = `${n ? `(${n}) ` : ''}${document.documentElement.dataset[Site.lang === 'th' ? 'titleTh' : 'titleEn']}`; }
  Site.onLang(title);
  /* A line has been looked at when it is on the screen and somebody is there: they have moved the mouse, touched the
     screen or pressed a key. A computer that is left open on the table keeps its marks until somebody comes. */
  const watched = new Set();
  function look() {
    if (!data) return;
    const out = []; news.forEach((is, id) => { const li = $(`#b-${id}`); if (!li || !inView(li, 90)) out.push([id, li]); });
    const n = out.length, all = out.every(([id]) => news.get(id) === 'gone'); tag.hidden = !n; if (!n) return;
    const b = data.bookings.find((x) => x.code === out[0][0]), d = short(b.day), w = all ? { th: 'คนจองยกเลิก', en: 'Cancelled:' } : { th: 'คิวใหม่', en: 'New:' };
    put($('.list-tag-words'), n === 1 ? { th: `${w.th} ${d.th} ${clock(b.start)}`, en: `${w.en} ${d.en}, ${clock(b.start)}` } : all ? { th: `คนจองยกเลิก ${n} คิว`, en: `${n} bookings cancelled` } : { th: `มี ${n} คิวที่เปลี่ยนไป`, en: `${n} bookings have changed` });
    const li = out[0][1]; tag.dataset.way = li && li.getClientRects().length && li.getBoundingClientRect().top < 0 ? 'up' : 'down'; tag.dataset.to = b.code;
  }
  function somebody() {
    if (!news.size || document.hidden) return;
    news.forEach((is, id) => { const li = $(`#b-${id}`); if (!li || watched.has(id) || !inView(li, 90)) return; watched.add(id); setTimeout(() => { watched.delete(id); const el = $(`#b-${id}`); if (!news.has(id) || !el || document.hidden || !inView(el, 60)) return; news.delete(id); remember(); el.classList.remove('is-new'); title(); tick(); look(); }, 3200); });
  }
  let mouse = '', soon = 0;
  addEventListener('pointermove', (e) => { const at = `${e.screenX} ${e.screenY}`; if (mouse && at !== mouse) somebody(); mouse = at; }, { passive: true });        // the page may move under a mouse that lies still
  ['pointerdown', 'keydown', 'wheel', 'touchmove'].forEach((type) => addEventListener(type, somebody, { passive: true }));
  document.addEventListener('visibilitychange', () => { if (!document.hidden) setTimeout(somebody, 400); });
  addEventListener('scroll', () => { if (news.size && !soon) soon = requestAnimationFrame(() => { soon = 0; look(); }); }, { passive: true });
  tag.addEventListener('click', () => { const id = tag.dataset.to; if (past.has(id) && !opened) { opened = true; render(data); } const li = $(`#b-${id}`); if (li) { Site.giveFocus(li); const r = li.getBoundingClientRect(); glide(r.top + scrollY - Math.max(90, (innerHeight - r.height) / 2)); setTimeout(somebody, 700); } });
  let measure = 0; addEventListener('resize', () => { cancelAnimationFrame(measure); measure = requestAnimationFrame(() => { if (data) { tick(); look(); } }); });

  /* ================================================================ the sheets that come up: a question, closing days, printing */
  const sheets = Object.fromEntries($$('.sheet').map((el) => [el.dataset.sheet, el])); let opener = null;        // the button it came from gets the focus back
  function up(el, by) { opener = by; Site.halt(); el.classList.remove('is-closing'); $('.sheet-trouble', el)?.replaceChildren(); el.showModal(); el.scrollTop = 0; }
  function down(el) { if (!el.open || el.classList.contains('is-closing')) return; if (Site.calm) { el.close(); return; } el.classList.add('is-closing'); setTimeout(() => el.close(), 190); }
  $$('.sheet').forEach((el) => {
    el.addEventListener('close', () => { el.classList.remove('is-closing'); if (data && opener) Site.giveFocus(opener.isConnected && opener.getClientRects().length ? opener : opener.isConnected && opener.closest('.row') || $('.list-title')); opener = null; });
    el.addEventListener('cancel', (e) => { e.preventDefault(); down(el); });
    el.addEventListener('pointerdown', (e) => { if (e.target === el) down(el); });        // beside the sheet
    $$('[data-shut]', el).forEach((b) => b.addEventListener('click', () => down(el)));
  });
  $('[data-open="away"]').addEventListener('click', (e) => { startAway(); up(sheets.away, e.currentTarget); });
  $('[data-open="paper"]').addEventListener('click', (e) => { choosePaper(); up(sheets.paper, e.currentTarget); });
  const TROUBLE = { th: 'ยังทำไม่ได้ ต่อกับเว็บไซต์ไม่ได้ ลองอีกครั้ง', en: 'That didn’t work. The website can’t be reached. Please try again.' };

  /* One question before something is changed. act() does it, and gives the server's answer. */
  let doing = false, act = null; const yes = $('[data-yes]'), no = $('[data-no]');
  function question(q, by) {
    const el = sheets.ask, who = $('.ask-who', el), link = $('.ask-reach', el); put($('h2', el), q.title); put($('.ask-why', el), q.why); put(yes, q.yes); put(no, q.no); who.replaceChildren(...q.who); link.replaceChildren(...(q.reach ? [q.reach] : [])); act = q.act; up(el, by); no.focus();
  }
  yes.addEventListener('click', async () => {
    if (doing) return; doing = true; yes.setAttribute('aria-busy', 'true'); const a = await act(); doing = false; yes.removeAttribute('aria-busy');
    if (a.status === 401) { lock(); return; } if (a.status === 200 || a.status === 404) { down(sheets.ask); load(); } else put($('.sheet-trouble', sheets.ask), TROUBLE);
  });
  function cancel(id, by) {
    const b = data.bookings.find((x) => x.code === id); if (!b || b.gone) return;
    question({
      title: { th: 'ยกเลิกคิวนี้ไหม', en: 'Cancel this booking?' }, who: [typed('p', 'ask-name', b.name), make('p', '', each((l) => `${called(b.day)[l]} ${span(b.start, b.start + b.minutes)}`))],
      why: { th: 'เว็บไซต์ไม่ได้ส่งข้อความไปบอก ติดต่อเขาก่อนนะ', en: 'The website doesn’t send any message, so please tell them yourself first.' }, reach: reach(b),
      yes: { th: 'ยกเลิกคิวนี้', en: 'Cancel the booking' }, no: { th: 'เก็บคิวไว้', en: 'Keep it' }, act: () => ask(`/bookings/${id}`, { method: 'DELETE' }),
    }, by);
  }
  function reopen(c, by) {
    question({
      title: { th: 'เปิดรับจองอีกครั้งไหม', en: 'Open for bookings again?' }, who: [make('p', 'ask-name', date(c.day)), make('p', '', shutWords(c))], why: { th: 'แล้วทุกคนจะจองเวลานี้ได้', en: 'Then everybody can book this time.' },
      yes: { th: 'เปิดรับจอง', en: 'Open it' }, no: { th: 'ปิดไว้เหมือนเดิม', en: 'Keep it closed' }, act: () => ask(`/closed/${c.id}`, { method: 'DELETE' }),
    }, by);
  }

  /* ================================================================ "We are away" */
  const sheet = sheets.away, grid = $('.away-days'), turns = $$('[data-month]'), hours = $('.away-hours'), there = $('.away-there'), send = $('.sheet-acts .button', sheet), form = $('form', sheet), picked = new Set(); let view = '', busy = false;
  const [fromBox, toBox] = [form.elements.from, form.elements.to], some = () => form.elements.long.value === 'some', far = () => later(today, 366);
  $('.away-week').innerHTML = [0, 1, 2, 3, 4, 5, 6].map((i) => `<span>${both(brief(`2027-01-0${3 + i}`))}</span>`).join('');
  function startAway() { picked.clear(); view = `${today.slice(0, 8)}01`; form.reset(); busy = false; hours.hidden = true; layMonth(); awaySays(); }
  function layMonth() {
    const m = view.slice(0, 7), lead = Times.weekday(view); put($('#away-month'), month(view)); turns[0].disabled = m <= today.slice(0, 7); turns[1].disabled = m >= far().slice(0, 7); grid.textContent = '';
    for (let i = 0; i < lead; i++) grid.append(make('span'));
    for (let d = view; d.slice(0, 7) === m; d = later(d, 1)) { const b = make('button', 'away-day'); b.type = 'button'; b.dataset.day = d; b.dataset.week = Times.weekday(d); b.append(typed('span', 'numeral', +d.slice(8))); b.tabIndex = -1; grid.append(b); }
    freshMonth();
  }
  function freshMonth() {
    $$('.away-day', grid).forEach((b) => {
      const d = b.dataset.day, n = data.bookings.filter((x) => x.day === d && !x.gone).length, shutAll = data.closed.some((c) => c.day === d && whole(c)), out = d < today || d > far(), on = picked.has(d), c = count(n);
      b.disabled = out; b.setAttribute('aria-pressed', on); b.classList.toggle('has-some', n > 0 && !out); b.classList.toggle('is-shut', shutAll && !out);
      label(b, each((l) => `${date(d)[l]}${n ? `, ${c[l]}` : ''}${shutAll ? { th: ', ปิดอยู่แล้ว', en: ', already closed' }[l] : ''}`));
    });
    const one = $('.away-day[aria-pressed="true"]:not(:disabled)', grid) || $('.away-day:not(:disabled)', grid); if (one) one.tabIndex = 0;
  }
  function pick(d) { if (picked.has(d)) picked.delete(d); else picked.add(d); $$('.away-day', grid).forEach((b) => { b.tabIndex = b.dataset.day === d ? 0 : -1; b.setAttribute('aria-pressed', picked.has(b.dataset.day)); }); layHours(); awaySays(); }
  grid.addEventListener('click', (e) => { const b = e.target.closest('.away-day'); if (b && !b.disabled) pick(b.dataset.day); });
  grid.addEventListener('keydown', (e) => {
    const b = e.target.closest('.away-day'), step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key]; if (!b || !step) return; e.preventDefault();
    let to = later(b.dataset.day, step); if (to < today) to = today; if (to > far()) to = far(); if (to.slice(0, 7) !== view.slice(0, 7)) { view = `${to.slice(0, 8)}01`; layMonth(); }
    const next = $(`[data-day="${to}"]`, grid); $$('.away-day', grid).forEach((x) => { x.tabIndex = x === next ? 0 : -1; }); next.focus();
  });
  turns.forEach((b) => b.addEventListener('click', () => { const d = new Date(view); d.setUTCMonth(d.getUTCMonth() + +b.dataset.month); view = d.toISOString().slice(0, 10); layMonth(); }));
  /* From the earliest opening to the latest closing of the chosen days. */
  function layHours() {
    const list = [...picked].map(Times.open), a = Math.min(...list.map((o) => o.from), list.length ? 1440 : 480), z = Math.max(...list.map((o) => o.to), list.length ? 0 : 1020), was = [+fromBox.value, +toBox.value], options = []; for (let t = a; t <= z; t += Times.RULES.step) options.push(t);
    const fill = (box, some, value) => { box.replaceChildren(...some.map((t) => { const o = document.createElement('option'); o.value = t; o.textContent = clock(t); return o; })); box.value = some.includes(value) ? value : some.reduce((p, t) => (Math.abs(t - value) < Math.abs(p - value) ? t : p)); };
    fill(fromBox, options.slice(0, -1), was[0] || a); fill(toBox, options.slice(1), was[1] || Math.min(z, a + 180)); if (+toBox.value <= +fromBox.value) toBox.value = Math.min(z, +fromBox.value + 60);
  }
  form.addEventListener('change', (e) => {
    if (e.target.name === 'long') { hours.hidden = !some(); if (some()) layHours(); }
    if (e.target === fromBox && +toBox.value <= +fromBox.value) toBox.value = Math.min(+toBox.lastChild.value, +fromBox.value + 60);
    if (e.target === toBox && +fromBox.value >= +toBox.value) fromBox.value = Math.max(+fromBox.firstChild.value, +toBox.value - 60);
    awaySays();
  });
  const wanted = () => (some() ? [+fromBox.value, +toBox.value] : [0, 1440]);
  function awaySays() {        // who is coming in that time, and what the button will do
    const [a, z] = wanted(), list = data.bookings.filter((b) => !b.gone && picked.has(b.day) && b.start < z && b.start + b.minutes > a && !(b.day === today && b.start + b.minutes <= now().minute)), n = picked.size, one = n === 1 ? date([...picked][0]) : null, h = some() ? ` ${span(a, z)}` : '';
    const key = list.map((b) => b.code).join(); if (there.dataset.of !== key) {
      there.dataset.of = key; there.replaceChildren(); if (list.length) {
        there.append(make('p', 'away-warn', { th: `มี ${list.length} คิวในเวลานี้แล้ว ติดต่อเขาก่อนนะ การปิดเวลาไม่ได้ยกเลิกคิวให้`, en: `There ${list.length > 1 ? 'are' : 'is'} already ${many(list.length, 'booking', 'bookings')} at this time. Please tell them first. Closing doesn’t cancel anything.` }));
        const ul = make('ul', 'away-list'); list.forEach((b) => { const li = make('li'), p = make('p', 'away-when', each((l) => `${short(b.day)[l]} ${span(b.start, b.start + b.minutes)}`)); li.append(typed('p', 'away-name', b.name), p, reach(b)); ul.append(li); }); there.append(ul);
      }
    }
    put(send, busy ? { th: 'กำลังปิด…', en: 'Closing…' } : !n ? { th: 'เลือกวันก่อน', en: 'Choose a day first' } : { th: `ปิดรับจอง${one ? one.th : ` ${n} วัน`}${h}`, en: `Close ${one ? one.en : `${n} days`}${h && `, ${span(a, z)}`}` }); send.classList.toggle('is-waiting', !n); send.setAttribute('aria-disabled', !n);
  }
  form.addEventListener('submit', async (e) => {
    e.preventDefault(); if (busy) return; if (!picked.size) { $('.away-day[tabindex="0"]', grid)?.focus(); return; }
    busy = true; awaySays(); const [a, z] = wanted(), list = [...picked].sort(); let answer = { status: 201 };
    for (const d of list) {
      const o = Times.open(d), done = data.closed.some((c) => c.day === d && c.from <= Math.max(a, o.from) && c.to >= Math.min(z, o.to));        // closed already
      if (!done) answer = await ask('/closed', { method: 'POST', body: { day: d, from: a, to: z } }); if (answer.status !== 201) break; picked.delete(d);
    }
    busy = false; if (answer.status === 401) { lock(); return; }
    await load(); if (!data) return; if (picked.size) { freshMonth(); awaySays(); put($('.sheet-trouble', sheet), TROUBLE); return; }
    const name = $(`#name-${list[0]}`); opener = name || opener; down(sheet); say({ th: 'ปิดรับจองแล้ว', en: 'Closed for bookings' }); setTimeout(() => go($(`#day-${list[0]}`), name), 220);
  });

  /* ================================================================ on paper */
  const paper = $('.paper-days'), head = $('.paper-head'); let range = null;        // the first and the last day to print. null is every day
  function choosePaper() {
    const n = (a, z) => count(data.bookings.filter((b) => !b.gone && b.day >= a && b.day <= z).length), t = later(today, 1), w = later(today, 6), all = '9999';
    paper.innerHTML = [[`${today} ${today}`, { th: 'วันนี้', en: 'Today' }], [`${t} ${t}`, { th: 'พรุ่งนี้', en: 'Tomorrow' }], [`${today} ${w}`, { th: 'เจ็ดวันจากนี้', en: 'The next seven days' }], [`${today} ${all}`, { th: 'ทุกวันที่มีคนจอง', en: 'Every day with bookings' }]]
      .map(([v, words], i) => { const c = n(...v.split(' ')); return `<label><input type="radio" name="days" value="${v}" autocomplete="off"${i ? '' : ' checked'}><span><span>${both(words)}</span> <span class="paper-count">${both(c)}</span></span></label>`; }).join(''); Site.thaiLines(paper);
  }
  $('form', sheets.paper).addEventListener('submit', (e) => { e.preventDefault(); range = $('input:checked', paper).value.split(' '); sheets.paper.close(); print(); });
  addEventListener('beforeprint', () => {
    if (!data) return; const [a, z] = range || [today, '9999'], { day: d, minute } = Times.at(new Date(last + ahead)), t = clock(minute); let n = 0;
    $$('.day-sheet', days).forEach((el) => { const it = el.dataset.key, some = data.bookings.some((b) => b.day === it && !b.gone) || data.closed.some((c) => c.day === it), on = it >= a && it <= z && some; n += on; el.classList.toggle('not-on-paper', !on); });
    put(head, n ? { th: `พูลสุข คิวนวดที่จองไว้ ข้อมูลเมื่อ${date(d).th} ${t} คิวที่จองหลังจากนั้นไม่มีในกระดาษนี้`, en: `Pulsuk, massage bookings as of ${date(d).en}, ${t}. Later bookings are not on this page.` } : { th: `พูลสุข ยังไม่มีคิวนวด ข้อมูลเมื่อ${date(d).th} ${t}`, en: `Pulsuk, no massage bookings as of ${date(d).en}, ${t}.` });
  });
  addEventListener('afterprint', () => { range = null; });

  /* ================================================================ off we go */
  spell();
  if (FILE) { const sign = new Image(); sign.onload = () => location.replace(`${HOME}/list.html${location.search}`); sign.onerror = () => nothing(); sign.src = `${HOME}/img/icon.svg`; }        // opened by a double click: over to the website, if it is running on this computer
  else { setTimeout(waiting, 700); if (barred) { lock(); leave(); } else load(); }
})();
