'use strict';
// Icons, character and reminder tokens, the animated scenery and the paper page frame.

// The original's line icons, drawn on a 24 point grid.
const GLYPHS = {
  back: ['M15 5 8 12l7 7'], qr: ['M4 4h6v6H4z', 'M14 4h6v6h-6z', 'M4 14h6v6H4z', 'M14 14h2v2h-2z', 'M18 18h2v2h-2z', 'M14 18h2', 'M18 14h2'], token: ['M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18', 'M12 8.5a3.5 3.5 0 1 0 0 7a3.5 3.5 0 1 0 0-7'],
  link: ['M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1', 'M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1'], close: ['M6 6l12 12', 'M18 6 6 18'], home: ['M4 11 12 4l8 7', 'M6 10v10h12V10'],
  more: ['M4 12a1 1 0 1 0 2 0a1 1 0 1 0-2 0', 'M11 12a1 1 0 1 0 2 0a1 1 0 1 0-2 0', 'M18 12a1 1 0 1 0 2 0a1 1 0 1 0-2 0'],
  add: ['M12 5v14', 'M5 12h14'], minus: ['M5 12h14'], check: ['M5 12.5l4.5 4.5L19 7'],
  shuffle: ['M3 6h3l12 12h3', 'M17 14l4 4-4 4', 'M3 18h3l4-4', 'M14 10l4-4h3', 'M17 2l4 4-4 4'],
  play: ['M8 4l12 8-12 8z'], edit: ['M14 5l5 5', 'M4 20l1-6L16 3a2 2 0 0 1 3 0l2 2a2 2 0 0 1 0 3L10 19z'],
  character: ['M4 4c5 2 11 2 16 0v7c0 5-4 9-8 11-4-2-8-6-8-11Z', 'M7 10h2', 'M15 10h2', 'M8 14c2 3 6 3 8 0'],
  skull: ['M8 21v-4H5v-6a7 7 0 0 1 14 0v6h-3v4Z', 'M8 10h1v2H8Z', 'M15 10h1v2h-1Z', 'M11 15h2', 'M11 18v3', 'M14 18v3'],
  players: ['M8 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7', 'M2 21v-2a6 6 0 0 1 12 0v2', 'M16 4a3.5 3.5 0 0 1 0 7', 'M17 14a5 5 0 0 1 5 5v2'],
  setup: ['M9 6a3 3 0 1 0 6 0a3 3 0 1 0-6 0', 'M3 17a3 3 0 1 0 6 0a3 3 0 1 0-6 0', 'M15 17a3 3 0 1 0 6 0a3 3 0 1 0-6 0'],
  info: ['M10 11h2v6m-2 0h4', 'M12 7v.25', 'M21.5 12a9.5 9.5 0 1 1-19 0a9.5 9.5 0 1 1 19 0'],
  settings: ['M2.5 5.25H5.4M10.2 5.25H21.5M2.5 12H13.8M18.6 12H21.5M2.5 18.75H5.4M10.2 18.75H21.5',
    'M5.4 5.25a2.4 2.4 0 1 0 4.8 0 2.4 2.4 0 1 0-4.8 0 M13.8 12a2.4 2.4 0 1 0 4.8 0 2.4 2.4 0 1 0-4.8 0 M5.4 18.75a2.4 2.4 0 1 0 4.8 0 2.4 2.4 0 1 0-4.8 0'],
  chevronRight: ['M9 5l7 7-7 7'], hand: ['M8 12.5V6a1.5 1.5 0 0 1 3 0v5', 'M11 11V4.5a1.5 1.5 0 0 1 3 0V11', 'M14 11V6a1.5 1.5 0 0 1 3 0v7.5a6.5 6.5 0 0 1-6.5 6.5h-.6a5 5 0 0 1-4.1-2.1L4 14.2a1.5 1.5 0 0 1 2.4-1.8L8 14.5'], chevronDown: ['M5 9l7 7 7-7'], chevronUp: ['M5 15l7-7 7 7'],
  archive: ['M2.3 10H21.7L20.65 19.5Q20.5 21 18.95 21H5.05Q3.5 21 3.35 19.5Z M4.1 9.9V6.35H19.9V9.9 M6.1 6.3V2.9H17.9V6.3 M9 14.4H15'],
  undo: ['M9 14 4 9l5-5', 'M4 9h10a6 6 0 0 1 0 12h-3'], redo: ['M15 14l5-5-5-5', 'M20 9H10a6 6 0 0 0 0 12h3'],
  alert: ['M12 6.5v7', 'M12 17.25v.25'],
  copy: ['M10 9h9a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1h-9a1 1 0 0 1-1-1V10a1 1 0 0 1 1-1z', 'M15 9V4a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h4'],
  player: ['M15.5 7a3.5 3.5 0 1 1-7 0a3.5 3.5 0 1 1 7 0', 'M5 21v-2a7 7 0 0 1 14 0v2'],
  reset: ['M3 10a9 9 0 1 1 1 7', 'M3 4v6h6'], pause: ['M7 4h3v16H7z', 'M14 4h3v16h-3z'],
  timer: ['M20 13.5a8 8 0 1 1-16 0a8 8 0 1 1 16 0', 'M9 2h6M12 2v3M18 8l2-2', 'M12 13.5l3-4'],
  hide: ['M2.5 12c2.5-4.5 5.7-6.5 9.5-6.5s7 2 9.5 6.5c-2.5 4.5-5.7 6.5-9.5 6.5S5 16.5 2.5 12z', 'M14.75 12a2.75 2.75 0 1 1-5.5 0a2.75 2.75 0 1 1 5.5 0', 'M4 4l16 16'],
  show: ['M2.5 12c2.5-4.5 5.7-6.5 9.5-6.5s7 2 9.5 6.5c-2.5 4.5-5.7 6.5-9.5 6.5S5 16.5 2.5 12z', 'M14.75 12a2.75 2.75 0 1 1-5.5 0a2.75 2.75 0 1 1 5.5 0'],
  book: ['M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20', 'M8 7h8', 'M8 11h6'],
  scroll: ['M6 16.25V5.25A2.75 2.75 0 0 1 8.75 2.5H19 A2.75 2.75 0 0 0 16.25 5.25V18.75A2.75 2.75 0 0 1 13.5 21.5H5.25A2.75 2.75 0 0 1 2.5 18.75V16.25H10.75V18.75A2.75 2.75 0 0 0 13.5 21.5',
    'M19 2.5A2.75 2.75 0 0 1 21.75 5.25V7.25H16.25 M9.2 7.7H13.05M9.2 11.5H12.35'],
  import: ['M12 3v12M7.5 10.5 12 15l4.5-4.5M4 15v5h16v-5'],
  script: ['M3 21Q10 11 16 7M7 16Q6 10 10 6q4-3.5 11-4-.5 4-2 7l-4 1.5 2.5.7Q14 15.5 7 16ZM11.5 21H21'],
  order: ['M17.5 3.5a9 9 0 1 0 0 17A9.5 9.5 0 0 1 17.5 3.5Z'],
  sun: ['M12 2v2', 'M12 20v2', 'M2 12h2', 'M20 12h2', 'M5 5l1.5 1.5', 'M17.5 17.5 19 19', 'M5 19l1.5-1.5', 'M17.5 6.5 19 5', 'M16 12a4 4 0 1 1-8 0a4 4 0 1 1 8 0'],
  alignment: ['M21 12a9 9 0 1 1-18 0a9 9 0 1 1 18 0'],
  resume: ['M3.5 9A9 9 0 1 1 3.5 15M3.5 4V9H8.5M10 7.5l6.5 4.5-6.5 4.5Z'],
  trash: ['M4 7h16', 'M9 7V4h6v3', 'M6 7l1 14h10l1-14', 'M10 11v6', 'M14 11v6'],
  flag: ['M6 21V4', 'M6 4h12l-3 4.5 3 4.5H6'], mail: ['M2 5h20v14H2zM2 5l10 8L22 5M2 19l7-8M22 19l-7-8'],
};
const icon = (name, size = 24, extra = '') => `<svg class="icon" width="${size}" height="${size}" viewBox="0 0 24 24" fill="${name === 'play' ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"${extra}>${GLYPHS[name].map((d) => `<path d="${d}"/>`).join('')}${name === 'alignment' ? '<path d="M12 3a9 9 0 0 1 0 18Z" fill="currentColor"/>' : ''}</svg>`;

