'use strict';
// The players' character sheet, and the QR code that leads to it.

// A page players open on their own phones, from the QR code: the script's characters and what they
// do. An edition is named in the link; a custom script carries its characters in it, as players'
// phones don't have it.
function sheetView(arg, extra) {
  const custom = arg.startsWith('~');
  const roles = custom ? arg.slice(1).split('.').filter((r) => ROLES[r]) : (DATA.editions[arg]?.roles ?? []);
  const name = custom ? decodeURIComponent(extra || 'Custom script') : DATA.editions[arg]?.name;
  if (!roles.length) return page('Character sheet', '<p class="muted">This link has no characters in it.</p>', { full: false });
  const teams = [...TEAMS, 'traveller'].map((t) => {
    const ids = roles.filter((r) => ROLES[r].team === t);
    return ids.length ? teamSection(t, TEAM_LABEL[t], `<div class="pick-list">${ids.map((r) =>
      `<div class="pick ${t} on"><img src="${art(r)}" alt=""><span><b>${esc(ROLES[r].name)}</b><span>${esc(ROLES[r].ability)}</span></span></div>`).join('')}</div>`) : '';
  }).join('');
  return page(name, `<div class="script-head"><img src="${custom ? 'assets/editions/custom.webp' : logo(arg)}" alt=""><span><b>${esc(name)}</b><span>Character sheet</span></span></div>${teams}`, { full: false });
}
// Where the QR code leads: this app's sheet page, on the address it is served from, or on SITE when
// it runs from a file or from this computer, which phones can't reach.
function sheetLink(edition) {
  const sc = script(edition);
  const hash = DATA.editions[edition] ? `#/sheet/${edition}` : `#/sheet/~${sc.roles.join('.')}/${encodeURIComponent(sc.name)}`;
  const local = location.protocol === 'file:' || /^(localhost|127\.|\[::1\]|0\.0\.0\.0)/.test(location.hostname);
  return local ? `${SITE}${hash}` : `${location.origin}${location.pathname}${hash}`;
}
// A QR code as an SVG. The script's sheet carries a picture drawn by the code itself: a clocktower over
// a sleeping village, the app's own drawing, fills the code, and each square shows as a dot only where the code's
// own colour differs from the picture under it. A scanner reads each square at its centre, which the dot
// always covers, and the most error correction rebuilds what the picture's edges blur. A long
// link, a big custom script's, would make the dots too fine to read, so it is drawn plain.
const QR_INK = '#7a0f1e', QR_LIGHT_DOT = 0.37;
// In a square of 100 a side, clear of the three corner eyes: the tower with its belfry, windows,
// door and clock face cut out; the clock's ring, marks and hands at ten past ten; the village with
// its lit windows; and a crescent moon beside the spire.
const QR_PICTURE = [
  'M50 2.5 L55.2 19 L44.8 19Z M39 22 L41 12.5 L43 22Z M57 22 L59 12.5 L61 22Z M44.2 17.5 L46.8 17.5 L46.8 20 L44.2 20Z M48.7 17.5 L51.3 17.5 L51.3 20 L48.7 20Z M53.2 17.5 L55.8 17.5 L55.8 20 L53.2 20Z M39 19.5 L61 19.5 L61 34.5 L39 34.5Z M36.5 34.5 L63.5 34.5 L63.5 36.5 L36.5 36.5Z M37 36.5 L63 36.5 L63 62 L37 62Z M35.5 62 L64.5 62 L64.5 64 L35.5 64Z M37.5 64 L62.5 64 L62.5 92 L37.5 92Z M34 92 L66 92 L68.5 100 L31.5 100Z M35.5 64 L37.5 64 L37.5 92 L34 92Z M64.5 64 L62.5 64 L62.5 92 L66 92Z M43 33V27.4A2.9 2.9 0 0 1 48.8 27.4V33Z M51.2 33V27.4A2.9 2.9 0 0 1 57 27.4V33Z M38.6 48A11.4 11.4 0 1 0 61.4 48A11.4 11.4 0 1 0 38.6 48Z M42 85V72.75A2.75 2.75 0 0 1 47.5 72.75V85Z M52.5 85V72.75A2.75 2.75 0 0 1 58 72.75V85Z M46.2 100V96.8A3.8 3.8 0 0 1 53.8 96.8V100Z',
  'M39.7 48A10.3 10.3 0 1 0 60.3 48A10.3 10.3 0 1 0 39.7 48Z M40.7 48A9.3 9.3 0 1 0 59.3 48A9.3 9.3 0 1 0 40.7 48Z M50.62 41.4 L50.62 39.3 L49.38 39.3 L49.38 41.4Z M54.05 41.79 L54.7 40.67 L54 40.27 L53.35 41.39Z M56.61 44.65 L57.73 44 L57.33 43.3 L56.21 43.95Z M56.6 48.62 L58.7 48.62 L58.7 47.38 L56.6 47.38Z M56.21 52.05 L57.33 52.7 L57.73 52 L56.61 51.35Z M53.35 54.61 L54 55.73 L54.7 55.33 L54.05 54.21Z M49.38 54.6 L49.38 56.7 L50.62 56.7 L50.62 54.6Z M45.95 54.21 L45.3 55.33 L46 55.73 L46.65 54.61Z M43.39 51.35 L42.27 52 L42.67 52.7 L43.79 52.05Z M43.4 47.38 L41.3 47.38 L41.3 48.62 L43.4 48.62Z M43.79 43.95 L42.67 43.3 L42.27 44 L43.39 44.65Z M46.65 41.39 L46 40.27 L45.3 40.67 L45.95 41.79Z M51.72 48.16 L47.08 44.92 L45.74 45.02 L46.1 46.31 L50.74 49.56Z M48.99 49.25 L55.55 45.46 L56.58 44.2 L54.98 44.46 L48.41 48.25Z M48.8 48A1.2 1.2 0 1 0 51.2 48A1.2 1.2 0 1 0 48.8 48Z',
  'M23 100 L23 86 L28.5 80.5 L34 86 L34 100Z M30.3 78 L32.1 78 L32.1 83 L30.3 83Z M66 100 L66 84 L73 77 L80 84 L80 100Z M75.8 75.5 L77.8 75.5 L77.8 81.5 L75.8 81.5Z M81 100 L81 88.5 L87.5 82.5 L94 88.5 L94 100Z M94 100 L94 92 L97 89 L100 92 L100 100Z M26.5 89 L29.5 89 L29.5 92.2 L26.5 92.2Z M71.5 87 L74.5 87 L74.5 90.6 L71.5 90.6Z M86 91 L89 91 L89 94.2 L86 94.2Z M71.6 100V94.4A1.4 1.4 0 0 1 74.4 94.4V100Z',
  'M63.8 9.5A5.2 5.2 0 1 0 74.2 9.5A5.2 5.2 0 1 0 63.8 9.5Z M66.8 7.6A4.6 4.6 0 1 0 76 7.6A4.6 4.6 0 1 0 66.8 7.6Z',
];
function qrSvg(text, art = false) {
  let m;
  try {
    m = art ? window.encodeQR(text, 'raw', { ecc: 'high', border: 4 }) : null;
    if (!m || m.length > 61) { m = window.encodeQR(text, 'raw', { ecc: 'medium', border: 4 }); art = false; }
  } catch { return ''; }
  const n = m.length;
  if (!art) {
    let d = '';
    m.forEach((row, y) => { for (let x = 0; x < row.length; x++) { if (!row[x]) continue; const x0 = x; while (row[x + 1]) x++; d += `M${x0} ${y}h${x + 1 - x0}v1h${x0 - x - 1}z`; } });
    return `<svg class="qr" viewBox="0 0 ${n} ${n}" role="img" aria-label="QR code" shape-rendering="crispEdges"><rect width="${n}" height="${n}" fill="#fff"/><path d="${d}" fill="#000"/></svg>`;
  }
  // The picture spans the code inside its quiet border, 100 units a side.
  const box = n - 8, k = box / 100, ctx = document.createElement('canvas').getContext('2d');
  const parts = QR_PICTURE.map((d) => new Path2D(d));
  const dark = (x, y) => parts.some((part) => ctx.isPointInPath(part, x, y, 'evenodd'));
  // The three finder eyes, with their white margin, are drawn on their own.
  const eye = (x, y) => (x < 8 && y < 8) || (x >= n - 16 && x < n - 8 && y < 8) || (x < 8 && y >= n - 16 && y < n - 8);
  let dots = '', light = '';
  for (let y = 0; y < box; y++) for (let x = 0; x < box; x++) {
    if (eye(x, y)) continue;
    const bit = !!m[y + 4][x + 4], under = dark((x + 0.5) / k, (y + 0.5) / k);
    if (bit === under) continue;
    // Red dots on the white keep 84% of a square; white dots in the picture are smaller, so its
    // drawing reads through them.
    const r = bit ? 0.42 : QR_LIGHT_DOT, c = `M${x + 4.5} ${y + 4.5}m-${r} 0a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0-${2 * r} 0z`;
    if (bit) dots += c; else light += c;
  }
  const eyes = [[4, 4], [n - 11, 4], [4, n - 11]].map(([x, y]) => `<rect x="${x - 0.5}" y="${y - 0.5}" width="8" height="8" fill="#fff"/>
    <rect x="${x + 0.5}" y="${y + 0.5}" width="6" height="6" rx="1.6" fill="none" stroke="${QR_INK}" stroke-width="1"/><rect x="${x + 2}" y="${y + 2}" width="3" height="3" rx=".8" fill="${QR_INK}"/>`).join('');
  return `<svg class="qr qr-art" viewBox="0 0 ${n} ${n}" role="img" aria-label="QR code"><rect width="${n}" height="${n}" fill="#fff"/>
    <g transform="translate(4 4) scale(${k})" fill="${QR_INK}" fill-rule="evenodd">${QR_PICTURE.map((d) => `<path d="${d}"/>`).join('')}</g>
    <path d="${dots}" fill="${QR_INK}"/><path d="${light}" fill="#fff"/>${eyes}</svg>`;
}
