/*
  Massage. A small gallery: the photographs share one still place. Each new one opens from the spot where its hands press,
  and the colour of its wall spreads from there, the way warmth spreads out from a compress. Each opens by itself once its
  words are there, so nobody is left looking at two walls at once. Scrolling back closes it again.
*/
(() => {
  const root = document.querySelector('.hands');
  if (!root) return;
  const { gsap, ScrollTrigger, Site } = window;
  if (Site.calm) return;                       // then the photographs simply stand beside their words, one wall after the other

  const make = (name, ...inside) => { const el = document.createElement('div'); el.className = name; el.append(...inside); return el; };
  const items = [...root.querySelectorAll('.hands-item')], stack = make('hands-stack'), below = make('hands-stack is-below');        // "below" is only used on upright screens (css/hands.css)
  /* What hangs on the walls are copies. The photographs themselves stay with their words, for screen readers and for paper. */
  const rooms = items.map((item) => {
    const tone = [...item.classList].find((c) => c.startsWith('is-')), photo = item.querySelector('.hands-photo').cloneNode(true), imgs = [...photo.querySelectorAll('img')];
    imgs.forEach((img) => { const frame = make(`hands-frame ${img.className}`); img.replaceWith(frame); frame.append(img); img.alt = ''; delete img.dataset.altTh; delete img.dataset.altEn; });
    const wall = () => make(`hands-wall ${tone}`), fronts = [make(`hands-front ${tone}`), make(`hands-front ${tone}`)], walls = [make(`hands-room ${tone}`, wall(), photo), make(`hands-room ${tone}`, wall())];
    stack.append(fronts[0], walls[0]); below.append(fronts[1], walls[1]);
    return { item, imgs, photo, frame: imgs[0].parentNode, fronts, walls };
  });
  [below, stack].forEach((el) => el.setAttribute('aria-hidden', 'true'));
  root.prepend(below, stack);
  root.classList.add('is-live');
  // A photograph has to be ready before its wall opens, so all of them are fetched while the section is still some screens away.
  new IntersectionObserver((seen, me) => {
    if (!seen.some((s) => s.isIntersecting)) return;
    me.disconnect(); rooms.flatMap(({ imgs }) => imgs).forEach((img) => { img.loading = 'eager'; img.decode().catch(() => { /* it is shown as soon as it is there */ }); });
  }, { rootMargin: '250% 0px' }).observe(root);

  /* where the hands press on each wall, and how far it is from there to the furthest corner */
  const measure = () => {
    root.style.setProperty('--book', `${items[items.length - 1].offsetHeight}px`);        // the prices, for the length of the last wall (css/hands.css)
    rooms.forEach(({ photo, frame, fronts, walls }) => {
      const css = getComputedStyle(photo), at = (v) => parseFloat(css.getPropertyValue(v)) / 100, W = walls[0].offsetWidth, H = walls[0].offsetHeight;
      const x = photo.offsetLeft + frame.offsetLeft + frame.offsetWidth * at('--x'), y = photo.offsetTop + frame.offsetTop + frame.offsetHeight * at('--y');
      const spot = { '--cx': x.toFixed(1), '--cy': y.toFixed(1), '--far': (Math.hypot(Math.max(x, W - x), Math.max(y, H - y)) + 2).toFixed(1) };
      for (const el of [...fronts, ...walls]) for (const [k, v] of Object.entries(spot)) el.style.setProperty(k, v);
    });
  };
  measure();

  /* The first wall opens as far as the page is scrolled. The others open by themselves. */
  rooms.forEach((room, i) => {
    const { imgs, fronts, walls } = room, old = rooms[i - 1]?.walls || [], ease = i ? 'power2.inOut' : 'power1.in';
    // What is fully open needs no mask, and what is fully covered need not be painted.
    room.settle = () => { const done = room.open.progress() === 1; [...walls, ...fronts].forEach((el) => el.classList.toggle('is-open', done)); [...old, ...fronts].forEach((el) => el.classList.toggle('is-covered', done)); };
    room.open = gsap.timeline({ paused: true, defaults: { ease }, onUpdate: room.settle })
      .fromTo(fronts, { '--r': 0 }, { '--r': 1, duration: i ? 1.15 : 1 }, 0)
      .fromTo(walls, { '--r': 0 }, { '--r': 1, duration: i ? 1.2 : 1 }, i ? .06 : .04)
      .fromTo(imgs, { scale: 1.25 }, { scale: 1, duration: i ? 1.5 : 1, ease: i ? 'power3.out' : 'sine.out' }, 0);
  });
  const upright = matchMedia('(max-aspect-ratio: 11/10)'), first = ScrollTrigger.create({ trigger: root, start: 'top 60%', end: 'top 3%' });
  const doors = items.slice(1).map((item) => ScrollTrigger.create({ trigger: item, start: () => (upright.matches ? 'top 72%' : 'top 56%'), end: 'max' }));
  // Right after a turn of the phone, or while the window is made wider, these places are still those of the old layout. Until they are
  // worked out again the walls stay as they are. In the first moments after that the page finds the words that were being read again:
  // then the right wall is simply there.
  let was = null, part = 0, wide = root.clientWidth, settled = 0;
  const turned = () => Math.abs(root.clientWidth - wide) > 60;        // a scroll bar that comes or goes is no turn
  function follow(self) {
    if (turned()) return;
    const y = self.scroll(), jumped = was === null || Math.abs(y - was) > innerHeight * .8 || performance.now() < settled; was = y;
    const now = gsap.utils.clamp(0, 1, (y - first.start) / (first.end - first.start));
    if (now !== part) gsap.to(rooms[0].open, { progress: part = now, duration: jumped ? 0 : .45, ease: 'power3', overwrite: true });
    rooms.slice(1).forEach((room, i) => {
      const { open } = room, on = y >= doors[i].start;
      if (jumped) { open.pause().progress(on ? 1 : 0); room.settle(); }        // whoever comes from far away finds the right wall already there
      else if (on !== room.on) {
        // Going back, the end of the opening is skipped (nothing moves there any more) and it runs faster: the words of the wall before are already there.
        if (!on) open.time(Math.min(open.time(), 1.1));
        open.timeScale(on ? 1 : 1.6)[on ? 'play' : 'reverse']();
      }
      room.on = on;
    });
  }
  const gate = ScrollTrigger.create({ trigger: root, start: 'top bottom', end: 'bottom top', onUpdate: follow });
  ScrollTrigger.addEventListener('refresh', () => { if (turned()) settled = performance.now() + 900; wide = root.clientWidth; measure(); follow(gate); });

  /* the words */
  items.forEach((item, i) => {
    const name = item.querySelector('h2, h3'), text = item.querySelector('.hands-text > p.lead');
    gsap.set(name, { opacity: 0 }); if (i && i < items.length - 1) gsap.set(text, { opacity: 0, y: 24 });
    ScrollTrigger.create({
      trigger: name, start: 'top 88%', once: true,
      onEnter: () => { Site.reveal(name); if (i && i < items.length - 1) gsap.to(text, { opacity: 1, y: 0, duration: 1, delay: .16, ease: 'expo.out', clearProps: 'transform' }); },
    });
  });

  /* the prices: each line is ruled first, then written on */
  const rows = gsap.utils.toArray('.hands-prices div', root);
  gsap.set(rows, { '--drawn': 0 }); gsap.set(rows.map((r) => [...r.children]).flat(), { opacity: 0, y: 22 });
  ScrollTrigger.create({
    trigger: rows[0], start: 'top 90%', once: true,
    onEnter: () => rows.forEach((row, i) => {
      gsap.to(row, { '--drawn': 1, duration: .9, delay: i * .14, ease: 'expo.out' });
      gsap.to(row.children, { opacity: 1, y: 0, duration: .9, delay: .12 + i * .14, stagger: .07, ease: 'expo.out', clearProps: 'transform' });
    }),
  });
})();