let arcCount = 0;
// The name printed along the lower rim, shrunk to fit the arc as the original does.
function arcName(name, size, { fontSize, end = 22, color = '#331c1e', spacing } = {}) {
  const printed = Math.round(Math.max(size * 0.11, Math.min(9, size * 0.16)));
  const fs = fontSize ?? printed;
  const ls = spacing ?? printed * 0.08;
  const c = size / 2, r = size * 0.4, a = (end * Math.PI) / 180;
  const y = c + r * Math.sin(a), x0 = c - r * Math.cos(a), x1 = c + r * Math.cos(a);
  const text = name.toUpperCase();
  const estimate = text.length * 0.62 * fs + Math.max(0, text.length - 1) * ls;
  const fit = Math.min(1, (r * (Math.PI - 2 * a)) / estimate);
  const id = `arc${++arcCount}`;
  return `<svg class="arc" viewBox="0 0 ${size} ${size}" aria-hidden="true"><defs><path id="${id}" d="M ${x0} ${y} A ${r} ${r} 0 0 0 ${x1} ${y}"/></defs>
    <text fill="${color}" font-family="Grenze_700Bold, Georgia, serif" font-size="${fs * fit}" letter-spacing="${ls * fit}" text-anchor="middle"><textPath href="#${id}" startOffset="50%">${esc(text)}</textPath></text></svg>`;
}
const tokenShadow = (size) => {
  const d = size * 0.025;
  return `box-shadow:0 ${d * 0.25}px 0 #655342,0 ${d * 0.5}px 0 #655342,0 ${d * 0.75}px 0 #302820,0 ${d}px 0 #302820,0 ${d + 2}px 3px rgba(0,0,0,.48),2px ${d + 6}px 12px rgba(0,0,0,.48)`;
};
const markers = (id) => {
  const r = ROLES[id];
  const n = r.reminders.length + r.global.length;
  return [r.first && 'firstnight', r.other && 'othernight', r.setup && 'setup', n && `count_${Math.min(7, n)}`].filter(Boolean);
};
// A character token: the parchment disc, the leaves that mark its night and setup, the art and its name.
function token(id, size, { evil, named = size >= 64, marks = named, dead = false, cls = '', attrs = '', nameSize } = {}) {
  if (!id) return `<span class="token empty ${cls}" style="--s:${size}px" ${attrs}></span>`;
  return `<span class="token${dead ? ' dead' : ''} ${cls}" style="--s:${size}px;${tokenShadow(size)}" ${attrs}><span class="face">
    <img class="bg" src="assets/tokens/character_bg.webp" alt="">
    ${marks ? markers(id).map((m) => `<img class="bg" src="assets/tokens/${m}.webp" alt="">`).join('') : ''}
    <img class="art${named ? ' named' : ''}" src="${art(id, evil ?? isEvil(id))}" alt="">
    ${named ? arcName(ROLES[id].name, size, nameSize ? { fontSize: nameSize, spacing: nameSize * 0.06 } : {}) : ''}</span></span>`;
}
// A token on a card shown to players: art a little smaller and the name a little larger, so neither dominates.
const cardToken = (id, size) => token(id, size, { named: true, marks: false, cls: 'card-token', nameSize: size * 0.095 });
// A reminder token: the purple disc with the source art and its words, or a note's text.
function reminderToken(rem, size, attrs = '') {
  return `<span class="token reminder" style="--s:${size}px;${tokenShadow(size)}" ${attrs}><span class="face">
    <img class="bg" src="assets/tokens/reminder_bg.webp" alt="">
    ${rem.role ? `<img class="art" src="${art(rem.role)}" alt="">${arcName(rem.label, size, { fontSize: size * 0.2, end: 6, color: '#fff2dc' })}`
    : `<span class="note">${esc(rem.label)}</span>`}</span></span>`;
}
const ghostSkull = `<svg class="ghost" viewBox="2 1 20 21" aria-hidden="true"><path d="M12 2C6.6 2 3 5.9 3 10.9c0 3.1 1.4 5.3 3.4 6.6V21h11.2v-3.5c2-1.3 3.4-3.5 3.4-6.6C21 5.9 17.4 2 12 2Z" fill="#fff2dc" stroke="#331c1e" stroke-width="1.3" stroke-linejoin="round"/><ellipse cx="8.3" cy="11.3" rx="2.5" ry="2.8" fill="#331c1e"/><ellipse cx="15.7" cy="11.3" rx="2.5" ry="2.8" fill="#331c1e"/><path d="M12 14.1l-1.5 2.7h3Z" fill="#331c1e"/><path d="M9.6 21v-2.7M12 21v-2.7M14.4 21v-2.7" stroke="#331c1e"/></svg>`;

