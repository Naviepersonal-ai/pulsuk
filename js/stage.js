/*
  Drives the opening: the painting, the compress, and the scroll story that takes one apart and makes it again.
  The drawing itself lives in painting.js and compress.js. This file only decides when things happen.
*/
(() => {
  const stage = document.querySelector('.stage');
  if (!stage) return;
  const { gsap, ScrollTrigger, Site } = window;
  const $ = (s) => stage.querySelector(s), $$ = (s) => [...stage.querySelectorAll(s)];
  const hero = $('.hero'), paintCanvas = $('.hero-painting canvas'), view = $('.stage-view'), canvas = $('.stage-view canvas'), making = $('.making');
  let open = null;                              // starts the opening, once it exists
  const goStill = () => { stage.classList.add('is-still'); delete making.dataset.offset; gsap.set($$('.hero-name, .hero-over, .hero-label'), { clearProps: 'all' }); document.documentElement.classList.add('is-ready'); ScrollTrigger.refresh(); open?.(); };
  /* With very large text the words need more room than the moving scenes have, so they get the still version. On a phone held sideways that is so a little sooner. */
  const text = parseFloat(getComputedStyle(document.documentElement).fontSize);       // 16 is the usual size
  const roomy = !matchMedia('(max-width: 17em), (max-height: 17em), (max-height: 31em) and (min-height: 501px)').matches && !(text > 17 && innerHeight <= 500);
  stage.classList.toggle('is-large', !roomy);
  if (Site.calm || !roomy) { goStill(); return; }

  /* ---------------------------------------------------------------- the painting */
  const tall = matchMedia('(max-aspect-ratio: 1/1), (max-width: 559px), (max-width: 899px) and (min-height: 501px)');
  const low = matchMedia('(min-width: 560px) and (max-height: 500px)');       // a phone held sideways
  const small = matchMedia('(max-width: 899px)').matches || (navigator.hardwareConcurrency || 8) <= 4;
  let painting = null, scene = null;
  painting = window.Painting?.create({ canvas: paintCanvas, horizon: .34, sun: .30, edge: .115, maxPixels: small ? 7e5 : 1.9e6, fps: small ? 30 : 60 });
  if (!painting) { goStill(); return; }
  const fitPainting = () => painting.resize(paintCanvas.clientWidth, paintCanvas.clientHeight);
  fitPainting();
  painting.state.grow = 0;
  new IntersectionObserver(([e]) => { e.isIntersecting && !document.hidden ? painting.start() : painting.stop(); }).observe(paintCanvas);
  const brush = (e) => { const r = paintCanvas.getBoundingClientRect(); painting.point((e.clientX - r.left) / r.width, 1 - (e.clientY - r.top) / r.height); };
  hero.addEventListener('pointermove', brush, { passive: true });

  /* ---------------------------------------------------------------- the title */
  const name = $('.hero-name');
  function letters() {
    const box = name.querySelector(`.${Site.lang}`), text = box.textContent;
    const parts = window.Intl?.Segmenter ? Array.from(new Intl.Segmenter(Site.lang, { granularity: 'grapheme' }).segment(text), (s) => s.segment) : [text];
    box.textContent = '';
    const chars = parts.map((p) => { const m = document.createElement('span'), c = document.createElement('span'); m.className = 'mask'; c.className = 'ch'; c.textContent = p; m.append(c); box.append(m); return c; });
    return { chars, put: () => { box.textContent = text; } };
  }
  const title = letters(), hint = $('.squeeze-hint');
  /* Whoever comes back from the booking page has seen the opening already. Then it is all there when the cloth goes up (js/cross.js). */
  const { Crossing } = window; let seen = false;
  try { seen = !!Crossing?.back && !!sessionStorage.getItem('opened'); sessionStorage.setItem('opened', '1'); } catch { /* private window: then it is shown again */ }
  const fromTop = scrollY < 60 && !location.hash && !seen;
  const intro = gsap.timeline({ paused: true, defaults: { ease: 'expo.out' }, onComplete: title.put });
  intro
    .add(() => document.documentElement.classList.add('is-ready'), 0)
    .to(painting.state, { grow: 1, duration: 3.4, ease: 'power1.inOut' }, 0)
    .fromTo(title.chars, { yPercent: 150, rotate: 9 }, { yPercent: 0, rotate: 0, duration: 1.5, stagger: .075 }, .55)
    .fromTo('.hero-over', { autoAlpha: 0, y: 22 }, { autoAlpha: 1, y: 0, duration: 1.1 }, 1.0)
    .fromTo('.header', { autoAlpha: 0 }, { autoAlpha: 1, duration: 1, clearProps: 'opacity,visibility' }, 1.35)        // app.js moves it, so only its opacity is touched here
    .fromTo('.hero-label', { autoAlpha: 0, y: 26 }, { autoAlpha: 1, y: 0, duration: 1.1 }, 1.7)
    .add(() => hint.classList.add('is-shown'), 2.9);
  Site.onLang(() => { if (intro.progress() > 0 && intro.progress() < 1) intro.progress(1); });
  /* On a first visit the graphics chip needs about a second to get ready. begin() below lets it do that before the opening
     moves, so nothing stutters. If that takes too long, the opening starts all the same. */
  open = () => { open = null; if (fromTop) intro.play(); else intro.progress(1); };
  const painted = painting.warm().catch(() => { /* then the opening does without it */ });
  if (seen) Crossing.wait(painted.then(() => new Promise((next) => requestAnimationFrame(() => requestAnimationFrame(next)))));
  if (!fromTop) open();
  else {
    // Over a slow line the 3D file is still on its way by then. Nobody should look at an empty page for that long, so the opening starts without it.
    painted.then(() => setTimeout(() => { if (!scene) open?.(); }, 400));
    setTimeout(() => open?.(), 1800);
  }

  // The hint goes as soon as the page moves, before the compress walks into it.
  ScrollTrigger.create({ trigger: stage, start: 'top top-=12', end: 'bottom top', toggleClass: { targets: hint, className: 'is-away' } });

  /* ---------------------------------------------------------------- the compress */
  making.dataset.offset = '-50%';               // where the link "How it’s made" lands. aim() finds the exact place
  const load = document.createElement('script');
  load.src = 'js/compress.js';
  load.onload = () => {
    if (open || !fromTop || scrollY > 40) { begin(); return; }
    // The opening is already under way (a slow line). Getting the scene ready holds the page up for a moment, so that waits until the letters stand, or until someone scrolls.
    const go = () => { later.kill(); removeEventListener('scroll', go); begin(); };
    const later = gsap.delayedCall(Math.max(0, 2.4 - intro.time()), go); addEventListener('scroll', go, { passive: true });
  };
  load.onerror = goStill;
  document.head.append(load);

  function begin() {
    scene = window.Compress.create({ canvas, low: small });
    if (!scene) { goStill(); return; }
    const S = scene.state;
    const fit = () => scene.resize(view.clientWidth, view.clientHeight, Math.min(Math.max(devicePixelRatio || 1, innerWidth < 900 ? 1.5 : 1), small ? 1.6 : 2));
    fit();
    // It only starts to draw once it is ready. Drawing earlier would make the whole page wait for the graphics chip.
    const seen = new IntersectionObserver(([e]) => { e.isIntersecting ? scene.start() : scene.stop(); });
    let fall = null;        // lets the compress drop, see "arrival" below
    const ready = () => { seen.observe(view); open?.(); fall?.(); };
    painted.then(scene.warm).then(ready, ready); setTimeout(ready, 1500);
    let wide = innerWidth;
    // On phones the address bar comes and goes while scrolling. That is no reason to build everything again.
    const touch = matchMedia('(pointer: coarse)');
    addEventListener('resize', () => { if (innerWidth === wide && (touch.matches || tall.matches && navigator.maxTouchPoints)) return; wide = innerWidth; fit(); fitPainting(); tell(); });
    // Moved to another screen, the page can get finer pixels without changing its size.
    (function finer() { matchMedia(`(resolution: ${devicePixelRatio}dppx)`).addEventListener('change', () => { fit(); fitPainting(); finer(); }, { once: true }); })();

    /* On a phone the compress stands in the gap between the name and the paragraph, whatever size that gap is.
       offsetTop is used because it ignores the entrance animation. 7.25 and .49 are measured from the drawing.
       The Thai name has a vowel hanging under it, so there the gap starts lower. */
    const gap = () => {
      const H = view.clientHeight, box = $('.hero-words');
      const top = box.offsetTop + name.offsetTop + name.offsetHeight + H * (Site.lang === 'th' ? .022 : -.02), bottom = $('.hero-label').offsetTop - 8;
      const size = Math.min(H * .39, innerWidth * .82, Math.max(H * .2, bottom - top)), middle = (top + bottom) / 2;
      const pad = $('.squeeze').style; pad.top = `${middle - size / 2}px`; pad.height = `${size}px`;
      return { across: 0, down: middle / H - .49, camDistance: 7.25 * H / size, camHeight: 1.7, lookY: 1.6, scale: 1.04 };
    };

    /* On tall screens the compress stands between the caption of the first word and the upper part of the second. */
    const between = () => {
      const H = view.clientHeight, [first, second] = $$('.name-word');
      const top = first.offsetTop + first.offsetHeight + H * .022, bottom = second.offsetTop + second.offsetHeight * .18, size = Math.max(H * .18, bottom - top);
      return { across: 0, down: (top + bottom) / 2 / H - .49, camDistance: 7.25 * H / size, camHeight: 1.8, lookY: 1.6, scale: 1 };
    };

    /* where the camera stands at each moment, on wide and on tall screens */
    const shots = () => (tall.matches ? {
      hero: gap(),
      name: between(),
      // the cloth is wide while it is open, so for these three the camera stands further back
      flat: whole({ across: .015, down: -.13, camDistance: 37.5, camHeight: 20.5, lookY: .1 }),
      pour: whole({ across: .03, down: -.14, camDistance: 37.5, camHeight: 18, lookY: .3 }),
      gather: { across: 0, down: -.13, camDistance: 27.5, camHeight: 7.3, lookY: 1.3 },
      wrap: above({ down: -.12, camDistance: 21, camHeight: 3.8, lookY: 1.6 }),
      tie: above({ down: -.13, camDistance: 16.5, camHeight: 2.2, lookY: 1.5 }),
      warm: above({ down: -.10, camDistance: 20.5, camHeight: 2.4, lookY: 1.9 }),
    } : {
      hero: { across: .252, down: .045, camDistance: 12.6, camHeight: 1.5, lookY: 1.75, scale: 1.1 },
      name: low.matches ? { across: 0, down: -.085, camDistance: 15.6, camHeight: 1.6, lookY: 1.7, scale: 1 } : { across: 0, down: -.03, camDistance: 13.6, camHeight: 1.6, lookY: 1.7, scale: 1 },
      // the cloth is wide while it is open, so for these three the camera stands further back
      flat: beside({ down: .01, camDistance: 17.2, camHeight: 9.3, lookY: .1 }),
      pour: beside({ down: .03, camDistance: 17, camHeight: 8.2, lookY: .3 }),
      gather: beside({ down: .02, camDistance: 13.4, camHeight: 3.7, lookY: 1.3 }),
      wrap: beside({ down: .02, camDistance: 12.2, camHeight: 2.5, lookY: 1.7 }),
      tie: beside({ down: .02, camDistance: 9.4, camHeight: 1.7, lookY: 1.55 }),
      warm: beside({ down: .045, camDistance: 12.4, camHeight: 1.7, lookY: 2.0 }),
    });
    /* On a tall screen the open cloth is nearly as wide as the screen, whether that is a phone or a tablet, and is never cut off. */
    const whole = (shot) => {
      const narrow = Math.min(1.25, Math.max(.78, view.clientHeight / innerWidth / 2.16));
      return { ...shot, camDistance: shot.camDistance * narrow, camHeight: shot.camHeight * narrow };
    };
    /* The scene stands beside the words. On squarer screens the camera steps back and to the left, so the open cloth never touches them. */
    const beside = (shot) => {
      const square = Math.max(1, (low.matches ? 1.9 : 1.62) * innerHeight / innerWidth), near = low.matches ? Math.min(1, Math.max(0, (960 - innerWidth) / 320)) : 0, back = square ** 1.35 * (1 + near * .16);
      return { ...shot, across: .19 + (square - 1) * .1 + near * .035, camDistance: shot.camDistance * back, camHeight: shot.camHeight * back };
    };
    /* On small upright phones the words of the steps need more than their usual 38 % of the height. The compress then stands higher and is a little smaller. */
    const above = (shot) => {
      const more = Math.max(0, .62 - $('.steps').offsetTop / view.clientHeight), back = 1 + 2 * more;
      return { ...shot, across: 0, down: shot.down - more * .65, camDistance: shot.camDistance * back, camHeight: shot.camHeight * back };
    };

    /* On tall screens the compress stays where it is while the page moves up. The words below it are gone before they reach it. */
    const under = [$('.hero-label p'), $('.hero-actions')]; let parting = null, meet = 0;
    function part() {
      parting?.scrollTrigger.kill(); parting?.kill(); parting = null; gsap.set(under, { clearProps: 'opacity,pointerEvents' });
      if (!tall.matches) return;
      meet = Math.max(52, under[1].offsetTop + 8);        // in pixels of scrolling: this is where the buttons would touch it
      parting = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: stage, start: 'top top', end: `+=${meet + 1}`, scrub: true } })
        .to(under[0], { opacity: 0, duration: 44 }, 0)
        .to(under[1], { opacity: 0, duration: 48 }, meet - 48).set(under[1], { pointerEvents: 'none' }, meet).to({}, { duration: 1 }, meet);
    }
    // The keyboard only finds the buttons where they can be read, so the page goes back up for them.
    under[1].addEventListener('focusin', ({ target }) => requestAnimationFrame(() => {
      if (parting && scrollY > meet - 48 && target.matches(':focus-visible')) Site.scrollTo(hero, { instant: true, offset: 0 });
    }));

    /* The coloured sheets under the compress (css/stage.css, "how one is made"): which one is in view, and how far the cord beside
       the words has come. The shadow takes a deeper tone of the sheet it falls on. The blue one that suits white paper would look
       dirty on yellow. */
    const paper = { at: 0, rail: 0, cord: 0, shade: 0 }, SHADES = ['#1d3550', '#2a0a55', '#4a0d00', '#4d0636', '#06303c', '#0f2a55', '#5a0c0c'];
    const moved = { at: $$('.roll, .making-intro > *, .step'), rail: [$('.steps-ground')], cord: [$('.steps-cord')] }, laid = {};
    function lay() {
      for (const k in moved) { const v = paper[k].toFixed(4); if (laid[k] !== v) { laid[k] = v; moved[k].forEach((e) => e.style.setProperty(`--${k}`, v)); } }
      const n = Math.min(SHADES.length - 1, paper.shade + paper.at), i = Math.floor(n);
      scene.ink(SHADES[i], SHADES[Math.min(SHADES.length - 1, i + 1)], n - i);
    }

    /* One timeline for the whole stage. Positions are in screens of scrolling. */
    let story = null, placed = '';
    const grains = $$('.grains li');
    function tell() {
      const shot = shots(), at = story ? story.scrollTrigger.progress : null; placed = JSON.stringify(shot);
      story?.scrollTrigger.kill(); story?.kill();
      if (!tall.matches) $('.squeeze').removeAttribute('style');
      part();
      Object.assign(S, { gather: 1, tie: 1, cover: 1, wrap: 1, pour: 1, warm: 1, turn: 0, mist: 0 }, shot.hero);
      Object.assign(paper, { at: 0, rail: 0, cord: 0, shade: 0 }); lay();
      const side = tall.matches ? 0 : innerWidth * .42, rise = tall.matches ? innerHeight * .22 : 0;
      story = gsap.timeline({
        defaults: { ease: 'none' },
        // On a low window the opening is taller than the window. The story waits until that extra part has gone by.
        scrollTrigger: { trigger: stage, start: () => `top top-=${Math.max(0, hero.offsetHeight - view.clientHeight)}`, end: 'bottom bottom', scrub: .7, invalidateOnRefresh: false,
          // After a jump (menu, back button, scroll bar) the story is there at once. Otherwise all the colours in between would flash past.
          // A hard flick is no jump: every step is shown. Lenis moves the page for a wheel or a trackpad. A finger moves it without Lenis, and may get further ahead.
          onUpdate(self) { if (story && Site.lenis?.isScrolling !== 'smooth' && Math.abs(self.progress * story.duration() - story.time()) > (touch.matches ? 2 : 1.2)) self.getTween()?.progress(1); } },
        onUpdate() { lay(); const n = story && story.time() < 4.4 ? 0 : Math.round(clampPour(S)); grains.forEach((li, i) => li.classList.toggle('is-in', i < n)); },
      });
      const slow = 'sine.inOut';
      // The compress walks to the middle and stands between the two halves of the name.
      story.to(S, { ...shot.name, turn: 1, duration: 1.15, ease: slow }, .05)
        .to(S, { warm: .5, duration: .8 }, .2)
        .to(S, { mist: 1, duration: .45 }, .55)
        .to('.hero-painting', { yPercent: 9, duration: 1 }, 0)
        .fromTo('.name-word:first-child', { x: -side, y: -rise, opacity: 0 }, { x: 0, y: 0, opacity: 1, duration: .85, ease: 'power2.out' }, .62)
        .fromTo('.name-word:last-child', { x: side, y: rise, opacity: 0 }, { x: 0, y: 0, opacity: 1, duration: .85, ease: 'power2.out' }, .62)
        .fromTo('.name-text', { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: .3, ease: 'power2.out' }, 1.08)
        .to('.name-word:first-child', { x: -side * .7, y: -rise * .6, opacity: 0, duration: .5, ease: 'power2.in' }, 2.0)
        .to('.name-word:last-child', { x: side * .7, y: rise * .6, opacity: 0, duration: .5, ease: 'power2.in' }, 2.0)
        .to('.name-text', { opacity: 0, duration: .14 }, 1.86);       // gone before the compress crosses it
      if (!tall.matches) story.to('.squeeze', { y: innerHeight * .5, duration: .5 }, 0);       // the opening scrolls away, the compress stays, and so does the place to press it
      // Undone: cord, cover, handle, cloth, and the grains lift away.
      story.to(S, { warm: 0, duration: .3 }, 2.0)
        .to(S, { ...shot.flat, turn: 1.0, duration: 1.6, ease: slow }, 2.1)
        // Each with time to itself.
        .to(S, { tie: 0, duration: .38 }, 2.16)
        .to(S, { cover: 0, duration: .4 }, 2.5)
        .to(S, { wrap: 0, duration: .6 }, 2.76)
        .to(S, { gather: 0, duration: .72, ease: 'power1.inOut' }, 3.14)
        .to(S, { pour: 0, duration: .52, ease: 'power1.in' }, 3.84);
      // And made again. Each step comes in on its own sheet of colour, which takes the words before it along.
      const step = (i, from) => story.to(paper, { at: i + 1, duration: .32, ease: 'sine.inOut' }, from - .26);
      story.to(paper, { shade: 1, duration: .3 }, 2.15).to(paper, { rail: 1, duration: .25 }, 4.3).to(paper, { cord: 1, duration: 4.2 }, 4.4);
      story.to(S, { mist: 0, duration: .1 }, 2.6);        // steam is painted blue on white paper; on the colours it can be white
      step(0, 4.44);        // when the old grains have gone
      story.to(S, { ...shot.pour, duration: 1.1, ease: slow }, 4.35).to(S, { pour: 1, duration: 1.15 }, 4.45);
      step(1, 5.88);
      story.to(S, { ...shot.gather, duration: tall.matches ? .66 : .8, ease: slow }, tall.matches ? 5.8 : 5.65).to(S, { gather: 1, duration: .85, ease: 'power1.inOut' }, 5.68);
      // The cloth left at the top closes and twists into a core, then its end goes round it.
      step(2, 6.64);
      story.to(S, { ...shot.wrap, duration: .6, ease: slow }, 6.46).to(S, { wrap: 1, duration: .75 }, 6.52);
      // The cover is pulled up over the ball, and the cord closes it.
      step(3, 7.4);
      story.to(S, { ...shot.tie, duration: .55, ease: slow }, 7.22).to(S, { cover: 1, duration: .52, ease: 'power1.inOut' }, 7.34).to(S, { tie: 1, duration: .52 }, 7.8);
      step(4, 8.6);        // not before the bow has been seen
      story.to(S, { ...shot.warm, turn: 2, duration: .7, ease: slow }, 8.36).to(S, { warm: 1, duration: .4 }, 8.5)
        .to({}, { duration: .3 }, 9.2);
      if (at !== null) { ScrollTrigger.refresh(); story.scrollTrigger.getTween()?.progress(1); }
    }
    const clampPour = (s) => (s.gather > .5 ? 6 : Math.max(0, Math.min(6, s.pour * 6 + .35)));
    // The link "How it's made" lands where the first words of that part are fully there and nothing has moved on yet.
    const aim = () => { const st = story.scrollTrigger; if (st.end > st.start) making.dataset.offset = Math.round(making.getBoundingClientRect().top + scrollY - st.start - (st.end - st.start) * 3.8 / story.duration()); };
    tell(); aim(); ScrollTrigger.addEventListener('refresh', aim);
    // From here on the right sheet is in view. After a reload the browser goes back to the old place when everything has loaded.
    // With a #link in the address Safari goes to that link first, and a moment later to the old place.
    const show = () => setTimeout(() => requestAnimationFrame(() => requestAnimationFrame(() => stage.classList.add('is-told'))), location.hash ? 120 : 0);
    if (document.readyState === 'complete') show(); else addEventListener('load', show, { once: true });
    tall.addEventListener('change', () => { fit(); tell(); });
    let told = false;
    const again = () => { if (tall.matches && JSON.stringify(shots()) !== placed) tell(); };
    // The other language is longer or shorter. So are letters that arrive late.
    Site.onLang(() => { if (told && tall.matches) tell(); told = true; document.fonts?.ready.then(again); });

    /* arrival: it drops onto the table and starts to steam, a moment after the opening has begun */
    if (scrollY < innerHeight * .5) {
      S.y = 7.4; S.shadow = 0; S.steam = 0;
      const drop = gsap.timeline({ paused: true })
        .to(S, { y: 0, duration: .62, ease: 'power2.in', onComplete: () => scene.bump(7.5) }, 0)
        .to(S, { shadow: 1, duration: .5, ease: 'power2.in' }, .12)
        .to(S, { steam: 1, duration: 1.6 }, 1.0);
      // Not before it can be seen: over a slow line it gets ready when the opening is already under way.
      fall = () => { fall = null; if (intro.time() < 1.25) intro.add(() => drop.play(), 1.25); else drop.play(); };
      // Whoever scrolls on before that finds it in its place, not a gap. After a reload Safari goes back to the old place only now: there it simply stands.
      ScrollTrigger.create({ start: 40, once: true, onEnter: () => { if (scrollY > innerHeight * .5) drop.progress(1, true); else drop.play(); } });
    }

    /* squeeze it */
    const pad = $('.squeeze');
    const hold = (on) => { scene.press(on); if (on) { hint.classList.add('is-done'); navigator.vibrate?.(8); } };
    pad.addEventListener('pointerdown', (e) => { if (e.button) return; pad.setPointerCapture(e.pointerId); hold(true); });
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach((t) => pad.addEventListener(t, () => hold(false)));
    pad.addEventListener('keydown', (e) => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); hold(true); } });
    pad.addEventListener('keyup', () => hold(false));
    pad.addEventListener('blur', () => hold(false));
    pad.addEventListener('contextmenu', (e) => e.preventDefault());
    addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') scene.point(e.clientX / innerWidth * 2 - 1, e.clientY / innerHeight * 2 - 1); }, { passive: true });
    window.PulsukStage = { scene, painting, get story() { return story; } };
  }
})();
