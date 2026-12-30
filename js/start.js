/*
  The start page, which only the computer that runs the website can see. Every two seconds it asks the server (server/start.mjs)
  for the address in the Wi-Fi, the codes, and which phones have opened the website. So after a change of Wi-Fi it is right
  again by itself, and it notices when the website has been stopped.
*/
(() => {
  const root = document.querySelector('.start'), { gsap, Site } = window;
  if (!root || !Site) return;
  const $ = (s) => root.querySelector(s), html = document.documentElement;
  const put = (el, pair) => { el.innerHTML = `<span class="th" lang="th">${pair.th}</span><span class="en" lang="en">${pair.en}</span>`; Site.thaiLines(el); };        // only for our own words
  html.classList.add('is-ready');

  /* ================================================================ the code, sewn row by row, once from the left and once from the right */
  const code = $('.start-code'), cloth = $('.start-code g'), patch = $('.start-patch'), address = $('.start-address span');
  let shown, change = 0;
  function sew(rows) {
    cloth.replaceChildren(...rows.flatMap((row, y) => [...row.matchAll(/1+/g)].map(({ index: x, 0: run }) => {
      const p = document.createElementNS('http://www.w3.org/2000/svg', 'path'), w = run.length;
      p.setAttribute('d', `M${x} ${y}h${w}v1h${-w}z`); p.style.setProperty('--at', `${y * 30 + (y % 2 ? rows.length - x - w : x) * 9}ms`); return p;
    })));
  }
  /* The address is written as wide as the patch, from the first ink to the last. */
  const pen = document.createElement('canvas').getContext('2d');
  function fit() {
    pen.font = `300 100px ${getComputedStyle(address).fontFamily}`; const { actualBoundingBoxLeft: left, actualBoundingBoxRight: right } = pen.measureText(address.textContent);
    if (left + right > 0) { address.parentNode.style.setProperty('--wide', Math.max(8.2, (left + right) / 100).toFixed(3)); address.style.setProperty('--from', `${(left / 100).toFixed(3)}em`); }
  }
  document.fonts?.ready.then(fit); document.fonts?.addEventListener('loadingdone', fit);        // the letters may come later than the address
  function lead(next) {
    if (shown === next.address) return;
    const first = shown === undefined; shown = next.address; clearTimeout(change);
    const lay = () => {
      $('.start-none').hidden = !!next.address; $('.start-how').classList.toggle('is-off', !next.address); address.textContent = next.address || ''; fit();
      code.style.display = next.address ? '' : 'none'; cloth.replaceChildren(); if (next.code) sew(next.code);
      code.classList.remove('is-away'); code.classList.add('is-sewing');
    };
    if (first && !Site.calm) gsap.fromTo([patch, '.start-how', address.parentNode, '.start-guest'], { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 1, ease: 'expo.out', stagger: .08, clearProps: 'transform,opacity' });
    if (first || Site.calm) { lay(); return; }
    code.classList.add('is-away'); gsap.fromTo(address, { opacity: 1 }, { opacity: 0, duration: .18, ease: 'power2.out' });
    change = setTimeout(() => { lay(); gsap.fromTo(address, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: .5, ease: 'expo.out', overwrite: true }); }, 200);
  }

  /* ================================================================ the phones: one small compress on the patch for each */
  const NAMES = {
    iphone: { th: 'มีไอโฟนเปิดเว็บแล้ว', en: 'An iPhone has opened the website.' }, ipad: { th: 'มีไอแพดเปิดเว็บแล้ว', en: 'An iPad has opened the website.' },
    android: { th: 'มีมือถือแอนดรอยด์เปิดเว็บแล้ว', en: 'An Android phone has opened the website.' }, tablet: { th: 'มีแท็บเล็ตแอนดรอยด์เปิดเว็บแล้ว', en: 'An Android tablet has opened the website.' }, other: { th: 'มีอีกเครื่องเปิดเว็บแล้ว', en: 'Another device has opened the website.' },
  };
  const DAYS = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'], shelf = $('.start-guests');
  let count = -1, words = '';
  function greet(guests, online) {
    const n = guests.length, next = `${n} ${guests[0]} ${online}`; if (next === words) return; words = next;
    put($('.start-guest'), !online ? { th: '', en: '' } : !n ? { th: 'พอมีมือถือเปิดเว็บ ตรงนี้จะบอกเอง', en: 'When a phone opens the website, it shows here.' } : n === 1 ? NAMES[guests[0]] : { th: `มีอีก ${n} เครื่องเปิดเว็บแล้ว`, en: `${n} other devices have opened the website.` });
    patch.classList.toggle('is-found', n > 0);
    const seen = Math.min(n, 7); while (shelf.children.length > seen) shelf.lastChild.remove();
    while (shelf.children.length < seen) {
      const img = new Image(434, 597); img.alt = ''; img.src = `/img/day-${DAYS[(new Date().getDay() + shelf.children.length) % 7]}.webp`; shelf.append(img);
      if (Site.calm || count < 0) continue;
      // It drops onto the edge of the patch and is pressed flat for a moment where it lands.
      gsap.timeline({ defaults: { transformOrigin: '50% 100%' } }).fromTo(img, { y: -110 }, { y: 0, duration: .95, ease: 'bounce.out' }, 0).fromTo(img, { opacity: 0, rotate: -9 }, { opacity: 1, rotate: 0, duration: .34, ease: 'power2.out' }, 0)
        .to(img, { scaleX: 1.12, scaleY: .86, duration: .07, ease: 'power2.out' }, .33).to(img, { scaleX: 1, scaleY: 1, duration: .5, ease: 'elastic.out(1, .5)' }, .4);
    }
    count = n;
  }

  /* ================================================================ asking */
  let timer = 0, missed = 0, turn = 0;
  const running = (on) => { root.classList.toggle('is-off', !on); root.querySelectorAll('[data-when]').forEach((el) => { el.hidden = (el.dataset.when === 'on') !== on; }); root.querySelectorAll('.start-acts, .start-row').forEach((el) => { el.inert = !on; }); };
  async function ask() {
    clearTimeout(timer); const mine = ++turn; let now = null;
    try { const r = await fetch('/start/now', { cache: 'no-store' }); if (r.ok) now = await r.json(); } catch { /* the website has stopped */ }
    if (mine !== turn) return;        // asked again meanwhile
    missed = now ? 0 : missed + 1;
    if (now) {
      const pin = $('[data-pin]'); if (pin.textContent !== now.pin) pin.replaceChildren(...now.pin.match(/.{1,3}/g).map((part) => { const s = document.createElement('span'); s.textContent = part; return s; }));
      running(true); lead(now); greet(now.guests, !!now.address);
    } else if (missed > 1) running(false);
    timer = setTimeout(ask, document.hidden ? 20000 : missed === 1 ? 700 : 2000);
  }
  document.addEventListener('visibilitychange', () => { if (!document.hidden) ask(); });
  addEventListener('online', ask); ask();
})();
