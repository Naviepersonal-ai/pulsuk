/*
  Runs the website together with its bookings on this computer:   node server/local.mjs
  Every phone and computer in the same Wi-Fi can open it. The bookings are kept in the folder data/, which is never sent to anybody.
*/
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';
import { DatabaseSync } from 'node:sqlite';
import { createBookings } from './bookings.mjs';
import { createStart, meet } from './start.mjs';

const HERE = fileURLToPath(new URL('..', import.meta.url)), DATA = process.env.PULSUK_DATA || join(HERE, 'data'), PORT = +process.env.PORT || 4280;

await meet(PORT, DATA);        // already running in another window? Then this ends here

/* ---------------------------------------------------------------- what is kept */
const file = join(DATA, 'bookings.db'), pinFile = join(DATA, 'list-code.txt'), ready = new Map();
function sql(text, ...values) { if (!ready.has(text)) ready.set(text, db.prepare(text)); return ready.get(text).all(...values); }
let db, pin, bookings;
try {
  mkdirSync(DATA, { recursive: true, mode: 0o700 });
  db = new DatabaseSync(file, { timeout: 2000 });
  /* Only one program may use the file: a second one could not tell the pages of the first that somebody has booked. A booking is really
     on the disk before the visitor hears of it, and what is deleted leaves no traces in the files. */
  db.exec('PRAGMA locking_mode = EXCLUSIVE; PRAGMA journal_mode = TRUNCATE; PRAGMA fullfsync = ON; PRAGMA secure_delete = ON; BEGIN IMMEDIATE; COMMIT');
  if (sql('PRAGMA quick_check')[0].quick_check !== 'ok') throw Object.assign(new Error('damaged'), { errcode: 11 });
  if (!existsSync(pinFile) || !readFileSync(pinFile, 'utf8').trim()) writeFileSync(pinFile, String(crypto.getRandomValues(new Uint32Array(1))[0] % 900000 + 100000) + '\n', { mode: 0o600 });
  pin = readFileSync(pinFile, 'utf8').trim();
  bookings = createBookings({ sql, pin });
} catch (e) {
  if (!e.errcode && !e.syscall) throw e;        // a mistake in the program, not in the files
  const kind = e.errcode & 255;
  console.error(`\n${kind === 5 ? 'The website is already running in another window. Use that one, or close it first.'
    : kind === 11 || kind === 26 ? `The file with the bookings is damaged:\n  ${file}\nNothing was changed. Put back a copy of it from before (Time Machine, for example). If there is none, give the file another name: the website then starts without any bookings, so ask everybody who has booked.`
    : `The bookings cannot be saved in this folder:\n  ${DATA}\nIs the disk full, or are you not allowed to write there? (${e.message})`}\n`);
  process.exit(1);
}
const start = createStart({ data: DATA, pin });

/* ---------------------------------------------------------------- the pages. Only these files can be seen from outside. */
const PUBLIC = /^\/(?:index\.html|book\.html|list\.html|404\.html|pulsuk\.vcf|(?:css|js|img|fonts)\/[\w./-]+)$/;
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.woff2': 'font/woff2', '.vcf': 'text/vcard; charset=utf-8', '.txt': 'text/plain; charset=utf-8' };
const plain = (res, status, words) => { res.writeHead(status, { 'Content-Type': 'text/plain; charset=utf-8' }); res.end(words); };
/* Everybody gets the same copy of a file. With a copy for each visitor, or for each way to write its name (/js//APP.js), the memory would fill up. */
const copies = new Map();
function copy(file, info, tag, zip) {
  const key = `${info.ino} ${zip}`; let one = copies.get(key);
  if (one?.tag !== tag) { one = { tag, body: readFile(file).then((b) => (zip ? gzipSync(b) : b)) }; one.body.catch(() => copies.delete(key)); copies.set(key, one); }
  return one.body;
}
async function page(path, req, res, status = 200) {
  const name = path === '/' ? '/index.html' : path, file = join(HERE, name);
  const info = PUBLIC.test(name) && !name.includes('/.') && await stat(file).catch(() => null);
  if (!info || !info.isFile()) { if (status === 200 && /text\/html/.test(req.headers.accept)) return page('/404.html', req, res, 404); plain(res, 404, 'Not found'); return; }        // somebody who has mistyped an address gets a page, a program two words
  if (!/^(GET|HEAD)$/.test(req.method)) { plain(res, 405, 'Not possible'); return; }
  const tag = `"${info.size.toString(36)}-${Math.floor(info.mtimeMs).toString(36)}"`, type = TYPES[extname(name)] || 'application/octet-stream', head = { 'Content-Type': type, 'Cache-Control': name === '/list.html' ? 'no-store' : 'no-cache', ETag: tag, 'X-Content-Type-Options': 'nosniff' };
  if (status === 200 && req.headers['if-none-match'] === tag) { res.writeHead(304, head); res.end(); return; }
  const zip = /^text|svg/.test(type) && /\bgzip\b/.test(req.headers['accept-encoding'] || ''), body = await copy(file, info, tag, zip);
  if (zip) { head['Content-Encoding'] = 'gzip'; head.Vary = 'Accept-Encoding'; }
  res.writeHead(status, { ...head, 'Content-Length': body.length }); res.end(req.method === 'HEAD' ? undefined : body);
}

/* ---------------------------------------------------------------- questions about bookings, handed on as the same kind of request that Cloudflare uses */
async function api(req, res) {
  const chunks = []; let size = 0;
  for await (const c of req) { size += c.length; if (size > 20000) { res.writeHead(413); res.end(); return; } chunks.push(c); }
  let host = 'localhost'; try { ({ host } = new URL(`http://${req.headers.host}`)); } catch { /* nonsense */ }
  const request = new Request(`http://${host}${req.url}`, { method: req.method, headers: Object.entries(req.headers).filter(([k, v]) => typeof v === 'string' && !k.startsWith(':')), body: /^(GET|HEAD)$/.test(req.method) ? undefined : Buffer.concat(chunks) });
  const answer = await bookings.handle(request, req.socket.remoteAddress);
  res.writeHead(answer.status, Object.fromEntries(answer.headers));
  if (!answer.body) { res.end(); return; }
  const reader = answer.body.getReader(); res.on('close', () => reader.cancel().catch(() => {}));
  for (;;) { const { done, value } = await reader.read(); if (done) break; res.write(value); }
  res.end();
}

/* Whatever goes wrong with one question, the website goes on. */
function trouble(e, res) {
  if (e.code !== 'ECONNRESET') console.error(new Date().toLocaleString('en-GB'), e.errcode ? `The bookings could not be read or written: ${e.message}` : e);        // that one is only a visitor who has left
  if (!res.headersSent) res.writeHead(500); res.end();
}
const server = createServer((req, res) => {
  let path; try { path = decodeURIComponent(req.url.split('?')[0]); } catch { plain(res, 404, 'Not found'); return; }
  if (start.answers(req, res, path)) return;
  if (/^(TRACE|TRACK)$/.test(req.method)) { plain(res, 405, 'Not possible'); return; }
  (path.startsWith('/api/') ? api(req, res) : page(path, req, res)).catch((e) => trouble(e, res));
});
start.listen(server, PORT);
