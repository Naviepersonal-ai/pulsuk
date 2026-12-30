/*
  The bookings themselves: what the pages may ask for, and what is written down.
  This part knows nothing about where it runs. local.mjs runs it on a computer, online.mjs runs it at Cloudflare.
    sql(text, ...values)   runs one line of SQLite and gives its rows. It must finish before anything else can run:
                           that is why two people can never get the same time.
    pin                    the code with which the group opens its own list
*/
import '../js/times.js';

const { Times } = globalThis;
const TABLES = [
  `CREATE TABLE IF NOT EXISTS bookings (code TEXT PRIMARY KEY, secret TEXT NOT NULL, attempt TEXT NOT NULL UNIQUE, press INTEGER NOT NULL, day TEXT NOT NULL, start INTEGER NOT NULL, minutes INTEGER NOT NULL,
    kind TEXT NOT NULL, people INTEGER NOT NULL, name TEXT NOT NULL, contact TEXT NOT NULL, note TEXT NOT NULL, lang TEXT NOT NULL, made INTEGER NOT NULL, gone TEXT)`,
  'CREATE INDEX IF NOT EXISTS bookings_day ON bookings (day)',
  'CREATE TABLE IF NOT EXISTS closed (id INTEGER PRIMARY KEY, day TEXT NOT NULL, "from" INTEGER NOT NULL, "to" INTEGER NOT NULL)',
  'CREATE TABLE IF NOT EXISTS sessions (token TEXT PRIMARY KEY, until INTEGER NOT NULL)',
  'CREATE TABLE IF NOT EXISTS wrong (at INTEGER NOT NULL)',        // when somebody typed a wrong code
];
const LETTERS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';        // without I, O, 0 and 1, which people mix up
const random = (n) => crypto.getRandomValues(new Uint8Array(n));
const hex = (n) => [...random(n)].map((b) => b.toString(16).padStart(2, '0')).join('');
const code = () => [...random(5)].map((b) => LETTERS[b % 32]).join('');

const json = (status, body, headers = {}) => new Response(status === 204 ? null : JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...headers } });
const no = (status, problem, more = {}) => json(status, { problem, ...more });

