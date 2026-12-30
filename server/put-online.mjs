/*
  Puts the website on the internet, at Cloudflare, and brings it up to date later. "Put online.command" starts this file.
  On Windows and Linux: node server/put-online.mjs (Node.js 22.19 or newer).
  It asks if the group has said yes, copies the public files into a folder that is deleted afterwards, lets you log in at Cloudflare,
  and sends the copy. The bookings are not in these files, so they stay as they are.
*/
import { spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, join } from 'node:path';
import { createInterface } from 'node:readline';
import { fileURLToPath } from 'node:url';

const SITE = fileURLToPath(new URL('..', import.meta.url)), DATA = join(SITE, 'data'), CODE = join(DATA, 'list-code.txt'), ADDRESS = join(DATA, 'online.txt');
// Everybody can open what is in this list. Nothing else is sent, above all never the folder data.
const PUBLIC = ['index.html', 'book.html', 'list.html', '404.html', 'pulsuk.vcf', 'css', 'js', 'img', 'fonts'];
const TOOL = ['--yes', '--ignore-scripts', 'wrangler@4.177.0'];        // Cloudflare's own tool, in the version this was tested with

const say = (words) => console.log(words.replace(/^(?=.)/gm, '  '));
const stop = (words, code = 1) => { say(`\n${words}\n`); process.exit(code); };
const read = (file) => (existsSync(file) ? readFileSync(file, 'utf8').trim() : '');
const keep = (file, words) => { mkdirSync(DATA, { recursive: true, mode: 0o700 }); writeFileSync(file, `${words}\n`, { mode: 0o600 }); };
const ask = (question) => new Promise((done) => {
  const line = createInterface({ input: process.stdin, output: process.stdout });
  line.on('close', () => stop('Nothing was sent.', 0));        // Ctrl+C
  line.question(`  ${question} `, (answer) => { line.removeAllListeners('close'); line.close(); done(answer.trim()); });
});

const work = mkdtempSync(join(tmpdir(), 'pulsuk-')), log = join(work, 'log.txt');
process.on('exit', () => rmSync(work, { recursive: true, force: true }));
process.on('SIGINT', () => process.exit(130)); process.on('SIGHUP', () => process.exit(129));        // Ctrl+C, or the window was closed

/* Runs the tool. It may ask something, so it talks to the window directly. With quiet, its words come back as text instead. */
function tool(args, quiet) {
  const { status, stdout, stderr } = spawnSync('npx', [...TOOL, ...args], {
    cwd: work, encoding: 'utf8', shell: process.platform === 'win32', stdio: quiet ? ['ignore', 'pipe', 'pipe'] : 'inherit',
    env: { ...process.env, WRANGLER_OUTPUT_FILE_PATH: log, WRANGLER_HIDE_BANNER: 'true', WRANGLER_NO_SKILLS_UPDATE_PROMPTS: 'true', WRANGLER_SEND_METRICS: 'false', WRANGLER_SEND_ERROR_REPORTS: 'false' },
  });
  return { good: status === 0, text: stdout || '', trouble: (stderr || '').trim() };
}

if (process.argv[2] === 'logout') process.exit(tool(['logout']).good ? 0 : 1);        // for a computer that other people use too

/* ---------------------------------------------------------------- 1. the question */
let address = read(ADDRESS); const first = !address;
if (first) {
  say(`
This puts the website on the internet, at a company called Cloudflare. It costs nothing.
Everybody can open it then, and all phones see the same bookings.

  1. You need a free account first: dash.cloudflare.com/sign-up. Cloudflare's accounts are for people of 18 or older,
     so ask a parent, a teacher or somebody of the group to make it with you. Then click the link in Cloudflare's e-mail.
  2. A program from Cloudflare is fetched, about 60 MB. It opens your browser, and there you log in.
  3. It may ask for a "workers.dev subdomain". That is the middle of the address: pulsuk.NAME.workers.dev
  4. The pages and the pictures are sent. The bookings on this computer are not.

เว็บจะขึ้นอินเทอร์เน็ตผ่านบริษัทชื่อ Cloudflare โดยไม่เสียเงิน ใครก็เปิดดูได้ และโทรศัพท์ทุกเครื่องจะเห็นการจองเดียวกัน

  1. ต้องมีบัญชีฟรีก่อน เปิดได้ที่ dash.cloudflare.com/sign-up แต่ต้องอายุ 18 ปีขึ้นไป
     ให้ผู้ปกครอง ครู หรือคนในกลุ่มช่วยเปิดบัญชี แล้วกดลิงก์ในอีเมลที่ Cloudflare ส่งมา
  2. เครื่องจะดาวน์โหลดโปรแกรมของ Cloudflare ประมาณ 60 MB แล้วเปิดเบราว์เซอร์ให้ล็อกอิน
  3. อาจถามหา "workers.dev subdomain" คือชื่อตรงกลางของที่อยู่เว็บ pulsuk.ชื่อนี้.workers.dev
  4. หน้าเว็บกับรูปจะถูกส่งขึ้นไป ส่วนการจองที่อยู่ในเครื่องนี้ไม่ถูกส่ง

The page shows a real group, with its name, its photos and its prices. Has the group said yes to this?
หน้าเว็บมีชื่อ รูป และราคาของกลุ่มจริง กลุ่มอนุญาตแล้วหรือยัง
`);
  if (!/^(y|yes|ใช่|อนุญาตแล้ว)$/i.test(await ask('yes / no:'))) stop('Nothing was sent. Please ask the group first, their number is 084 009 2266.\nยังไม่ได้ส่งอะไรออกไป ถามกลุ่มก่อนนะ โทร 084 009 2266', 0);
} else say(`\nBringing ${address} up to date. The bookings stay as they are.\nกำลังอัปเดตเว็บที่ ${address} การจองที่มีอยู่ยังอยู่ครบ\n`);

