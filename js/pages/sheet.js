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
const WIKI_EDITION = { tb: 'Trouble_Brewing', bmr: 'Bad_Moon_Rising', snv: 'Sects_%26_Violets' };
// Where the QR code leads: this app's sheet page, when the app has a web address. Opened from a
// file, the app isn't reachable from a phone, so an edition falls back to its page on the wiki.
function sheetLink(edition) {
  const sc = script(edition);
  const hash = DATA.editions[edition] ? `#/sheet/${edition}` : `#/sheet/~${sc.roles.join('.')}/${encodeURIComponent(sc.name)}`;
  if (location.protocol !== 'file:') return { url: `${location.origin}${location.pathname}${hash}` };
  return { url: WIKI_EDITION[edition] ? `https://wiki.bloodontheclocktower.com/${WIKI_EDITION[edition]}` : null, local: true };
}
// A QR code as an SVG: one path, a row of dark modules at a time.
function qrSvg(text) {
  let m;
  try { m = window.encodeQR(text, 'raw', { ecc: 'medium', border: 4 }); } catch { return ''; }
  let d = '';
  m.forEach((row, y) => { for (let x = 0; x < row.length; x++) { if (!row[x]) continue; const x0 = x; while (row[x + 1]) x++; d += `M${x0} ${y}h${x + 1 - x0}v1h${x0 - x - 1}z`; } });
  return `<svg class="qr" viewBox="0 0 ${m.length} ${m.length}" role="img" aria-label="QR code" shape-rendering="crispEdges"><rect width="${m.length}" height="${m.length}" fill="#fff"/><path d="${d}" fill="#000"/></svg>`;
}
