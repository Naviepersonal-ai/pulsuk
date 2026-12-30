/*
  The language switch: a small compress that hops from ไทย to EN.
  It is a spring, so it can be clicked again, or dragged, while it is still moving.
*/
(() => {
  const { Site } = window, REM = () => parseFloat(getComputedStyle(document.documentElement).fontSize);
  document.querySelectorAll('.switch').forEach((el) => {
    const cloth = el.querySelector('.switch-cloth'), handle = el.querySelector('.switch-handle'), steam = el.querySelector('.switch-steam');
    let x = Site.lang === 'en' ? 1 : 0, v = 0, to = x, lean = 0, leanV = 0, squash = 0, squashV = 0, raf = 0, last = 0, held = false;

    function draw() {
      const rem = REM(), w = el.clientWidth || 6.5 * rem, h = el.clientHeight || 2.6 * rem, pad = 1.62 * rem, r = 1.16 * rem, over = .35 * rem;
      const u = Math.min(1, Math.max(0, x)), hop = 4 * u * (1 - u) * (held ? .12 : .3) * rem;
      const pull = Math.min(.26, Math.abs(v) * .024), rx = r * (1 + pull + squash), ry = r * (1 - pull * .62 - squash);
      const cx = pad + x * (w - pad * 2), cy = h / 2 - hop + squash * r;
      cloth.style.clipPath = `ellipse(${rx.toFixed(2)}px ${ry.toFixed(2)}px at ${cx.toFixed(2)}px ${(cy + over).toFixed(2)}px)`;
      handle.style.transform = `translate(${cx.toFixed(2)}px, ${(cy - ry).toFixed(2)}px) rotate(${lean.toFixed(2)}deg) scaleY(${(1 - squash * .7).toFixed(3)})`;
      steam.style.transform = `translate(${cx.toFixed(2)}px, ${(cy - ry * .4).toFixed(2)}px)`;
    }
    function tick(now) {
      const span = Math.min(.05, Math.max(0, now - last) / 1000); last = now;
      for (let k = 0, dt = span / 4; k < 4; k++) {
        const was = x;
        if (!held) { v += ((to - x) * 230 - v * 21) * dt; x += v * dt; } else if (now - felt > 50) v -= v * 14 * dt;        // a hand that stops loses its speed, so letting go is no longer a throw
        // It lands: the ball flattens on the word it arrives at. (It gets there with a speed of 0.9 to 1.6, slower when frames are few, and swings back with less than 0.1.)
        if (!held && (to - was) * (to - x) <= 0 && Math.abs(v) > .6) { squashV += Math.min(5.5, Math.abs(v) * 1.1); puff(); }
        squashV += (-squash * 420 - squashV * 19) * dt; squash += squashV * dt;
        leanV += ((-v * 5.4 - lean) * 260 - leanV * 15) * dt; lean += leanV * dt;
      }
      const rest = !held && Math.abs(to - x) < .0008 && Math.abs(v) < .01 && Math.abs(squash) < .001 && Math.abs(squashV) < .02 && Math.abs(lean) < .1 && Math.abs(leanV) < .4;
      if (rest) { x = to; v = lean = leanV = squash = squashV = 0; raf = 0; draw(); return; }
      draw(); raf = requestAnimationFrame(tick);
    }
    const wake = () => { el.classList.add('is-live'); if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); } };
    let puffed = 0;
    function puff() { const t = performance.now(); if (t - puffed < 500) return; puffed = t; steam.classList.remove('is-on'); void steam.getBoundingClientRect(); steam.classList.add('is-on'); }

    Site.onLang((lang) => {
      to = lang === 'en' ? 1 : 0;
      if (Site.calm || !el.clientWidth) { x = to; v = 0; el.classList.toggle('is-live', !!el.clientWidth); if (el.clientWidth) draw(); return; }
      if (Math.abs(to - x) > .001) wake();
    });

    /* drag it across */
    let startX = 0, startAt = 0, moved = false, prevX = 0, prevT = 0, felt = 0;        // felt: when the hand last moved, on the clock of the animation
    el.addEventListener('pointerdown', (e) => { if (e.button) return; startX = prevX = e.clientX; startAt = x; prevT = e.timeStamp; felt = performance.now(); moved = false; held = false; el.dataset.down = '1'; if (!Site.calm) { squashV += 2.2; wake(); } });
    el.addEventListener('pointermove', (e) => {
      if (!el.dataset.down) return;
      if (!e.buttons) { drop(); return; }        // let go somewhere we could not see
      const d = e.clientX - startX;
      if (!moved && Math.abs(d) < 5) return;
      if (!moved) { moved = true; held = true; el.setPointerCapture(e.pointerId); wake(); }
      const room = el.clientWidth - 3.24 * REM(), raw = startAt + d / room;
      x = raw < 0 ? raw * .25 : raw > 1 ? 1 + (raw - 1) * .25 : raw;
      const dt = Math.max(8, e.timeStamp - prevT); v = v * .6 + ((e.clientX - prevX) / room) / (dt / 1000) * .4; prevX = e.clientX; prevT = e.timeStamp; felt = performance.now();
    });
    const drop = () => {
      if (!el.dataset.down) return; delete el.dataset.down;
      if (!moved) return;
      held = false;
      const next = x + v * .09 > .5 ? 'en' : 'th';
      to = next === 'en' ? 1 : 0; wake();
      Site.setLang(next, el);
      setTimeout(() => { moved = false; }, 0);
    };
    el.addEventListener('pointerup', drop); el.addEventListener('pointercancel', drop);
    // A drag ends with a click event too. That click must not switch the language a second time.
    el.addEventListener('click', (e) => { if (moved) { e.stopImmediatePropagation(); e.preventDefault(); } }, true);
    addEventListener('resize', () => { if (!raf && el.classList.contains('is-live')) draw(); });
    new ResizeObserver(() => { if (!raf && el.clientWidth) { el.classList.add('is-live'); draw(); } }).observe(el);
  });
})();
