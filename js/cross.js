/*
  From page to page. The booking page is a sheet of cloth that is pulled down over the main page by the tab in the header, and
  rolled up again on the way back. The browser shows a picture of the old page and the new page at the same time, and css/chrome.css
  moves them ("from page to page"). Chrome and Safari can do that. Everywhere else, and with "reduce motion", the page simply changes.
  This file stands in the <head>, because it has to be there before the new page is seen for the first time.
    Crossing.back         true on the main page for somebody who comes from the booking page
    Crossing.wait(job)    the cloth does not move before this promise is done. It never waits for long
    Crossing.over         a promise: the cloth has come to rest, or there was none
    Crossing.covers       a promise: the cloth is before the whole window, or there was none. Then it only has a little way to go
*/
(() => {
  const html = document.documentElement, LONGEST = 1100, jobs = [];        // in milliseconds
  const isBook = (url) => { try { return /\/book(\.html)?$/.test(new URL(url).pathname); } catch { return false; } }, here = isBook(location.href), cameFrom = () => window.navigation?.activation?.from?.url || document.referrer;
  let rest, shut; const over = new Promise((done) => { rest = done; }), covers = Promise.race([over, new Promise((done) => { shut = done; })]);
  window.Crossing = { back: !here && isBook(cameFrom()), wait(job) { jobs.push(job); }, over, covers };
  if (!('onpagereveal' in window)) rest();

  const clean = () => { html.classList.remove('crossing', 'is-down', 'is-up', 'is-going'); html.style.viewTransitionName = ''; };
  const dress = () => { html.classList.add('crossing'); html.style.viewTransitionName = here ? 'sheet' : ''; };        // one of the two pages is the sheet, the other one lies under it

  addEventListener('pageswap', ({ viewTransition: vt, activation }) => {
    if (!vt) return;
    const to = activation?.entry?.url; if (to && isBook(to) === here) vt.skipTransition(); else dress();
  });
  addEventListener('pagehide', clean);        // the browser may keep this page for the back button
  addEventListener('pagereveal', ({ viewTransition: vt }) => {
    clean();
    const from = cameFrom(); if (vt && from && isBook(from) === here) { vt.skipTransition(); rest(); return; }
    if (!vt) { rest(); return; }
    dress(); html.classList.add(here ? 'is-down' : 'is-up');
    // The scripts at the end of the page hand in their jobs while the page is being read.
    const read = new Promise((done) => { if (document.readyState === 'loading') addEventListener('DOMContentLoaded', done, { once: true }); else done(); });
    Promise.race([read.then(() => Promise.allSettled(jobs)), new Promise((done) => setTimeout(done, LONGEST))]).then(() => requestAnimationFrame(() => { if (html.classList.contains('crossing')) html.classList.add('is-going'); setTimeout(shut, 260); }));        // unless it has been broken off meanwhile
    vt.finished.catch(() => { /* skipped: the new page is simply there */ }).then(() => { clean(); rest(); });
  });
})();
