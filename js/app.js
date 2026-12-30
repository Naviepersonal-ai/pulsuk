/*
  Shared behaviour for the whole page: language switch, smooth scrolling, text reveals, header and opening hours.
  Other scripts use it through window.Site.
*/
(() => {
  const html = document.documentElement;
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const { gsap, ScrollTrigger, Times } = window;
  // If the animation library did not load, the page is shown the way it is without scripts: nothing moves, all of it can be read.
  if (!gsap || !ScrollTrigger) { html.classList.remove('js'); return; }
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });

  const Site = window.Site = {
    get lang() { return html.lang === 'en' ? 'en' : 'th'; },
    get calm() { return calm.matches; },
    /* say({ th: '...', en: '...' }) gives the words for the language on screen */
    say(pair) { return Site.lang === 'th' ? thai(pair.th) : pair.en; },
    /* run now, and again each time the language changes */
    onLang(fn) { langJobs.push(fn); fn(Site.lang); },
    /* thaiLines(element) does the Thai line breaks for words that a script has just put on the page */
    setLang, scrollTo, halt, lines, reveal, today, time, thaiLines, giveFocus,
    /* copy(text) puts it on the clipboard and tells whether that worked */
    copy,
    /* runs each time the clock moves on a minute, and when the page is looked at again */
    everyMinute(fn) { minuteJobs.push(fn); },
    lenis: null,
  };
  const langJobs = [], minuteJobs = [];

  /* ---------------------------------------------------------------- Thai line breaks
     Thai has no spaces between words, so browsers use a dictionary to decide where a line may end. It does not know
     our names and it cuts some words in half. Below, "|" is a place that has to stay together and "/" is a place
     where a line may end. Add a word here if you see it broken badly. Words in front of a &nbsp; belong here too:
     Firefox would end the line before that space. */
  const THAI = `หมู่|บ้าน พูล|สุข ศิริ|พร พี่|ติ๋ว/ก็ พี่|ติ๋ว หัตถ|ศาสตร์ ชุม|ชน เป็น/กลุ่ม บาง|น้ำ|ผึ้ง พระ|ประ|แดง สมุทร|ปรา|การ
    ลูก|ประคบ นวด|ประคบ ตอก|เส้น ฝ่า|เท้า ฝ่า|มือ ท้อง|แขน หมอน|รอง|คอ ยา|หม่อง พิม|เสน|น้ำ ใบ|มะ|กรูด ตลาด|น้ำ
    ถั่ว|เขียว ถั่ว|แดง ถั่ว|ดำ ถั่ว|เหลือง ลูก|เดือย ข้าว|เหนียว/เขี้ยว|งู ยู|คา|ลิป|ตัส ลา|เวน|เด|อร์ ลีลา|วดี บัว|หลวง
    ผ้า|ปิด|ตา/ลาย|ช้าง ผ้า|เช็ด|หน้า ไมโคร|เวฟ เข้า|ไมโคร|เวฟ ออ|เดอร์ โรง|พยา|บาล หาย|ใจ ของ|ขวัญ ปู่|ย่า/ตา|ยาย
    ข้าง|ใน ทุก|คน หลาย|คน ทหาร|เสนา|รักษ์ ทำ|ด้วย|มือ หก|อย่าง ใหม่|ให้ กลม|แน่น ทั่ว|ไทย
    มือ|อา|ชีพ/ตัว|จริง หมอ|นวด วัน|หยุด วัน|หยุด/นัก|ขัต|ฤกษ์ เมือง|ไทย ทุก|อย่าง สอง|แห่ง เช่า|จักร|ยาน ไม่|ผิด|หวัง ก็|ถึง ที่|ยัง จะ|เอา ยัง|ไม่|ใช่ และ|ใจ|ดี แผ่น|ร้อน หอม|มาก ที่|ตลาด|น้ำ ที่|บาง|น้ำ|ผึ้ง ที่|บ้าน เข็ม|ขัด เย็บ|ลูก|ประคบ|เอง
    คัด|สรร คัด|ลอก เครือ|ข่าย หนึ่ง|ตำบล หนึ่ง|ผลิต|ภัณฑ์|ไทย วัน|ใหม่|วา|ไร|ตี้ วัด|บาง|น้ำ|ผึ้ง|ใน วัด|บาง|น้ำ|ผึ้ง|นอก วัด|บาง|นา|นอก พัก|กาย มือ|หนึ่ง อีก|มือ|หนึ่ง ที่|นี่
    ค่า|ทาง|ด่วน ได้|เลย อำ|เภอ|พระ|ประ|แดง จัง|หวัด|สมุทร|ปรา|การ เดือน|พฤศ|จิ|กา|ยน องค์|ความ|รู้ ซัก|ไม่|ออก จด|ทะเบียน คน|ละ|ส่วน แต่|ละ|บ้าน ปี|ต่อ|มา ไม่|ซ้ำ|ใคร กลับ|บ้าน
    บาง|มือ วีล|แชร์ อัม|พฤกษ์ อัม|พาต อา|การ|ชา แผล|เปิด ไม่|รู้|ตัว ร้อน|เกิน|ไป ลาย|ตา|ราง ผูก|โบ ของ|เรา ว่า|ไว้ แป๊บ|เดียว สอง|มือ วัน|เดือน|ปี|เกิด ปุ่ม|เปลี่ยน|ภา|ษา นวด|ตัว ล้าง|ออก หยุด|ใช้
    ธัญ|พืช ตอน|นั้น ตอน|นี้ เจ็ด|สี สุด|ยอด มี|ตลาด จะ|ได้ ไม่|ต้อง เปื้อน|เสื้อ|ผ้า ขึ้น|หุ้ม ใบ|รับ|รอง/เลข|ที่ ใช้|ได้ ประเทศ|ไทย ต้น|ไม้ ขึ้น|ไป เรื่อย|ๆ เล็ก|ๆ เบา|ๆ อุ่น|ๆ ต้น|แบบ คุณ|ธรรม ดู|คลิป
    มก|รา|คม เม|ษา|ยน พฤษ|ภา|คม กัน|ยา|ยน สมุน|ไพร ภูมิ|ปัญ|ญา บาง|กระ|เจ้า มัด|เชือก ห้า|ดาว นาที|เดียว ไม่|นาน ก่อน|นะ ข้าม|มา ตอบ|กลับ ทาง|เข้า รอ|เรา แล้ว|เจอ|กัน จาก|เต็ม และ|ลอง|มา|เยอะ|แล้ว ปี|ใหม่ รอบ|คอ ผูก|เอว ด้าน|ข้าง ด้าน|หน้า ลาย|ผ้า พ่อ|แม่ เด็ก|เล็ก ทรง|สูง อยาก|ได้ ถู|มือ ถู|วน ตาม|สั่ง ใส่|มือ อะไร|ก็
    รี|วิว การ|บูร นาม|สกุล ชม|พู มาก|ๆๆๆๆๆ มาก|ๆ ใกล้|ๆ ช้า|ๆ นำ|ทาง มือ|อา|ชีพ ราง|วัล รับ|รอง อัง|คาร แนะ|นำ ยู|เครน ใจ|ดี สูง|สุด ที่|สุด
    ข้อ|ความ กับ|เข็ม|ขัด ผ้า|ดิบ ท่า|เรือ แผน|ที่ แม่|น้ำ บาง|นา บาง|ที กรุง|เทพ บัว|ผึ้ง ลง|ท้าย เกียรติ|คุณ กม|. สมอ|. มผช|.
    วัน|ที่ เจ็ด|กลิ่น ภาษา|อังกฤษ นิด|หน่อย อันดับ|แรก ไม่|ต้อง|นึ่ง หัตถ|ศาสตร์/เพื่อ|สุข|ภาพ พิม|เสน ดู|สิ มา|ก ชนะ|เลิศ ภาพ|ถ่าย ภาพ|วาด
    ความ|ลับ ความ|รู้ ความ|หมาย ความ|เงียบ ความ|คึก|คัก ธัน|วา|คม ปี ช่อง บน
    ถอด|ปลอก สวม|ปลอก ผ้า|ลาย ผ้า/ลาย|ตา|ราง ชั้น|ใน ชั้น|นอก อีก|ชั้น พร้อม|กัน พร้อม|ด้าม นั่น|เอง ม้วน|ให้|แน่น ทาง|ออก ทาง|เดิน/แคบ|ๆ ที่|จอด|รถ ออก|บูธ จอง|เวลา ก่อน|มา|นะ กุม|ภา|พันธ์ หมุน|ได้ หนึ่ง|ปี เคย|ทำ พัน|เชือก เป็น|ด้าม เป็น|ผ้า|ลาย เป็น|ผ้า|ดิบ ก็|คือ การ|ใช้|มือ มัด|เชือก|เอง หา|ของ|มา|ขาย ถ้า|จะ|มา|นวด ผูก|เข็ม|ขัด
    วิ|สาห|กิจ|ชุม|ชน ช่วย|กัน ธัญ|พืช|ประ|คบ|พูล|สุข ผลิต|ภัณฑ์|ชุม|ชน ภูมิ|ปัญ|ญา|ไทย ระดับ|จัง|หวัด กลุ่ม|ของ|เรา บ้าน|บาง|น้ำ|ผึ้ง ชุม|ชน|คุณ|ธรรม ก่อน|ได้|เลย ถาม|เรา|ก่อน|นะ โทร|ถาม|เรา สี|ของ|คุณ|แล้ว ก็|จอง|เวลา ไม่|จอง|ซ้ำ วิน|มอ|เตอร์|ไซค์ จะ|ได้|หมุน|สะ|ดวก ที่|บ้าน|ลูก|ประคบ บ้าน|ลูก|ประคบ
    มือ|ถือ ฮอต|ส|ป|อ|ต ฮอต|ส|ป|อ|ต|นั้น ดับ|เบิล|คลิก คอม|เครื่อง|นี้ การ|เชื่อม|ต่อ ยก|เลิก ถัด|ไป วัน|นัด วัน|นั้น วัน|ศุกร์ อีก|ที อีก|ครั้ง ไม่|ใช่ ไม่|ได้ ต่าง|ๆ ตรง|นั้น ตรง|นี้|เอง หน้า|นี้|เอง ต่อ|เอง เร็ว|ขึ้น
    ได้|นะ เว็บ|ไซต์|นะ ใช่|ไหม อินเทอร์|เน็ต|ไหม ใคร|จอง ใส่|ใหม่ โทร|หา|เรา ลบ|ทิ้ง ใคร|อยู่`.split(/\s+/);
  const joined = new Map(THAI.map((w) => [w.replace(/[|/]/g, ''), w.replace(/\|/g, '\u2060').replace(/\//g, '\u200b')]));
  // Quotation marks and brackets go along with their word. A vowel or tone mark right behind it means it is another word.
  const known = new RegExp(`([“‘(]*(?:${[...joined.keys()].sort((a, b) => b.length - a.length).join('|').replace(/\./g, '\\.')})(?![\\u0e31\\u0e34-\\u0e3a\\u0e47-\\u0e4e])[”’)]*\\u00a0?)`, 'g');
  const join = (found) => found.replace(/[^“‘(”’)\u00a0]+/, (w) => joined.get(w));
  function thai(text) { return text.replace(known, join); }
  /* Firefox ignores that mark inside Thai text. There, the same words go into spans that cannot break. It would not
     end a line between two such spans either, so that place gets a mark of its own. */
  const test = document.createElement('p');
  test.style.cssText = 'position: absolute; width: 1px; line-height: 10px; visibility: hidden';
  test.textContent = thai('ลูกประคบ');
  document.body.append(test);
  const ignored = test.offsetHeight > 15;
  test.remove();
  function hold(node) {
    const bits = node.data.split(known).flatMap((bit, i, all) => {
      if (i % 2 === 0) return bit || (i > 0 && i < all.length - 1 ? '\u200b' : '');
      return join(bit).split(/(\u200b)/).map((w) => { if (w === '\u200b') return w; const s = document.createElement('span'); s.className = 'nb'; s.textContent = w.replace(/\u2060/g, ''); return s; });
    });
    if (bits.length > 1) node.replaceWith(...bits.filter(Boolean));
  }
  function thaiLines(root) {
    const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), texts = [];
    while (walk.nextNode()) if (!/^(SCRIPT|STYLE|TEXTAREA|OPTION|TITLE)$/.test(walk.currentNode.parentNode.nodeName) && walk.currentNode.data.search(known) > -1) texts.push(walk.currentNode);
    texts.forEach((n) => { if (ignored && !n.parentNode.closest?.('svg')) hold(n); else n.data = thai(n.data); });
  }
  [document.body, ...Array.from(document.querySelectorAll('template'), (t) => t.content)].forEach(thaiLines);

  /* ---------------------------------------------------------------- smooth scrolling */
  if (!calm.matches && window.Lenis) {
    const lenis = Site.lenis = new window.Lenis({ lerp: .115, wheelMultiplier: 1, anchors: false });
    lenis.on('scroll', ScrollTrigger.update);
    // Lenis overlooks one scroll event after its own last step. If the browser moved the page just then, the wheel would start from the old place.
    addEventListener('scroll', () => { if (lenis.isScrolling !== 'smooth' && Math.abs(lenis.animatedScroll - scrollY) > 1) lenis.reset(); }, { passive: true });
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  /* ---------------------------------------------------------------- keyboard focus
     When a pop-up closes, the focus goes back to where it came from. After a click or a tap that should not show:
     Safari would draw the keyboard's focus ring there. It shows as soon as a key is pressed. */
  let typing = true;
  const loud = () => document.querySelectorAll('[data-quiet]').forEach((el) => el.removeAttribute('data-quiet'));
  addEventListener('pointerdown', () => { typing = false; }, true);
  addEventListener('keydown', () => { typing = true; loud(); }, true);
  function giveFocus(el) {
    if (!el) return;
    loud(); el.toggleAttribute('data-quiet', !typing);
    el.focus({ preventScroll: true });
  }

  /* ---------------------------------------------------------------- copying
     The second way is for browsers that keep the clipboard from pages opened from disk. */
  async function copy(text) {
    try { await navigator.clipboard.writeText(text); return true; } catch { /* not allowed here */ }
    const area = document.createElement('textarea'), focus = document.activeElement; area.value = text; area.readOnly = true; area.style.cssText = 'position:fixed;top:0;left:0;opacity:0;font-size:16px'; document.body.append(area);
    area.select(); area.setSelectionRange(0, text.length); let ok = false; try { ok = document.execCommand('copy'); } catch { /* not allowed either */ }
    area.remove(); giveFocus(focus); return ok;
  }

  const headerSpace = () => (document.querySelector('.header')?.offsetHeight || 0);

  function scrollTo(target, { instant = false, offset } = {}) {
    const el = typeof target === 'string' ? document.querySelector(target) : target;
    if (!el) return;
    // data-offset is in pixels, or with a % in hundredths of the window's height.
    const own = el.dataset.offset || '', gap = offset ?? (parseFloat(own) || 0) * (own.endsWith('%') ? innerHeight / 100 : 1);
    // Rounded up, so that not even a hair of the part above is left at the edge.
    const y = Math.max(0, Math.ceil(el.getBoundingClientRect().top + scrollY - headerSpace() * (el.hasAttribute('data-flush') ? 0 : 1) - gap));
    if (instant) jump(y); else glide(y, el);
  }
  function jump(y) {
    if (Site.lenis) { Site.lenis.resize(); Site.lenis.scrollTo(y, { immediate: true, force: true }); }
    else window.scrollTo(0, y);
  }
  /* With Shift+Tab a browser may leave the next thing partly or wholly under the header: Firefox does not scroll as long as
     any part of it is in the window, and Safari only looks at the hidden button inside a label. So it is brought out from there.
     Sections (tabIndex -1) get the focus from a link in the menu, and that finds its own place. The walkthrough of the booking page does this itself. */
  document.addEventListener('focusin', ({ target }) => {
    if (!typing || window.Tour?.on || target.tabIndex < 0 || target.closest('.header, .skip, .works, dialog')) return;
    const box = target.closest('label') || target;
    requestAnimationFrame(() => {
      const { top, height } = box.getBoundingClientRect(), space = headerSpace();
      if (top < space && height < innerHeight - space - 32) scrollTo(box, { instant: true, offset: 16 });
    });
  });
  /* Nearby places: a glide. Far ones: the page fades for a moment and only the last bit of the way is shown.
     Otherwise every section in between would flash past. */
  let trip = 0, goal = null;       // goal: the place a glide is on its way to
  ['wheel', 'touchmove'].forEach((type) => addEventListener(type, () => { goal = null; }, { passive: true }));
  /* A pop-up opens: the page behind it stays where it is, also if it was still on its way. */
  function halt() { trip++; goal = null; Site.lenis?.stop(); note(); }
  const arrive = (to) => { trip++; goal = null; scrollTo(to, { instant: true }); };
  function glide(y, to) {
    const way = y - scrollY, screens = Math.abs(way) / innerHeight, mine = ++trip, easing = (t) => 1 - Math.pow(1 - t, 4), onComplete = () => { if (mine === trip) goal = null; };
    goal = null;
    if (!Site.lenis) { jump(y); return; }
    goal = to;        // before setting off: whoever is there already arrives at once
    if (screens < 3.8) { Site.lenis.scrollTo(y, { duration: 1 + screens * .16, easing, force: true, onComplete }); return; }
    const page = [...document.querySelectorAll('main, footer')], out = page.map((el) => el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 170, easing: 'ease-out', fill: 'forwards' }));
    Promise.all(out.map((a) => a.finished)).then(() => {
      if (mine === trip) {
        jump(y - Math.sign(way) * innerHeight * .16);
        page.forEach((el) => el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 420, easing: 'cubic-bezier(.23, 1, .32, 1)' }));
        Site.lenis.scrollTo(y, { duration: .9, easing, force: true, onComplete });
      }
      out.forEach((a) => a.cancel());
    });
  }
  // A key that scrolls or moves the focus takes over from a movement under way. It would carry the page off again.
  addEventListener('keydown', (e) => {
    const { lenis } = Site;
    if (!lenis || lenis.isStopped || e.defaultPrevented || !/^(Tab|PageUp|PageDown|ArrowUp|ArrowDown|Home|End| )$/.test(e.key)) return;
    if (e.key === ' ' && e.target.closest('a, button, input, summary')) return;        // there the space bar presses
    if (goal || lenis.isScrolling === 'smooth') { halt(); lenis.start(); }
  });
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
    const el = a.hash === '#top' ? document.body : document.querySelector(a.hash);
    if (!el) return;
    e.preventDefault();
    // The place being left is noted, so the back button returns to it.
    const address = a.hash === '#top' ? location.pathname + location.search : a.hash;
    if (a.hash !== (location.hash || '#top')) { history.replaceState({ y: scrollY }, ''); history.pushState(null, '', address); }
    if (a.hash === '#top') glide(0, el); else scrollTo(el);
    // Keyboard and screen reader users continue from the place they jumped to.
    if (el !== document.body) { if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1'); el.focus({ preventScroll: true }); }
  });
  addEventListener('popstate', (e) => {
    document.querySelectorAll('dialog[open]').forEach((d) => d.close());
    // A glide that is still on its way would carry the page off again.
    halt(); Site.lenis?.start(); tell();
    const y = e.state?.y; if (y >= 0) requestAnimationFrame(() => jump(y));
  });

  /* ---------------------------------------------------------------- language */
  const THREADS = ['#cf3f35', '#5fa5ad', '#e8ae45', '#c4124a', '#3f8a96', '#f0c878', '#8f2a30'];
  let running = null, mark = null;

  /* Remember what the reader was looking at, so a longer or shorter translation does not move them. Looks for words
     near the reading line first, then for the nearest ones on screen, then for the edge of the next section, and falls
     back to the whole section. Things that stay still on screen do not count.
     A switch further down the page (the footer has one) simply stays under the finger that used it. */
  const readingLine = () => Math.min(innerHeight * .38, 340);
  const still = (n) => { for (; n && !/^(MAIN|FOOTER)$/.test(n.tagName); n = n.parentElement) if (/sticky|fixed/.test(getComputedStyle(n).position)) return true; return false; };
  function bookmark(from) {
    if (from && !from.closest('.header, .menu')) return from;
    // Behind an open menu Safari and Firefox do not tell what is where. The place was noted when it opened.
    const noted = document.querySelector('dialog[open]') && place?.marks?.find((m) => m && m.el.getClientRects().length && !still(m.el));
    if (noted) return noted.el;
    const line = readingLine(), { el, section } = wordsAt([line, line + 70, line - 70, line + 150]);
    return el || section;
  }
  const TEXT = 'h2, h3, p, li, article, legend, label, button', WORDS = `${TEXT}, figure, [data-keep]`, PLAYED = '.stage, .collection-thread, .awards-stage, .footer-scene';
  const across = (css, y) => [...document.querySelectorAll(css)].filter((s) => { const r = s.getBoundingClientRect(); return r.top <= y && r.bottom > y; }).sort((a, b) => a.offsetHeight - b.offsetHeight)[0];
  function part(hit, css) {
    let el = hit?.closest(css);
    while (el?.closest('.th, .en')) el = el.closest('.th, .en').parentElement;
    // "display: contents" has no box, so it cannot tell where it is. Then it is the part of it that was hit, or else what is around it.
    if (el && !el.getClientRects().length) el = [...el.children].find((c) => c.contains(hit) && c.getClientRects().length && !c.matches('.th, .en')) || el;
    while (el && !el.getClientRects().length) el = el.parentElement;
    return el && !still(el) ? el : null;
  }
  // Right on the reading line a picture counts too. Above and below it, words go before pictures.
  function wordsAt(heights) {
    let section = null;
    const hits = [];
    for (const y of heights) for (const x of [.5, .3, .72, .12]) {
      const hit = document.elementsFromPoint(innerWidth * x, y).find((n) => n.closest('main, footer') && !n.closest('.header, .squeeze'));        // the squeeze button floats along with the compress
      section ||= hit?.closest('section, footer');
      const el = part(hit, y === heights[0] ? WORDS : TEXT); if (el) return { el, y, section };
      hits.push([hit, y]);
    }
    for (const [hit, y] of hits) { const el = part(hit, WORDS); if (el) return { el, y, section }; }
    // Nothing right there, as beside a short column: then the nearest words on screen. A scene played by scrolling keeps its moment instead.
    const line = heights[0]; if (!section || across(PLAYED, line)) return { section };
    const near = [...section.querySelectorAll(WORDS)].map((el) => { const r = el.getBoundingClientRect(); return { el, r, y: Math.min(r.bottom, Math.max(r.top, line)) }; })
      .filter(({ el, r }) => r.height && r.bottom > 80 && r.top < innerHeight && r.right > 0 && r.left < innerWidth && !el.closest('.th, .en') && !still(el))
      .sort((a, b) => Math.abs(a.y - line) - Math.abs(b.y - line))[0];
    if (near) return { el: near.el, y: near.y, section };
    // No words at all: then the edge of the part that comes next.
    const next = [...document.querySelectorAll('main section, footer')].map((el) => ({ el, y: el.getBoundingClientRect().top })).find(({ y }) => y > line && y < innerHeight);
    return { ...next, section };
  }

  /* Turning a phone or resizing the window makes every part of the page longer or shorter. What was being read stays on
     screen: the same words or, in a scene that is played by scrolling, the same moment of it. The parts get their new
     heights one after the other, so for a moment after the turn the place is held at every change. Whoever scrolls on in
     that time is not held back: then it is the new place that is held. Whoever turns back without having scrolled gets
     the first place again, to the pixel. */
  let place = null, first = null, settling = false, held = false, later = 0, quiet = 0, rest = 0, wide = innerWidth, moved = false, spot = scrollY, ours = -1;
  const lying = () => innerWidth > innerHeight; let lay = lying();
  const longest = () => document.documentElement.scrollHeight - innerHeight;
  function note() {        // while the page moves, and once it has come to rest
    clearTimeout(later); later = 0;
    if (place && document.querySelector('dialog[open]')) return;        // behind a pop-up nothing moves
    if (running) { later = setTimeout(note, 160); return; }
    spot = scrollY;
    if (spot < 40 || spot > longest() - 4) { place = { end: spot < 40 ? 0 : 1 }; return; }
    const line = readingLine(), mark = (el, y) => { const r = el.getBoundingClientRect(); return { el, part: (y - r.top) / (r.height || 1), high: y / innerHeight }; };
    const { el, y } = wordsAt([line, line + 70, line - 70, line + 150, innerHeight * .68, innerHeight * .8]);
    const scene = across(`main section, footer, ${PLAYED}`, line);
    place = { at: spot, scene, tall: scene?.offsetHeight, marks: [el && mark(el, y), scene && mark(scene, line)] };
  }
  function keep() {
    if (window.Tour?.on) return;        // the walkthrough of the booking page looks after the place itself
    if (goal) { arrive(goal); note(); }
    if (!place) return;
    let y = scrollY;
    if (place.marks) {
      const m = place.marks.find((m) => m && m.el.getClientRects().length && !still(m.el)), r = m?.el.getBoundingClientRect();
      // What was scrolled since the place was noted (the page may still have been coasting) counts in the new measure.
      if (r) y += r.top + m.part * r.height - m.high * innerHeight + (spot - place.at) * (place.scene?.offsetHeight / place.tall || 1);
    } else y = place.end * longest();
    y = Math.min(longest(), Math.max(0, y));
    if (Math.abs(y - scrollY) > 1) jump(y);
    ours = scrollY;
  }
  let changing = false;        // the page has just been given its other language, which made it longer or shorter
  const ownMove = () => changing || settling && Math.abs(scrollY - ours) < 2;
  addEventListener('scroll', () => {
    if (settling) { if (!ownMove()) note(); return; }
    if (lying() !== lay) return;        // turned already, but not told yet
    spot = scrollY; if (!later) later = setTimeout(note, 160);
    clearTimeout(quiet); quiet = setTimeout(note, 1600);        // by then the words that were still gliding in are where they belong
  }, { passive: true });
  addEventListener('resize', () => {
    const bars = innerWidth === wide && matchMedia('(pointer: coarse)').matches; wide = innerWidth; lay = lying();        // on a phone the browser's own bars slide in and out
    if (bars || !place && !goal) return;
    if (!settling && first && Math.abs(spot - ours) < 2) place = { ...first, at: spot };        // "spot", because Chrome has moved the page a little by now
    clearTimeout(later); clearTimeout(quiet); later = 0; settling = true; keep();
    clearTimeout(rest); rest = setTimeout(() => { keep(); settling = false; const was = place; note(); first = was; }, 700);        // by then every part has found its new height
  });
  // The scenes are measured anew, for example when the letters arrive late.
  ScrollTrigger.addEventListener('refreshInit', () => { held = !!place && !running; if (held && !settling) note(); });
  ScrollTrigger.addEventListener('refresh', () => { if (held) keep(); held = false; });
  ['wheel', 'touchmove', 'pointerdown', 'keydown'].forEach((type) => addEventListener(type, () => { moved = true; }, { passive: true }));

  // An address with ?lang=en in it goes along, so that a reload or a copied link brings the language on screen.
  function tell() {
    if (/[?&]lang=/.test(location.search)) try { history.replaceState(history.state, '', location.href.replace(/([?&]lang=)[^&#]*/, `$1${html.lang}`)); } catch { /* not allowed inside some frames */ }
  }
  function apply(next) {
    const heading = goal, top = mark?.getBoundingClientRect().top;
    changing = true; html.lang = next;
    try { localStorage.setItem('lang', next); } catch { /* private window: the choice just is not remembered */ }
    tell();
    langJobs.forEach((fn) => fn(next));
    ScrollTrigger.refresh();
    // Someone who was on the way to another section arrives there.
    if (heading) arrive(heading);
    else if (mark) jump(Math.max(0, scrollY + mark.getBoundingClientRect().top - top));
    if (place) spot = place.at = scrollY;        // this jump is not scrolling
    requestAnimationFrame(() => requestAnimationFrame(() => { changing = false; }));        // by then it has been told
  }

  /* Rows of cloth: even rows arrive from the left, odd rows from the right, starting beside the switch.
     The new rows overlap by half a pixel, so no gap shows between them. */
  function weave(rows) {
    const steps = 44, lead = .085, each = .56, spread = 1 - each - lead;
    const ease = (t) => (t < .5 ? 8 * t ** 4 : 1 - 8 * (1 - t) ** 4);
    const at = (t, i, late) => 100 * ease(Math.min(1, Math.max(0, (t - (i / (rows - 1)) * spread - late) / each)));
    const y = (i, extra = 0) => `calc(${(i / rows * 100).toFixed(3)}% + ${extra}px)`;
    const before = [], after = [];
    for (let k = 0; k <= steps; k++) {
      const t = k / steps, oldPts = ['0% 0%'], newPts = ['0% 0%'];
      for (let i = 0; i < rows; i += 2) {
        const a = at(t, i, 0).toFixed(2), b = at(t, i, lead).toFixed(2);
        oldPts.push(`0% ${y(i)}`, `${a}% ${y(i)}`, `${a}% ${y(i + 1)}`, `0% ${y(i + 1)}`);
        newPts.push(`0% ${y(i, -.6)}`, `${b}% ${y(i, -.6)}`, `${b}% ${y(i + 1, .6)}`, `0% ${y(i + 1, .6)}`);
      }
      oldPts.push('0% 100%', '100% 100%'); newPts.push('0% 100%', '100% 100%');
      for (let i = rows - (rows % 2 ? 2 : 1); i > 0; i -= 2) {
        const a = (100 - at(t, i, 0)).toFixed(2), b = (100 - at(t, i, lead)).toFixed(2);
        oldPts.push(`100% ${y(i + 1)}`, `${a}% ${y(i + 1)}`, `${a}% ${y(i)}`, `100% ${y(i)}`);
        newPts.push(`100% ${y(i + 1, .6)}`, `${b}% ${y(i + 1, .6)}`, `${b}% ${y(i, -.6)}`, `100% ${y(i, -.6)}`);
      }
      // The old page is what lies between the two sides. The new page is only the rows, so its outline goes back the way it came.
      oldPts.push('100% 0%'); newPts.push('100% 0%', '100% 100%', '0% 100%');
      before.push(`polygon(${oldPts.join(',')})`); after.push(`polygon(${newPts.join(',')})`);
    }
    return { before, after };
  }

  function setLang(next, from) {
    if (next === Site.lang) return;
    // Looked up before the change starts: once it has, Safari no longer tells what is at which place.
    if (running) running.skipTransition(); else mark = scrollY > 40 ? bookmark(from) : null;
    if (calm.matches) { apply(next); return; }
    if (!document.startViewTransition) {
      // Older browsers: the page fades over. The header stays, with the switch that was just used.
      const page = [...document.querySelectorAll('main, footer')], out = page.map((el) => el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 170, easing: 'ease-out', fill: 'forwards' }));
      Promise.all(out.map((a) => a.finished)).then(() => {
        const mine = running = { skipTransition() {} }; apply(next); setTimeout(() => { if (running === mine) running = null; }, 400);
        out.forEach((a) => a.cancel()); page.forEach((el) => el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 320, easing: 'ease-out' }));
      });
      return;
    }
    const rows = Math.max(9, Math.round(innerHeight / 104) * 2 + 1);
    const bands = Array.from({ length: rows }, (_, i) => `${THREADS[i % THREADS.length]} ${i / rows * 100}% ${(i + 1) / rows * 100}%`);
    html.style.setProperty('--threads', `linear-gradient(${bands.join(',')})`);
    html.classList.add('weaving');
    Site.lenis?.stop();
    const vt = running = document.startViewTransition(() => apply(next));
    vt.ready.then(() => {
      const { before, after } = weave(rows), time = { duration: 1150, easing: 'linear', fill: 'both' };
      html.animate({ clipPath: before }, { ...time, pseudoElement: '::view-transition-old(root)' });
      html.animate({ clipPath: after }, { ...time, pseudoElement: '::view-transition-new(root)' });
    }).catch(() => { /* skipped: the new language is already on screen */ });
    vt.finished.finally(() => { if (running === vt) { running = null; html.classList.remove('weaving'); Site.lenis?.start(); } });
  }

  const other = () => (Site.lang === 'th' ? 'en' : 'th');
  let clicked = -1e3, aimed = null;
  // Two presses this close together are one double click. On an iPhone they may even be one single tap that is told twice.
  const press = (e, b) => { if (b && Math.abs(e.timeStamp - clicked) > 450) { clicked = e.timeStamp; setLang(other(), b); } };
  document.querySelectorAll('[data-lang-switch]').forEach((b) => b.addEventListener('click', (e) => press(e, b)));
  /* During the weave the browser shows a picture of the page, and a finger lands on that picture. Pressing where the switch
     is still counts. Safari makes no click out of such a tap, so this listens to the finger itself. The click is for
     browsers that tell of nothing else. */
  const at = (e) => [...document.querySelectorAll('[data-lang-switch]')].find((b) => {
    const r = b.getBoundingClientRect();
    return r.width && e.clientX > r.left && e.clientX < r.right && e.clientY > r.top && e.clientY < r.bottom;
  });
  const under = (e) => (running && e.target === html ? at(e) : null);
  document.addEventListener('pointerdown', (e) => { aimed = e.isPrimary && !e.button ? under(e) : null; });
  document.addEventListener('pointerup', (e) => { if (aimed && aimed === at(e)) press(e, aimed); aimed = null; });        // the weave may have ended while the finger was down
  document.addEventListener('click', (e) => press(e, under(e)));
  Site.onLang((lang) => {
    const words = html.dataset;
    if (words.titleTh) document.title = lang === 'th' ? words.titleTh : words.titleEn;
    document.querySelector('meta[name="description"]')?.setAttribute('content', lang === 'th' ? words.aboutTh : words.aboutEn);
    document.querySelectorAll('[data-alt-en]').forEach((img) => { img.alt = lang === 'th' ? img.dataset.altTh : img.dataset.altEn; });
    document.querySelectorAll('[data-label-en]').forEach((el) => { el.setAttribute('aria-label', lang === 'th' ? el.dataset.labelTh : el.dataset.labelEn); });
  });

  /* ---------------------------------------------------------------- text reveals */
  /*
    Cuts a heading into the lines the browser chose, by asking where every letter stands. The text is left alone
    while it is measured: some browsers break Thai in other places once its words are wrapped in elements.
    put() restores the original text.
  */
  function lines(el) {
    const box = el.querySelector(`:scope > .${Site.lang}`) || el, original = box.innerHTML;
    if ([...box.children].some((c) => !c.matches('br, .nb'))) return null;
    const rows = [], spot = document.createRange(), walk = document.createTreeWalker(box, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
    let top = 0, fresh = true;
    while (walk.nextNode()) {
      const node = walk.currentNode;
      if (node.nodeName === 'BR' && getComputedStyle(node).display !== 'none') fresh = true;
      if (node.nodeType !== 3) continue;
      for (const { 0: letter, index } of node.data.matchAll(/\P{M}[\p{M}ำ]*/gu)) {      // a letter with its vowels and tone marks
        spot.setStart(node, index); spot.setEnd(node, index + letter.length);
        const r = [...spot.getClientRects()].sort((a, b) => b.width - a.width)[0];
        if (r && letter.trim() && (fresh || (r.width && Math.abs(r.top - top) > r.height * .5))) { rows.push(''); top = r.top; fresh = false; }
        if (rows.length) rows[rows.length - 1] += letter;
      }
    }
    if (!rows.length) return null;       // not on the page at the moment, as some headings are while printing
    box.textContent = '';
    box.classList.add('is-cut');
    const inner = rows.map((text) => {
      const line = document.createElement('span'), span = document.createElement('span');
      line.className = 'ln'; span.textContent = text.trim(); line.append(span); box.append(line); return span;
    });
    return { inner, put() { if (box.querySelector('.ln')) { box.innerHTML = original; box.classList.remove('is-cut'); } } };
  }

  /* Raises the lines of a heading into view. Returns a GSAP tween. */
  function reveal(el, vars = {}) {
    gsap.set(el, { opacity: 1 });
    const cut = lines(el);
    if (!cut) return gsap.fromTo(el, { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 1, ease: 'expo.out', clearProps: 'transform', ...vars });
    langJobs.push(cut.put);
    return gsap.fromTo(cut.inner, { yPercent: 112, rotate: 2.2, transformOrigin: '0 100%' }, {
      yPercent: 0, rotate: 0, duration: 1.15, ease: 'expo.out', stagger: .09, ...vars,
      onComplete() { cut.put(); langJobs.splice(langJobs.indexOf(cut.put), 1); vars.onComplete?.(); },
    });
  }

  if (!calm.matches) {
    /* data-lines: headings that rise line by line. data-rise: anything that simply comes up into place.
       Until then they are see-through, not hidden, so Tab and screen readers still reach them. */
    document.querySelectorAll('[data-lines]').forEach((el) => {
      if (el.closest('[data-own-motion]')) return;
      gsap.set(el, { opacity: 0 });
      ScrollTrigger.create({ trigger: el, start: 'top 86%', once: true, onEnter: () => reveal(el) });
    });
    const risers = gsap.utils.toArray('[data-rise]').filter((el) => !el.closest('[data-own-motion]'));
    if (risers.length) gsap.set(risers, { opacity: 0, y: 34 });
    if (risers.length) ScrollTrigger.batch(risers, {
      start: 'top 90%', once: true,
      onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 1, ease: 'expo.out', stagger: .075, clearProps: 'transform,opacity' }),
    });
  }

  /* ---------------------------------------------------------------- open or closed
     The opening hours and the public holidays are in js/times.js. */
  function time(h) { return `${Math.floor(h)}:${String(Math.round(h % 1 * 60)).padStart(2, '0')}`; }
  /* today() tells where the group is, whether it is open, and when it opens or closes next */
  function today(date = new Date()) {
    const { day, minute } = Times.at(date), now = Times.open(day), after = Times.open(Times.later(day, 1)), early = minute < now.from;
    return { place: now.place, open: !early && minute < now.to, over: minute >= now.to, closes: now.to / 60, opens: (early ? now.from : after.from) / 60, next: early ? now.place : after.place };
  }
  function showStatus() {
    const now = today();
    document.querySelectorAll('[data-status]').forEach((el) => {
      el.dataset.status = now.open ? 'open' : 'closed';
      el.querySelectorAll('[data-when]').forEach((s) => { s.hidden = !(now.open ? ['open', now.place] : ['closed']).includes(s.dataset.when); });
      el.querySelectorAll('[data-opens]').forEach((s) => { s.textContent = time(now.opens); });
      el.querySelectorAll('[data-closes]').forEach((s) => { s.textContent = time(now.closes); });
    });
  }
  showStatus(); Site.everyMinute(showStatus);
  let bell = 0;
  // Not more than half a minute ahead: the clock of a computer that has just woken up may have moved by hours.
  const strike = () => { clearTimeout(bell); bell = setTimeout(strike, Math.min(30000, 60040 - Date.now() % 60000)); minuteJobs.forEach((fn) => fn()); };
  strike(); document.addEventListener('visibilitychange', strike);

  /* ---------------------------------------------------------------- header and menu */
  const header = document.querySelector('.header');
  if (header) {
    /* Over the opening the header has no background. There it leaves together with the page and comes back with it,
       so the big words never slide under the logo. "words" is where they have passed, "out" is how far the header has to go. */
    const opening = document.querySelector('.hero-words');
    let last = scrollY, travel = 0, words = 0, out = 0;
    const onScroll = () => {
      const y = Math.max(0, scrollY), d = ownMove() ? 0 : y - last; last = y;        // keeping the place is not scrolling
      travel = Math.sign(d) === Math.sign(travel) ? travel + d : d;
      const focused = header.contains(document.activeElement) && document.activeElement.matches(':focus-visible'), riding = y < words && !focused;
      header.classList.toggle('is-solid', y > innerHeight * .72);
      header.classList.toggle('is-riding', riding && y < out);
      header.style.transform = riding ? `translateY(${-Math.min(y, out)}px)` : '';
      if (focused) header.classList.remove('is-away');
      else if (riding) header.classList.toggle('is-away', y >= out);
      else if (travel < -40) header.classList.remove('is-away');
      else if (travel > 90 && !running) header.classList.add('is-away');
    };
    const measure = () => { out = header.offsetHeight * 1.5; words = opening ? opening.offsetTop + opening.offsetHeight : 0; onScroll(); };
    addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', measure); addEventListener('load', measure); Site.onLang(measure);
    header.addEventListener('focusin', onScroll); header.addEventListener('focusout', onScroll);
  }

  const menu = document.querySelector('.menu');
  if (menu) {
    let going = 0;
    const close = () => {
      if (!menu.open || going) return;
      if (calm.matches) { menu.close(); return; }
      menu.classList.add('is-closing');
      going = setTimeout(() => { menu.close(); giveFocus(opener); }, 320);
    };
    const opener = document.querySelector('[data-menu-open]');
    let opened = 0;
    opener?.addEventListener('click', (e) => { opened = e.timeStamp; halt(); menu.showModal(); menu.focus(); });
    menu.addEventListener('close', () => {
      if (going) { clearTimeout(going); going = 0; menu.classList.remove('is-closing'); giveFocus(opener); }        // Escape pressed twice closes it before its time
      Site.lenis?.start();
    });
    menu.addEventListener('cancel', (e) => { e.preventDefault(); close(); });
    // The second half of a double click lands on the close button, which has just come up in the same place.
    menu.querySelector('[data-menu-close]')?.addEventListener('click', (e) => { if (Math.abs(e.timeStamp - opened) > 400) close(); });
    // Scrolling has to be allowed again before the page starts moving to the chosen place.
    menu.querySelectorAll('a[href^="#"]').forEach((a) => a.addEventListener('click', () => { menu.close(); Site.lenis?.start(); }));
    matchMedia('(min-width: 72.5em)').addEventListener('change', (e) => { if (e.matches && menu.open) menu.close(); });        // the same width as in css/chrome.css
    // The menu may lead to the booking page. The browser keeps this page as it was left, and the back button should not find the menu open.
    addEventListener('pagehide', () => { if (menu.open) menu.close(); });
  }

  /* underline the part of the page being read */
  const marks = [...document.querySelectorAll('.header nav a[href^="#"]')];
  const here = new Set(), seen = new IntersectionObserver((entries) => {
    entries.forEach((e) => here[e.isIntersecting ? 'add' : 'delete'](`#${e.target.id}`));
    const now = marks.filter((a) => here.has(a.hash)).pop();
    marks.forEach((a) => (a === now ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
  }, { rootMargin: '-45% 0px -50% 0px' });
  marks.forEach((a) => { const t = document.querySelector(a.hash); t && seen.observe(t); });

  // Pictures further down only load when they come near. On paper all of them are needed, and a browser may not wait for
  // them then. So on a computer, where people print, the rest is fetched as soon as the page is quiet.
  const fetchPictures = () => document.querySelectorAll('img[loading="lazy"]').forEach((img) => { img.loading = 'eager'; });
  addEventListener('beforeprint', fetchPictures);
  if (matchMedia('(hover: hover) and (pointer: fine)').matches && !navigator.connection?.saveData) addEventListener('load', () => setTimeout(fetchPictures, 1500));

  // The letters of the other language are fetched early. Otherwise words would change shape in the middle of a language change.
  addEventListener('load', () => document.fonts?.forEach((f) => f.load().catch(() => {})));
  // Web fonts and images change heights after the first layout.
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
  // After the window has changed, some sections only find their new height a moment later, and everything below them moves.
  // So the scroll positions are worked out again whenever the page has become longer or shorter, once nothing scrolls.
  let pageHeight = 0;
  ScrollTrigger.addEventListener('refresh', () => { pageHeight = document.body.offsetHeight; });
  new ResizeObserver(() => { if (settling) keep(); requestAnimationFrame(() => { if (Math.abs(document.body.offsetHeight - pageHeight) > 1) ScrollTrigger.refresh(true); }); }).observe(document.body);
  // After a reload the browser itself returns to where the reader was. Only Safari goes to the part named in the address
  // again or, right after scrolling, to the top.
  const again = /reload|back/.test(performance.getEntriesByType('navigation')[0]?.type);
  function settle() {
    if (!again) { const el = location.hash.length > 1 && document.getElementById(location.hash.slice(1)); if (el) scrollTo(el, { instant: true }); return; }
    let left = null; try { left = sessionStorage.getItem(`left ${location.href}`); } catch { /* private window */ }
    if (left !== null && !moved) jump(+left);
  }
  addEventListener('load', () => { ScrollTrigger.refresh(); setTimeout(settle, 60); });
  // Whoever comes back from the booking page finds that place as soon as the cloth goes up (js/cross.js), also over a slow line.
  if (window.Crossing?.back) window.Crossing.wait(new Promise((done) => {
    addEventListener('DOMContentLoaded', () => requestAnimationFrame(() => { ScrollTrigger.refresh(); settle(); requestAnimationFrame(done); }), { once: true });
  }));
  // Every address keeps its own place: the booking page uses this file too, and must not write over the place on the main page.
  addEventListener('pagehide', () => { try { sessionStorage.setItem(`left ${location.href}`, Math.round(scrollY)); } catch { /* private window */ } });
})();
