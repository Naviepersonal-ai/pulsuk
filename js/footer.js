/*
  The closing scene. The painting is the same painter at dusk. As the page scrolls the sun sinks,
  the two hands from the emblem rise out of the river, and the sun comes to rest between them.
*/
(() => {
  const { gsap, ScrollTrigger, Site } = window;
  const scene = document.querySelector('.footer-scene');
  if (!scene) return;
  const view = scene.querySelector('.footer-view'), sky = scene.querySelector('.footer-sky'), canvas = sky.querySelector('canvas'), button = scene.querySelector('.footer-hands');
  const part = (name) => button.querySelector(`.mark-${name}`);
  const left = part('left'), right = part('right'), ball = part('ball'), flame = part('flame');
  const [arcs, word] = ball.querySelectorAll('use');

  /* Where the emblem's ball is, measured in the emblem's own drawing units. */
  const BALL = { x: 184, y: 161, rx: 63, ry: 51.5 }, BOX = { x: 26, y: 0, w: 316 };
  const sun = { drop: 0 };                                  // 0: high in the sky, 1: resting in the hands
  const pose = { rise: 0, close: 0, press: 0 };
  let painting = null, unit = 1, rest = { x: .5, y: .58 };

  function measure() {
    const w = view.clientWidth, h = view.clientHeight, size = button.clientWidth; unit = size / BOX.w;
    const top = h * .42 - size * .5095, cy = top + BALL.y * unit;
    rest = { x: .5, y: 1 - cy / h, rx: BALL.rx * unit / h, ry: BALL.ry * unit / h };
  }
  function place() {
    if (!painting) return;
    const swell = 1 + pose.press * .07, flat = 1 - pose.press * .10;
    painting.state.disc = [rest.x, rest.y + (1 - sun.drop) * (1.1 - rest.y), rest.rx * swell, rest.ry * flat];
  }
  function hold() {
    // The hands come up from the water, open, then close round the ball.
    const y = (1 - pose.rise) * 210, open = (1 - pose.close) * 15 - pose.press * 5, out = (1 - pose.close) * 26 - pose.press * 7;
    left.setAttribute('transform', `translate(${-out} ${y}) rotate(${-open} 108 290)`);
    right.setAttribute('transform', `translate(${out} ${y}) rotate(${open} 260 290)`);
    ball.setAttribute('transform', `translate(184 214) scale(${1 + pose.press * .05} ${1 - pose.press * .09}) translate(-184 -214)`);
  }
  const wind = { x: 0, v: 0, to: 0 };
  let lit = 0;
  function burn(time, dt) {
    // The flame is a kranok, the curling flame of Thai drawing. It never quite stands still.
    const step = Math.min(dt / 1000, 1 / 30);
    wind.v += ((wind.to - wind.x) * 60 - wind.v * 7) * step; wind.x += wind.v * step; wind.to *= .94;
    const sway = Math.sin(time * 1.7) * 2.2 + Math.sin(time * 3.9 + 1) * 1.1 + wind.x * 16, tall = lit * (1 + Math.sin(time * 2.6) * .035 + pose.press * .16);
    flame.setAttribute('transform', `translate(166 118) skewX(${(-sway).toFixed(2)}) scale(${(.6 + .4 * lit).toFixed(3)} ${tall.toFixed(3)}) translate(-166 -118)`);
  }

  function open() {
    painting = window.Painting?.create({ canvas, palette: 'dusk', horizon: .25, sun: .5, edge: .1, maxPixels: innerWidth < 900 ? 7e5 : 1.8e6, fps: innerWidth < 900 ? 30 : 60 });
    if (!painting) return;
    painting.resize(view.clientWidth, view.clientHeight); measure(); place();
    if (Site.calm) { sun.drop = 1; place(); painting.render(60); sky.classList.add('is-live'); return; }
    // The still picture stays until the painted one is there.
    painting.warm().then(() => sky.classList.add('is-live'), () => { painting.stop(); painting = null; });
  }

  measure();
  if (Site.calm) { open(); new ResizeObserver(() => { if (!painting) return; painting.resize(view.clientWidth, view.clientHeight); measure(); place(); painting.render(60); }).observe(view); return; }

  /* The painting is only made when the visitor gets near it. */
  new IntersectionObserver(([e], io) => { if (e.isIntersecting) { io.disconnect(); open(); if (near) painting?.start(); } }, { rootMargin: '120% 0px' }).observe(scene);
  let near = false, ticking = false;
  const tick = (time, dt) => { place(); hold(); burn(time, dt); };
  new IntersectionObserver(([e]) => {
    near = e.isIntersecting;
    if (near) { painting?.start(); if (!ticking) { ticking = true; gsap.ticker.add(tick); } }
    else { painting?.stop(); if (ticking) { ticking = false; gsap.ticker.remove(tick); } }
  }).observe(view);
  let wide = innerWidth;
  addEventListener('resize', () => { if (innerWidth === wide && innerWidth < 900 && navigator.maxTouchPoints) return; wide = innerWidth; painting?.resize(view.clientWidth, view.clientHeight); measure(); });

  gsap.set([arcs, word], { opacity: 0 });
  hold(); flame.setAttribute('transform', 'translate(166 118) scale(.6 0) translate(-166 -118)');
  gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: scene, start: 'top 75%', end: 'bottom bottom', scrub: .8 } })
    .to(sun, { drop: 1, duration: .72, ease: 'sine.inOut' }, 0)
    .to(pose, { rise: 1, duration: .5, ease: 'power2.out' }, .22)
    .to(pose, { close: 1, duration: .24, ease: 'sine.inOut' }, .58)
    .to(arcs, { opacity: 1, duration: .12 }, .7)
    .to(word, { opacity: 1, duration: .14 }, .76)
    .to({}, { duration: .1 }, .9);
  const light = gsap.to({ v: 0 }, { v: 1, duration: 1.1, ease: 'back.out(1.6)', paused: true, onUpdate() { lit = this.targets()[0].v; } });
  ScrollTrigger.create({ trigger: scene, start: () => `top+=${scene.offsetHeight * .36} center`, onEnter: () => light.play(), onLeaveBack: () => light.reverse() });

  /* Press and the hands squeeze; let go and they spring back. "auto" replaces only an earlier squeeze: rising and closing belong to the scrolling. */
  const press = (on) => gsap.to(pose, { press: on ? 1 : 0, duration: on ? .18 : .9, ease: on ? 'power2.out' : 'elastic.out(1.1, .38)', overwrite: 'auto' });
  button.addEventListener('pointerdown', (e) => { if (!e.button) { press(true); wind.to = .8; } });
  ['pointerup', 'pointercancel', 'pointerleave', 'blur'].forEach((t) => button.addEventListener(t, () => press(false)));
  button.addEventListener('keydown', (e) => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); press(true); } });
  button.addEventListener('keyup', () => press(false));
  // Reached with the Tab key, the scene plays to its end. Only closed hands can squeeze.
  button.addEventListener('focusin', () => requestAnimationFrame(() => {
    const { top, bottom } = scene.getBoundingClientRect(), more = Math.round(bottom - innerHeight);
    if (more > 4 && button.matches(':focus-visible')) Site.scrollTo(scene, { offset: top - more - document.querySelector('.header').offsetHeight });
  }));
  let px = 0;
  view.addEventListener('pointermove', (e) => {
    const r = view.getBoundingClientRect(); painting?.point((e.clientX - r.left) / r.width, 1 - (e.clientY - r.top) / r.height);
    wind.to = Math.max(-1, Math.min(1, wind.to + (e.clientX - px) * .004)); px = e.clientX;
  }, { passive: true });
})();
