/*
  The start page, http://localhost:4280/start, and everything that has to do with starting the website.
  The page shows the code for a phone and the group's code, so only the computer that runs the website may see it.
    await meet(port, data)             when the website is already running in another window, this only opens its page and ends here
    const start = createStart({ data, pin });
    start.answers(req, res, path)      true when this file has answered the request. It also notices when a phone opens the website
    start.listen(server, port)         starts the server and says so in the window
  "Start website.command" sets PULSUK_OPEN. Then the start page opens in the browser too, and if another program uses the port,
  the website takes the next one. PULSUK_OPEN=print only prints the address, for tests.
*/
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { chmodSync, mkdirSync, readdirSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { networkInterfaces } from 'node:os';
import { join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { fileURLToPath } from 'node:url';
import { qr } from './qr.mjs';

const HOME = fileURLToPath(new URL('..', import.meta.url)), PAGE = new URL('start.html', import.meta.url);
const SELF = ['127.0.0.1', '::1', '::ffff:127.0.0.1'], plain = (address = '') => address.replace(/^::ffff:/, '').replace(/%.*$/, '');

/* Names and telephone numbers are kept in this folder: nobody else who uses this computer may read it. */
function lock(data) {
  const only = (path, mode) => { try { chmodSync(path, mode); } catch { /* a USB stick does not know who owns a file */ } };
  only(data, 0o700); readdirSync(data).filter((name) => /^(bookings\.db|list-code\.txt|door\.db)/.test(name)).forEach((name) => only(join(data, name), 0o600));
}

/* The address of this computer in the Wi-Fi, asked anew every time, because it changes with the Wi-Fi.
   en0, en1, … are Wi-Fi and cables. The other names belong to VPNs and to computers inside the computer: no phone gets there.
   169.254… means that no Wi-Fi has given out an address. */
const addresses = () => Object.entries(networkInterfaces()).flatMap(([name, list]) => list.map((n) => ({ name, ...n })));
function wifi() {
  const real = addresses().filter((n) => n.family === 'IPv4' && !n.internal && !n.address.startsWith('169.254.') && !/^(utun|tun|tap|ppp|ipsec|vmnet|vnic|docker|veth|br-|virbr|wg|zt|tailscale)/.test(n.name));
  return (real.find((n) => /^(en|eth|wl|wi-?fi)/i.test(n.name)) || real[0])?.address;
}

/* ---------------------------------------------------------------- starting */
const open = process.env.PULSUK_OPEN;
const ask = (port) => fetch(`http://127.0.0.1:${port}/start/now`, { signal: AbortSignal.timeout(2000) }).then((r) => r.json()).catch(() => null);
function show(port) {
  const page = `http://localhost:${port}/start`;
  if (open === 'print') console.log(`\nWould open ${page}`); else if (open) spawn('open', [page], { stdio: 'ignore' }).on('error', () => {});
  return page;
}
const RUNNING = (page) => `
  The website is running. Please keep this window open.
  To stop it, close this window. If your Mac asks, choose Terminate.

  เว็บทำงานอยู่ เปิดหน้าต่างนี้ทิ้งไว้นะ
  ถ้าจะหยุดเว็บ ปิดหน้าต่างนี้ได้เลย ถ้าเครื่องถาม ให้กดสิ้นสุด (Terminate)

  The code for your phone / โค้ดสำหรับมือถือ
  ${page}
`;
const TWICE = (page) => `
  The website is already running in another window. That one has to stay open.
  You can close this one.

  เว็บทำงานอยู่แล้วในอีกหน้าต่างหนึ่ง เปิดหน้าต่างนั้นทิ้งไว้นะ
  หน้าต่างนี้ปิดได้เลย

  ${page}
`;
/* Is the website of this folder already running? Then its page is opened, and that is all. Asked before the bookings are opened, which only one can do at a time.
   Whoever double-clicks twice starts it twice at almost the same moment. So there is a door that lets in one after the other: the second one
   waits until the first one runs. The door is a lock on an empty file, and it opens by itself when a program ends or crashes. */
let door;
export async function meet(first, data) {
  if (open && data) try { mkdirSync(data, { recursive: true, mode: 0o700 }); door = new DatabaseSync(join(data, 'door.db'), { timeout: 8000 }); door.exec('BEGIN EXCLUSIVE'); } catch { /* then without a door */ }
  const port = open && (await Promise.all(Array.from({ length: 21 }, async (_, i) => (await ask(first + i))?.home === HOME && first + i))).find(Boolean);
  if (port) { console.log(TWICE(show(port))); process.exit(0); }
}

export function createStart({ data, pin }) {
  lock(data);
  const me = crypto.randomUUID(), guests = new Map();        // every phone and computer that has opened a page, and what it is

  /* ---------------------------------------------------------------- who may see the start page
     Only a browser on this computer that has asked for it by the name localhost. Another name that leads here could be a trick of
     a strange web page, and a request that says it came a longer way was passed on by some program for somebody else. */
  function mine(req) {
    const { remoteAddress, localPort } = req.socket;
    return SELF.includes(remoteAddress) && [`localhost:${localPort}`, `127.0.0.1:${localPort}`].includes(req.headers.host) && req.method === 'GET'
      && !Object.keys(req.headers).some((k) => /^(forwarded|via|x-forwarded.*|x-real-ip|x-client-ip|true-client-ip|cf-.*)$/.test(k));
  }
  function now(port) {
    const ip = wifi(), address = ip && `${ip}:${port}`;
    // After a change of Wi-Fi a phone has to come again. Only those that came to an address this computer still has are counted.
    const here = [...guests.values()].filter(({ to }) => addresses().some((n) => n.address === to)).map(({ kind }) => kind);
    return { me, home: HOME, pin, address, code: address && qr(`http://${address}`), guests: here };
  }

  const KINDS = [['iphone', /iPhone/], ['ipad', /iPad/], ['android', /Android.*Mobile/], ['tablet', /Android/]];
  function notice(req) {
    const from = plain(req.socket.remoteAddress); if (req.method !== 'GET' || addresses().some((n) => n.address === from)) return;        // this computer itself
    guests.set(from, { to: plain(req.socket.localAddress), kind: KINDS.find(([, sign]) => sign.test(req.headers['user-agent']))?.[0] || 'other' }); if (guests.size > 200) guests.delete(guests.keys().next().value);
  }

  const HEAD = { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff', 'X-Frame-Options': 'DENY', 'Content-Security-Policy': "frame-ancestors 'none'", 'Cross-Origin-Resource-Policy': 'same-origin', 'Referrer-Policy': 'no-referrer' };
  function answers(req, res, path) {
    if (/^\/((index|book|list)\.html)?$/.test(path)) notice(req);
    if (!/^\/start(\/|$)/.test(path)) return false;
    const say = (status, type, body) => { res.writeHead(status, { ...HEAD, 'Content-Type': `${type}; charset=utf-8` }); res.end(body); }, no = () => say(404, 'text/plain', 'Not found');
    if (!mine(req)) no();
    else if (path === '/start') readFile(PAGE).then((page) => say(200, 'text/html', page), no);
    // The code itself only goes to the start page, not to another page that is open in the same browser.
    else if (path === '/start/now' && /^(same-origin)?$/.test(req.headers['sec-fetch-site'] || '')) say(200, 'application/json', JSON.stringify(now(req.socket.localPort)));
    else no();
    return true;
  }

  async function listen(server, first) {
    for (let port = first; port <= (open ? first + 20 : first); port++) {
      try { server.listen(port); await once(server, 'listening'); } catch (e) {
        if (e.code !== 'EADDRINUSE') throw e;
        await meet(port); continue;
      }
      // Another program may hold a part of the port without anybody noticing. So the website asks itself once whether it can be reached.
      if ((await ask(port))?.me !== me) { const closed = once(server, 'close'); server.close(); server.closeAllConnections(); await closed; continue; }
      server.on('error', (e) => console.error(e));
      // A Mac that nobody touches falls asleep after a few minutes, and the website with it. This keeps it awake as long as the website runs. Closing the lid still works.
      if (open && process.platform === 'darwin') spawn('caffeinate', ['-i', '-w', process.pid], { stdio: 'ignore' }).on('error', () => {});
      door?.close(); console.log(RUNNING(show(port))); return;
    }
    console.error(`Port ${first} is already in use. Is the website running in another window?`); process.exit(1);
  }
  return { answers, listen };
}
