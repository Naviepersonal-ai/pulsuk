/*
  Opening hours and the rules for booking a massage. The pages and the server all use this one file, so they always agree.
  Everything the group may want to change is in the first part. Start the server again after a change.
*/
(() => {
  /* ================================================================ to change */

  /* On weekdays the group works at the house. On Saturdays, Sundays and public holidays it is at the floating market.
     [9, 16.5] would be 9:00 to 16:30. */
  const HOURS = { house: [9, 17], market: [8, 16] };
  /* The public holidays that have the same date every year. */
  const HOLIDAYS = '01-01 04-06 04-13 04-14 04-15 05-01 05-04 06-03 07-28 08-12 10-13 10-23 12-05 12-10 12-31'.split(' ');
  /* Holidays that move, 2027: those that follow the moon (20 May, 19 July) and the days off given instead of a holiday on a weekend (22 February, 25 October, 6 December). Not decided yet on 29 December 2026: Tuesday 20 July (instead of Sunday 18 July) and the Royal Ploughing Ceremony day in May. Write the new dates here every year. */
  const MOVING = '2027-02-22 2027-05-20 2027-07-19 2027-10-25 2027-12-06'.split(' ');

  const RULES = {
    prices: { 60: 300, 30: 150 },        // minutes, and baht for one person
    kinds: ['compress', 'toksen', 'foot', 'body'],
    people: 2,           // the most people in one booking
    atOnce: 1,           // how many bookings may run at the same time
    step: 30,            // a massage can begin every 30 minutes
    pause: 0,            // minutes that stay free after each booking
    notice: 120,         // a booking has to come in at least this many minutes ahead
    ahead: 60,           // how many days ahead the calendar goes
    keep: 30,            // names and numbers are deleted this many days after the visit
  };

  /* ================================================================ days and minutes
     A day is written 2027-01-31, a time is the number of minutes since midnight. Both are always those of Bangkok,
     wherever the visitor is. Thailand is seven hours ahead of UTC all year. */
  const at = (date) => { const s = new Date(+date + 7 * 36e5).toISOString(); return { day: s.slice(0, 10), minute: +s.slice(11, 13) * 60 + +s.slice(14, 16) }; };
  const real = (day) => typeof day === 'string' && /^\d{4}-\d\d-\d\d$/.test(day) && !isNaN(Date.parse(day)) && new Date(day).toISOString().slice(0, 10) === day;
  const later = (day, n) => new Date(Date.parse(day) + n * 864e5).toISOString().slice(0, 10);
  const between = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / 864e5);
  const weekday = (day) => new Date(day).getUTCDay();        // 0 is Sunday
  const clock = (minute) => `${Math.floor(minute / 60)}:${String(minute % 60).padStart(2, '0')}`;

  /* Where the group is on that day, and from when to when. */
  const place = (day) => (weekday(day) % 6 === 0 || HOLIDAYS.includes(day.slice(5)) || MOVING.includes(day) ? 'market' : 'house');
  const open = (day) => { const where = place(day), [from, to] = HOURS[where]; return { place: where, from: from * 60, to: to * 60 }; };

  /* ================================================================ what is free
     taken: what is not free on that day, as [from, to] for a booking and [from, to, 'closed'] for hours the group has closed. */
  const starts = (day, minutes) => { const { from, to } = open(day), list = []; for (let t = from; t + minutes <= to; t += RULES.step) list.push(t); return list; };
  function clashes(start, minutes, taken = []) {
    const end = start + minutes, { pause, atOnce } = RULES;
    const shut = taken.filter(([a, b, why]) => why && a < end && b > start); if (shut.length) return shut;
    const there = taken.filter(([a, b, why]) => !why && a < end + pause && b + pause > start);
    // The most that run at one moment: that can only change when one of them begins.
    const most = Math.max(0, ...there.map(([a]) => there.filter(([c, d]) => c <= Math.max(a, start) && d + pause > Math.max(a, start)).length));
    return most < atOnce ? [] : there;
  }
  const tooSoon = (day, start, now) => between(now.day, day) * 1440 + start < now.minute + RULES.notice;
  /* 'free', 'taken', 'closed', or 'past' when it is too late to book it */
  function state(day, start, minutes, taken, now) {
    if (tooSoon(day, start, now)) return 'past';
    const list = clashes(start, minutes, taken);
    return !list.length ? 'free' : list[0][2] ? 'closed' : 'taken';
  }
  const free = (day, minutes, taken, now) => starts(day, minutes).filter((t) => state(day, t, minutes, taken, now) === 'free');
  const last = (now) => later(now.day, RULES.ahead);

  /* The next time that fits as many minutes in a row, for somebody whose wish is gone. It should be what a person at the counter would say:
     soon after the wish, or a little before it if that is much closer. If the same day means hours of waiting, then rather about the same
     time on the next one. So everything is counted in minutes of trouble. Waiting counts as it is. Coming earlier counts half as much
     again, and 45 on top. The next day counts like four hours of waiting, and each day after it three hours more. */
  function next({ day, start, minutes }, takenOn, now) {
    let best = null, least = Infinity;
    for (let n = 0, d = day; d <= last(now) && 60 + n * 180 < least; d = later(day, ++n)) {
      for (const t of free(d, minutes, takenOn[d], now)) {
        const trouble = n ? 60 + n * 180 + Math.abs(t - start) : t >= start ? t - start : (start - t) * 1.5 + 45;
        if (trouble < least) { least = trouble; best = { day: d, start: t }; }
      }
    }
    return best;
  }

  /* ================================================================ is a booking complete?
     Gives { problem: 'name' } or whatever is wrong first, or { wish } with everything tidied up. */
  const number = (x) => (typeof x === 'number' || typeof x === 'string' ? +x : NaN);        // anybody can send a form, with anything in it
  /* Without signs nobody can see, but for the two that some languages need between letters. And with six accents on one letter at most
     (Burmese needs that many), because a whole tower of them would cover the names of others in the group's list. */
  const tidy = (x, most) => [...(typeof x === 'string' ? x : '').normalize('NFC').replace(/(?![\u200c\u200d])[\p{Cf}\u115f\u1160\u3164\uffa0]/gu, '').replace(/([\p{M}\u200c\u200d]{6})[\p{M}\u200c\u200d]+/gu, '$1').replace(/[\p{Cc}\s]+/gu, ' ').trim()].slice(0, most).join('').trim();
  /* A name has a letter in it. A phone number or a LINE ID has at least four letters or digits, also Thai ones. */
  const isName = (x) => /\p{L}/u.test(tidy(x, 60)), isContact = (x) => (tidy(x, 60).match(/[\p{L}\p{Nd}]/gu) || []).length >= 4;
  function check(form, now) {
    const { day, start, lang } = form ?? {}, minutes = number(form?.minutes), people = number(form?.people), kind = form?.kind;
    if (!real(day) || day < now.day || day > last(now)) return { problem: 'day' };
    if (!Object.hasOwn(RULES.prices, minutes)) return { problem: 'minutes' };
    if (!starts(day, minutes).includes(start)) return { problem: 'start' };
    if (tooSoon(day, start, now)) return { problem: 'past' };
    if (!RULES.kinds.includes(kind)) return { problem: 'kind' };
    if (!Number.isInteger(people) || people < 1 || people > RULES.people) return { problem: 'people' };
    if (!isName(form.name)) return { problem: 'name' };
    if (!isContact(form.contact)) return { problem: 'contact' };
    return { wish: { day, start, minutes, kind, people, name: tidy(form.name, 60), contact: tidy(form.contact, 60), note: tidy(form.note, 300), lang: lang === 'en' ? 'en' : 'th' } };
  }

  globalThis.Times = { HOURS, RULES, at, real, later, between, weekday, clock, place, open, starts, clashes, state, free, last, next, isName, isContact, check };
})();
