/*
  Draws the code that a phone scans (a QR code, after ISO/IEC 18004). Only what the start page needs: always 29 x 29 squares
  (version 3, level M: a seventh of it may be dirty or torn), for an address of up to 42 letters.
    qr('http://192.168.1.23:4280')   29 lines of 29 letters, 1 is dark and 0 is light
*/
const SIZE = 29, DATA = 44, SPARE = 26;        // squares on one side, bytes for the words, bytes to repair mistakes with

/* Counting with bytes in the way these codes do it (a field of 256 numbers) */
const power = [], log = [];
for (let i = 0, x = 1; i < 255; i++) { power[i] = x; log[x] = i; x = (x << 1) ^ (x > 127 ? 0x11d : 0); }
const times = (a, b) => (a && b ? power[(log[a] + log[b]) % 255] : 0);
let maker = [1]; for (let i = 0; i < SPARE; i++) maker = [...maker, 0].map((n, k) => n ^ times(maker[k - 1] ?? 0, power[i]));
const spare = (data) => data.reduce((rest, byte) => { const f = byte ^ rest[0]; return [...rest.slice(1), 0].map((n, k) => n ^ times(maker[k + 1], f)); }, Array(SPARE).fill(0));

/* Eight patterns, one of which is laid over the words, so that no large dark or light places come up */
const MASKS = [(r, c) => (r + c) % 2, (r) => r % 2, (r, c) => c % 3, (r, c) => (r + c) % 3, (r, c) => ((r >> 1) + Math.floor(c / 3)) % 2, (r, c) => (r * c) % 2 + (r * c) % 3, (r, c) => ((r * c) % 2 + (r * c) % 3) % 2, (r, c) => ((r + c) % 2 + (r * c) % 3) % 2];

/* How hard it would be to read. The pattern with the lowest number is taken. */
function trouble(rows) {
  const lines = [...rows, ...rows.map((_, c) => rows.map((r) => r[c]).join(''))]; let n = 0;
  for (const line of lines) {
    for (const run of line.match(/0{5,}|1{5,}/g) || []) n += run.length - 2;
    n += 40 * [...line.matchAll(/(?=10111010000|00001011101)/g)].length;
  }
  for (let r = 1; r < SIZE; r++) for (let c = 1; c < SIZE; c++) if (rows[r][c] === rows[r - 1][c] && rows[r][c] === rows[r][c - 1] && rows[r][c] === rows[r - 1][c - 1]) n += 3;
  return n + 10 * Math.floor(Math.abs(rows.join('').replaceAll('0', '').length / SIZE ** 2 - .5) * 20);
}

export function qr(text) {
  const words = Buffer.from(text); if (words.length > DATA - 2) throw new RangeError('This address is too long for the code');
  // 4 means "bytes follow", then comes how many, the bytes themselves, a 0 for the end, and filling
  const data = [...Buffer.from(`4${words.length.toString(16).padStart(2, '0')}${words.toString('hex')}0`, 'hex')];
  for (let i = 0; data.length < DATA; i++) data.push(i % 2 ? 0x11 : 0xec);
  const bits = [...data, ...spare(data)].map((n) => n.toString(2).padStart(8, '0')).join('');

  // What is the same in every code: three large squares with a white edge, one small square, and two dotted lines
  const plain = Array.from({ length: SIZE }, () => Array(SIZE).fill(null)), square = (row, col, reach, dark) => {
    for (let r = -reach; r <= reach; r++) for (let c = -reach; c <= reach; c++) if (row + r in plain && col + c in plain) plain[row + r][col + c] = +dark(Math.max(Math.abs(r), Math.abs(c)));
  };
  for (let i = 8; i < SIZE - 8; i++) plain[6][i] = plain[i][6] = 1 - i % 2;
  [[3, 3], [3, SIZE - 4], [SIZE - 4, 3]].forEach(([r, c]) => square(r, c, 4, (far) => far !== 2 && far < 4));
  square(SIZE - 7, SIZE - 7, 2, (far) => far !== 1);
  // Two places that say which pattern was used, each with its 15 squares. The square beside the second one is always dark.
  const signs = [[...Array(15).keys()].map((i) => (i < 6 ? [i, 8] : i < 8 ? [i + 1, 8] : i === 8 ? [8, 7] : [8, 14 - i])), [...Array(15).keys()].map((i) => (i < 8 ? [8, SIZE - 1 - i] : [SIZE - 15 + i, 8]))];
  signs.flat().forEach(([r, c]) => { plain[r][c] = 0; }); plain[SIZE - 8][8] = 1;
  // The words run up and down through what is left, two squares wide, from the lower right corner
  const way = []; let up = true;
  for (let col = SIZE - 1; col > 0; col -= 2, up = !up) { if (col === 6) col--; for (let i = 0; i < SIZE; i++) for (const c of [col, col - 1]) { const r = up ? SIZE - 1 - i : i; if (plain[r][c] === null) way.push([r, c]); } }

  return MASKS.map((mask, m) => {
    const rows = plain.map((r) => [...r]); way.forEach(([r, c], i) => { rows[r][c] = (bits[i] === '1') !== !mask(r, c) ? 1 : 0; });
    let rest = m << 10; for (let i = 14; i > 9; i--) if (rest >> i & 1) rest ^= 0x537 << (i - 10);
    const sign = (m << 10 | rest) ^ 0x5412; signs.forEach((places) => places.forEach(([r, c], i) => { rows[r][c] = sign >> i & 1; }));
    return rows.map((r) => r.join(''));
  }).reduce((best, rows) => (trouble(rows) < trouble(best) ? rows : best));
}
