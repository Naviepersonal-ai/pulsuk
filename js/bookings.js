/*
  Talks to the booking server, and keeps what everybody has booked up to date while the page is open.
  Other scripts use it through window.Bookings.
    Bookings.state          'waiting', 'live', 'offline', or 'file' when the page was opened from disk and nothing can answer
    Bookings.files          true at GitHub Pages, which only shows files: 'offline' for good
    Bookings.taken(day)     what is not free on that day, for the functions in js/times.js
    Bookings.now()          the time by the server's clock, as { day, minute } in Bangkok
    Bookings.on(fn)         fn('state') when the state changes, fn('days', [day, …]) when something was booked or became free,
                            fn('found', booking) when a booking did arrive although book() had to say 'offline',
                            fn('mine') when one from an earlier page did
    await Bookings.book(form)            { booking }, or { problem, next, by }
    await Bookings.cancel(booking)       { booking } or { problem }
    Bookings.kept()                      the bookings made on this device, as it remembers them, soonest first
    await Bookings.mine()                the same with the newest answer from the server. "gone" says who has cancelled it, 'visitor' or 'group'
*/
(() => {
  const { Times } = window, FILE = location.protocol === 'file:', HOME = 'http://localhost:4280';
  const PAGES = location.hostname.endsWith('.github.io');        // GitHub Pages only shows files. Nothing there can keep a booking, so there is no use in asking again
  const listeners = new Set(), tell = (...what) => listeners.forEach((fn) => { try { fn(...what); } catch (e) { setTimeout(() => { throw e; }); } });        // a mistake in one of them must not cut the line
  const token = () => [...crypto.getRandomValues(new Uint8Array(16))].map((b) => b.toString(16).padStart(2, '0')).join(''), wait = (ms) => new Promise((done) => setTimeout(done, ms));
  const quiet = (since) => Math.abs(Date.now() - since);        // abs, because a clock can also be put back
  let days = {}, state = 'waiting', ahead = 0, again = 0, tries = 0;
  const set = (next) => { if (state !== next) { state = next; tell('state'); } };
  const same = (a = [], b = []) => JSON.stringify(a) === JSON.stringify(b);

  /* What this device remembers, or only this tab. Where the browser does not allow that, it is only known until the page is closed. */
  const memory = {}, DEVICE = 'localStorage', TAB = 'sessionStorage';
  const get = (key, where = DEVICE) => { try { return JSON.parse(window[where].getItem(key)); } catch { return memory[where + key]; } };
  const put = (key, value, where = DEVICE) => { memory[where + key] = value; try { if (value === null) window[where].removeItem(key); else window[where].setItem(key, JSON.stringify(value)); } catch { /* see above */ } };

  async function ask(path, { method = 'GET', body, most = 9000 } = {}) {
    const stop = new AbortController(), late = setTimeout(() => stop.abort(), most);
    try {
      const r = await fetch(path, { method, cache: 'no-store', signal: stop.signal, headers: body && { 'Content-Type': 'application/json' }, body: body && JSON.stringify(body) });
      const words = await r.text(); let data = null; try { data = words && JSON.parse(words); } catch { /* not our server */ }
      return data && typeof data === 'object' ? { status: r.status, ...data } : { status: r.status, problem: 'offline' };
    } catch { return { status: 0, problem: 'offline' }; } finally { clearTimeout(late); }
  }
  /* A short gap in the network is not worth a message: ask up to three times. Only for questions that may arrive twice. */
  async function insist(path, options) {
    const since = Date.now(); let answer;
    for (const pause of [0, 800, 2500]) { if (pause) await wait(pause); answer = await ask(path, options); if (answer.problem !== 'offline' || quiet(since) > 12000) break; }
    return answer;
  }

  /* ---------------------------------------------------------------- everything that is taken */
  let asked = 0, news = 0, loaded = 0;
  async function load() {
    const turn = ++asked, before = news, sent = loaded = Date.now(), [all] = await Promise.all([ask('api/times'), settle()]);
    if (turn !== asked) return state === 'live';        // a newer question is on its way, and this could be the older answer
    if (!all.days) { set('offline'); retry(); return false; }
    if (before !== news) return load();                 // somebody has booked in between, and this answer may not know it yet
    ahead = all.now - (sent + Date.now()) / 2;
    const changed = [...new Set([...Object.keys(days), ...Object.keys(all.days)])].filter((d) => !same(days[d], all.days[d]));
    days = all.days; set('live'); if (changed.length) tell('days', changed);
    return true;
  }
  function change(day, taken) { if (same(days[day], taken)) return; if (taken?.length) days[day] = taken; else delete days[day]; tell('days', [day]); }
  const retry = () => { clearTimeout(again); again = setTimeout(start, Math.min(8000, 1500 * 1.5 ** tries++)); };

  /* ---------------------------------------------------------------- a line that stays open
     The server says at once when somebody books or cancels, and every 20 seconds that it is still there.
     A browser opens only six connections to one place, for all its pages together, and a line keeps one of them for good. So only three
     pages of a browser have a line, and each of them writes down when it last heard something. The others notice that, and ask again. */
  let line = null, spoke = false, heard = 0; const me = 'line ' + token();
  function lines() { try { return Object.keys(localStorage).filter((k) => k.startsWith('line ') && (quiet(localStorage[k]) < 50000 || localStorage.removeItem(k))); } catch { return []; } }
  const crowded = () => lines().filter((k) => (line ? k < me : k !== me)).length > 2;        // when several come at once, the first three by name stay
  function hang() { if (line) { line.close(); line = null; put(me, null); } }
  function listen() {
    hang(); if (crowded()) return;
    line = new EventSource('api/live'); spoke = false; put(me, heard = Date.now());
    const sign = () => { spoke = true; tries = 0; put(me, heard = Date.now()); };
    line.addEventListener('still', sign);
    line.addEventListener('hello', () => { sign(); load(); });        // something may have changed since the last question
    line.addEventListener('day', (e) => { const { day, taken } = JSON.parse(e.data); sign(); news++; if (unanswered() && !sending) load(); else change(day, taken); });
    line.onerror = () => { hang(); retry(); };
  }
  async function start() {
    clearTimeout(again); if (FILE) { home(); return; } if (PAGES) { set('offline'); return; }
    if (!document.hidden && await load() && !line && !document.hidden) listen();
  }
  /* A line can be dead without the browser noticing: the laptop has slept, the phone is in another network, or something on the way
     holds everything back. After five minutes we ask in any case: a day may have ended, or a clock was put right. */
  setInterval(() => {
    if (document.hidden || state !== 'live') return;
    if (line && quiet(heard) > 45000) { hang(); start(); } else if (quiet(loaded) > (line && spoke ? 300000 : 10000)) start();
  }, 3000);
  // A page nobody looks at lets go of the line. When it is looked at again, it asks what is new.
  document.addEventListener('visibilitychange', () => { if (document.hidden) { hang(); clearTimeout(again); } else start(); });
  addEventListener('pagehide', hang);
  addEventListener('pageshow', (e) => { if (e.persisted) { hang(); start(); } });
  addEventListener('online', () => { hang(); start(); });
  addEventListener('storage', (e) => { if (!e.key?.startsWith('line ')) return; if (line) { if (crowded()) hang(); } else if (state === 'live') start(); });

  /* ---------------------------------------------------------------- the bookings of this device */
  const read = () => { const list = get('bookings'); return Array.isArray(list) ? list.filter((b) => b?.code) : []; }, write = (list) => put('bookings', list);
  const own = (b) => write([...read().filter((x) => x.code !== b.code), b]);
  const where = (b) => `api/bookings/${b.code}?secret=${b.secret}`;

  /* One attempt is one booking. An answer can get lost after the booking was written, and then people press again, perhaps with a letter
     changed, or after loading the page again. So an attempt keeps its name until the server has answered, and every press has a number.
     Each tab has its own, because two of them can book two times at the same moment. The device keeps the last one too: a page may be
     closed before the answer comes, and then the next page asks what became of it. */
  let sending = 0, pressed = false;
  const unanswered = () => get('attempt', TAB) || get('attempt');
  const answered = (id) => [TAB, DEVICE].forEach((where) => { if (get('attempt', where)?.id === id) put('attempt', null, where); });
  async function settle() {
    const attempt = unanswered(); if (!attempt || sending) return;
    const { booking } = await ask(`api/bookings?attempt=${attempt.id}`); if (!booking || sending || unanswered()?.id !== attempt.id) return;
    const here = pressed && get('attempt', TAB)?.id === attempt.id; answered(attempt.id); own(booking);
    tell(here && !booking.gone && booking.day >= Bookings.now().day ? 'found' : 'mine', booking);
  }

  const Bookings = window.Bookings = {
    get state() { return state; },
    files: PAGES,        // true where trying again can't help
    taken: (day) => days[day] || [],
    get days() { return days; },
    now: () => Times.at(new Date(Date.now() + ahead)),
    on(fn) { listeners.add(fn); return () => listeners.delete(fn); },
    reload: start,
    diary: (b) => `api/bookings/${b.code}.ics?secret=${b.secret}`,
    async book(form) {
      const last = get('attempt', TAB), attempt = { id: last?.id || token(), press: (last?.press || 0) + 1 }; put('attempt', attempt, TAB); put('attempt', attempt);
      sending++; pressed = true; const answer = await insist('api/bookings', { method: 'POST', body: { ...form, attempt: attempt.id, press: attempt.press } }); sending--;
      if (answer.problem === 'offline') { retry(); return answer; }
      answered(attempt.id); if (answer.problem === 'gone') return Bookings.book(form);        // booked before, and cancelled before its answer got here
      if (answer.booking) own(answer.booking);
      if (answer.taken) change(answer.day, answer.taken);
      return answer;
    },
    async cancel(b) {
      const answer = await insist(where(b), { method: 'DELETE' });
      if (answer.booking || answer.status === 404) write(read().filter((x) => x.code !== b.code));
      return answer;
    },
    kept() { const today = Bookings.now().day; return read().filter((b) => b.day >= today).sort((a, b) => a.day.localeCompare(b.day) || a.start - b.start); },
    async mine() {
      const list = (await Promise.all(Bookings.kept().map(async (b) => { const a = await ask(where(b)); return a.booking ? { ...b, ...a.booking } : a.status === 404 ? null : b; }))).filter(Boolean);
      // As long as the server has not answered, the day comes from the clock of this device. That may be wrong, so nothing is thrown away then.
      if (state === 'live') { const today = Bookings.now().day, ended = new Map(list.map((b) => [b.code, b.gone])); write(read().filter((b) => b.day >= today).map((b) => (ended.get(b.code) ? { ...b, gone: ended.get(b.code) } : b))); }
      return list;
    },
    forget(b) { write(read().filter((x) => x.code !== b.code)); },
  };

  /* Opened by a double click, this page has no server to talk to. If the website is also running on this computer, it goes over there.
     Another program could answer at that address too, so it asks for a picture that only the website has. */
  const home = () => { const sign = new Image(); sign.onload = () => location.replace(`${HOME}/${location.pathname.split('/').pop()}${location.search}${location.hash}`); sign.onerror = () => set('file'); sign.src = `${HOME}/img/icon.svg`; };
  start();
})();
