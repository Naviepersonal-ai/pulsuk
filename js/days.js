/*
  The seven day colours. Each compress is a small spring: it falls onto the shelf, flattens, bounces and knocks its
  neighbours. The one that is picked jumps up, stays in the air, and lends its colour to the light and the language switch.
*/
(() => {
  const root = document.querySelector('.days');
  if (!root) return;
  const { gsap, Site } = window, html = document.documentElement;
  const DAYS = [
    { th: ['อาทิตย์', 'แดง'], en: ['Sunday', 'red'] }, { th: ['จันทร์', 'เหลือง'], en: ['Monday', 'yellow'] }, { th: ['อังคาร', 'ชมพู'], en: ['Tuesday', 'pink'] },
    { th: ['พุธ', 'เขียว'], en: ['Wednesday', 'green'] }, { th: ['พฤหัสบดี', 'ส้ม'], en: ['Thursday', 'orange'] }, { th: ['ศุกร์', 'ฟ้า'], en: ['Friday', 'light blue'] }, { th: ['เสาร์', 'ม่วง'], en: ['Saturday', 'purple'] },
  ];
  const picks = [...root.querySelectorAll('.day-pick')], light = root.querySelector('.days-light');
  const result = root.querySelector('.days-result'), note = root.querySelector('.days-note'), birthday = root.querySelector('.days-birthday input');
  const today = () => ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(new Date().toLocaleDateString('en-US', { timeZone: 'Asia/Bangkok', weekday: 'short' }));
  let mine = null, chosen = today(), doubt = null;        // doubt: the answer to a date that cannot be a birthday
  try { const saved = localStorage.getItem('day'); if (/^[0-6]$/.test(saved)) mine = chosen = +saved; } catch { /* private window */ }

  /* ---------------------------------------------------------------- words and colour */
  function words() {
    const [thDay, thColour] = DAYS[chosen].th, [enDay, enColour] = DAYS[chosen].en;
    result.textContent = Site.say(mine === null ? { th: `วันนี้วัน${thDay} สี${thColour}`, en: `It’s ${enDay} today, so ${enColour}.` } : { th: `วัน${thDay} สี${thColour}`, en: `${enDay} is ${enColour}.` });
    const told = doubt || (mine === null ? null : { th: 'ลูกประคบตรงปุ่มเปลี่ยนภาษาก็เป็นสีของคุณแล้ว', en: 'The language switch is wearing your colour now.' });
    note.textContent = told ? told[Site.lang] : ''; if (Site.lang === 'th') Site.thaiLines(note);
  }
  function dye() {
    const from = picks[chosen].parentElement.style;
    root.style.setProperty('--glow', from.getPropertyValue('--glow'));
    if (mine !== null) ['--dye', '--dye-deep', '--dye-ink'].forEach((k) => html.style.setProperty(k, from.getPropertyValue(k)));
  }
  picks[chosen].checked = true;
  dye(); Site.onLang(words);

  function pick(i) {
    const same = i === chosen; chosen = mine = i; doubt = null; picks[i].checked = true;
    try { localStorage.setItem('day', i); } catch { /* it just is not remembered */ }
    dye(); jump(i, same);
    document.querySelector('.header')?.classList.remove('is-away');        // the switch up there has just changed colour too
    if (Site.calm) { words(); return; }
    gsap.killTweensOf([result, note]);
    gsap.to([result, note], { opacity: 0, y: -8, duration: .12, ease: 'power2.out', onComplete() { words(); gsap.fromTo([result, note], { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: .55, stagger: .07, ease: 'expo.out', clearProps: 'transform' }); } });
  }
  picks.forEach((p, i) => { p.addEventListener('change', () => pick(i)); p.addEventListener('click', (e) => { if (i !== chosen || !e.detail) return; if (mine === null || doubt) pick(i); else jump(i, true); }); });      // the browser sends no change event for the one that is already picked
  const now = () => new Date().toLocaleDateString('sv-SE');        // today where the visitor is, written as 2027-01-31
  birthday.max = now();
  birthday.addEventListener('input', () => {
    const d = birthday.valueAsDate;
    if (doubt) { doubt = null; words(); }
    if (!d) return;
    if (d.getUTCFullYear() > 2400) d.setUTCFullYear(d.getUTCFullYear() - 543);        // a Buddhist year: 2540 is 1997
    if (d.getUTCFullYear() < 1900) return;        // the year is still being typed
    if (d.toISOString().slice(0, 10) <= now()) pick(d.getUTCDay()); else ask({ th: 'วันเกิดนี้ยังมาไม่ถึงเลยนะ', en: 'That birthday is still to come.' });
  });
  birthday.addEventListener('blur', () => { if (birthday.validity.badInput || birthday.valueAsDate?.getUTCFullYear() < 1900) ask({ th: 'ลองดูวันที่อีกทีนะ ใส่ปีเป็น ค.ศ. ก็ได้', en: 'Could you check the date?' }); });
  function ask(question) {
    doubt = question; words();
    if (!Site.calm) gsap.fromTo(note, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: .4, ease: 'expo.out', clearProps: 'transform' });
  }

  // Whoever has not picked a day sees today's. The page may stay open past midnight.
  const nextDay = () => { const i = today(); if (mine !== null || i === chosen) return; chosen = i; picks[i].checked = true; dye(); words(); jump(i); };
  Site.everyMinute(nextDay);

  /* ---------------------------------------------------------------- the shelf */
  let jump = () => {};
  root.classList.add('is-lit');
  const place = () => { const a = picks[chosen].parentElement.querySelector('.day-ball').getBoundingClientRect(), b = root.getBoundingClientRect(); return { x: a.left - b.left + a.width / 2, y: a.top - b.top + a.height * .35 }; };
  if (Site.calm) { const put = () => gsap.set(light, place()); jump = put; put(); addEventListener('load', put); addEventListener('resize', put); return; }

  root.classList.add('is-live');
  const GRAVITY = 3300;
  const balls = picks.map((p) => {
    const img = p.parentElement.querySelector('img'), mirror = img.cloneNode();
    mirror.className = 'day-mirror'; img.after(mirror);
    return { img, mirror, y: 0, v: 0, s: 0, sv: 0, r: 0, rv: 0, lean: 0, wait: Infinity, shown: false };
  });
  let tall = 200, began = false, seen = false, t = 0, held = -1;
  const measure = () => { tall = balls[0].img.offsetHeight || 200; };

  function step(b, i, dt) {
    if (b.wait > 0) { b.wait = Math.max(0, b.wait - dt); return; }
    if (!b.shown) { b.shown = true; gsap.to([b.img, b.mirror], { opacity: (k) => (k ? .3 : 1), duration: .16, ease: 'none' }); }
    if (i === held) b.v += ((tall * (.34 + .025 * Math.sin(t * 1.9)) - b.y) * 95 - b.v * 9.5) * dt;
    else b.v -= GRAVITY * dt;
    b.y += b.v * dt;
    if (b.y <= 0 && i !== held) {
      b.y = 0;
      const hit = -b.v;
      if (hit > 90) {
        b.sv += Math.min(9, hit * .0072); b.v = hit * .3; b.rv += (Math.random() - .5) * hit * .16;
        if (hit > 500) balls.forEach((o, j) => { if (j !== i && j !== held && o.y === 0 && !o.wait) o.v += hit * .24 / (Math.abs(j - i) ** 1.4); });      // the others feel it through the shelf
      } else b.v = 0;
    }
    b.sv += (-b.s * 430 - b.sv * 17) * dt; b.s += b.sv * dt;
    b.rv += ((b.lean - b.r) * 170 - b.rv * 11) * dt; b.r += b.rv * dt;
  }
  function draw(b) {
    const pull = Math.min(.09, Math.abs(b.v) / 15000), sx = 1 + b.s * .62 - pull * .55, sy = 1 - b.s + pull;
    b.img.style.transform = `translate3d(0, ${(-b.y).toFixed(2)}px, 0) rotate(${b.r.toFixed(2)}deg) scale(${sx.toFixed(4)}, ${sy.toFixed(4)})`;
    b.mirror.style.transform = `translate3d(0, ${b.y.toFixed(2)}px, 0) rotate(${(-b.r).toFixed(2)}deg) scale(${sx.toFixed(4)}, ${(-sy).toFixed(4)})`;
  }
  function tick(time, delta) {
    const dt = Math.min(delta, 40) / 1000 / 3; t += dt * 3;
    for (let k = 0; k < 3; k++) balls.forEach((b, i) => step(b, i, dt));
    balls.forEach(draw);
  }
  const lightX = gsap.quickTo(light, 'x', { duration: .9, ease: 'expo.out' }), lightY = gsap.quickTo(light, 'y', { duration: .9, ease: 'expo.out' });
  let lit = false;
  function shine() {
    const { x, y } = place(), up = y - tall * .2;
    if (lit) { lightX(x); lightY(up); return; }
    // The first time it comes up where it belongs, it does not travel there.
    lit = true; lightX(x, x); lightY(up, up);
    gsap.to(light, { opacity: .5, duration: 1.4, ease: 'power2.out', clearProps: 'opacity' });
  }

  jump = (i, same) => {
    if (!began) return;
    const b = balls[i];
    if (same && held === i) { b.v += 620; b.sv -= 4; b.rv += 260; return; }
    held = i; b.sv += 5; b.v += 980; b.rv += (Math.random() < .5 ? -1 : 1) * 190; shine();
  };
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) picks.forEach((p, i) => {
    const b = balls[i];
    p.addEventListener('pointerenter', () => { if (began && i !== held && b.y === 0) { b.v += 430; b.rv += 90; } });
    p.addEventListener('pointerleave', () => { b.lean = 0; });
    p.addEventListener('pointermove', (e) => { const r = p.getBoundingClientRect(); b.lean = ((e.clientX - r.left) / r.width - .5) * 14; });
  });
  picks.forEach((p, i) => p.addEventListener('pointerdown', () => { balls[i].sv += 3.4; }));

  /* Each one falls in as its place on the shelf comes into view: all seven together on a wide screen, in two rows on a phone. */
  gsap.set(balls.flatMap((b) => [b.img, b.mirror]), { opacity: 0 }); gsap.set(light, { opacity: 0 });
  const order = [2, 5, 0, 3, 6, 1, 4], { ScrollTrigger } = window;
  function fall(i) {
    measure(); began = true;
    Object.assign(balls[i], { y: tall * 1.75, v: 0, r: (i % 2 ? 1 : -1) * 14, wait: order.indexOf(i) * .085 });
    if (i === chosen) gsap.delayedCall(1.25, () => { if (held < 0) jump(chosen); });
  }
  picks.forEach((p, i) => ScrollTrigger.create({ trigger: p.parentElement.querySelector('.day-ball'), start: 'bottom bottom', once: true, onEnter: () => fall(i) }));
  ScrollTrigger.create({ trigger: root, start: 'top bottom', end: 'bottom top', onToggle: (self) => { if (self.isActive === seen) return; seen = self.isActive; seen ? gsap.ticker.add(run) : gsap.ticker.remove(run); } });
  function run(time, delta) { if (began) tick(time, delta); }
  ScrollTrigger.addEventListener('refresh', () => { measure(); if (began && held >= 0) shine(); });

  const title = root.querySelector('.days-title'), lead = root.querySelector('.days-lead'), end = root.querySelectorAll('.days-end > *');
  gsap.set(title, { opacity: 0 });
  ScrollTrigger.create({ trigger: title, start: 'top 84%', once: true, onEnter: () => Site.reveal(title) });
  gsap.from(lead, { opacity: 0, y: 26, duration: 1.1, ease: 'expo.out', clearProps: 'all', scrollTrigger: { trigger: lead, start: 'top 90%', once: true } });
  gsap.from(end, { opacity: 0, y: 26, duration: 1.1, ease: 'expo.out', stagger: .1, clearProps: 'all', scrollTrigger: { trigger: end[0], start: 'top 94%', once: true } });
})();
