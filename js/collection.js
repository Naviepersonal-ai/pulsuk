/* The collection: a title threaded through the neck ring, then the pieces on a line that can be dragged. */
(() => {
  const root = document.querySelector('.collection');
  if (!root) return;
  const { gsap, ScrollTrigger, Site } = window;
  const $ = (s) => root.querySelector(s), $$ = (s) => [...root.querySelectorAll(s)];

  if (Site.calm) root.classList.add('is-still');
  else {
    const words = $$('.collection-word'), ring = $('.collection-ring'), thread = $('.collection-thread');
    const width = () => words[0].offsetWidth;
    // GSAP would turn the "translate" of the stylesheet into fixed pixels. As percentages it stays right after a resize, and x and y are free.
    gsap.set(ring, { translate: 'none', xPercent: -48.5, yPercent: -41.5, x: 0, y: 0 }); gsap.set(words, { translate: 'none', yPercent: -50, y: 0 });
    const line = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: thread, start: 'top 85%', end: 'bottom bottom', scrub: .6, invalidateOnRefresh: true } });
    const to = () => -Math.max(width() - innerWidth * .62, width() * .52);
    // A long title on a narrow screen starts further out. Otherwise a link would land here with the end of the part above still on screen.
    const from = () => Math.max(innerWidth * .96, ($('.collection-lead').offsetLeft - .365 * to()) / .635);
    line.fromTo(words, { x: from }, { x: to, duration: 1 }, 0)
      .fromTo(ring, { rotation: -20, scale: .74 }, { rotation: -3, scale: 1, duration: .5, ease: 'sine.out' }, 0)
      .to(ring, { rotation: 4, scale: 1.03, duration: .5 }, .5)
      .fromTo('.collection-lead', { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: .14, ease: 'power2.out' }, .42);
    // A link to this part lands where the title begins at the left edge, right above its sentence.
    const aim = () => { const { start, end } = line.scrollTrigger; root.dataset.offset = Math.round(root.getBoundingClientRect().top + scrollY - start - (end - start) * (from() - $('.collection-lead').offsetLeft) / (from() - to())); };
    aim(); ScrollTrigger.addEventListener('refresh', aim);
    // The ring leans a little towards the pointer, like something hanging in the air.
    const tx = gsap.quickTo(ring, 'x', { duration: 1.1, ease: 'power3' }), ty = gsap.quickTo(ring, 'y', { duration: 1.1, ease: 'power3' });
    $('.collection-view').addEventListener('pointermove', (e) => { if (e.pointerType !== 'mouse') return; tx((e.clientX / innerWidth - .5) * 26); ty((e.clientY / innerHeight - .5) * 20); }, { passive: true });
  }

  /* ---------------------------------------------------------------- the line of pieces
     Underneath is an ordinary sideways scroller, so touch, trackpad and keyboard work by themselves.
     This adds dragging with a mouse, and lets the pieces lean the way hanging things do. */
  const line = $('.works'), works = $$('.work'), cord = $('.works-cord'), [back, next] = $$('.works-step');
  const pictures = works.map((w) => w.querySelector('.work-picture'));
  const far = () => Math.max(1, line.scrollWidth - line.clientWidth);
  let raf = 0, last = 0, spot = line.scrollLeft, lean = 0, leanV = 0, glide = 0, held = null, target = null, exact = spot;

  function move(now) {
    const dt = Math.min(.04, Math.max(.001, (now - last) / 1000)); last = now;
    // The browser rounds scrollLeft, so the exact place is kept here. Without it the last small steps would be lost.
    if ((target === null && !glide) || Math.abs(exact - line.scrollLeft) > 1.5) exact = line.scrollLeft;
    if (target !== null) { exact += (target - exact) * (1 - Math.exp(-dt * 7)); if (Math.abs(target - exact) < .6) { exact = target; target = null; } line.scrollLeft = exact; }
    else if (!held && glide) { exact += glide * dt; line.scrollLeft = exact; glide *= Math.exp(-dt * 3.2); if (Math.abs(glide) < 12 || exact < 0 || exact > far()) glide = 0; }
    const speed = (line.scrollLeft - spot) / dt; spot = line.scrollLeft;
    const pull = Site.calm ? 0 : Math.max(-6, Math.min(6, speed * .0042));
    leanV += ((pull - lean) * 90 - leanV * 9) * dt; lean += leanV * dt;
    pictures.forEach((p, i) => { p.style.transform = Math.abs(lean) < .01 ? '' : `rotate(${(lean * (.75 + (i % 3) * .22)).toFixed(3)}deg)`; });
    cord.style.setProperty('--far', (.12 + .88 * line.scrollLeft / far()).toFixed(4));
    back.setAttribute('aria-disabled', line.scrollLeft < 4); next.setAttribute('aria-disabled', line.scrollLeft > far() - 4);        // not "disabled": that would throw the keyboard focus out
    const busy = held || target !== null || glide || Math.abs(speed) > 1 || Math.abs(lean) > .02 || Math.abs(leanV) > .05;
    raf = busy ? requestAnimationFrame(move) : 0;
  }
  const wake = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(move); } };
  line.addEventListener('scroll', wake, { passive: true });
  // Whoever touches the line takes over from any movement still under way.
  ['wheel', 'pointerdown'].forEach((type) => line.addEventListener(type, () => { target = null; glide = 0; }, { passive: true }));
  addEventListener('resize', wake);

  const stop = (i) => { const w = works[i]; return Math.max(0, Math.min(far(), w.offsetLeft - (line.clientWidth - w.offsetWidth) / 2)); };
  const nearest = () => { const x = target ?? line.scrollLeft; let best = 0; works.forEach((_, i) => { if (Math.abs(stop(i) - x) < Math.abs(stop(best) - x)) best = i; }); return best; };
  const go = (step) => {
    const x = target ?? line.scrollLeft, least = line.clientWidth * .18; let i = nearest();
    // Near either end the resting places lie close together, so keep going until the line really moves.
    do i += step; while (works[i] && Math.abs(stop(i) - x) < least);
    let to = works[i] ? stop(i) : (step > 0 ? far() : 0);
    if (far() - to < least) to = far(); else if (to < least) to = 0;        // and no last step that hardly moves
    rollTo(to);
  };
  const rollTo = (to) => { glide = 0; if (Site.calm) line.scrollLeft = to; else target = to; wake(); };
  back.addEventListener('click', () => go(-1)); next.addEventListener('click', () => go(1));
  line.addEventListener('keydown', (e) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key], end = { Home: 0, End: far() }[e.key];
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    if (step) { e.preventDefault(); go(step); } else if (end >= 0) { e.preventDefault(); rollTo(end); }
  });

  // With the keyboard, the piece that has the focus comes to the middle. Tab also brings its picture and name into view:
  // a whole piece can be taller than the window, and then the browser leaves it where it is.
  let key = '';
  addEventListener('keydown', (e) => { key = e.key; }, true);
  line.addEventListener('focusin', (e) => {
    const i = works.findIndex((w) => w.contains(e.target));
    if (i < 0 || !e.target.matches(':focus-visible') || e.target.hasAttribute('data-quiet')) return;
    rollTo(stop(i));
    if (key === 'Tab') requestAnimationFrame(() => {
      const { top } = pictures[i].getBoundingClientRect(), header = document.querySelector('.header').offsetHeight, high = top - header - 14;
      const by = high < 0 ? high : Math.max(0, Math.min(high, works[i].querySelector('.work-name').getBoundingClientRect().bottom + 14 - innerHeight));
      if (Math.abs(by) > 1) Site.scrollTo(pictures[i], { instant: true, offset: top - header - by });
    });
  });

  let dragged = false;
  line.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse' || e.button) return;
    held = { x: e.clientX, from: line.scrollLeft, px: e.clientX, pt: e.timeStamp, v: 0, id: e.pointerId }; dragged = false;
  });
  line.addEventListener('pointermove', (e) => {
    if (!held || e.pointerId !== held.id) return;
    if (!e.buttons) { drop(e); return; }        // let go somewhere we could not see
    const d = e.clientX - held.x;
    if (!dragged) { if (Math.abs(d) < 6) return; dragged = true; line.setPointerCapture(held.id); line.classList.add('is-held'); }
    line.scrollLeft = held.from - d;
    const dt = Math.max(1, e.timeStamp - held.pt); held.v = held.v * .7 + (held.px - e.clientX) / dt * 1000 * .3; held.px = e.clientX; held.pt = e.timeStamp; wake();
  });
  const drop = (e) => {
    if (!held) return; const h = held; held = null; line.classList.remove('is-held');
    if (dragged) { glide = Site.calm || e.timeStamp - h.pt > 90 ? 0 : Math.max(-4200, Math.min(4200, h.v)); wake(); }
  };
  line.addEventListener('pointerup', drop); line.addEventListener('pointercancel', drop); line.addEventListener('lostpointercapture', drop);
  line.addEventListener('dragstart', (e) => e.preventDefault());
  line.addEventListener('click', (e) => { if (dragged) { e.stopPropagation(); e.preventDefault(); dragged = false; } }, true);
  wake();

  if (!Site.calm) {
    gsap.set(works, { x: 160, opacity: 0 });
    ScrollTrigger.create({ trigger: line, start: 'top 78%', once: true, onEnter: () => gsap.to(works, { x: 0, opacity: 1, duration: 1.25, ease: 'expo.out', stagger: .08, clearProps: 'transform,opacity' }) });
  }

  /* ---------------------------------------------------------------- one piece, up close
     The picture travels from its place on the line into the detail view, and back again. */
  const box = $('.piece'), stage = box.querySelector('.piece-picture'), text = box.querySelector('.piece-text'), dark = box.querySelector('.piece-dark'), tools = [...box.querySelectorAll('button')];
  // Things fade with opacity, not visibility: hiding the focused link would throw the keyboard out of the dialog.
  let at = -1, flight = null, closing = false, leaving = false, opened = 0;
  const thumb = () => pictures[at].querySelector('img'), shown = () => [stage.querySelector('img'), ...text.children];
  function show(i) {
    at = (i + works.length) % works.length;
    const small = thumb(), big = new Image(), full = new Image(), w = +small.getAttribute('width'), h = +small.getAttribute('height');
    // It gets its size from here, so the flight can be measured before the large file has arrived. Until then it shows the small one.
    big.width = w; big.height = h; big.style.width = `min(100%, ${w}px, ${w / h} * var(--tall))`; big.alt = small.alt;
    big.decoding = 'sync'; big.src = small.currentSrc || small.src;
    full.src = small.src; full.decode().then(() => { big.src = full.src; }, () => {});
    stage.classList.toggle('is-dark-topped', small.hasAttribute('data-dark-top'));
    big.toggleAttribute('data-soft', small.hasAttribute('data-soft'));
    if (small.dataset.altTh) { big.dataset.altTh = small.dataset.altTh; big.dataset.altEn = small.dataset.altEn; }
    stage.replaceChildren(big); text.replaceChildren(works[at].querySelector('.work-detail').content.cloneNode(true)); box.scrollTop = 0;
    return big;
  }
  function between(img) { // how to lay the big picture exactly over the small one
    const a = thumb().getBoundingClientRect(), b = img.getBoundingClientRect();
    return { x: a.left - b.left, y: a.top - b.top, scale: a.width / b.width };
  }
  function open(i) {
    const img = show(i); closing = false; opened = performance.now();
    Site.giveFocus(works[i].querySelector('.work-open'));          // where the keyboard returns to; Safari does not focus a button that is pressed
    Site.halt(); box.showModal(); box.focus(); box.scrollTop = 0;      // showModal scrolls to the first link, which is far down on a phone
    if (Site.calm) return;
    flight?.kill();
    const hide = thumb();
    flight = gsap.timeline({ onComplete: () => { hide.style.visibility = ''; } })
      .set(hide, { visibility: 'hidden' }, .04)                   // the large picture lies exactly over it, and needs a frame or two to be painted
      .fromTo(dark, { opacity: 0 }, { opacity: 1, duration: .45, ease: 'power2.out' }, 0)
      .fromTo(img, { ...between(img), transformOrigin: '0 0' }, { x: 0, y: 0, scale: 1, duration: .85, ease: 'expo.out', clearProps: 'transform' }, 0)
      .fromTo(text.children, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: .7, ease: 'expo.out', stagger: .05, clearProps: 'all' }, .18)
      .fromTo(tools, { opacity: 0 }, { opacity: 1, duration: .3, clearProps: 'all' }, .3);
  }
  function shut() {
    if (closing || !box.open) return;
    const img = stage.querySelector('img'), done = () => { closing = false; thumb().style.visibility = ''; gsap.set(tools, { clearProps: 'all' }); box.close(); };
    if (Site.calm || !img) { done(); return; }
    closing = true;
    const now = { x: +gsap.getProperty(img, 'x'), y: +gsap.getProperty(img, 'y'), scale: +gsap.getProperty(img, 'scaleX') };      // it may still be flying in
    flight?.kill(); gsap.killTweensOf(shown());                   // the next piece may still be coming in
    thumb().decoding = 'sync';                                    // so that it is there in the very frame the large one goes
    line.scrollLeft = stop(at); spot = line.scrollLeft;           // bring its place back on screen first
    works.forEach((w, i) => { w.querySelector('.work-picture img').style.visibility = i === at ? 'hidden' : ''; });
    gsap.set(img, { clearProps: 'transform' }); const home = between(img); gsap.set(img, { ...now, transformOrigin: '0 0' });
    flight = gsap.timeline({ onComplete: done })
      .to(text.children, { opacity: 0, duration: .18, ease: 'power1.out' }, 0).to(tools, { opacity: 0, duration: .15 }, 0)
      .to(img, { ...home, opacity: 1, duration: .5, ease: 'power3.inOut' }, 0)
      .to(dark, { opacity: 0, duration: .4, ease: 'power1.inOut' }, .12);
  }
  function turn(step) {
    if (closing) return;
    if (text.contains(document.activeElement)) box.focus();        // the words are about to be replaced
    flight?.progress(1); gsap.killTweensOf(shown());
    if (Site.calm) { show(at + step); return; }
    flight = gsap.timeline()
      .to(shown(), { opacity: 0, x: `-=${36 * step}`, duration: .16, ease: 'power1.out' })
      .add(() => { show(at + step); gsap.fromTo(shown(), { opacity: 0, x: 56 * step }, { opacity: 1, x: 0, duration: .55, ease: 'expo.out', stagger: .03, clearProps: 'transform,opacity' }); });
  }
  /* On a touch screen a swipe to the side turns to the next piece. The picture goes along with the finger. */
  let swipe = null;
  box.addEventListener('pointerdown', (e) => { swipe = e.pointerType === 'mouse' || !e.isPrimary || e.target.closest('button, a') ? null : { id: e.pointerId, x: e.clientX, y: e.clientY, t: e.timeStamp, on: false }; });
  box.addEventListener('pointermove', (e) => {
    if (!swipe || e.pointerId !== swipe.id || closing) return;
    const dx = e.clientX - swipe.x;
    if (!swipe.on) { if (Math.abs(dx) < 10 || Math.abs(dx) < Math.abs(e.clientY - swipe.y) * 1.2) return; swipe.on = true; flight?.progress(1); gsap.killTweensOf(shown()); gsap.set(shown(), { clearProps: 'transform,opacity' }); }
    if (!Site.calm) gsap.set(stage.querySelector('img'), { x: dx * .6 });
  });
  const swiped = (e) => {
    if (!swipe || e.pointerId !== swipe.id) return;
    const s = swipe, dx = e.clientX - s.x; swipe = null;
    if (!s.on || closing) return;
    if (e.type === 'pointerup' && (Math.abs(dx) > 70 || Math.abs(dx) / (e.timeStamp - s.t) > .4)) turn(dx < 0 ? 1 : -1);
    else gsap.to(stage.querySelector('img'), { x: 0, duration: .35, ease: 'expo.out', clearProps: 'transform' });
  };
  box.addEventListener('pointerup', swiped); box.addEventListener('pointercancel', swiped);

  works.forEach((w, i) => w.querySelector('.work-open').addEventListener('click', () => open(i)));
  box.querySelector('.piece-close').addEventListener('click', shut);
  box.querySelector('.piece-step.is-back').addEventListener('click', () => turn(-1));
  box.querySelector('.piece-step:not(.is-back)').addEventListener('click', () => turn(1));
  box.addEventListener('cancel', (e) => { e.preventDefault(); shut(); });
  box.addEventListener('close', () => {
    if (closing) { flight?.kill(); closing = false; thumb().style.visibility = ''; gsap.set(tools, { clearProps: 'all' }); }        // Escape pressed twice: the browser closes it at once
    Site.lenis?.start(); if (!leaving) Site.giveFocus(works[at]?.querySelector('.work-open')); leaving = false;
  });
  box.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') turn(1); if (e.key === 'ArrowLeft') turn(-1); });
  box.addEventListener('scroll', () => box.classList.toggle('is-scrolled', box.scrollTop > 6), { passive: true });
  // The second half of a double click would close it again.
  box.addEventListener('click', (e) => { if (performance.now() - opened < 400) { e.stopPropagation(); e.preventDefault(); } }, true);
  let pressed = null;
  box.addEventListener('pointerdown', (e) => { pressed = e.target; });
  box.addEventListener('click', (e) => {
    if (e.target.closest('a[href^="#"]')) { closing = false; leaving = true; flight?.kill(); box.close(); return; }
    // A click on the empty dark around the piece puts it back. Selecting text that ends out there does not.
    if (e.target === pressed && e.target.matches('.piece, .piece-in, .piece-picture, .piece-dark')) shut();
  });
})();
