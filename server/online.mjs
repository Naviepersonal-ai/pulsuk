/*
  The bookings on the internet, at Cloudflare. put-online.mjs sends this file there, wrangler.jsonc has the settings.
  Cloudflare hands out the pages and pictures by itself. Only questions to /api/ and unknown addresses come here.
*/
import { DurableObject } from 'cloudflare:workers';
import { createBookings } from './bookings.mjs';

const HOUR = 36e5, DAY = 24 * HOUR;

/* There is only one of these in the whole world. It answers one question after the other and keeps the bookings in a small
   database of its own. That is why two people can never get the same time. When nobody asks anything, it goes to sleep. */
export class Bookings extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.sql = (text, ...values) => ctx.storage.sql.exec(text, ...values).toArray();
    this.bookings = createBookings({ sql: this.sql, pin: env.LIST_PIN });
    this.alarm();
  }
  /* Wakes it once a day even if nobody comes: old names and numbers are deleted on waking. */
  alarm() { this.ctx.storage.setAlarm(Date.now() + DAY); }

  /* bookings.mjs counts in its memory how often one visitor books, but sleep wipes the memory. So the database counts too:
     120 bookings an hour, all visitors together. */
  async fetch(request) {
    if (request.method === 'POST' && new URL(request.url).pathname === '/api/bookings' && this.sql('SELECT count(*) AS n FROM bookings WHERE made > ?', Date.now() - HOUR)[0].n >= 120) return Response.json({ problem: 'often' }, { status: 429 });
    return this.bookings.handle(request, home(request.headers.get('CF-Connecting-IP') || ''));
  }
}

/* Where a visitor is, for the limits in bookings.mjs. Cloudflare writes this header itself, nobody can fake it.
   With IPv6 a phone changes the second half of its address all the time, so only the first half counts. */
function home(ip) {
  const [a, b] = ip.split('::').map((half) => half.split(':'));
  return (b ? [...a, ...Array(8 - a.length - b.length).fill('0'), ...b] : a).slice(0, 4).join(':');
}

export default {
  fetch(request, env) {
    if (!new URL(request.url).pathname.startsWith('/api/')) return env.ASSETS.fetch(request);        // 404.html
    // The name must stay, the bookings belong to it. apac-se: they are kept in South East Asia, near the visitors.
    return env.BOOKINGS.getByName('pulsuk', { locationHint: 'apac-se' }).fetch(request);
  },
};