const clockHand = '<svg class="clock-hand" viewBox="-12 -12 24 24" fill="#a8372c"><path d="M-.38 3.5 -.15-11 .15-11 .38 3.5Z"/><circle r=".8"/></svg>';
const flock = (cls) => `<span class="flock ${cls}">${[0, 1, 2].map(() => '<span><svg viewBox="-12 -8 24 16"><path d="M-4 1 0-.8Q1.5-2 3-.8L5 0 2 .3 0 1.4Z"/></svg><svg class="wings" viewBox="-12 -8 24 16"><path d="M0 1Q-5-3-11-3Q-7-5-4-3L0-1Q4-8 11-7Q5-5 1 1Z"/></svg></span>').join('')}</span>`;
const bellTower = (left) => `<span class="bell-tower"${left ? ` style="left:${left}"` : ''}><span class="shooting-star"></span><span class="bell-windows"></span><span class="bell-light"></span>${clockHand}${flock('bell-flight')}</span>`;
const lantern = (far) => `<span class="lamp${far ? ' far' : ''}"><span class="lantern"><span class="flame"></span></span></span>`;
const fireflies = `<span class="fireflies">${'<span></span>'.repeat(6)}</span>`;
const starlight = `<span class="starlight">${'<span></span>'.repeat(4)}</span>`;
const leaves = `<span class="falling-leaves">${'<svg viewBox="0 0 20 24"><path d="M18 1C14 6 1 5 4 19 15 21 20 13 18 1Z"/><path d="M1 23Q12 12 16 6Q9 17 2 24Z" fill="#4a321f"/></svg>'.repeat(3)}</span>`;
function villageMotion(view) {
  const header = view === 'header', board = view === 'board', off = board ? 50 : 0;
  const smoke = (x, y, size, delay) => `<span class="village-smoke" style="left:${u(x - size / 2)};top:${u(y - size)};width:${u(size)}">
    <svg viewBox="-15 -30 30 30" fill="#ffcfaa" opacity=".2"><path d="M-2 0C-6-10 10-10 7-19Q13-13 4-7Q0-3 2 0Z"/></svg>
    ${[delay, delay - 3].map((o) => `<svg class="village-wisp" viewBox="-15 -30 30 30" fill="#ffcfaa" opacity="0" style="animation-delay:${o}s;transform-origin:bottom"><path d="M-1 0C-7-11 11-10 6-20Q3-25 12-29C3-21 22-18 7-9Q-1-5-1 0Z"/></svg>`).join('')}</span>`;
  const light = (x, y, size, delay) => `<span class="village-light" style="left:${u(x)};top:${u(y)};width:${u(size)};animation-delay:${delay}s"></span>`;
  const cat = (y) => `<span class="roof-cat" style="left:${u(3)};top:${u(y - 12)};width:${u(20)}"><svg viewBox="-16 -12 20 20" fill="#2a0f1d"><path d="M-5 0Q-6-4-3-7l-.5-5L-1-10h2l2-2v5l-1 1Q4-2 2 0Z"/></svg><svg class="cat-tail" viewBox="-16 -12 20 20" fill="none"><path d="M-4-2C-10-3-10 6-14 3q-2-2 0-3" stroke="#2a0f1d" stroke-width="1.6" stroke-linecap="round"/></svg></span>`;
  const ripple = `<svg class="village-ripple" viewBox="180 120 40 14" fill="#ffb670" style="position:absolute;left:${u(180)};top:${u(120)};width:${u(40)}"><path d="m184 125 15-1 8 1Zm10 5 20-1-11 1.5Zm-10 4 12-.5-9 1.5Z"/></svg>`;
  return `<span class="village-motion village-${view}">
    ${smoke(77.5, header ? 93 : 142 + off, header ? 15 : 26, -1)}${smoke(header ? 302.5 : 372, header ? 93 : 142 + off, header ? 15 : 26, -2.5)}
    ${flock(board ? 'board-flock' : 'village-flight')}${board ? '' : flock('village-flight village-far')}${clockHand}
    ${header ? light(159, 93, 16, -3) + light(231, 93, 16, -1) + ripple
    : cat(137 + off) + light(58, 191 + off, board ? 29 : 19, -3) + light(348, 195 + off, 16, -1) + light(45, 134 + off, 24, -4) + light(299, 206 + off, 19, -6)}</span>`;
}
// The illustrated band at the top of a page, or a sheet's header.
function frieze(full, scene = S.theme) {
  const body = {
    village: `<span class="village-panorama" style="background-image:url(assets/village/rooftops.svg)">${villageMotion('header')}</span>${starlight}`,
    belfry: `${bellTower()}${full ? '<span class="street"></span>' : ''}${starlight}`,
    woodland: `<span class="branches"></span>${lantern()}${full ? leaves : ''}${fireflies}`,
  }[scene];
  return `<span class="frieze${full ? ' full' : ''}" data-scenery data-actions="false" aria-hidden="true">${body}</span>`;
}
function boardBackground() {
  const t = THEMES[S.theme];
  const scene = {
    village: `${starlight}${flock('high-flight')}${villageMotion('board')}`,
    belfry: `${starlight}${bellTower('50%')}`,
    woodland: `<span class="table-trees"></span>${lantern()}${lantern(true)}${fireflies}${leaves}`,
  }[S.theme];
  return `<div class="velvet" style="background-color:${t.cloth}"><img src="assets/velvet/${t.velvet}.webp" alt=""></div>
    <span class="board-scene" data-scenery data-scene="${S.theme}" aria-hidden="true"><span class="table-sky"></span>${scene}</span>
    <div class="felt-edges"></div>`;
}

const page = (title, body, { full = true, back = '#/', right = '' } = {}) => `<div class="page">
  <div class="paper-texture"></div>
  <div class="page-head${full ? '' : ' short'}">${frieze(full)}<div class="ink-texture"></div>
    <div class="head-bar"><a class="back" href="${back}" aria-label="Back">${icon('back')}</a><h1>${esc(title)}</h1>${right}</div></div>
  <main class="col">${body}</main></div>`;
const section = (title, cls = '') => `<h2 class="sec ${cls}"><span>${esc(title)}</span></h2>`;
const scriptRow = (id, href) => {
  const sc = script(id);
  const row = `<a class="row" href="${href}"><img src="${logo(id)}" alt=""><span><b>${esc(sc.name)}</b><span>${esc(sc.author)}</span>
    <small>${sc.roles.length} characters</small></span>${icon('chevronRight')}</a>`;
  const from = href.startsWith('#/new') ? 'new' : 'scripts';
  return S.scripts[id] ? `<div class="row-wrap">${row}<span class="row-tools"><a class="icon-btn ink" href="#/compose/${from}/${id}" title="Edit" aria-label="Edit ${esc(sc.name)}">${icon('edit', 20)}</a></span></div>` : row;
};