/* ---------------------------------------------------------------- 2. the copy */
function copy() {
  const visible = { recursive: true, filter: (path) => !basename(path).startsWith('.') };
  for (const name of PUBLIC) {
    if (!existsSync(join(SITE, name))) stop(`"${name}" is missing in the folder of the website. Nothing was sent.`);
    cpSync(join(SITE, name), join(work, 'public', name), visible);
    // LINE and Facebook only show the picture of a page when its whole address is there.
    if (address && name.endsWith('.html')) writeFileSync(join(work, 'public', name), readFileSync(join(SITE, name), 'utf8').replaceAll('"img/share.jpg"', `"${address}/img/share.jpg"`));
  }
  for (const name of ['_headers', '_redirects']) cpSync(join(SITE, 'server', name), join(work, 'public', name));
  for (const name of ['server/online.mjs', 'server/bookings.mjs', 'server/wrangler.jsonc', 'js/times.js']) cpSync(join(SITE, name), join(work, name));
}
copy();

/* ---------------------------------------------------------------- 3. logging in, and the code for the group's list */
say('Fetching the program from Cloudflare. The first time, this can take some minutes …\nกำลังดาวน์โหลดโปรแกรมของ Cloudflare ครั้งแรกอาจใช้เวลาหลายนาที');
const fetched = tool(['--version'], true);
if (!fetched.good) stop(`${fetched.trouble}\n\nThe program could not be fetched, so nothing was sent. Is this computer connected to the internet?\nดาวน์โหลดโปรแกรมไม่ได้ จึงยังไม่ได้ส่งอะไรออกไป ดูว่าเครื่องนี้ต่ออินเทอร์เน็ตอยู่ไหม`);
if (!tool(['whoami', '--json'], true).good) {
  say('\nNow your browser opens Cloudflare. Log in there and allow what it asks. It only waits for two minutes, so make the account first.\nต่อไปเบราว์เซอร์จะเปิดหน้า Cloudflare ให้ล็อกอินแล้วกดอนุญาต หน้านั้นรอแค่สองนาที เปิดบัญชีให้เสร็จก่อนนะ\n');
  await ask('Press Enter when the account is ready / เปิดบัญชีเสร็จแล้วกด Enter:');
  if (!tool(['login']).good) stop('The login did not work. Nothing was sent. Double-click "Put online.command" to try again.\nล็อกอินไม่สำเร็จ ยังไม่ได้ส่งอะไรออกไป ดับเบิลคลิก "Put online.command" เพื่อลองอีกครั้ง');
}

let code = read(CODE);
if (code && !/^\d{6}$/.test(code)) stop('The code in data/list-code.txt must have six digits. Nothing was sent.');
// Put online from another computer before? Then the code that is there already stays.
if (!code && !/LIST_PIN/.test(tool(['secret', 'list', '--name', 'pulsuk'], true).text)) keep(CODE, code = String(crypto.getRandomValues(new Uint32Array(1))[0] % 900000 + 100000));
if (code) writeFileSync(join(work, 'secrets.json'), JSON.stringify({ LIST_PIN: code }), { mode: 0o600 });

/* ---------------------------------------------------------------- 4. sending */
const send = (quiet) => tool(['deploy', '--config', 'server/wrangler.jsonc', ...(code ? ['--secrets-file', 'secrets.json'] : [])], quiet).good;
if (!send()) stop(`That did not work. The lines above say why. Your files are all right, just try again.
- Is the account new? Then click the link in Cloudflare's e-mail first.
- Is this computer connected to the internet?

ส่งไม่สำเร็จ สาเหตุอยู่ในบรรทัดข้างบน ไฟล์ของคุณยังอยู่ครบ ลองใหม่ได้เลย
- บัญชีเพิ่งเปิดใหม่ใช่ไหม กดลิงก์ในอีเมลของ Cloudflare ก่อน
- ดูว่าเครื่องนี้ต่ออินเทอร์เน็ตอยู่ไหม`);
const sent = read(log).split('\n').map((line) => { try { return JSON.parse(line); } catch { return {}; } }).findLast((line) => line.type === 'deploy');
const now = sent?.targets?.find((target) => /^https?:/.test(target))?.replace(/\/$/, '');
if (!now && !address) stop('It was sent. The address is in the lines above.', 0);
if (now && now !== address) { address = now; keep(ADDRESS, address); copy(); send(true); }        // once more, now that the address is known

const line = (what, words) => `  ${what.padEnd(address.length + 14)}${words}`;
say(`
The website is online.  เว็บขึ้นอินเทอร์เน็ตแล้ว

${line(address, 'the website / หน้าเว็บ')}
${line(`${address}/book.html`, 'book a time / จองเวลา')}
${line(`${address}/list.html`, 'the list for the group / สมุดจองของกลุ่ม')}
${line(code || 'as before', 'the code for the list / รหัสเปิดสมุดจอง')}
${first ? '\nA new address needs a few minutes before it works. Wait a little, then open it on a phone.\nลิงก์ใหม่ต้องรอไม่กี่นาทีถึงจะเปิดได้ รอสักครู่แล้วลองเปิดในโทรศัพท์\n' : ''}
The website sends no messages. Somebody of the group has to look at the list every day.
เว็บไม่ส่งข้อความ คนในกลุ่มต้องเปิดดูสมุดจองทุกวัน

After a change, double-click "Put online.command" again.
`);