export function createBookings({ sql, pin, now = () => new Date() }) {
  TABLES.forEach((t) => sql(t));
  const clock = () => Times.at(now());

  /* ---------------------------------------------------------------- what everybody may see: when something is taken, never by whom */
  function taken(from, to, but = '') {
    const days = {};
    sql('SELECT day, start AS a, start + minutes AS b FROM bookings WHERE gone IS NULL AND day BETWEEN ? AND ? AND code <> ? ORDER BY day, start', from, to, but).forEach(({ day, a, b }) => (days[day] ||= []).push([a, b]));
    sql('SELECT day, "from" AS a, "to" AS b FROM closed WHERE day BETWEEN ? AND ? ORDER BY day, a', from, to).forEach(({ day, a, b }) => (days[day] ||= []).push([a, b, 'closed']));
    return days;
  }
  const range = () => { const { day } = clock(); return [day, Times.later(day, Times.RULES.ahead)]; };

  /* ---------------------------------------------------------------- everybody who has a page open hears of a change at once,
     and every 20 seconds that we are still here: a page cannot tell a quiet line from a dead one. */
  const watchers = new Set(), text = new TextEncoder();
  let pulse = 0;
  const send = (w, words) => { try { w.enqueue(text.encode(words)); } catch { watchers.delete(w); } };
  function tell(day) {
    const words = `event: day\ndata: ${JSON.stringify({ day, taken: taken(day, day)[day] || [] })}\n\n`;
    watchers.forEach((w) => send(w, words));
  }
  function live() {
    let me;
    const body = new ReadableStream({
      start(controller) {
        me = controller; watchers.add(me); send(me, 'retry: 2000\nevent: hello\ndata: {}\n\n');
        pulse ||= setInterval(() => { watchers.forEach((w) => send(w, 'event: still\ndata: {}\n\n')); if (!watchers.size) { clearInterval(pulse); pulse = 0; } }, 20000);
      },
      cancel() { watchers.delete(me); },
    });
    return new Response(body, { headers: { 'Content-Type': 'text/event-stream; charset=utf-8', 'Cache-Control': 'no-store, no-transform', 'X-Accel-Buffering': 'no' } });
  }

  /* ---------------------------------------------------------------- not too many times from one place. Only the 5000 places that were here last are remembered. */
  const visits = new Map(), lately = (key, minutes) => (visits.get(key) || []).filter((t) => t > Date.now() - minutes * 6e4);
  function count(key, minutes) { const list = [...lately(key, minutes), Date.now()]; visits.delete(key); visits.set(key, list); if (visits.size > 5000) visits.delete(visits.keys().next().value); }

  /* ---------------------------------------------------------------- booking */
  const shown = ({ code, day, start, minutes, kind, people, name, lang, gone }) => ({ code, day, start, minutes, kind, people, name, lang, gone });
  const given = (row, status = 200) => json(status, { booking: { ...shown(row), secret: row.secret } });        // only for the device that has booked it
  const mine = (id, secret) => sql('SELECT * FROM bookings WHERE code = ? AND secret = ?', id, secret || '')[0], tried = (attempt) => sql('SELECT * FROM bookings WHERE attempt = ?', attempt)[0];
  let swept = '';        // once a day, also when nobody books
  function forget() { const { day } = clock(), until = Times.later(day, -Times.RULES.keep); if (swept === day) return; swept = day; sql('DELETE FROM bookings WHERE day < ?', until); sql('DELETE FROM closed WHERE day < ?', until); sql('DELETE FROM sessions WHERE until < ?', Date.now()); sql('DELETE FROM wrong WHERE at < ?', Date.now() - 36e5); }
  forget();

  /* An answer can get lost on its way back, after the booking was written. Then people press again, perhaps with a letter changed.
     So the page gives each attempt a name and each press a number, and one attempt is never more than one booking: the last press
     counts, if that is possible, and otherwise what we already have. Nobody ends up with a booking they do not know of. */
  function book(form, ip) {
    const attempt = typeof form?.attempt === 'string' ? form.attempt : '', press = Number.isSafeInteger(form?.press) ? form.press : 1, time = clock();
    if (!/^[\w-]{16,64}$/.test(attempt)) return no(400, 'attempt');
    const before = tried(attempt); if (before?.gone) return no(410, 'gone');
    const { wish, problem } = Times.check(form, time), days = taken(...range(), before?.code), by = wish ? Times.clashes(wish.start, wish.minutes, days[wish.day]) : [];
    if (before && (problem || by.length || press <= before.press)) return given(before);
    if (problem) return no(422, problem);
    if (by.length) return no(409, by[0][2] || 'taken', { by: [Math.min(...by.map((b) => b[0])), Math.max(...by.map((b) => b[1]))], next: Times.next(wish, days, time), day: wish.day, taken: days[wish.day] });
    if (lately(`book ${ip}`, 60).length >= 40) return before ? given(before) : no(429, 'often');
    const { day, start, minutes, kind, people, name, contact, note, lang } = wish;
    if (before) {
      sql('UPDATE bookings SET press = ?, day = ?, start = ?, minutes = ?, kind = ?, people = ?, name = ?, contact = ?, note = ?, lang = ? WHERE code = ?', press, day, start, minutes, kind, people, name, contact, note, lang, before.code);
      if (before.day !== day) tell(before.day);
    } else {
      let id = code(); while (sql('SELECT 1 FROM bookings WHERE code = ?', id).length) id = code();
      sql('INSERT INTO bookings (code, secret, attempt, press, day, start, minutes, kind, people, name, contact, note, lang, made) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)', id, hex(16), attempt, press, day, start, minutes, kind, people, name, contact, note, lang, Date.now());
    }
    count(`book ${ip}`, 60); tell(day);
    return given(tried(attempt), before ? 200 : 201);
  }
  function cancel(row, who) {
    if (!row.gone) { sql('UPDATE bookings SET gone = ? WHERE code = ?', who, row.code); tell(row.day); }
    return json(200, { booking: { ...shown(row), gone: row.gone || who } });
  }

  /* For the calendar on the visitor's own phone. */
  const WORDS = {
    th: { compress: 'นวดประคบ', toksen: 'นวดตอกเส้น', foot: 'นวดฝ่าเท้า', body: 'นวดตัว', at: 'ที่พูลสุข', house: 'บ้านลูกประคบ 31 หมู่ 3 ตำบลบางน้ำผึ้ง อำเภอพระประแดง สมุทรปราการ 10130', market: 'ร้านพูลสุข ตลาดน้ำบางน้ำผึ้ง อำเภอพระประแดง สมุทรปราการ', note: 'รหัสจอง', call: 'ถ้ามาไม่ได้ โทร 084 009 2266' },
    en: { compress: 'Compress massage', toksen: 'Tok sen massage', foot: 'Foot massage', body: 'Body massage', at: 'at Pulsuk', house: 'The compress house, 31 Moo 3, Bang Nam Phueng, Phra Pradaeng, Samut Prakan 10130', market: 'Pulsuk stall, Bang Nam Phueng Floating Market, Phra Pradaeng, Samut Prakan', note: 'Booking code', call: 'If you can’t come, please call +66 84 009 2266' },
  };
  function diary(b) {
    const w = WORDS[b.lang], utc = (minute) => new Date(Date.parse(b.day) + (minute - 420) * 6e4).toISOString().replace(/[-:]|\.\d+/g, ''), safe = (s) => s.replace(/[\\;,]/g, '\\$&').replace(/\n/g, '\\n');
    const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Pulsuk//Bookings//TH', 'BEGIN:VEVENT', `UID:${b.code}@pulsuk`, `DTSTAMP:${new Date(b.made).toISOString().replace(/[-:]|\.\d+/g, '')}`, `DTSTART:${utc(b.start)}`, `DTEND:${utc(b.start + b.minutes)}`,
      `SUMMARY:${safe(`${w[b.kind]} ${w.at}`)}`, `LOCATION:${safe(w[Times.place(b.day)])}`, `DESCRIPTION:${safe(`${w.note} ${b.code}\n${w.call}`)}`, 'END:VEVENT', 'END:VCALENDAR'];
    // A line may have 75 bytes at most. Longer ones go on in the next line, after a space.
    const fold = (line) => { let out = '', size = 0; for (const ch of line) { const n = text.encode(ch).length; if (size + n > 73) { out += '\r\n '; size = 1; } out += ch; size += n; } return out; };
    return new Response(lines.map(fold).join('\r\n') + '\r\n', { headers: { 'Content-Type': 'text/calendar; charset=utf-8', 'Content-Disposition': 'attachment; filename="pulsuk.ics"', 'Cache-Control': 'no-store' } });
  }

  /* ---------------------------------------------------------------- the group's own list, with names and numbers */
  const MONTHS = 90 * 864e5;
  const known = (token) => `${token} ${pin}`;        // with the code, so that a new code locks out everybody who came in with the old one
  const inside = (request) => { const token = request.headers.get('Cookie')?.match(/(?:^|; )list=([0-9a-f]{64})/)?.[1]; return token && sql('SELECT 1 FROM sessions WHERE token = ? AND until > ?', known(token), Date.now()).length ? token : null; };
  const cookie = (token, age, url) => `list=${token}; Path=/api/list; Max-Age=${age}; HttpOnly; SameSite=Strict${url.protocol === 'https:' ? '; Secure' : ''}`;
  async function list(request, url, ip, body) {
    const [, , , what, id] = url.pathname.split('/'), { method } = request;
    if (what === 'open' && method === 'POST') {
      if (!pin) return no(503, 'nopin');
      // Eight wrong codes from one address, and thirty an hour from all addresses together, also after a new start. Whoever is already in stays in.
      if (lately(`pin ${ip}`, 10).length >= 8 || sql('SELECT COUNT(*) AS n FROM wrong WHERE at > ?', Date.now() - 36e5)[0].n >= 30) return no(429, 'often');
      if (!/^(string|number)$/.test(typeof body?.pin) || String(body.pin).trim() !== String(pin)) { count(`pin ${ip}`, 10); sql('INSERT INTO wrong VALUES (?)', Date.now()); return no(403, 'pin'); }
      visits.delete(`pin ${ip}`);
      const token = hex(32); sql('INSERT INTO sessions VALUES (?, ?)', known(token), Date.now() + MONTHS);
      return json(204, null, { 'Set-Cookie': cookie(token, MONTHS / 1000, url) });
    }
    const token = inside(request); if (!token) return no(401, 'pin');
    if (!what && method === 'GET') {
      const { day } = clock();
      return json(200, { today: day, bookings: sql('SELECT code, day, start, minutes, kind, people, name, contact, note, lang, made, gone FROM bookings WHERE day >= ? ORDER BY day, start, made', day), closed: sql('SELECT id, day, "from", "to" FROM closed WHERE day >= ? ORDER BY day, "from"', day) });
    }
    if (what === 'leave' && method === 'POST') { sql('DELETE FROM sessions WHERE token = ?', known(token)); return json(204, null, { 'Set-Cookie': cookie('', 0, url) }); }
    if (what === 'bookings' && method === 'DELETE') { const row = sql('SELECT * FROM bookings WHERE code = ?', id || '')[0]; return row ? cancel(row, 'group') : no(404, 'none'); }
    if (what === 'closed' && method === 'POST') {
      const { day } = body || {}, [from, to] = [body?.from, body?.to].map((x) => (typeof x === 'object' ? NaN : +x)), today = clock().day;
      if (!Times.real(day) || day < today || day > Times.later(today, 366) || !Number.isInteger(from) || !Number.isInteger(to) || from < 0 || to > 1440 || from >= to) return no(422, 'hours');
      sql('INSERT INTO closed (day, "from", "to") VALUES (?, ?, ?)', day, from, to); tell(day); return json(201, {});
    }
    if (what === 'closed' && method === 'DELETE') { const row = sql('SELECT * FROM closed WHERE id = ?', +id || 0)[0]; if (!row) return no(404, 'none'); sql('DELETE FROM closed WHERE id = ?', row.id); tell(row.day); return json(200, {}); }
    return no(404, 'none');
  }

  /* ================================================================ one question, one answer */
  async function handle(request, ip = '') {
    const url = new URL(request.url), { method } = request, path = url.pathname;
    forget();
    // Only our own pages may write. Behind a tunnel they begin with https, but the request comes in here with http. So only the names are compared.
    const from = request.headers.get('Origin'); if (method !== 'GET' && from && from.replace(/^https?:\/\//, '') !== url.host) return no(403, 'origin');
    let body = null;
    if (method === 'POST') {
      if (+request.headers.get('Content-Length') > 8000) return no(413, 'long');
      let words = ''; if (request.body) for await (const piece of request.body.pipeThrough(new TextDecoderStream())) { words += piece; if (words.length > 8000) return no(413, 'long'); }        // it need not say how long it is, so not all of it is read first
      try { body = words ? JSON.parse(words) : {}; } catch { return no(400, 'json'); }
    }
    if (path === '/api/times' && method === 'GET') return json(200, { now: now().getTime(), days: taken(...range()) });
    if (path === '/api/live' && method === 'GET') return live();
    if (path === '/api/bookings' && method === 'POST') return book(body, ip);
    if (path === '/api/bookings' && method === 'GET') { const row = tried(url.searchParams.get('attempt') || ''); return row ? given(row) : no(404, 'none'); }        // did it arrive?
    const one = path.match(/^\/api\/bookings\/([A-Z2-9]{5})(\.ics)?$/);
    if (one) {
      const row = mine(one[1], url.searchParams.get('secret')); if (!row) return no(404, 'none');
      if (method === 'GET') return one[2] ? diary(row) : json(200, { booking: shown(row) });
      if (method === 'DELETE') return cancel(row, 'visitor');
    }
    if (/^\/api\/list(\/|$)/.test(path)) return list(request, url, ip, body);
    return no(404, 'none');
  }
  return { handle };
}
