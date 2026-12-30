/*
  The story: a checked cloth slips off the portrait, and a turmeric stain soaks into the linen behind the words
  about the old kind of compress. The stain never goes back. That is the point of it.
*/
(() => {
  const root = document.querySelector('.story');
  if (!root) return;
  const { gsap, ScrollTrigger, Site } = window;
  const linen = root.querySelector('.story-linen'), canvas = root.querySelector('.story-stain'), old = root.querySelector('.story-old');

  /* ---------------------------------------------------------------- the stain
     Each point of the cloth gets a moment when the colour reaches it: later the further away it is, sooner along
     the threads. Drawing the stain is then only a comparison with how far it has soaked. */
  const W = innerWidth < 900 ? 600 : 960, K = 420 / W, ctx = canvas.getContext('2d');
  let H = 0, reach = null, tone = null, picture = null, shape = .7, soaked = 0, work = null, order = null, first = null;
  const N = 64, seeds = Float32Array.from({ length: N * N }, (_, i) => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); });
  const noise = (x, y) => {
    const xi = Math.floor(x), yi = Math.floor(y), fx = x - xi, fy = y - yi, u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy);
    const a = xi & N - 1, b = xi + 1 & N - 1, c = (yi & N - 1) * N, d = (yi + 1 & N - 1) * N;
    return (seeds[c + a] * (1 - u) + seeds[c + b] * u) * (1 - v) + (seeds[d + a] * (1 - u) + seeds[d + b] * u) * v;
  };
  // where drops landed: x, y, size, and when they start
  const DROPS = [[.40, .47, 1, 0], [.72, .60, .66, .14], [.17, .70, .42, .28], [.60, .24, .36, .22], [.90, .30, .16, .42], [.27, .17, .13, .36]];
  /* The colour of a point stops changing once it is DRY past the front, so each drawing only touches the points near the front.
     To find those quickly, the points are sorted into SHELVES by the moment the colour reaches them. */
  const DRY = .2, SHELVES = 240, LONGEST = 1.2, shelf = (t) => Math.max(0, Math.min(SHELVES - 1, t / LONGEST * SHELVES | 0));
  function* measure() {
    H = Math.round(W * shape); canvas.width = W; canvas.height = H;
    reach = new Float32Array(W * H); tone = new Float32Array(W * H); picture = ctx.createImageData(W, H);
    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        const X = x * K, Y = y * K;
        const rough = (noise(X * .021, Y * .021) - .5) * .34 + (noise(X * .07 + 9, Y * .07) - .5) * .13 + (noise(X * .35, Y * .035 + 5) - .5) * .045 + (noise(X * .035 + 3, Y * .35) - .5) * .045
          + (noise(X * 1.1, Y * .3) - .5) * .012 + (noise(X * .3, Y * 1.1) - .5) * .012;
        let soonest = 9;
        for (const [cx, cy, size, late] of DROPS) {
          const dx = x / W - cx, dy = (y / H - cy) * .82, t = late + (Math.sqrt(dx * dx + dy * dy) / (.40 * size) + rough * (.6 + .4 / size)) * (1 - late);
          if (t < soonest) soonest = t;
        }
        // the cloth is dry near the edges of the drawing, so the stain is never cut off in a straight line
        const rim = Math.max(0, 1 - Math.min(x, W - x, y, H - y) / (W * .085 * (1 + rough * 1.6)));
        reach[y * W + x] = Math.max(0, soonest) + rim * rim * 1.5;
        tone[y * W + x] = .82 + noise(X * .05 + 20, Y * .05) * .36;
      }
      if (y % 8 === 7) yield;
    }
    first = new Uint32Array(SHELVES + 1); order = new Uint32Array(W * H);
    for (let i = 0; i < reach.length; i++) first[shelf(reach[i]) + 1]++;
    for (let i = 0; i < SHELVES; i++) first[i + 1] += first[i];
    const free = first.slice();
    for (let i = 0; i < reach.length; i++) order[free[shelf(reach[i])]++] = i;
  }
  const prepare = () => { order = null; work = measure(); };
  const finish = () => { if (!order) { if (!work) prepare(); while (!work.next().done); work = null; } };
  function paint(from) {
    finish();
    const px = picture.data;
    for (let n = first[shelf(from - DRY)], end = first[shelf(soaked) + 1]; n < end; n++) {
      const i = order[n], wet = soaked - reach[i]; if (wet <= 0) continue;
      const k = i * 4, rim = Math.exp(-wet * 26), edge = wet > .014 ? 1 : wet / .014;
      px[k] = 240 - rim * 44; px[k + 1] = 178 - rim * 62; px[k + 2] = 46 - rim * 26;
      px[k + 3] = Math.min(255, 255 * edge * (.44 + rim * .42) * tone[i]);
    }
    ctx.putImageData(picture, 0, 0);
  }
  const soak = (amount) => { if (amount > soaked + .001) { const from = soaked; soaked = amount; paint(from); } };      // it only spreads
  function place() {
    const box = linen.getBoundingClientRect(), p = old.getBoundingClientRect(), wide = Math.max(p.width * 1.14, 480), tall = Math.min(p.height * 1.62, p.height + 260);
    canvas.style.width = `${wide}px`; canvas.style.height = `${tall}px`;
    canvas.style.transform = `translate(${p.left - box.left - (wide - p.width) * .55}px, ${p.top - box.top + (p.height - tall) * .52}px)`;
    const now = Math.min(1.1, Math.max(.3, tall / wide));
    if (Math.abs(now - shape) / shape > .1) { shape = now; if (reach) { prepare(); if (soaked) paint(0); } }
  }
  place();
  Site.onLang(() => requestAnimationFrame(place));
  new ResizeObserver(place).observe(old);
  if (Site.calm) { soak(.84); return; }
  // Measured in small portions whenever the browser has nothing better to do.
  const idle = window.requestIdleCallback || ((fn) => setTimeout(() => fn({ timeRemaining: () => 0 }), 30));
  const portion = (spare) => { if (order) return; if (!work) prepare(); do { if (work.next().done) { work = null; return; } } while (spare.timeRemaining() > 4); idle(portion); };
  idle(portion);
  const how = { far: 0 };
  gsap.to(how, { far: .84, ease: 'none', onUpdate: () => soak(how.far), scrollTrigger: { trigger: old, start: 'top 72%', end: 'bottom 34%', scrub: 1.1 } });

  /* ---------------------------------------------------------------- the cloth over the portrait */
  const cloth = root.querySelector('.story-cloth'), portrait = root.querySelector('.story-portrait'), photo = portrait.querySelector('img');
  cloth.classList.add('is-on');
  const pull = { up: 0, wave: 0, t: 0 };
  function drape() {
    // It slips down off the frame. The right corner lets go first, and the checks travel with the cloth.
    const pts = [], n = 28, loose = Math.sin(Math.min(1, pull.up * 3.2) * Math.PI / 2);
    for (let i = 0; i <= n; i++) {
      const x = i / n, sag = (1 - (1 - x) * (1 - x)) * 26 + (1 - x) * 1.5, ripple = (Math.sin(x * 9 + pull.t * 6) * 2.6 + Math.sin(x * 21 - pull.t * 8)) * pull.wave;
      pts.push(`${(x * 100).toFixed(2)}% ${(loose * (sag + ripple) - (1 - loose)).toFixed(2)}%`);
    }
    pts.push('100% 102%', '0% 102%');
    cloth.style.clipPath = `polygon(${pts.join(',')})`;
    cloth.style.transform = `translate3d(${(pull.up * 3).toFixed(2)}%, ${(pull.up * 104).toFixed(2)}%, 0) skewY(${(loose * 3.5).toFixed(2)}deg)`;
    cloth.style.setProperty('--fold', (.52 + loose * .34).toFixed(2));
  }
  drape();
  gsap.timeline({ scrollTrigger: { trigger: portrait, start: 'top 62%', once: true }, onUpdate: drape, onComplete: () => cloth.parentNode.remove() })
    .to(pull, { up: .045, duration: .32, ease: 'power2.out' }, 0)          // it gives way a little, then it falls
    .to(pull, { up: 1, duration: 1.05, ease: 'power2.in' }, .3)
    .to(pull, { t: 1.3, duration: 1.4, ease: 'none' }, 0)
    .to(pull, { wave: 1, duration: .4, ease: 'power2.out' }, 0)
    .fromTo(photo, { scale: 1.09 }, { scale: 1, duration: 1.8, ease: 'expo.out', clearProps: 'transform' }, .35);
  gsap.set(portrait, { overflow: 'clip' });

  /* ---------------------------------------------------------------- the words */
  const title = root.querySelector('.story-title'), rest = [...root.querySelectorAll('.story-lead, .story-life, .story-new .lead')];
  [title, root.querySelector('.story-grain')].forEach((el) => {
    gsap.set(el, { opacity: 0 });
    ScrollTrigger.create({ trigger: el, start: 'top 84%', once: true, onEnter: () => Site.reveal(el) });
  });
  rest.forEach((el) => gsap.from(el, { opacity: 0, y: 26, duration: 1.1, ease: 'expo.out', clearProps: 'all', scrollTrigger: { trigger: el, start: 'top 90%', once: true } }));
  gsap.from(root.querySelectorAll('.story-plate'), { yPercent: 9, rotate: 1.4, opacity: 0, duration: 1.4, ease: 'expo.out', clearProps: 'all', scrollTrigger: { trigger: '.story-plate', start: 'top 88%', once: true } });
})();
