'use strict';
// BotC Grimoire, local edition: the original's look in one plain page.
// Everything lives in memory: refresh the page to clear it. Pages are hash routes, so a game
// stays open while you visit Scripts, History or Settings.
// Like the original, the app records the Storyteller's choices and never resolves abilities.

const { roles: ROLES, editions: EDITIONS, night: NIGHT, special: SPECIAL } = DATA;
const TEAMS = ['townsfolk', 'outsider', 'minion', 'demon'];
const TEAM_LABEL = { townsfolk: 'Townsfolk', outsider: 'Outsiders', minion: 'Minions', demon: 'Demons', traveller: 'Travellers' };
// Townsfolk, Outsiders, Minions, Demons for each player count.
const COUNTS = {
  5: [3, 0, 1, 1], 6: [3, 1, 1, 1], 7: [5, 0, 1, 1], 8: [5, 1, 1, 1], 9: [5, 2, 1, 1], 10: [7, 0, 2, 1],
  11: [7, 1, 2, 1], 12: [7, 2, 2, 1], 13: [9, 0, 3, 1], 14: [9, 1, 3, 1], 15: [9, 2, 3, 1],
};
const THEMES = {
  village: { name: 'The village', velvet: 'burgundy', cloth: '#551728' },
  belfry: { name: 'The bell tower', velvet: 'midnight', cloth: '#17283e' },
  woodland: { name: 'The woodland', velvet: 'forest', cloth: '#15322b' },
};

// ---------------------------------------------------------------- state
const REMINDER_SIZES = { small: 0.42, medium: 0.52, large: 0.62 };
const S = {
  theme: 'village', animate: true, reminderSize: 'medium',
  scripts: {}, // imported scripts: id -> { name, author, roles }
  setup: null, // { edition, count, picked: Set }
  game: null,
  past: [], // games ended this session
  ui: {}, // { sheet, menu, drawer, panel, card, focus, tab }
};

// ---------------------------------------------------------------- helpers
const app = document.getElementById('app');
const overlay = document.getElementById('overlay');
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const fmt = (s) => esc(s).replace(/\*([^*]+)\*/g, '<b>$1</b>').replace(/\s*:reminder:/g, '');
const isEvil = (id) => ['minion', 'demon'].includes(ROLES[id]?.team);
const art = (id, evil = isEvil(id)) => `assets/characters/${id}_${evil ? 'e' : 'g'}.webp`;
const shuffle = (a) => {
  for (let i = a.length - 1; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; [a[i], a[j]] = [a[j], a[i]]; }
  return a;
};
const script = (id) => EDITIONS[id] ?? S.scripts[id];
const ORDER = ['townsfolk', 'outsider', 'minion', 'demon', 'traveller'];
const byTeam = (ids) => ids.sort((a, b) => ORDER.indexOf(ROLES[a].team) - ORDER.indexOf(ROLES[b].team));
// Players who never see their own token, as in the original: the Drunk is shown a Townsfolk nobody
// holds and plays as it under the Is The Drunk reminder; the Lunatic keeps its token and is shown a
// Demon, the one in play or another.
const DISGUISES = { drunk: 'townsfolk', lunatic: 'demon' };
const believable = (of, roles, held) => roles.filter((id) => ROLES[id].team === DISGUISES[of] && (of === 'lunatic' || !held.has(id)));
const isDrunkSeat = (st) => st.rems.some((r) => r.role === 'drunk' && r.label === 'Is The Drunk');
const disguiseOf = (st) => (st.role === 'lunatic' ? 'lunatic' : st.role === 'drunk' || isDrunkSeat(st) ? 'drunk' : null);
let scriptCount = 0;
const newScriptId = () => `custom${++scriptCount}`;
const logo = (id) => `assets/editions/${EDITIONS[id] ? id : 'custom'}.webp`;
const u = (v) => `${(v * 100) / 390}cqw`;
const clock = (ms) => {
  const s = Math.floor(ms / 1000), h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), pad = (n) => String(n).padStart(2, '0');
  return h ? `${h}:${pad(m)}:${pad(s % 60)}` : `${m}:${pad(s % 60)}`;
};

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
  chevronRight: ['M9 5l7 7-7 7'], chevronDown: ['M5 9l7 7 7-7'], chevronUp: ['M5 15l7-7 7 7'],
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

// ---------------------------------------------------------------- tokens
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

// ---------------------------------------------------------------- scenery (the original's pieces)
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

// ---------------------------------------------------------------- page frame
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

// ---------------------------------------------------------------- Home
let fan = null;
// The main page's painted village: birds and three smoking chimneys over the picture.
function chimney(depth) {
  const wisps = Array.from({ length: 12 }, (_, i) => `<i style="--phase:${-i / 12}"></i>`);
  return `<span class="chimney ${depth}">${wisps.join('')}</span>`;
}
const villagePainting = `<span class="painting">${flock('high-flight')}${chimney('near')}${chimney('middle')}${chimney('distant')}</span>`;
function homeView() {
  if (!fan) fan = shuffle(Object.keys(ROLES).filter((id) => ROLES[id].team !== 'traveller')).slice(0, 3);
  const scene = S.theme;
  const landscape = {
    village: villagePainting,
    belfry: `${starlight}${bellTower()}<span class="roofs"></span>`,
    woodland: `<span class="wood"></span><span class="glow"></span>${lantern()}${lantern(true)}${leaves}${fireflies}`,
  }[scene];
  const motes = scene === 'woodland' ? '' : `<span class="motes">${Array.from({ length: 18 }, (_, i) =>
    `<i style="left:${(i * 47.31) % 100}%;top:${26 + ((i * 31.7) % 74)}%;animation-delay:${-i * 0.71}s;animation-duration:${6 + (i % 7)}s"></i>`).join('')}</span>`;
  const wide = innerWidth >= 900;
  const key = (kind, ic, name, href, hint = '') => `<button type="button" class="key ${kind}" data-go="${href}">${icon(ic)}<span>${esc(name)}${hint ? `<small>${esc(hint)}</small>` : ''}</span>${kind !== 'play' ? icon('chevronRight', 18) : ''}</button>`;
  const g = S.game;
  return `<div class="home-cover cover-${scene} is-ready${wide ? ' wide' : ''}" data-dealt="true" data-current="${!!g}" style="--fiber:url(assets/paper/grain.png)">
    <span class="landscape" data-scenery aria-hidden="true"><span class="heavens"></span>${landscape}<span class="haze"></span>${motes}</span>
    <div class="texture"></div><div class="felt-edges"></div>
    <div class="sheet">
      <header class="identity">
        <div class="cards"><div class="fan">${fan.map((id, i) => `<div class="disc">${token(id, i === 2 ? 145 : 126, { named: false })}</div>`).join('')}</div></div>
        <h1>BotC Grimoire${scene === 'belfry' ? '<span>Storyteller</span>' : ''}</h1>
        <svg class="emblem" viewBox="-130 -11 260 22" fill="currentColor" aria-hidden="true"><path d="M-129 0L-34-.75 -23 0 -34 .75ZM129 0L34-.75 23 0 34 .75Z"/><path d="M-18-3l2.2 3-2.2 3-2.2-3ZM18-3l2.2 3-2.2 3-2.2-3Z"/><path d="M1-9A9.1 9.1 0 1 0 8.5 4 8.2 8.2 0 0 1 1-9ZM5-8Q5-4 9-4 5-4 5 0 5-4 1-4 5-4 5-8Z"/></svg>
      </header>
      <div class="controls">
        ${g ? key('play', 'resume', 'Resume', '#/game', `${script(g.edition).name}, ${g.seats.length} players`) + key('another', 'play', 'New game', '#/new')
    : key('play', 'play', 'New game', '#/new')}
        <nav class="shortcuts">${key('library', 'scroll', 'Scripts', '#/scripts')}${key('past', 'archive', 'History', '#/history')}</nav>
      </div>
    </div>
    <footer><img src="assets/community/ccc-parchment.webp" alt="Community created content"><button type="button" data-a="about">${icon('info', 18)}About this app</button></footer>
  </div>`;
}
const aboutSheet = () => sheet('About this app', `<p class="prose">BotC Grimoire is a digital grimoire for Blood on the Clocktower Storytellers. Keep the seating circle,
  character tokens, reminders and night order on one screen. You resolve abilities, decide who dies and call the winner. The app records your choices.</p>
  <p class="prose">This is a modified version of <a href="https://github.com/btroussel/botcgrimoire" target="_blank" rel="noopener">BotC Grimoire</a>
  by Benoît Roussel and contributors, used under the MIT licence. The design, artwork and most of the app are their work.</p>
  <p class="prose muted">A free, non-commercial fan project with no affiliation to The Pandemonium Institute. The character art, ability text and name belong to them.</p>
  <img class="ccc" src="assets/community/ccc-parchment.webp" alt="Community created content">`);

// ---------------------------------------------------------------- New game: choose a script, then the bag
function chooseView() {
  return page('Choose your script', `${section('Editions')}${Object.keys(EDITIONS).map((id) => scriptRow(id, `#/new/${id}`)).join('')}
    ${section('Your scripts')}${Object.keys(S.scripts).map((id) => scriptRow(id, `#/new/${id}`)).join('')}
    <button type="button" class="btn primary wide" data-go="#/compose/new">${icon('script', 20)}Compose a script</button>
    <label class="btn wide">${icon('import', 20)}Import a script<input type="file" accept=".json,application/json" data-import hidden></label>`);
}

function setupFor(edition) {
  if (S.setup?.edition !== edition) S.setup = { edition, count: S.playerCount ?? 7, picked: new Set(), shows: {} };
  return S.setup;
}
// The choices that still fit the bag: their character is in it and what it shows still may be.
const setupShows = (st) => Object.fromEntries(Object.entries(st.shows).filter(([of, id]) =>
  st.picked.has(of) && believable(of, script(st.edition).roles, st.picked).includes(id)));
const disguiseRow = (of, shown) => `<div class="disguise">${shown
  ? `<img src="${art(shown)}" alt=""><span>${esc(ROLES[of].name)} sees: <b>${esc(ROLES[shown].name)}</b></span>
     <button type="button" class="link" data-a="disguise" data-of="${of}">Change</button><button type="button" class="link" data-a="cleardisguise" data-of="${of}">Clear choice</button>`
  : `<button type="button" class="btn small" data-a="disguise" data-of="${of}">${icon('show', 18)}Choose what the ${esc(ROLES[of].name)} sees</button><small>Or the deal picks one.</small>`}</div>`;
// How many players, and what that many are made of, as one panel: each column a label over a value.
function playersPanel(count) {
  const n = COUNTS[count];
  return `<div class="players-panel">
    <div class="pp-col pp-count"><small>Players</small><div class="pp-stepper">
      <button type="button" data-a="fewer" aria-label="Fewer players" ${count <= 5 ? 'disabled' : ''}>${icon('minus', 16)}</button><b>${count}</b>
      <button type="button" data-a="more" aria-label="More players" ${count >= 15 ? 'disabled' : ''}>${icon('add', 16)}</button></div></div>
    ${TEAMS.map((t, ti) => `<div class="pp-col ${t}${n[ti] ? '' : ' none'}"><small>${n[ti] === 1 ? TEAM_LABEL[t].replace(/s$/, '') : TEAM_LABEL[t]}</small><b>${n[ti]}</b></div>`).join('')}
  </div>`;
}
// A team's section on a list page: tapping its heading folds it away. Travellers start folded.
const folded = () => (S.folded ??= new Set(['traveller']));
const teamSection = (t, head, body, some = true) => `<section class="team-sec${folded().has(t) ? ' folded' : ''}"><h2 class="team-head ${t}${some ? ' some' : ''}">
  <button type="button" data-fold="${t}" aria-expanded="${!folded().has(t)}">${icon('chevronDown', 18)}<span>${head}</span></button></h2>${body}</section>`;
function newGameView(edition) {
  const sc = script(edition);
  if (!sc) return chooseView();
  const st = setupFor(edition);
  const want = COUNTS[st.count];
  const shows = setupShows(st);
  const teams = TEAMS.map((t, ti) => {
    const ids = sc.roles.filter((id) => ROLES[id].team === t);
    if (!ids.length) return '';
    const have = ids.filter((id) => st.picked.has(id)).length;
    return teamSection(t, `${TEAM_LABEL[t]} <small>${have} of ${want[ti]}</small>`, `<div class="pick-list">${ids.map((id) => {
        const pick = `<button type="button" class="pick ${t}${st.picked.has(id) ? ' on' : ''}" data-pick="${id}" aria-pressed="${st.picked.has(id)}">
        <img src="${art(id)}" alt=""><span><b>${esc(ROLES[id].name)}</b><span>${esc(ROLES[id].ability)}</span></span></button>`;
        return DISGUISES[id] && st.picked.has(id) ? `<div class="pick-wrap">${pick}${disguiseRow(id, shows[id])}</div>` : pick;
      }).join('')}</div>`, !!have);
  }).join('');
  return page('New game', `<div class="script-head"><img src="${logo(edition)}" alt=""><span><b>${esc(sc.name)}</b><span>${S.scripts[edition] ? '' : 'by '}${esc(sc.author)}</span></span>
</div>
    ${playersPanel(st.count)}
    ${teams}
    <div class="dock"><button type="button" class="btn" data-a="shufflebag">${icon('shuffle', 20)}Shuffle</button>
      <button type="button" class="btn primary" data-a="open">${icon('play', 18)}Open grimoire</button></div>`, { full: false, back: '#/new' });
}
function importScript(file) {
  file.text().then((text) => {
    let list;
    try { list = JSON.parse(text); } catch { alert('That file is not a script: it is not JSON.'); return; }
    if (!Array.isArray(list)) { alert('That file is not a script: a script is a list of characters.'); return; }
    const meta = list.find((x) => x && x.id === '_meta') ?? {};
    const norm = (x) => String(typeof x === 'string' ? x : x?.id ?? '').toLowerCase().replace(/[^a-z]/g, '');
    const ids = [...new Set(list.map(norm).filter((id) => ROLES[id]))];
    if (!ids.length) { alert('None of the characters in that script are in this app (it has Trouble Brewing, Bad Moon Rising and Sects & Violets).'); return; }
    S.scripts[newScriptId()] = { name: meta.name || file.name.replace(/\.json$/i, ''), author: meta.author ? `by ${meta.author}` : 'Imported script', roles: byTeam(ids) };
    render();
  });
}

// Compose a script, or edit one of yours (`id`): mix characters from the three editions.
// `from` is the list it was opened from, where Back returns.
function composeView(from, id) {
  if (id && !S.scripts[id]) return from === 'scripts' ? scriptsView() : chooseView();
  if ((S.draft?.id ?? '') !== (id ?? '')) S.draft = null;
  const d = (S.draft ??= id ? { id, name: S.scripts[id].name, picked: new Set(S.scripts[id].roles) } : { name: '', picked: new Set() });
  const teams = ORDER.map((t) => {
    const ids = Object.keys(ROLES).filter((id) => ROLES[id].team === t);
    const have = ids.filter((id) => d.picked.has(id)).length;
    // Within a team, one group per edition, so you can tell where each character comes from.
    const groups = Object.keys(EDITIONS).map((ed) => {
      const list = ids.filter((id) => ROLES[id].edition === ed);
      const n = list.filter((id) => d.picked.has(id)).length;
      return list.length ? `<h3 class="origin"><img src="${logo(ed)}" alt=""><span>${esc(EDITIONS[ed].name)}</span><small>${n ? `${n} chosen` : ''}</small></h3>
        <div class="pick-list">${list.map((id) => `<button type="button" class="pick ${t}${d.picked.has(id) ? ' on' : ''}" data-compose="${id}" aria-pressed="${d.picked.has(id)}">
          <img src="${art(id)}" alt=""><span><b>${esc(ROLES[id].name)}</b><span>${esc(ROLES[id].ability)}</span></span></button>`).join('')}</div>` : '';
    }).join('');
    return teamSection(t, `${TEAM_LABEL[t]} <small>${have} chosen</small>`, groups, !!have);
  }).join('');
  return page(id ? 'Edit script' : 'Compose a script', `<label class="compose-name"><b>Script name</b><input class="field" data-draftname value="${esc(d.name)}" placeholder="My script"></label>
    <p class="muted">Choose characters from Trouble Brewing, Bad Moon Rising and Sects &amp; Violets. ${d.picked.size} chosen.</p>
    ${teams}
    <div class="dock">${id ? `<button type="button" class="btn danger-line" data-a="deletescript" data-script="${id}">${icon('trash', 20)}Delete</button>` : ''}
      <button type="button" class="btn" data-a="cleardraft" ${d.picked.size ? '' : 'disabled'}>${icon('close', 20)}Clear</button>
      <button type="button" class="btn primary" data-a="savedraft" ${d.picked.size ? '' : 'disabled'}>${icon('check', 20)}${id ? 'Save changes' : 'Save script'}</button></div>`,
  { full: false, back: from === 'scripts' ? '#/scripts' : '#/new' });
}

// ---------------------------------------------------------------- Scripts, History, Settings
function scriptsView() {
  return page('Scripts', `${section('Editions')}${Object.keys(EDITIONS).map((id) => scriptRow(id, `#/scripts/${id}`)).join('')}
    ${Object.keys(S.scripts).length ? `${section('Your scripts')}${Object.keys(S.scripts).map((id) => scriptRow(id, `#/scripts/${id}`)).join('')}` : ''}`);
}
function scriptView(id) {
  const sc = script(id);
  if (!sc) return scriptsView();
  const teams = [...TEAMS, 'traveller'].map((t) => {
    const ids = sc.roles.filter((r) => ROLES[r].team === t);
    return ids.length ? teamSection(t, TEAM_LABEL[t], `<div class="pick-list">${ids.map((r) =>
      `<div class="pick ${t} on"><img src="${art(r)}" alt=""><span><b>${esc(ROLES[r].name)}</b><span>${esc(ROLES[r].ability)}</span></span></div>`).join('')}</div>`) : '';
  }).join('');
  return page(sc.name, `<div class="script-head"><img src="${logo(id)}" alt=""><span><b>${esc(sc.name)}</b><span>${S.scripts[id] ? '' : 'by '}${esc(sc.author)}</span></span>
    <button type="button" class="link quiet-link qr-link" data-a="scriptqr" data-ed="${esc(id)}">${icon('qr', 15)}QR code</button>
    ${S.scripts[id] ? `<a class="btn" href="#/compose/scripts/${id}">${icon('edit', 18)}Edit</a>` : ''}</div>
    ${playersPanel(S.playerCount ?? 7)}${teams}`, { full: false, back: '#/scripts' });
}
// ---------------------------------------------------------------- the players' character sheet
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
function historyView() {
  const rows = S.past.map((g) => `<details class="past-game"><summary class="row static"><img src="${logo(g.edition)}" alt=""><span><b>${esc(g.name)}</b>
    <span>${g.players} players · ${g.winner ? `${g.winner} won` : 'No winner recorded'}</span><small>${esc(g.when)}</small></span>${(g.log ?? []).length ? `<small class="open-bio">Chronicle ${icon('chevronDown', 16)}</small>` : ''}</summary>
    ${(g.log ?? []).length ? `<div class="past-bio">${chronicleList(g.log, g.phase ?? 0, true, false)}</div>` : ''}</details>`).join('');
  return page('History', rows || `<div class="empty-state">${icon('archive', 40)}<b>No games yet</b><span>Games you end this session appear here. They're gone when you refresh the page.</span>
    <a class="btn primary" href="#/new">${icon('play', 18)}New game</a></div>`);
}
// The rules explanation, to read out to new players. It follows the official "Rules Explanation"
// page section by section, story included, retold in our own words. `do` lines are stage directions.
const RULES = [
  { do: 'Read this to new players, or let them read it themselves. Show each hand signal as you describe it: some people learn best by seeing. You can read "Before the first nomination" now, but it works better when the first nomination begins.' },
  { h: 'Before the game starts' },
  { p: 'It is midnight in the sleepy town of Ravenswood Bluff, and a storm is raging. A scream cuts through the thunder. The townsfolk rush out into the Town Square and find me, your Storyteller, dead: run through on the hour hand of the clocktower. A Demon did this. By night it kills, and by day it walks among you, looking just like any other townsperson.' },
  { p: 'In a moment, each of you will take a token in secret. A blue token means you are good. A red token means you are evil. The good team wants to find the Demon and execute them: if the Demon dies, good wins. The evil team wants to bring the town to ruin: if only two players are left alive, evil wins.' },
  { p: 'The game moves between day and night. In the day, we talk. Each of you has a secret character, and every character is on this sheet. Good players usually share what they know and try to work out who is who, and most of them tell the truth. Evil players should lie. The best way to do that is to claim to be a good character and give the town false information.' },
  { p: 'At night, everyone closes their eyes. I will wake some of you, one at a time, to use your ability or to learn something. At night I stay silent, so we use signals.' },
  { do: 'Show each signal as you say it.' },
  { list: ['When I tap you twice on the shoulder or the knee, open your eyes.', 'When I do this, close your eyes.', 'This means yes, and this means no.', 'This means good, and this means evil.',
    'This is how I show a number: zero, one, two, three, and so on.', 'If you need to choose a player at night, point at them, like this.'] },
  { p: 'Most of you will die during this game, and that is a good thing. Being dead does not take you out of the game: you can still talk, and you still win or lose with your team. Some of you may even want to die, because some characters learn something when they do.' },
  { p: 'Watch out: some of you may be drunk or poisoned. If you are, your ability does not work, but I will act as if it does, so what you learn may be false. Because of this, you can never be completely sure your information is right. If you are the Drunk, for example, you drew a different token from the bag, and only I know it. If the Poisoner poisons you, you still wake at night and use your ability as usual, but it has no effect.' },
  { h: 'The four rules' },
  { p: 'There is a lot to take in, so there are just four rules to remember.' },
  { rules: [['Say anything.', 'You may say whatever you like, whenever you like. Talking is the heart of this game, so talk in public, or slip away with someone for a private chat.'],
    ['No peeking.', 'Keep your token secret, and never look into the Grimoire, where I keep every character in play. Seeing something you shouldn\'t will spoil the game for everyone.'],
    ['Ask me.', 'Ask me anything: about the rules, your character, the character you are pretending to be, something that confused you at night, or even strategy. I am neutral, and you can ask me in private so no one knows what you asked.'],
    ['Play nice.', 'Treat everyone with respect and consideration. Kill with grace, and die with dignity.']] },
  { h: 'Before the first nomination' },
  { p: 'Nominations are about to open. To nominate someone, say so out loud: for example, "I nominate Bob." Then everyone votes on whether to execute Bob. I will hold out my arm, point at Bob, and say "Votes for Bob, starting now." Then my hand moves around the circle, clockwise.' },
  { do: 'Move your hand around the circle as you say this.' },
  { p: 'If your hand is raised when my hand reaches you, that is a vote. If your hand is down, it is not.' },
  { p: 'Each day, you may vote for as few or as many players as you like. The player with the most votes is executed, but only if their votes reach at least half of the living players; otherwise, no one is executed. If two players tie for the most votes, neither of them is executed.' },
  { p: 'The dead still talk, still close their eyes at night, and still win or lose with their team. In fact, the game is usually decided by the votes and the opinions of the dead. But once you die, you lose your character\'s ability, you can no longer nominate, and you have just one vote left for the rest of the game, so use it wisely.' },
];
const rulesText = () => RULES.map((b) => b.do ? `<p class="stage-note">${esc(b.do)}</p>`
  : b.h ? `<h3 class="rules-head">${esc(b.h)}</h3>`
    : b.list ? `<ul class="signals">${b.list.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`
      : b.rules ? `<ol class="four">${b.rules.map(([t, x]) => `<li><b>${esc(t)}</b> ${esc(x)}</li>`).join('')}</ol>`
        : `<p>${esc(b.p)}</p>`).join('');
// ---------------------------------------------------------------- the character wiki
// One page per character, from wiki.js: what it does, examples, how to run it, tips, bluffing.
const WIKI_EDITIONS = ['tb', 'bmr', 'snv'];
const WIKI_SECTIONS = [['summary', () => 'In short'], ['examples', () => 'Examples'], ['howToRun', () => 'How to run it'], ['tips', () => 'Tips and tricks'],
  ['bluffing', (name) => `Bluffing as the ${name}`], ['fighting', (name) => `Fighting the ${name}`]];
const wikiUrl = (id) => `https://wiki.bloodontheclocktower.com/${encodeURIComponent(ROLES[id].name.replace(/ /g, '_'))}`;
const wikiEditions = (ed) => `<div class="segment wiki-eds">${WIKI_EDITIONS.map((e) => `<button type="button" class="${e === ed ? 'on' : ''}" data-wikied="${e}">${DATA.editions[e].name}</button>`).join('')}</div>`;
const wikiList = (ed) => [...TEAMS, 'traveller'].map((t) => {
  const list = DATA.editions[ed].roles.filter((r) => ROLES[r].team === t);
  return list.length ? `<h3 class="label ${t}">${TEAM_LABEL[t]}</h3>${tokenGrid(list, 'wiki', 92)}` : '';
}).join('');
const wikiFoot = (page) => (page ? `<button type="button" class="btn" data-a="wikiback">${icon('back', 18)}All characters</button>`
  : `<button type="button" class="btn" data-a="boardsettings">${icon('back', 18)}Grimoire settings</button>`) + '<button type="button" class="btn primary" data-a="close">Done</button>';
// Moving inside the open wiki: show the list or the page, build an edition's list the first time
// it's wanted and keep it, and leave the rest of the screen alone.
function wikiNav() {
  const win = overlay.querySelector('.sheet-window[aria-label="Character wiki"]'), body = win?.querySelector('.sheet-body');
  if (!body?.querySelector('.wiki-lists')) { render(); return; }
  const sh = S.ui.sheet, lists = body.querySelector('.wiki-lists'), slot = body.querySelector('.wiki-slot');
  if (sh.id) {
    slot.innerHTML = wikiPage(sh.id);
    lists.hidden = true;
  } else {
    slot.innerHTML = '';
    lists.querySelectorAll('.wiki-eds button').forEach((b) => b.classList.toggle('on', b.dataset.wikied === sh.ed));
    let list = lists.querySelector(`[data-wiki-list="${sh.ed}"]`);
    if (!list) { list = document.createElement('div'); list.dataset.wikiList = sh.ed; list.innerHTML = wikiList(sh.ed); lists.append(list); }
    lists.querySelectorAll('[data-wiki-list]').forEach((l) => { l.hidden = l !== list; });
    lists.hidden = false;
  }
  body.scrollTop = sh.jump ?? 0;
  delete sh.jump;
  win.querySelector('.sheet-foot').innerHTML = wikiFoot(!!sh.id);
}
// Once the wiki is open, the other editions' lists are built in idle moments, out of sight.
const idle = window.requestIdleCallback ?? ((f) => setTimeout(f, 60));
function wikiPrebuild() {
  idle(() => {
    const lists = overlay.querySelector('.wiki-lists');
    const ed = lists && WIKI_EDITIONS.find((e) => !lists.querySelector(`[data-wiki-list="${e}"]`));
    if (!ed) return;
    const list = document.createElement('div');
    list.dataset.wikiList = ed; list.hidden = true; list.innerHTML = wikiList(ed);
    lists.append(list);
    wikiPrebuild();
  });
}
// Character names in their team's colour, as the official wiki shows them, and the team words
// too: blue for good, red for evil. Matching is on exact, capitalised names, longest first.
let nameMatcher = null;
function inkNames(text) {
  if (!nameMatcher) {
    const names = Object.values(ROLES).map((r) => [r.name, r.team]).filter(([n]) => n && n.length > 1);
    const words = [['Townsfolk', 'townsfolk'], ['Outsiders', 'outsider'], ['Outsider', 'outsider'], ['Minions', 'minion'], ['Minion', 'minion'], ['Demons', 'demon'], ['Demon', 'demon']];
    const all = [...names, ...words].sort((a, b) => b[0].length - a[0].length);
    nameMatcher = { re: new RegExp(`\\b(${all.map(([n]) => n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})\\b`, 'g'), team: new Map(all) };
  }
  let out = '', at = 0;
  for (const m of text.matchAll(nameMatcher.re)) {
    out += esc(text.slice(at, m.index)) + `<span class="ink ${nameMatcher.team.get(m[1])}">${esc(m[1])}</span>`;
    at = m.index + m[1].length;
  }
  return out + esc(text.slice(at));
}
function wikiPage(id) {
  const r = ROLES[id], w = WIKI[id];
  const sections = w && !w.missing ? WIKI_SECTIONS.filter(([k]) => w[k]?.length).map(([k, title]) =>
    `<h3 class="rules-head">${esc(title(r.name))}</h3><ul${k === 'howToRun' ? ' class="steps"' : ''}>${w[k].map((x) => `<li>${inkNames(x).replace(/^(Good|Evil):/, '<b class="side">$1:</b>')}</li>`).join('')}</ul>`).join('')
    : '<p class="muted">There are no notes for this character yet.</p>';
  return `<div class="wiki-page"><div class="wiki-top">${token(id, 120, { named: true })}<div><h2>${esc(r.name)}</h2>
      <small class="label ${r.team}">${esc(TEAM_LABEL[r.team].replace(/s$/, ''))} · ${esc(DATA.editions[r.edition]?.name ?? '')}</small>
      <p class="wiki-ability">${inkNames(r.ability)}</p></div></div>
    <div class="rules-read">${sections}</div>
    <p class="muted rules-links"><a href="${wikiUrl(id)}" target="_blank" rel="noopener">${esc(r.name)} on the official wiki</a></p></div>`;
}
// Your own copy of the rules, from my-rules.js, laid out from plain text.
function myRulesText(text) {
  const blocks = text.replace(/\r\n?/g, '\n').trim().split(/\n\s*\n/).map((b) => b.split('\n').map((l) => l.trim()).filter(Boolean)).filter((b) => b.length);
  const marker = /^(?:[-*•]|\d+[.)])\s+/;
  const isHead = (line) => /^#{1,3}\s/.test(line) || (line.length < 60 && !/[.!?:;,)"'”’\]]$/.test(line) && !marker.test(line));
  const one = (line) => {
    if (/^\[.*\]$/.test(line)) return `<p class="stage-note">${esc(line.slice(1, -1))}</p>`;
    if (isHead(line)) return `<h3 class="rules-head">${esc(line.replace(/^#+\s*/, ''))}</h3>`;
    return marker.test(line) ? `<ul><li>${esc(line.replace(marker, ''))}</li></ul>` : `<p>${esc(line)}</p>`;
  };
  return blocks.map((lines) => {
    if (lines.length === 1) return one(lines[0]);
    // A heading line, then the rest.
    const head = isHead(lines[0]) ? one(lines.shift()) : '';
    if (lines.length === 1) return head + one(lines[0]);
    const numbered = lines.every((l) => /^\d+[.)]\s/.test(l));
    const tag = numbered ? 'ol' : 'ul';
    return `${head}<${tag}>${lines.map((l) => `<li>${esc(l.replace(marker, ''))}</li>`).join('')}</${tag}>`;
  }).join('');
}
const hasMyRules = () => typeof MY_RULES === 'string' && MY_RULES.trim() !== '';
const wikiLinks = () => '<a href="https://wiki.bloodontheclocktower.com/Main_Page" target="_blank" rel="noopener">The official wiki</a>';
// Reminder tokens on the board: three sizes, Medium by default.
const reminderSizeRow = () => `<div class="setting-row"><span><b>Reminder tokens</b><small>Their size on the board</small></span>
  <span class="segment size">${Object.keys(REMINDER_SIZES).map((k) => `<button type="button" class="${S.reminderSize === k ? 'on' : ''}" data-remsize="${k}">${k[0].toUpperCase() + k.slice(1)}</button>`).join('')}</span></div>`;
function settingsView() {
  const card = (id) => `<button type="button" class="theme-card${S.theme === id ? ' on' : ''}" data-theme="${id}" data-pick-theme="${id}" aria-pressed="${S.theme === id}">
    ${frieze(true, id)}<span class="theme-name"><i>${S.theme === id ? icon('check', 18) : ''}</i>${THEMES[id].name}</span></button>`;
  return page('Settings', `<div class="two-col"><div>
      ${section('Grimoire theme')}<p class="muted">One theme for Home, menus and the board.</p>
      ${Object.keys(THEMES).map(card).join('')}
      <label class="switch-row"><b>Animate the background</b><input type="checkbox" class="switch" data-animate ${S.animate ? 'checked' : ''}></label>
      ${section('Grimoire')}${reminderSizeRow()}
    </div><div>
      ${section('About')}<p class="prose">BotC Grimoire is a fan project with no affiliation to The Pandemonium Institute. This local copy runs from a plain page and keeps nothing once you refresh.</p>
      <p class="prose"><a href="https://github.com/btroussel/botcgrimoire" target="_blank" rel="noopener">Source code on GitHub</a></p>
      <img class="ccc" src="assets/community/ccc-parchment.webp" alt="Community created content">
    </div></div>`);
}

// ---------------------------------------------------------------- The day's discussion timer
// As in the original: every day has a timer, 30 seconds per living player (15 s to 1 h), set by
// the half minute, or by 15 seconds under a minute. Until touched it follows the count of the living.
const TIMER = { shortest: 15_000, longest: 3_600_000 };
const isDay = (g) => g.phase > 0 && g.phase % 2 === 0;
const gameTime = (g) => (g.phase && g.startedAt ? Date.now() - g.startedAt : 0);
const clampTime = (ms) => Math.max(TIMER.shortest, Math.min(TIMER.longest, ms));
const perPlayer = (g) => clampTime(g.seats.filter((st) => !st.dead).length * 30_000);
const dayLength = (g) => g.dayLength ?? perPlayer(g);
const defaultTimer = (g) => ({ duration: dayLength(g), remaining: dayLength(g), deadline: null });
// The setup row that sets every day's length, kept quiet: most games use the default.
// Setup, once characters are dealt: what is ready and what still wants doing before the first night.
function setupChecklist(g, empty) {
  const len = dayLength(g), bluffs = g.bluffs.filter(Boolean), wanted = g.seats.length >= 7;
  // Each mark is a small token: the parchment disc with its raised edge, a line icon inked on it.
  const mark = (state) => `<span class="check ${state}" style="${tokenShadow(32)}">${icon({ done: 'check', todo: 'alert', time: 'timer', skip: 'minus' }[state], 18)}</span>`;
  const item = (state, title, text, side = '') => `<li class="${state}">${mark(state)}<div><b>${title}</b><span>${text}</span></div>${side}</li>`;
  const characters = empty
    ? item('todo', 'Characters', `${empty === 1 ? '1 seat has' : `${empty} seats have`} no character. Tap a seat, then Change character.`)
    : item('done', 'Characters', 'Every seat has a character.');
  const bluffRow = !wanted ? item('skip', "Demon's bluffs", `Not used with ${g.seats.length} players.`)
    : bluffs.length === 3 ? item('done', "Demon's bluffs", bluffs.map((id) => ROLES[id].name).join(', '),
      `<button type="button" class="mini-bluffs" data-a="bluffs" aria-label="Change the Demon's bluffs" title="Change">${bluffs.map((id) => token(id, 30, { named: false })).join('')}</button>`)
    : item('todo', "Demon's bluffs", 'The Demon learns 3 good characters not in play.', '<button type="button" class="btn small" data-a="bluffs">Choose</button>');
  const timer = item('time', 'Day timer', g.dayLength ? `Every day starts at ${clock(len)}. <button type="button" class="link quiet-link" data-a="daylenauto">Use 30 s a player</button>` : '30 s for each living player.',
    `<span class="mini-stepper"><button type="button" class="timer-step" data-a="daylensub" aria-label="Shorter days" ${len <= TIMER.shortest ? 'disabled' : ''}>−</button><b>${clock(len)}</b>
      <button type="button" class="timer-step" data-a="daylenadd" aria-label="Longer days" ${len >= TIMER.longest ? 'disabled' : ''}>+</button></span>`);
  const prep = preparing(g), left = prep.filter((id) => unprepared(id).length);
  const prepRow = prep.length ? item(left.length ? 'todo' : 'done', 'Before the first night', `${left.length ? 'Place these reminders before waking anyone:' : 'Setup reminders are placed.'}
    <span class="prep-list">${prep.map((id) => {
      const zero = id === 'librarian' && !unprepared(id).length && !placedOf(id, 'Outsider').length;
      // One chip per token: tap to place it, or to move it once placed; the × takes it off.
      const chips = PREPARE[id].map((label) => {
        const at = placedOf(id, label)[0];
        return at ? `<span class="prep-chip done"><button type="button" data-place="${id}|${esc(label)}" title="Move ${esc(label)}">${icon('check', 12)}${esc(label)} · ${esc(g.seats[at[0]].name)}</button><button type="button" class="x" data-unplace="${at[0]}:${at[1]}" aria-label="Take ${esc(label)} off" title="Take it off">${icon('close', 11)}</button></span>`
          : `<button type="button" class="chip" data-place="${id}|${esc(label)}">${esc(label)}</button>`;
      }).join('');
      return `<span class="prep"><img src="${art(id)}" alt=""><b>${esc(ROLES[id].name)}</b>${zero ? '<small>No Outsider in play: learns zero</small>' : chips}
        <span class="prep-ability">${esc(ROLES[id].ability)}</span></span>`;
    }).join('')}</span>`) : '';
  const ready = !empty && (!wanted || bluffs.length === 3) && !left.length;
  return `<p class="setup-lead">${ready ? 'All set. Let the game begin!' : 'Almost ready for the first night.'}</p><ul class="checklist">${characters}${bluffRow}${prepRow}${timer}</ul>`;
}
const timerOf = (g) => g.timer ?? defaultTimer(g);
const timerLeft = (t) => (t.deadline ? Math.max(0, Math.min(t.remaining, t.deadline - Date.now())) : t.remaining);
const timerStep = (left, add) => ((add ? left < 60_000 : left <= 60_000) ? 15_000 : 30_000);
const timerText = (t) => clock(Math.ceil(timerLeft(t) / 1000) * 1000);
function changeTimer(action) {
  const g = S.game, t = { ...timerOf(g) }, now = Date.now(), left = timerLeft(t);
  if (action === 'start' && left > 0) Object.assign(t, { remaining: left, deadline: now + left });
  if (action === 'pause') Object.assign(t, { remaining: left, deadline: null });
  if (action === 'reset') Object.assign(t, { remaining: t.duration, deadline: null });
  if (action === 'last' && left === 0) Object.assign(t, { remaining: 15_000, deadline: now + 15_000 }); // a last call
  if (action === 'add' || action === 'sub') {
    const delta = action === 'add' ? timerStep(left, true) : -timerStep(left, false);
    const duration = Math.max(TIMER.shortest, Math.min(TIMER.longest, t.duration + delta));
    const remaining = Math.max(0, Math.min(TIMER.longest, left + duration - t.duration));
    Object.assign(t, { duration, remaining, deadline: t.deadline ? now + remaining : null });
  }
  g.timer = t;
}
function dayTimerControls(g) {
  const t = timerOf(g), left = timerLeft(t), running = !!t.deadline && left > 0;
  const sub = timerStep(left, false) / 1000, add = timerStep(left, true) / 1000;
  return `<div class="day-timer">
    <button type="button" class="icon-btn ink" data-a="timerreset" aria-label="Reset" title="Reset" ${!running && left === t.duration ? 'disabled' : ''}>${icon('reset')}</button>
    <span class="timer-row"><button type="button" class="timer-step" data-a="timersub" aria-label="Subtract ${sub} seconds" ${t.duration <= TIMER.shortest ? 'disabled' : ''}>−${sub} s</button>
      <b class="timer-reading${left === 0 ? ' up' : ''}" role="timer">${timerText(t)}</b>
      <button type="button" class="timer-step" data-a="timeradd" aria-label="Add ${add} seconds" ${t.duration >= TIMER.longest ? 'disabled' : ''}>+${add} s</button></span>
    <button type="button" class="icon-btn ink" data-a="${running ? 'timerpause' : 'timerstart'}" aria-label="${running ? 'Pause' : left === t.duration ? 'Start' : 'Resume'}" title="${running ? 'Pause' : left === t.duration ? 'Start' : 'Resume'}" ${left === 0 ? 'disabled' : ''}>${icon(running ? 'pause' : 'play')}</button>
  </div>${left === 0 ? '<p class="time-up" role="alert">Time is up</p>' : ''}`;
}
// The plaque's quick key: start, pause, or once time is up a 15 second last call.
const quickReading = (g) => {
  const t = timerOf(g);
  return `<span class="quick-reading">${icon('timer', 16)}<b class="timer-reading${timerLeft(t) === 0 ? ' up' : ''}">${timerText(t)}</b></span>`;
};
function quickKey(g) {
  const t = timerOf(g), left = timerLeft(t), running = !!t.deadline && left > 0;
  const label = left === 0 ? 'Add 15 seconds' : running ? 'Pause' : left === t.duration ? 'Start' : 'Resume';
  return `<button type="button" class="quick-key${running ? ' running' : ''}${left === 0 ? ' last' : ''}" data-a="${left === 0 ? 'timerlast' : running ? 'timerpause' : 'timerstart'}" aria-label="${label}" title="${label}">
    ${left === 0 ? '+15 s' : icon(running ? 'pause' : 'play', 16)}</button>`;
}

// ---------------------------------------------------------------- The board
// Everyone at the table may know these: how many play, live and can vote, and the votes an
// execution needs, half of the living rounded up.
// From 7 players the Demon is shown 3 bluffs; Teensyville (5 or 6 players) has none.
const needsBluffs = (g) => g.seats.length >= 7 && g.bluffs.filter(Boolean).length < 3;
function countsView(g, right) {
  const alive = g.seats.filter((st) => !st.dead).length;
  const cell = (n, label, title) => `<span title="${title}"><b>${n}</b><small>${label}</small></span>`;
  return `<div class="board-block counts" style="right:${right}px" aria-label="${g.seats.length} players, ${alive} alive, ${Math.ceil(alive / 2)} votes to execute">
    ${cell(g.seats.length, 'players', 'Players')}${cell(alive, 'alive', 'Players alive')}${cell(Math.ceil(alive / 2), 'to execute', 'Votes needed to execute: half the living, rounded up')}</div>`;
}
const phaseName = (p) => (p === 0 ? 'Setup' : p % 2 ? `Night ${(p + 1) / 2}` : `Day ${p / 2}`);
// In play counts what a player was shown and the Drunk under its reminder, as the original does.
const inPlay = () => new Set(S.game.seats.flatMap((s) => [s.role, s.shown, isDrunkSeat(s) ? 'drunk' : null]).filter(Boolean));
// The bag as face-down tokens, one per seat at most. A Drunk or Lunatic token carries what its
// player sees: the Storyteller's choice, else a Lunatic sees the Demon in play and a Drunk a
// Townsfolk nobody holds.
function fillBag(g) {
  const bag = shuffle([...g.bag]).slice(0, g.seats.length);
  const held = new Set(bag), roles = script(g.edition).roles;
  return bag.map((role) => {
    if (!DISGUISES[role]) return { role };
    const options = believable(role, roles, held);
    return { role, shown: g.shows[role] ?? (role === 'lunatic' ? options.find((id) => held.has(id)) : undefined) ?? shuffle([...options])[0] };
  });
}
// A token lands as in a paper grimoire: the Drunk as the Townsfolk its player saw, under Is The
// Drunk; the Lunatic keeps its token and records the Demon it was shown.
function placeToken(st, tk) {
  const role = tk?.role ?? null;
  Object.assign(st, { role, evil: isEvil(role), shown: null, rems: st.rems.filter((x) => !(x.role === 'drunk' && x.label === 'Is The Drunk')) });
  if (!tk?.shown) return;
  if (role === 'drunk') { st.role = tk.shown; st.rems.push({ role: 'drunk', label: 'Is The Drunk' }); } else st.shown = tk.shown;
}
function dealTokens(g, tokens) {
  const rest = shuffle(tokens.filter((tk) => tk.seat === undefined));
  g.seats.forEach((st, i) => placeToken(st, tokens.find((tk) => tk.seat === i) ?? rest.shift()));
}
// The next seat in order without a token, while the bag still holds one.
const nextDrawer = (g) => {
  const d = g.draw;
  if (!d.tokens.some((tk) => tk.seat === undefined)) return 'done';
  const i = g.seats.findIndex((_, k) => !d.tokens.some((tk) => tk.seat === k));
  return i < 0 ? 'done' : i;
};
// Back to the draw: a player who took a token but never saw it puts it back and picks again.
function resumeTurn(d) {
  d.returning = false;
  if (d.turn && !d.turn.seen && d.turn.phase !== 'pick') {
    const mine = d.tokens.find((tk) => tk.seat === d.at);
    if (mine) delete mine.seat;
    d.turn = { phase: 'pick' };
  }
}
// ---------------------------------------------------------------- the chronicle
// What happened, phase by phase, so the end of the game can answer "who did the Demon kill on
// night 2?". The log keeps facts as they happen; composeChronicle turns them into short sentences:
// only where tokens ended up each phase (not every correction), learned information in one line,
// and each phase's deaths summed up at its end. Entries carry the names and characters of the
// moment, so a past game still reads correctly. Players are named by character; only Setup says
// who had which.
const who = (i) => { const st = S.game.seats[i], r = realRole(st); return r ? ROLES[r].name : st.name; };
function log(entry) { const g = S.game; (g.log ??= []).push({ phase: g.phase, ...entry }); }
const ownerOf = (role) => ROLES[role]?.name ?? role;
const target = (i) => { const st = S.game.seats[i], r = realRole(st); return { seat: i, name: st.name, char: r ? ROLES[r].name : '' }; };
const logText = (text, kind = 'note') => log({ kind, text });
const logPlace = (role, label, seat) => log({ kind: 'place', role, label, by: ownerOf(role), ...target(seat) });
const logOff = (role, label, seat) => role && log({ kind: 'off', role, label, ...target(seat) });
// A card shown from a night step: who saw it and what it said.
function logShown(id, card) {
  if (!card) return;
  log({ kind: 'shown', role: id, by: SPECIAL[id] ? `The ${SPECIAL[id].name}` : ownerOf(id), words: card.words ?? '', chars: (card.roles ?? []).map((r) => ROLES[r].name) });
}
// Who had what, once, as the first night starts.
function logCast(g) {
  if ((g.log ?? []).some((e) => e.kind === 'cast')) return;
  const line = (st) => { const r = realRole(st); const thinks = isDrunkSeat(st) ? ` (thinks ${ROLES[st.role].name})` : st.shown ? ` (thinks ${ROLES[st.shown].name})` : ''; return `${st.name} ${ROLES[r].name}${thinks}`; };
  const cast = g.seats.filter((st) => realRole(st));
  const zero = g.seats.some((st) => st.role === 'librarian') && !g.seats.some((st) => ROLES[realRole(st)]?.team === 'outsider') ? ownerOf('librarian') : null;
  log({ kind: 'cast', evil: cast.filter((st) => st.evil).map(line), good: cast.filter((st) => !st.evil).map(line), bluffs: g.bluffs.filter(Boolean).map((r) => ROLES[r].name), zero, phase: 0 });
}
const phaseTitle = (p) => (p === 0 ? 'Setup' : phaseName(p));
const isNight = (p) => p % 2 === 1;
// The three characters whose setup tokens are what they learn on the first night.
const named = (t) => t.char || t.name;
// Setup tokens that are really what someone learns on the first night: written under Night 1.
const LEARNS = { washerwoman: ['Townsfolk', 'Wrong'], librarian: ['Outsider', 'Wrong'], investigator: ['Minion', 'Wrong'], grandmother: ['Grandchild'], eviltwin: ['Twin'] };
function learnedLine(role, [first, second]) {
  if (role === 'grandmother') return `${first.by} learned: ${named(first)} is the grandchild`;
  if (role === 'eviltwin') return `${first.by} and ${named(first)} learned each other as twins`;
  return `${first.by} learned: ${named(first)}${second ? ` or ${named(second)}` : ''} is the ${first.char}`;
}
// A card shown, as a sentence. Most go to the character whose step it is; some go to someone else.
const SHOWN_TO = { exorcist: 'The Demon', barber: 'The Demon', harlot: "The Harlot's choice", eviltwin: 'The good twin',
  imp: 'The new Imp', fanggu: 'The new Fang Gu', pithag: 'The changed player', minioninfo: 'The Minions', demoninfo: 'The Demon' };
const SHOWN_SAYS = {
  exorcist: () => 'The Demon was shown that the Exorcist chose them',
  barber: () => 'The Demon was shown the Barber: they may swap two characters tonight',
  harlot: () => "The Harlot's choice was shown the Harlot",
  eviltwin: () => 'The good twin was shown the Evil Twin',
};
function shownLine(e) {
  if (SHOWN_SAYS[e.role]) return SHOWN_SAYS[e.role](e);
  const chars = e.chars.join(', '), to = SHOWN_TO[e.role] ?? e.by, were = e.role === 'minioninfo' ? 'were' : 'was';
  const from = SHOWN_TO[e.role] && ROLES[e.role] && !e.chars.includes(ROLES[e.role].name) ? ` (${ROLES[e.role].name})` : '';
  if (e.words === 'You are') return `${to} ${were} shown "You are the ${chars || '…'}"${from}`;
  const what = e.chars.length ? `${e.words ? `"${e.words}": ` : 'the '}${chars}` : `"${e.words}"`;
  return `${to} ${were} shown ${what}${from}`;
}
// A placed reminder as a sentence, character by character. null: a token that only keeps count
// or marks what the board already shows, so the chronicle leaves it out. Any reminder not listed
// reads "X chose Y: label".
const SENTENCES = {
  'fortuneteller|Red Herring': (by, t) => `${t} is the red herring`,
  'undertaker|Died Today': null,
  'monk|Safe': (by, t) => `${by} protected ${t}`,
  'slayer|No Ability': (by) => `${by} has used their ability`,
  'virgin|No Ability': (by) => `${by} has lost their ability`,
  'butler|Master': (by, t) => `${by} chose ${t} as master`,
  'drunk|Is The Drunk': null,
  'scarletwoman|Is The Demon': (by) => `${by} became the Demon`,
  'thief|Negative Vote': (by, t) => `${by} made ${t}'s vote count against`,
  'bureaucrat|3 Votes': (by, t) => `${by} made ${t}'s vote count three times`,
  'grandmother|Dead': (by, t) => `${by}'s ability killed ${t}`,
  'innkeeper|Safe': (by, t) => `${by} protected ${t}`,
  'exorcist|Chosen': (by, t) => `${by} chose ${t}`,
  'courtier|Drunk 1': (by, t) => `${by} made ${t} drunk for three days and nights`,
  'courtier|Drunk 2': null, 'courtier|Drunk 3': null, 'courtier|No Ability': null,
  'professor|Alive': (by, t) => `${by} resurrected ${t}`,
  'professor|No Ability': null,
  'minstrel|Everyone Is Drunk': () => 'A Minion was executed: everyone is drunk until dusk tomorrow (Minstrel)',
  'tealady|Cannot Die': (by, t) => `${t} cannot die (Tea Lady)`,
  'fool|No Ability': (by) => `${by} has used their ability`,
  'lunatic|Chosen': (by, t) => `${by} attacked ${t}`,
  'godfather|Died Today': (by, t) => `${t}, an Outsider, died today: the Godfather kills tonight`,
  'godfather|Dead': (by, t) => `${by} killed ${t}`,
  'devilsadvocate|Survives Execution': (by, t) => `${by} protected ${t} from execution`,
  'assassin|Dead': (by, t) => `${by} killed ${t}`,
  'assassin|No Ability': null,
  'shabaloth|Alive': (by, t) => `${by} brought ${t} back to life`,
  'po|3 Attacks': (by) => `${by} chose no one: three attacks next time`,
  'zombuul|Died Today': (by, t) => `${t} died today: the Zombuul does not kill tonight`,
  'judge|No Ability': (by) => `${by} has used their ability`,
  'apprentice|Is The Apprentice': null,
  'bishop|Nominate Good': (by, t) => `${t} was nominated (a good player)`,
  'bishop|Nominate Evil': (by, t) => `${t} was nominated (an evil player)`,
  'mathematician|Abnormal': (by, t) => `${t}'s ability worked abnormally (Mathematician)`,
  'flowergirl|Demon Voted': () => 'The Demon voted today (Flowergirl)',
  'flowergirl|Demon Not Voted': () => 'The Demon did not vote today (Flowergirl)',
  'towncrier|Minion Nominated': () => 'A Minion nominated today (Town Crier)',
  'towncrier|Minions Not Nominated': () => 'No Minion nominated today (Town Crier)',
  'seamstress|No Ability': (by) => `${by} has used their ability`,
  'philosopher|Is The Philosopher': null,
  'artist|No Ability': (by) => `${by} has used their ability`,
  'juggler|Correct': (by, t) => `${by} guessed ${t} correctly`,
  'sweetheart|Drunk': (by, t) => `The Sweetheart's death made ${t} drunk`,
  'barber|Haircuts Tonight': () => 'The Barber died: the Demon may swap two characters tonight',
  'vigormortis|Has Ability': (by, t) => `${t} keeps their ability after the Vigormortis killed them`,
  'fanggu|Once': (by, t) => `${by} jumped into ${t}`,
  'barista|Sober & Healthy': (by, t) => `${by} made ${t} sober and healthy`,
  'barista|Acts Twice': (by, t) => `${by} made ${t} use their ability twice`,
  'barista|?': null,
  'bonecollector|No Ability': (by) => `${by} has used their ability`,
  'bonecollector|Has Ability': (by, t) => `${by} gave ${t} their ability back`,
};
function placeLine(e) {
  const t = named(e), by = e.by, key = `${e.role}|${e.label}`;
  if (key in SENTENCES) return SENTENCES[key] && SENTENCES[key](by, t);
  const demon = ROLES[e.role]?.team === 'demon';
  switch (e.label) {
    case 'Poisoned': return `${by} poisoned ${t}`;
    case 'Dead': return demon ? `${by} attacked ${t}` : `${by}'s ability killed ${t}`;
    case 'Safe': return `${by} protected ${t}`;
    case 'Drunk': return `${by} made ${t} drunk`;
    case 'Mad': return `${by} made ${t} mad`;
    case 'Cursed': return `${by} cursed ${t}`;
    case 'No Ability': return `${by} has used their ability`;
    default: return `${by} chose ${t}: ${e.label}`;
  }
}
// The lines of every phase, as [{ phase, lines: [{ text, kind, src }] }]. `current` is the phase the
// game is in: its deaths are listed but "no one died" waits until it is over.
function composeChronicle(entries, current, ended = false) {
  const state = new Map(); // `${role}|${label}` -> [placement entries]
  const keyOf = (e) => `${e.role}|${e.label}`;
  const phases = [...new Set([0, ...entries.map((e) => e.phase), current])].sort((a, b) => a - b);
  const learnedFrom = new Map(); // role -> { label: placement } as of the first night
  const out = [];
  for (const p of phases) {
    const here = entries.map((e, k) => ({ ...e, k })).filter((e) => e.phase === p);
    const before = new Map([...state].map(([key, list]) => [key, list.map((x) => x.seat)]));
    for (const e of here) {
      if (e.kind === 'place') state.set(keyOf(e), [...(state.get(keyOf(e)) ?? []), e]);
      if (e.kind === 'off') { const list = state.get(keyOf(e)) ?? []; const at = list.findIndex((x) => x.seat === e.seat); if (at >= 0) list.splice(at, 1); }
    }
    const lines = [];
    const order = isNight(p) ? NIGHT[p === 1 ? 'first' : 'other'] : [];
    const rank = (role) => { const i = order.indexOf(role); return i < 0 ? 999 : i; };
    // Setup: the cast and the bluffs (the latest choice, wherever it was made).
    if (p === 0) {
      const cast = entries.find((e) => e.kind === 'cast');
      const bluffs = [...entries].reverse().find((e) => e.kind === 'bluffs')?.list ?? cast?.bluffs ?? [];
      if (cast) {
        if (cast.evil.length) lines.push({ text: `Evil: ${cast.evil.join(', ')}`, kind: 'cast' });
        if (cast.good.length) lines.push({ text: `Good: ${cast.good.join(', ')}`, kind: 'cast' });
      }
      if (bluffs.length) lines.push({ text: `Bluffs: ${bluffs.join(', ')}`, kind: 'cast' });
    }
    // Tokens that ended the phase somewhere new, in night order.
    const placed = [];
    for (const [key, list] of state) {
      const had = before.get(key) ?? [];
      for (const e of list) if (!had.includes(e.seat) && !LEARNS[e.role]?.includes(e.label)) placed.push(e);
    }
    // What the first night's setup tokens tell (the Washerwoman, Grandmother and the like): on the
    // first night, from where the tokens are as it ends.
    if (p === 1) {
      for (const role of Object.keys(LEARNS)) {
        const found = LEARNS[role].map((label) => state.get(`${role}|${label}`)?.[0]);
        if (found[0]) learnedFrom.set(role, found);
      }
    }
    const roleLines = [];
    if (p === 1) {
      for (const [role, found] of learnedFrom) roleLines.push({ role, text: learnedLine(role, found), kind: 'learned' });
      const zero = entries.find((e) => e.kind === 'cast')?.zero;
      if (zero && !learnedFrom.has('librarian')) roleLines.push({ role: 'librarian', text: `${zero} learned: zero Outsiders`, kind: 'learned' });
    }
    for (const e of placed) { const text = placeLine(e); if (text) roleLines.push({ role: e.role, text, kind: 'place', src: e.k }); }
    // Cards shown: one line per step and message, the last one shown (showing a card again, or
    // correcting it, is not news). A card shown for a token-learned line says the same thing as
    // that line, so only the line is written.
    const shown = new Map();
    for (const e of here) if (e.kind === 'shown' && !(p === 1 && learnedFrom.has(e.role))) {
      const key = `${e.role}|${e.words}`, was = shown.get(key);
      shown.set(key, { e, src: [...(was?.src ?? []), e.k] });
    }
    for (const { e, src } of shown.values()) roleLines.push({ role: e.role, text: shownLine(e), kind: 'shown', src: src.join(',') });
    for (const e of here) {
      if (e.kind === 'learned') roleLines.push({ role: e.role, text: `${e.by} learned ${e.text}`, kind: 'learned', src: e.k });
    }
    if (p !== 0) roleLines.sort((a, b) => rank(a.role) - rank(b.role));
    lines.push(...roleLines);
    // Deaths and revivals, as each player ended the phase: marking someone dead and then alive
    // again in the same phase cancels out.
    const fate = new Map(), all = new Map();
    for (const e of here) {
      if (!['death', 'exec', 'alive'].includes(e.kind)) continue;
      all.set(e.seat, [...(all.get(e.seat) ?? []), e.k]);
      const was = fate.get(e.seat);
      if (e.kind === 'alive' && was && was.kind !== 'alive') fate.delete(e.seat);
      else if (e.kind !== 'alive' && was?.kind === 'alive') fate.delete(e.seat);
      else fate.set(e.seat, e);
    }
    const fates = [...fate.values()].sort((a, b) => a.k - b.k);
    // Ghost votes, alignment and character changes: only where each player ended the phase, so
    // trying things out and changing your mind leaves no trace.
    const net = new Map();
    for (const e of here) if (['ghost', 'align', 'role'].includes(e.kind)) {
      const key = `${e.kind}|${e.seat}`, was = net.get(key);
      net.set(key, { first: was?.first ?? e, last: e, src: [...(was?.src ?? []), e.k] });
    }
    const toggled = [...net.values()].filter(({ first, last }) => first.from !== last.to).map(({ first, last, src }) => ({
      k: last.k, src: src.join(','), kind: last.kind === 'ghost' ? 'vote' : 'change',
      text: last.kind === 'ghost' ? `${named(last)} ${last.to ? 'has their ghost vote back' : 'used their ghost vote'}`
        : last.kind === 'align' ? `${named(last)} is now ${last.to ? 'evil' : 'good'}`
          : `${first.from ? `The ${ROLES[first.from].name}` : last.name} is now ${last.to ? `the ${ROLES[last.to].name}` : 'without a character'}`,
    }));
    // Everything else, in the order it happened.
    const misc = [
      ...here.filter((e) => ['note', 'change', 'vote'].includes(e.kind)).map((e) => ({ k: e.k, text: e.text, kind: e.kind, src: e.k })),
      ...toggled,
      ...fates.filter((e) => e.kind === 'alive' || (e.kind === 'death' && !isNight(p) && p)).map((e) => ({
        k: e.k, src: all.get(e.seat).join(','), kind: e.kind === 'alive' ? 'change' : 'death',
        text: e.kind === 'alive' ? `${named(e)} came back to life` : `${named(e)} died (not executed)`,
      })),
    ].sort((a, b) => a.k - b.k);
    for (const { text, kind, src } of misc) lines.push({ text, kind, src });
    // The phase's deaths, summed up at its end.
    const over = p < current || ended;
    if (isNight(p)) {
      const died = fates.filter((e) => e.kind === 'death').map(named);
      if (died.length) lines.push({ text: `Died tonight: ${died.join(', ')}`, kind: 'death' });
      else if (over) lines.push({ text: 'No one died tonight', kind: 'death' });
    } else if (p) {
      const exec = fates.filter((e) => e.kind === 'exec').map(named);
      if (exec.length) lines.push({ text: `Executed: ${exec.join(', ')}`, kind: 'exec' });
      else if (over) lines.push({ text: 'No execution', kind: 'exec' });
    }
    // The result closes the record.
    for (const e of here) if (e.kind === 'end') lines.push({ text: e.text, kind: 'end', src: e.k });
    if (lines.length || p === current) out.push({ phase: p, lines });
  }
  return out;
}
// The chronicle as plain text, for copying.
const chronicleText = (entries, current, ended) => composeChronicle(entries, current, ended)
  .filter(({ lines }) => lines.length).map(({ phase, lines }) => `${phaseTitle(phase)}:\n${lines.map((l) => `- ${l.text}`).join('\n')}`).join('\n\n');
const chronicleList = (entries, current, ended, removable) => composeChronicle(entries, current, ended).map(({ phase, lines }) =>
  `<h3 class="bio-phase">${phaseTitle(phase)}</h3>${lines.length ? `<ul class="bio">${lines.map((l) => `<li class="k-${l.kind}"><span>${esc(l.text)}</span>${removable && l.src !== undefined
    ? `<button type="button" class="x" data-unlog="${l.src}" aria-label="Delete this line" title="Delete">${icon('close', 11)}</button>` : ''}</li>`).join('')}</ul>` : '<p class="bio-empty">Nothing yet.</p>'}`).join('');
function bioView(g) {
  return `<div class="bio-tools"><input class="field nofocus" data-bionote placeholder="Add a note, then Enter" aria-label="Add a note" autocomplete="off">
    <button type="button" class="icon-btn ink" data-a="copybio" aria-label="Copy as text" title="Copy as text">${icon(S.ui.copied ? 'check' : 'copy', 18)}</button></div>
    ${chronicleList(g.log ?? [], g.phase, false, true)}`;
}

// Undo keeps the state before each action; Redo keeps what Undo took back, until a new action.
const fullState = (g) => JSON.stringify({ seats: g.seats, bluffs: g.bluffs, phase: g.phase, phaseStart: g.phaseStart, startedAt: g.startedAt ?? null, log: g.log ?? [] });
function snapshot() {
  const g = S.game;
  g.redo = [];
  g.undo.push(JSON.stringify({ seats: g.seats, bluffs: g.bluffs, phase: g.phase, phaseStart: g.phaseStart, startedAt: g.startedAt ?? null, logLength: g.log?.length ?? 0 }));
  if (g.undo.length > 200) g.undo.shift();
}
function newGame() {
  const st = S.setup;
  S.game = {
    edition: st.edition, bag: [...st.picked], shows: setupShows(st), bluffs: [], phase: 0, phaseStart: Date.now(), undo: [],
    seats: Array.from({ length: st.count }, (_, i) => ({ name: `Seat ${i + 1}`, role: null, evil: false, dead: false, ghost: true, rems: [] })),
  };
  S.ui = { panel: true };
  location.hash = '#/game';
}

// Seats sit on an ellipse inside the board, as large as the spacing allows.
function ringLayout(n, W, H) {
  const pad = 14, nameH = 18;
  for (let s = 136; s >= 44; s -= 2) {
    const rx = W / 2 - s / 2 - pad, ry = (H - nameH) / 2 - s / 2 - pad;
    if (rx <= 0 || ry <= 0) continue;
    const pts = Array.from({ length: n }, (_, i) => {
      const a = -Math.PI / 2 + (2 * Math.PI * i) / n;
      return { x: W / 2 + rx * Math.cos(a), y: (H - nameH) / 2 + ry * Math.sin(a) + 4 };
    });
    const gap = Math.min(...pts.map((p, i) => Math.hypot(p.x - pts[(i + 1) % n].x, p.y - pts[(i + 1) % n].y)));
    if (gap >= s * 1.14 || s === 44) return { s, pts };
  }
  return { s: 44, pts: [] };
}

// The rings a moved reminder can sit on, around its seat: the first touches the token's edge.
const remRing = (s, rs, k) => s / 2 + rs / 2 + 4 + k * (rs + 4);
// Where a reminder sits by its seat at p. Reminders point toward the centre; under the seat they
// start below its name. One that was dragged keeps its own angle, on one of the rings.
function remPlace(p, r, k, s, rs, W, H) {
  if (r.a !== undefined) { const d = remRing(s, rs, r.k ?? 0); return { x: p.x + Math.cos(r.a) * d, y: p.y + Math.sin(r.a) * d }; }
  const len = Math.hypot(W / 2 - p.x, H / 2 - p.y) || 1, dx = (W / 2 - p.x) / len, dy = (H / 2 - p.y) / len;
  const d = s / 2 + rs / 2 + 14 + Math.max(0, dy) * 22 + k * (rs + 4);
  return { x: p.x + dx * d, y: p.y + dy * d };
}

function boardView() {
  const g = S.game;
  if (!g) { location.hash = '#/'; return ''; }
  // Hidden: every token lies face down and nothing secret is drawn, so the Storyteller can move
  // the board in front of players. Names, deaths and ghost votes stay, as everyone knows them.
  const hidden = !!g.hidden;
  const drawer = S.ui.drawer;
  const acting = !!(S.ui.action && (drawer === 'first' || drawer === 'other'));
  const W = innerWidth - (drawer ? 260 : 44) - (acting ? 340 : 0), H = innerHeight;
  const { s, pts } = ringLayout(g.seats.length, W, H);
  const rs = Math.round(Math.max(28, s * REMINDER_SIZES[S.reminderSize]));
  const focusSeats = S.ui.focus ? g.seats.flatMap((st, i) => (st.role === S.ui.focus ? [i] : [])) : [];
  const seats = g.seats.map((st, i) => {
    const p = st.pos ? { x: st.pos.fx * W, y: st.pos.fy * H } : pts[i];
    const rems = hidden ? '' : st.rems.map((r, k) => {
      const at = remPlace(p, r, k, s, rs, W, H);
      // The selected character's own reminders light up with its seat.
      const lit = r.role && r.role === (S.ui.action?.id ?? S.ui.focus);
      return `<span class="rem${lit ? ' lit' : ''}" style="left:${at.x}px;top:${at.y}px" data-rem="${i}:${k}" title="${esc(r.label)}, tap to remove, or drag">${reminderToken(r, rs)}</span>`;
    }).join('');
    const sel = !hidden && (S.ui.menu?.seat === i || focusSeats.includes(i));
    return `${rems}<span class="seat${sel ? ' sel' : ''}${hidden ? ' face-down' : ''}${(S.ui.placing || S.ui.choosing) && !hidden ? ' target' : ''}" style="left:${p.x}px;top:${p.y}px;--s:${s}px" ${hidden ? '' : `data-seat="${i}" role="button"`} aria-label="${esc(st.name)}${hidden ? '' : `, ${st.role ? esc(ROLES[st.role].name) : 'no character'}`}">
      <span class="flipper${hidden || S.ui.revealing ? ' down' : ''}" style="--d:${i * 70}ms"><span class="flip-face"${hidden ? ' aria-hidden="true"' : ''}>${token(st.role, s, { evil: st.evil, dead: st.dead, named: true })}</span>
        <span class="flip-face face-back">${tokenBack(s).replace('class="token"', `class="token${st.dead ? ' dead' : ''}"`)}</span></span>${st.dead && st.ghost ? ghostSkull : ''}
      ${st.shown && !hidden ? `<span class="shown" title="Sees the ${esc(ROLES[st.shown].name)}">${token(st.shown, Math.round(s * 0.4), { named: false })}</span>` : ''}
      ${!hidden && g.phase <= 1 && unprepared(st.role).length ? `<span class="prep-badge" style="${tokenShadow(18)}" title="Setup needed before the first night: ${esc(unprepared(st.role).join(', '))}"></span>` : ''}
      <span class="seat-name">${esc(st.name)}</span></span>`;
  }).join('');
  const phaseIcon = g.phase === 0 ? 'setup' : g.phase % 2 ? 'order' : 'sun';
  return `<div class="board${S.ui.revealing ? ' revealing' : ''}">${boardBackground()}<div class="board-ui">
    <div class="ring" style="width:${W}px" data-w="${W}" data-h="${H}" data-s="${s}" data-rs="${rs}">${seats}</div>
    <button type="button" class="board-block corner tl" data-a="home" aria-label="Home" title="Home">${icon('home')}</button>
    <button type="button" class="board-block corner tl4" data-a="boardsettings" aria-label="Grimoire settings" title="Grimoire settings">${icon('settings')}</button>
    <button type="button" class="board-block corner tl2" data-a="undo" aria-label="Undo" title="Undo" ${g.undo.length ? '' : 'disabled'}>${icon('undo')}</button>
    <button type="button" class="board-block corner tl3" data-a="redo" aria-label="Redo" title="Redo" ${g.redo?.length ? '' : 'disabled'}>${icon('redo')}</button>
    ${countsView(g, (drawer ? 260 : 44) + 12 + 56)}
    <button type="button" class="board-block corner tr${hidden ? ' armed' : ''}" style="right:${(drawer ? 260 : 44) + 12}px" data-a="eyemenu" aria-label="Show a card or hide the grimoire" title="Show a card or hide the grimoire">${icon(hidden ? 'hide' : 'show')}</button>
    <div class="bluffs"><small>Demon's Bluffs</small><button type="button" data-a="bluffs" aria-label="Set bluffs" ${hidden ? 'disabled' : ''}>${[0, 1, 2].map((j) =>
    `<span class="well${!g.bluffs[j] && g.phase === 0 && needsBluffs(g) && g.seats.every((st) => st.role) ? ' wanted' : ''}">${g.bluffs[j] && !hidden ? token(g.bluffs[j], 58, { named: false }) : ''}</span>`).join('')}</button></div>
    <div class="board-block plaque" style="right:${(drawer ? 260 : 44) + 12}px"><button type="button" class="plaque-main" data-a="panel">
      <span class="phase">${icon(phaseIcon, 18)}<b>${phaseName(g.phase)}</b>${g.phase ? `<span class="time" title="Game time">${clock(gameTime(g))}</span>` : ''}${icon(S.ui.panel ? 'chevronDown' : 'chevronUp', 14)}</span>
      ${isDay(g) ? quickReading(g) : ''}</button>${isDay(g) ? quickKey(g) : ''}</div>
    ${railView()}
    ${acting ? actionPanel(g) : (actionShown = null, '')}
    ${S.ui.choosing ? `<div class="place-banner">Tap a player to show their character<button type="button" class="link" data-a="cancelchoose">Cancel</button></div>` : ''}
    ${S.ui.placing ? `<div class="place-banner">Tap a player for <b>${esc(S.ui.placing.label)}</b> <span>(${esc(ROLES[S.ui.placing.role].name)})</span><button type="button" class="link" data-a="cancelplace">Cancel</button></div>` : ''}
  </div></div>`;
}

function railView() {
  const tab = S.ui.drawer;
  const tabs = [['chars', 'Characters'], ['first', 'First night'], ['other', 'Other nights'], ['bio', 'Chronicle']];
  const g = S.game;
  let body = '';
  if (tab === 'chars') {
    const all = S.ui.all;
    const play = inPlay();
    const ids = script(g.edition).roles.filter((id) => all || play.has(id));
    body = [...TEAMS, 'traveller'].map((t) => {
      const list = ids.filter((id) => ROLES[id].team === t);
      return list.length ? `<h3 class="${t}">${TEAM_LABEL[t]}</h3>${list.map((id) => refRow(id, ROLES[id].name, art(id), ROLES[id].ability, seatsOf(id))).join('')}` : '';
    }).join('') || '<p class="muted pad">No characters in play yet.</p>';
  } else if (tab === 'bio') {
    body = bioView(g);
  } else if (tab) {
    body = nightRows(tab).map((id) => (SPECIAL[id] ? refRow(id, SPECIAL[id].name, `assets/night/${id}.webp`, SPECIAL[id][tab], [], 'special')
      : refRow(id, ROLES[id].name, art(id), ROLES[id][tab], seatsOf(id)))).join('');
  }
  return `<div class="rail${tab ? ' open' : ''}">
    <div class="tabs">${tabs.map(([k, label]) => `<button type="button" class="tab${tab === k ? ' on' : ''}" data-tab="${k}">${label}</button>`).join('')}</div>
    ${tab ? `<aside class="drawer${tab === 'bio' ? ' bio-drawer' : ''}">${tab === 'bio' ? '' : `<div class="segment"><button type="button" class="${S.ui.all ? '' : 'on'}" data-a="inplay">In play</button><button type="button" class="${S.ui.all ? 'on' : ''}" data-a="all">All</button></div>`}
      <div class="drawer-body">${body}</div></aside>` : ''}</div>`;
}
const seatsOf = (id) => S.game.seats.flatMap((st, i) => (st.role === id || st.shown === id || (id === 'drunk' && isDrunkSeat(st)) ? [i] : []));
// The steps of tonight's order, as the drawer lists them: in play only, unless All is chosen.
function nightRows(tab) {
  const g = S.game, play = inPlay(), all = S.ui.all;
  return NIGHT[tab].filter((id) => (SPECIAL[id] ? !!SPECIAL[id][tab]
    : ROLES[id][tab] && script(g.edition).roles.includes(id) && (all || play.has(id))));
}
function refRow(id, name, img, text, seats, kind = ROLES[id]?.team ?? '') {
  const reading = S.ui.drawer === 'chars';
  const open = reading ? S.ui.focus === id : S.ui.action?.id === id;
  const done = !reading && (S.game.nightDone ?? []).includes(id);
  return `<button type="button" class="ref ${kind}${open ? ' open' : ''}${done ? ' done' : ''}${seats.length && seats.every((i) => S.game.seats[i].dead) ? ' gone' : ''}" ${reading ? `data-focus="${id}"` : `data-act="${id}"`}>
    <img src="${img}" alt=""><span><b>${esc(name)}${PREPARE[id] && S.ui.drawer === 'first' ? `<i class="prep-star${unprepared(id).length ? ' due' : ''}" title="Needs setup before the first night"></i>` : ''}</b>${seats.length ? `<small>${seats.map((i) => esc(S.game.seats[i].name) + (S.game.seats[i].shown === id ? ' (sees)' : '')).join(', ')}</small>` : ''}</span>
    ${reading && open ? `<p>${fmt(text)}</p>${notesView(id)}${WIKI[id] ? `<span class="wiki-link" role="link" tabindex="0" data-wikiopen="${id}">${icon('book', 13)}More in the wiki</span>` : ''}` : ''}</button>`;
}

// ---------------------------------------------------------------- night actions
// A row in the drawer opens this card: the step's text, the cards it shows and the character's own
// reminder tokens, ready to place. Everything comes from the data: a token is moved when the
// character has one of it and added when it has several, as the physical grimoire works. The
// Storyteller still chooses every target; nothing here resolves an ability.
// What each night step shows, read from its instruction, character by character. An entry is one
// button on the step's card:
//   words: the card's words, if any.
//   from: tokens already known: 'self' (this character), 'demon' (the Demon in play), 'outsiders'
//         (the Outsiders in play), 'bluffs' (the Demon's bluffs).
//   pick: teams to choose tokens from, and count: how many; the card then shows them (after this
//         character's own token with withSelf).
//   seat: show a player's real character; hint names the reminder that marks that player.
// Finger signals and nods are given by hand, so they have no buttons.
//   fromRem: the character of the player marked with this reminder, when they really are of the
//         team picked from; otherwise (a Spy, a Recluse) the token is chosen.
const GOOD = ['townsfolk', 'outsider'], ANY = ['townsfolk', 'outsider', 'minion', 'demon'];
const both = (list) => ({ first: list, other: list });
const SHOWS = {
  minioninfo: { first: [{ label: 'This is the Demon', words: 'This is the Demon' }, { label: 'These are your minions', words: 'These are your minions' }] },
  demoninfo: { first: [{ label: 'These are your minions', words: 'These are your minions' }, { label: 'Not in play: the bluffs', words: 'These characters are not in play', from: 'bluffs' }] },
  // Trouble Brewing
  // These three are shown the character of the player their own reminder marks.
  washerwoman: { first: [{ label: 'A Townsfolk token', fromRem: 'Townsfolk', pick: ['townsfolk'], count: 1 }] },
  librarian: { first: [{ label: 'An Outsider token', fromRem: 'Outsider', pick: ['outsider'], count: 1 }] },
  investigator: { first: [{ label: 'A Minion token', fromRem: 'Minion', pick: ['minion'], count: 1 }] },
  undertaker: { other: [{ label: 'The executed player', seat: true, hint: 'Died Today' }] },
  ravenkeeper: { other: [{ label: 'The chosen player', seat: true }] },
  imp: { other: [{ label: 'You are + Imp (new Imp)', words: 'You are', from: 'self' }] },
  scarletwoman: { other: [{ label: 'You are + the Demon', words: 'You are', from: 'demon' }] },
  // Bad Moon Rising
  grandmother: { first: [{ label: 'The grandchild', seat: true, hint: 'Grandchild' }] },
  godfather: { first: [{ label: 'Outsiders in play', from: 'outsiders' }] },
  exorcist: { other: [{ label: 'Selected you + Exorcist (to the Demon)', words: 'This character selected you', from: 'self' }] },
  lunatic: {
    first: [{ label: 'These are your minions', words: 'These are your minions' },
      { label: 'Not in play + 3 good tokens', words: 'These characters are not in play', pick: GOOD, count: 3 },
      { label: 'You are + Demon (to the Demon)', words: 'You are', from: 'demon' },
      { label: 'This player is + Lunatic (to the Demon)', words: 'This player is', from: 'self' }],
    other: [{ label: 'Lunatic (to the Demon)', from: 'self' }],
  },
  // Sects & Violets
  dreamer: both([{ label: '1 good & 1 evil token', pick: ANY, count: 2 }]),
  snakecharmer: both([{ label: 'You are + Demon (to the Snake Charmer)', words: 'You are', from: 'demon' },
    { label: 'You are + Snake Charmer (to the old Demon)', words: 'You are', from: 'self' }]),
  eviltwin: { first: [{ label: "Good twin's character (to the Evil Twin)", seat: true, hint: 'Twin' }, { label: 'Evil Twin (to the good twin)', from: 'self' }] },
  cerenovus: both([{ label: 'Selected you + Cerenovus + madness', words: 'This character selected you', withSelf: true, pick: ANY, count: 1 }]),
  pithag: { other: [{ label: 'You are + new character', words: 'You are', pick: ANY, count: 1 }] },
  fanggu: { other: [{ label: 'You are + Fang Gu (new Fang Gu)', words: 'You are', from: 'self' }] },
  barber: { other: [{ label: 'Selected you + Barber (to the Demon)', words: 'This character selected you', from: 'self' },
    { label: 'You are + new character', words: 'You are', pick: ANY, count: 1 }] },
  // Travellers
  apprentice: { first: [{ label: 'You are + Townsfolk or Minion', words: 'You are', pick: ['townsfolk', 'minion'], count: 1 }] },
  barista: both([{ label: 'Selected you + Barista', words: 'This character selected you', from: 'self' }]),
  harlot: { other: [{ label: 'Selected you + Harlot', words: 'This character selected you', from: 'self' }, { label: "The chosen player's character", seat: true }] },
};
// A player's real character: the Drunk under its Townsfolk is the Drunk.
const realRole = (st) => (isDrunkSeat(st) ? 'drunk' : st.role);
function showRoles(from, id) {
  const g = S.game, held = g.seats.map(realRole).filter(Boolean);
  if (from === 'self') return [id];
  if (from === 'bluffs') return g.bluffs.filter(Boolean);
  if (from === 'demon') return [...new Set(held.filter((r) => ROLES[r].team === 'demon'))];
  if (from === 'outsiders') return [...new Set(held.filter((r) => ROLES[r].team === 'outsider'))];
  return [];
}
// What the picker offers when choosing anyway: the entry's own choice, or for a 'from' entry the
// team it shows.
const pickSpec = (entry) => (entry.pick ? { teams: entry.pick, count: entry.count }
  : { outsiders: { teams: ['outsider'], count: 4 }, demon: { teams: ['demon'], count: 1 }, bluffs: { teams: GOOD, count: 3 } }[entry.from] ?? { teams: ANY, count: 1 });
// The marked player's character, for an entry that names a reminder, when it is of the right team.
function markedRole(entry, id) {
  const at = placedOf(id, entry.fromRem)[0];
  if (!at) return { placed: false };
  const role = realRole(S.game.seats[at[0]]);
  return { placed: true, seat: at[0], role: role && entry.pick.includes(ROLES[role].team) ? role : null, actual: role };
}
// The card for one entry, once any tokens are chosen; seat entries pass the seat.
function showEntry(entry, id, picked = [], seat) {
  const g = S.game;
  let roles = entry.from ? showRoles(entry.from, id) : [];
  if (entry.pick || picked.length) roles = [...(entry.withSelf ? [id] : []), ...picked];
  if (entry.seat) roles = [realRole(g.seats[seat])].filter(Boolean);
  if (entry.from === 'outsiders' && !roles.length) return { words: 'No Outsiders in play' };
  return { words: entry.words, roles };
}
// How many of each reminder a character has: its own list counts copies; a global reminder is one.
const remindersOf = (id) => [...ROLES[id].reminders, ...ROLES[id].global];
function reminderKinds(id) {
  const counts = new Map();
  for (const label of remindersOf(id)) counts.set(label, (counts.get(label) ?? 0) + 1);
  return [...counts];
}
// Placed during setup, before the first night: the players these characters learn about, the
// Fortune Teller's red herring, the grandchild and the good twin.
const PREPARE = { washerwoman: ['Townsfolk', 'Wrong'], librarian: ['Outsider', 'Wrong'], investigator: ['Minion', 'Wrong'],
  fortuneteller: ['Red Herring'], grandmother: ['Grandchild'], eviltwin: ['Twin'] };
// The setup reminders still to place for one character. With no Outsider in play the Librarian
// learns zero, so needs none.
function unprepared(id) {
  const g = S.game;
  if (!PREPARE[id]) return [];
  if (id === 'librarian' && !g.seats.some((st) => ROLES[realRole(st)]?.team === 'outsider')) return [];
  return PREPARE[id].filter((label) => !placedOf(id, label).length);
}
const preparing = (g) => [...new Set(g.seats.map((st) => st.role).filter((r) => PREPARE[r]))];
const placedOf = (id, label) => S.game.seats.flatMap((st, i) => st.rems.flatMap((r, k) => (r.role === id && r.label === label ? [[i, k]] : [])));
// The main exceptions for a character, as a short list.
const notesView = (id) => (NOTES[id]?.length ? `<span class="notes">${NOTES[id].map((n) => `<span>${esc(n)}</span>`).join('')}</span>` : '');
// Characters told by a finger signal, a nod or a pointed finger: their card can record what they learned.
const HAND_INFO = ['chef', 'empath', 'fortuneteller', 'clockmaker', 'chambermaid', 'mathematician', 'oracle', 'juggler', 'seamstress', 'flowergirl', 'towncrier', 'dreamer', 'sage', 'barista'];
const learnedNow = (id) => [...(S.game.log ?? [])].reverse().find((e) => e.kind === 'learned' && e.role === id && e.phase === S.game.phase)?.text ?? '';
// The card slides in when a step opens, not on every redraw while it stays open.
let actionShown = null;
// The buttons for one entry: numbers and nods as rows of choices, players marked by a reminder
// as one button each, and everything else as one button.
function showButtons(entry, n, id) {
  const g = S.game;
  if (entry.seat) {
    const marked = entry.hint ? g.seats.flatMap((st, i) => (st.rems.some((r) => r.role === id && r.label === entry.hint) ? [i] : [])) : [];
    return `<div class="act-row"><small>${esc(entry.label)}</small>${marked.map((i) => `<button type="button" class="chip" data-actseat="${n}:${i}">${icon('show', 14)}${esc(g.seats[i].name)}</button>`).join('')}
      <button type="button" class="chip" data-actchoose="${n}">${icon('player', 14)}${marked.length ? 'Another player' : 'Choose a player'}</button></div>`;
  }
  // Nothing valid to show: say so instead of offering a button.
  const anyway = `<button type="button" class="link quiet-link" data-actpick="${n}">Choose a token anyway…</button>`;
  const none = (text, extra = '') => `<div class="act-row"><p class="act-none">${icon('info', 16)}<span>${text}</span></p>${extra}${anyway}</div>`;
  const one = { townsfolk: 'Townsfolk', outsider: 'Outsider', minion: 'Minion', demon: 'Demon' };
  if (entry.fromRem && !g.seats.some((st) => entry.pick.includes(ROLES[realRole(st)]?.team))) {
    return none(id === 'librarian' ? 'No Outsider in play: they learn zero (give it by hand).' : `No ${one[entry.pick[0]]} in play.`,
      `<button type="button" class="chip" data-place="${id}|${esc(entry.fromRem)}">${icon('add', 14)}Place ${esc(entry.fromRem)}</button>`);
  }
  if (entry.from && entry.from !== 'self' && !showRoles(entry.from, id).length) {
    return none({ outsiders: 'No Outsider in play.', demon: 'No Demon in play.', bluffs: "No bluffs chosen yet: choose the Demon's bluffs first." }[entry.from],
      entry.from === 'bluffs' ? `<button type="button" class="chip" data-a="bluffs">${icon('character', 14)}Choose the bluffs</button>` : '');
  }
  if (entry.fromRem) {
    const m = markedRole(entry, id);
    if (!m.placed) {
      return `<div class="act-row"><small>${esc(entry.label)}: place the ${esc(entry.fromRem)} reminder first</small>
        <button type="button" class="chip" data-place="${id}|${esc(entry.fromRem)}">${icon('add', 14)}Place ${esc(entry.fromRem)}</button>
        <button type="button" class="link quiet-link" data-actpick="${n}">Choose a token anyway…</button></div>`;
    }
    if (m.role) {
      return `<div class="act-row"><button type="button" class="btn small marked" data-actshow="${n}">${token(m.role, 26, { named: false })}Show ${esc(ROLES[m.role].name)} <small>(${esc(g.seats[m.seat].name)})</small></button>
        <button type="button" class="link quiet-link" data-actpick="${n}">Other…</button></div>`;
    }
    return `<div class="act-row"><small>${esc(g.seats[m.seat].name)} is the ${esc(ROLES[m.actual]?.name ?? 'empty seat')}: choose what they are shown as</small>
      <button type="button" class="btn small" data-actpick="${n}">${icon('character', 16)}${esc(entry.label)}…</button></div>`;
  }
  return `<button type="button" class="btn small" data-actshow="${n}">${icon(entry.pick ? 'character' : 'show', 16)}${esc(entry.label)}${entry.pick ? '…' : ''}</button>`;
}
function actionPanel(g) {
  const a = S.ui.action, tab = S.ui.drawer;
  if (!a || !tab) { actionShown = null; return ''; }
  const enter = actionShown !== a.id;
  actionShown = a.id;
  const id = a.id, special = SPECIAL[id], night = tab !== 'chars';
  const text = special ? special[tab] ?? '' : night ? ROLES[id][tab] : ROLES[id].ability;
  const seats = special ? [] : seatsOf(id);
  const img = special ? `assets/night/${id}.webp` : art(id, seats.length ? g.seats[seats[0]].evil : isEvil(id));
  const entries = night ? SHOWS[id]?.[tab] ?? [] : [];
  // A Lunatic acts as the Demon they believe they are, so that Demon's ability is at hand.
  const seen = id === 'lunatic' ? g.seats[seats[0]]?.shown : null;
  const believes = seen ? `<p class="believes"><b>Thinks they are the ${esc(ROLES[seen].name)}:</b> ${fmt(ROLES[seen].ability)}</p>` : '';
  const kinds = special ? [] : reminderKinds(id);
  const placing = S.ui.placing;
  const reminders = kinds.map(([label, count]) => {
    const placed = placedOf(id, label), armed = placing?.role === id && placing.label === label;
    return `<div class="act-rem${armed ? ' armed' : ''}">
      <button type="button" class="act-token" data-place="${id}|${esc(label)}" ${g.hidden ? 'disabled' : ''} aria-label="Place ${esc(label)}" title="${count > 1 ? `Place ${esc(label)} (up to ${count})` : `Place ${esc(label)}`}">${reminderToken({ role: id, label }, 52)}</button>
      <span>${placed.length ? placed.map(([i, k]) => `<button type="button" class="placed" data-unplace="${i}:${k}" title="Take it off">${esc(g.seats[i].name)} ${icon('close', 12)}</button>`).join('') : '<small>Not placed</small>'}</span></div>`;
  }).join('');
  const list = night ? nightRows(tab) : [];
  return `<section class="action-card${enter ? ' enter' : ''}" aria-label="${esc(special ? special.name : ROLES[id].name)}">
    <header><img src="${img}" alt=""><div><b>${esc(special ? special.name : ROLES[id].name)}</b>${seats.length ? `<small>${seats.map((i) => esc(g.seats[i].name)).join(', ')}</small>` : ''}</div>
      <button type="button" class="icon-btn" data-a="closeaction" aria-label="Close">${icon('close', 20)}</button></header>
    ${special ? '' : `<div class="act-ability"><h4>Ability</h4><p>${fmt(ROLES[id].ability)}</p>${believes}${WIKI[id] ? `<button type="button" class="wiki-link" data-wikiopen="${id}">${icon('book', 13)}More in the wiki</button>` : ''}</div>`}
    ${special || !NOTES[id] ? '' : `<div class="act-ability"><h4>Keep in mind</h4>${notesView(id)}</div>`}
    ${special ? `<div class="act-tonight"><h4>${tab === 'first' ? 'First night' : 'Tonight'}</h4><p class="act-text">${fmt(text)}</p></div>` : ''}
    ${entries.length ? `<div class="act-group"><h4>Show</h4>${entries.map((entry, n) => showButtons(entry, n, id)).join('')}</div>` : ''}
    ${HAND_INFO.includes(id) ? `<div class="act-group"><h4>What they learned <small>Optional, for the chronicle</small></h4>
      <input class="field nofocus learned" data-learned="${id}" value="${esc(learnedNow(id))}" placeholder="For example: 1, yes, Seat 3" aria-label="What they learned" autocomplete="off"></div>` : ''}
    ${kinds.length ? `<div class="act-group"><h4>Reminders <small>${g.hidden ? 'Show the grimoire to place them' : 'Tap one, then a player'}</small></h4>${reminders}</div>` : ''}
    ${id === 'dawn' && night && g.phase % 2 ? `<button type="button" class="btn primary wide" data-a="dawnday">${icon('sun', 18)}Start ${phaseName(g.phase + 1)}</button>`
    : night && list.includes(id) ? `<button type="button" class="btn primary wide" data-a="actnext">${icon('check', 18)}${list.indexOf(id) < list.length - 1 ? 'Done · next' : 'Done'}</button>` : ''}
  </section>`;
}

// ---------------------------------------------------------------- the draw, on velvet
// The open bag, ported from the original's bagPile.ts. Coordinates run from the centre of the
// bag's mouth in a 320 square; speeds are per 60 Hz frame. Discs may overlap a little so they pile
// up and the one on top slides off; velvet grips, so the heap settles and then sleeps.
const MOUTH = 0.39, REF = 320, ALLOW = 0.37, ALLOW_DRAG = 0.2, SLIDE = 0.05, DAMP = 0.88, GRIP = 0.12, BOWL = 0.0014, TUCK = 0.51;
const bagTokenSize = (radius, count) => radius * Math.min(0.64, Math.sqrt(5 / (count + 1)));
const pairKey = (a, b) => Math.min(a.at, b.at) * 1000 + Math.max(a.at, b.at);
const restack = (pile) => pile.discs.sort((a, b) => a.z - b.z).forEach((d, i) => { d.z = i; });
const topZ = (pile) => pile.discs.reduce((m, d) => Math.max(m, d.z), 0);
const above = (pile, d, under) => { if (d.z < under.z) { d.z = under.z + 0.5; restack(pile); } };
const wakePile = (pile) => { pile.asleep = false; pile.quiet = 0; };
// The tokens still in the bag, tipped in around the middle and left to slump to rest.
function openPile(places) {
  const radius = REF * MOUTH, token = bagTokenSize(radius, places.length);
  const spread = Math.min(radius - token * 0.6, token * 0.45 * Math.sqrt(places.length));
  const pile = { radius, token, contacts: new Set(), drag: null, finger: null, quiet: 0, asleep: false, slump: 260, loose: true,
    discs: places.map((at, z) => {
      const r = places.length === 1 ? 0 : Math.sqrt(Math.random()) * spread, a = Math.random() * Math.PI * 2;
      return { at, x: r * Math.cos(a), y: r * Math.sin(a), vx: 0, vy: 0, turn: (Math.random() - 0.5) * 140, spin: 0, z, hop: 0, fx: 0, fy: 0, press: [] };
    }) };
  for (let i = 0; i < 900 && (pile.slump > 0 || !pile.asleep); i++) stepPile(pile);
  pile.slump = 0; pile.loose = false;
  return pile;
}
function bound(pile, d) {
  const limit = pile.radius - pile.token * TUCK, r = Math.hypot(d.x, d.y);
  if (r <= limit) return;
  const nx = d.x / r, ny = d.y / r;
  const beyond = d.hop > 1 ? Math.max(0, Math.hypot(d.x - d.vx, d.y - d.vy) - limit) : 0;
  const reach = Math.min(r, limit + beyond * 0.62);
  d.x = nx * reach; d.y = ny * reach;
  const out = d.vx * nx + d.vy * ny;
  if (out > 0) { d.vx -= 1.4 * out * nx; d.vy -= 1.4 * out * ny; }
}
function stepPile(pile) {
  if (pile.asleep) return 0;
  const D = pile.token, discs = pile.discs, now = new Set();
  for (const d of discs) { d.fx = 0; d.fy = 0; d.press = []; }
  for (let i = 0; i < discs.length; i++) for (let j = i + 1; j < discs.length; j++) {
    const a = discs[i], b = discs[j];
    const dx = b.x - a.x, dy = b.y - a.y, d2 = dx * dx + dy * dy, key = pairKey(a, b), was = pile.contacts.has(key);
    if (d2 >= D * D * (was ? 1.08 : 1)) continue;
    now.add(key);
    const d = Math.sqrt(d2), nx = d ? dx / d : 1, ny = d ? dy / d : 0;
    const wa = a === pile.drag ? 0 : b === pile.drag ? 1 : 0.5, wb = a === pile.drag ? 1 : b === pile.drag ? 0 : 0.5;
    if (!was) {
      if (a === pile.drag) above(pile, a, b); else if (b === pile.drag) above(pile, b, a);
      else if (a.hop && !b.hop) above(pile, a, b); else if (b.hop && !a.hop) above(pile, b, a);
    }
    const minD = D * (1 - (wa === 0 || wb === 0 ? ALLOW_DRAG : ALLOW));
    if (d < minD + 1.5) { a.press.push(nx, ny); b.press.push(-nx, -ny); }
    if (d < minD) {
      const pen = (minD - d) * 0.55;
      a.x -= nx * pen * wa; a.y -= ny * pen * wa; b.x += nx * pen * wb; b.y += ny * pen * wb;
      const vn = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
      if (vn < 0) {
        const kick = -vn * 0.9;
        a.vx -= nx * kick * wa; a.vy -= ny * kick * wa; b.vx += nx * kick * wb; b.vy += ny * kick * wb;
        const across = (b.vx - a.vx) * -ny + (b.vy - a.vy) * nx;
        a.spin += across * 0.35 * wa; b.spin -= across * 0.35 * wb;
      }
    }
    const o = Math.max(0, 1 - d / D), up = a.z > b.z ? a : b, sign = up === b ? 1 : -1;
    if (up !== pile.drag) { up.fx += nx * sign * SLIDE * o; up.fy += ny * sign * SLIDE * o; }
  }
  pile.contacts = now;
  if (pile.slump > 0) pile.slump--;
  const f = pile.finger;
  let energy = 0;
  for (const d of discs) {
    if (d === pile.drag) continue;
    // A finger in the heap pushes discs aside and drags the nearest along.
    if (f && !pile.drag) {
      const dx = d.x - f.x, dy = d.y - f.y, r = Math.hypot(dx, dy) || 0.01, reach = D * 0.75;
      if (r < reach) {
        const k = (reach - r) / reach;
        d.vx += (dx / r) * k * 1.4 + f.vx * k * 0.35; d.vy += (dy / r) * k * 1.4 + f.vy * k * 0.35;
        d.spin += ((f.vx * dy - f.vy * dx) / reach) * 0.4 * k;
      }
    }
    if (pile.slump > 0) { d.fx -= d.x * BOWL; d.fy -= d.y * BOWL; }
    for (let k = 0; k < d.press.length; k += 2) {
      const into = d.fx * d.press[k] + d.fy * d.press[k + 1];
      if (into > 0) { d.fx -= into * d.press[k]; d.fy -= into * d.press[k + 1]; }
    }
    d.vx += d.fx; d.vy += d.fy;
    const speed = Math.hypot(d.vx, d.vy), mu = d.hop || pile.loose ? GRIP * 0.2 : GRIP;
    const keep = speed > mu ? (speed - mu) / speed : 0;
    d.vx *= keep * DAMP; d.vy *= keep * DAMP;
    d.spin = Math.abs(d.spin) < 0.08 ? 0 : d.spin * 0.88;
    d.x += d.vx; d.y += d.vy; d.turn += d.spin;
    bound(pile, d);
    if (d.hop) d.hop--;
    energy = Math.max(energy, Math.hypot(d.vx, d.vy) + Math.abs(d.spin) * 0.05 + (d.hop ? 1 : 0));
  }
  if (pile.drag || f || pile.slump > 0 || energy > 0.05) pile.quiet = 0;
  else if (++pile.quiet > 12) { for (const d of discs) { d.vx = 0; d.vy = 0; d.spin = 0; } pile.asleep = true; return 0; }
  return energy;
}
const liftDisc = (pile, d, hop = 0) => { d.z = topZ(pile) + 1; d.hop = Math.max(d.hop, hop); restack(pile); wakePile(pile); };
const letGo = (pile) => { pile.finger = null; if (pile.drag) { pile.drag.hop = 6; pile.drag = null; } wakePile(pile); };
function dragTo(pile, x, y) {
  const d = pile.drag;
  if (!d) return;
  const reach = pile.radius * 1.12, k = reach / Math.max(reach, Math.hypot(x, y));
  d.vx = (x * k - d.x) * 0.72; d.vy = (y * k - d.y) * 0.72;
  d.x += d.vx; d.y += d.vy;
}
// The bag moved: every disc keeps some of its old speed, so relative to the bag it lurches the other way.
function joltPile(pile, fx, fy) {
  wakePile(pile);
  for (const d of pile.discs) {
    if (d === pile.drag) continue;
    const k = 0.75 + Math.random() * 0.5;
    d.vx += fx * k; d.vy += fy * k; d.spin += (Math.random() - 0.5) * 6; d.hop = Math.max(d.hop, 4);
  }
}
// Shaking the bag throws every token round the middle.
function mixPile(pile) {
  wakePile(pile);
  const dir = Math.random() < 0.5 ? -1 : 1;
  for (const d of pile.discs) {
    const angle = Math.atan2(d.y, d.x) + dir * (1.3 + Math.random() * 1.3), speed = pile.radius * (0.09 + 0.14 * Math.random());
    d.vx = Math.cos(angle) * speed; d.vy = Math.sin(angle) * speed;
    d.spin = dir * (Math.random() * 18 + 5); d.hop = 6 + Math.floor(Math.random() * 12);
  }
}
// How each disc lies: resting with one edge on a neighbour, that edge rises.
function posePile(pile) {
  const D = pile.token, discs = [...pile.discs].sort((a, b) => a.z - b.z);
  const acc = discs.map(() => ({ level: 0, tx: 0, ty: 0, cover: 0, most: 0 }));
  for (let i = 0; i < discs.length; i++) for (let j = 0; j < i; j++) {
    const d = discs[i], u = discs[j], r = Math.hypot(d.x - u.x, d.y - u.y);
    if (r >= D * 0.97) continue;
    const o = 1 - r / D;
    if (o < 0.04) continue;
    acc[i].level = Math.max(acc[i].level, acc[j].level + 1);
    acc[i].tx += ((u.x - d.x) / (r || 1)) * o; acc[i].ty += ((u.y - d.y) / (r || 1)) * o;
    acc[i].most = Math.max(acc[i].most, o); acc[j].cover += o;
  }
  return new Map(discs.map((d, i) => {
    const { level, tx, ty, cover, most } = acc[i], m = Math.hypot(tx, ty);
    const tilt = m > 0.001 ? Math.min(14, 5 + 11 * (1 - most)) * Math.min(1, m * 4) : 0;
    return [d.at, { level, cover, tilt, toward: m ? [tx / m, ty / m] : [0, 0] }];
  }));
}

// The velvet bag from the original: both drawings share a 1000 square, the opening at (500, 490), radius 350.
const BAG_TINT = { village: 'none', woodland: 'hue-rotate(184deg) saturate(.62) brightness(1.35)', belfry: 'hue-rotate(230deg) saturate(.5) brightness(1.4)' };
const tokenBack = (size) => `<span class="token" style="--s:${size}px;${tokenShadow(size)}"><span class="face"><img class="bg" src="assets/tokens/character_back.webp" alt=""></span></span>`;
// The pile lives with the draw, so the tokens stay where they were between turns and re-renders.
function pileFor(free) {
  const d = S.game.draw, sig = free.join(',');
  if (d.pile?.sig !== sig) {
    if (d.pile && free.every((at) => d.pile.discs.some((x) => x.at === at))) d.pile.discs = d.pile.discs.filter((x) => free.includes(x.at));
    else d.pile = openPile(free);
    d.pile.sig = sig;
    wakePile(d.pile);
  }
  return d.pile;
}
// `mode`: 'live' (tokens can be moved and taken), 'still' (the bag before or after a turn), 'leaving' (fading as a token rises).
function bagView(room, free, mode) {
  const k = (room * MOUTH) / 350, scale = room / REF;
  const pile = free.length ? pileFor(free) : null;
  const D = pile ? Math.round(pile.token * scale) : 0;
  const inset = room / 2 - REF * MOUTH * scale;
  const discs = pile ? pile.discs.map((d) => `<button type="button" class="draw-disc" data-disc="${d.at}" style="width:${D}px;height:${D}px" ${mode === 'live' ? '' : 'tabindex="-1"'}
    aria-label="Take face-down token ${d.at + 1}"><div>${tokenBack(D)}</div><span class="shade"></span></button>`).join('') : '';
  return `<div class="bag ${mode}" style="width:${room}px;height:${room}px" data-room="${room}"><div class="bag-cloth" style="left:${room / 2 - 500 * k}px;top:${room / 2 - 490 * k}px;width:${1000 * k}px;height:${1000 * k}px">
    <img src="assets/velvet/bag.webp" alt="" style="filter:${BAG_TINT[S.theme]}"><img src="assets/velvet/drawstring.webp" alt=""></div>
    <div class="mouth" style="inset:${inset}px">${discs}</div></div>`;
}

// Bring a rendered bag to life: paint the pile, run it while it moves, and follow the pointer.
// A tap on a token takes it; a drag moves it among the others, and dragged out over the rim and
// let go it is taken; a drag from an empty spot stirs the heap.
let liveBag = null;
function mountBag() {
  liveBag?.stop();
  liveBag = null;
  const el = app.querySelector('.bag');
  const pile = S.game?.draw?.pile;
  if (!el || !pile) return;
  const room = +el.dataset.room, scale = room / REF, R = REF * MOUTH, D = pile.token * scale;
  const mouth = el.querySelector('.mouth');
  const buttons = new Map([...el.querySelectorAll('.draw-disc')].map((b) => [+b.dataset.disc, b]));
  const live = el.classList.contains('live');
  const hint = app.querySelector('.draw-hint');
  let frame = 0, press = null;
  const paint = () => {
    const poses = posePile(pile);
    for (const d of pile.discs) {
      const b = buttons.get(d.at), pose = poses.get(d.at);
      if (!b || !pose) continue;
      const held = press?.target === d, [x, y] = pose.toward;
      const height = 1 + Math.min(pose.level, 3) * 0.012 + d.hop * 0.006;
      const tilt = held ? 'rotateX(10deg)' : `rotate3d(${y}, ${-x}, 0, ${pose.tilt}deg)`;
      b.style.transform = `translate3d(${(R + d.x) * scale - D / 2}px, ${(R + d.y) * scale - D / 2}px, 0) perspective(${D * 6}px) ${tilt} scale(${height}) rotate(${d.turn}deg)`;
      b.style.zIndex = String(held ? 100 : Math.round(d.z));
      b.lastElementChild.style.opacity = String(held ? 0 : Math.min(0.3, 0.03 + pose.cover * 0.27));
    }
  };
  const tick = (time) => {
    const steps = tick.last ? Math.min(3, Math.round((time - tick.last) / (1000 / 60))) : 1;
    if (steps) tick.last = time;
    for (let i = 0; i < steps; i++) {
      if (press && pile.drag) dragTo(pile, press.x + press.offX, press.y + press.offY);
      stepPile(pile);
    }
    paint();
    frame = pile.asleep && !press ? 0 : requestAnimationFrame(tick);
    if (!frame) tick.last = 0;
  };
  const kick = () => { if (!frame) frame = requestAnimationFrame(tick); };
  const point = (e) => { const box = mouth.getBoundingClientRect(); return [(e.clientX - box.left) / scale - R, (e.clientY - box.top) / scale - R]; };
  const setHint = (out) => { if (hint) { hint.textContent = out ? 'Release to reveal your character.' : 'Tap a token or drag it out of the bag.'; hint.classList.toggle('pull', out); } };
  const take = (d, lifted) => takeToken(d.at, { x: d.x * scale, y: d.y * scale, token: lifted ? D * 1.18 : D, turn: d.turn });
  const down = (e) => {
    if (press || !e.isPrimary || e.button !== 0) return;
    e.preventDefault();
    mouth.setPointerCapture(e.pointerId);
    const [x, y] = point(e);
    const target = pile.discs.find((d) => buttons.get(d.at)?.contains(e.target));
    press = { id: e.pointerId, sx: e.clientX, sy: e.clientY, x, y, target, moved: false, outside: false, offX: target ? target.x - x : 0, offY: target ? target.y - y : 0 };
    if (target) { buttons.get(target.at).dataset.held = 'in'; pile.drag = target; liftDisc(pile, target); }
    kick();
  };
  const move = (e) => {
    if (!press || press.id !== e.pointerId) return;
    if (!press.moved && Math.hypot(e.clientX - press.sx, e.clientY - press.sy) <= 8) return; // a tap, not a drag
    const [x, y] = point(e);
    press.moved = true;
    if (press.target) {
      const outside = Math.hypot(x, y) > R + 5;
      if (outside !== press.outside) { press.outside = outside; buttons.get(press.target.at).dataset.held = outside ? 'out' : 'in'; setHint(outside); }
    } else { pile.finger = { x, y, vx: x - press.x, vy: y - press.y }; wakePile(pile); }
    press.x = x; press.y = y;
    kick();
  };
  const cancel = () => {
    const p = press;
    if (!p) return null;
    press = null;
    if (p.target) delete buttons.get(p.target.at)?.dataset.held;
    if (p.outside) setHint(false);
    letGo(pile);
    kick();
    return p;
  };
  const up = (e) => {
    if (!press || press.id !== e.pointerId) return;
    move(e);
    const p = cancel();
    if (p.target && (!p.moved || p.outside)) take(p.target, p.outside);
  };
  // Keyboard: Tab to a token and press Enter or Space to take it.
  const click = (e) => { const b = e.target.closest('.draw-disc'); if (b && e.detail === 0) take(pile.discs.find((d) => d.at === +b.dataset.disc), false); };
  const lost = (e) => { if (press?.id === e.pointerId) cancel(); };
  const shook = (e) => { // a phone shaken mixes the tokens
    const a = e.accelerationIncludingGravity;
    if (!a || press) return;
    const strength = Math.hypot(a.x ?? 0, a.y ?? 0, a.z ?? 0);
    if (strength > 24 && performance.now() - (shook.last ?? 0) > 700) { shook.last = performance.now(); liveBag?.shake(); }
  };
  if (live) {
    mouth.addEventListener('pointerdown', down); mouth.addEventListener('pointermove', move); mouth.addEventListener('pointerup', up);
    mouth.addEventListener('pointercancel', lost); mouth.addEventListener('lostpointercapture', lost); mouth.addEventListener('click', click);
    addEventListener('devicemotion', shook); addEventListener('blur', cancel);
  }
  paint();
  kick();
  liveBag = {
    shake() {
      if (press || el.getAnimations().length) return;
      el.animate([
        { transform: 'none' },
        { transform: 'translate(-14px, 5px) rotate(-6deg) scale(1.03, .97)', offset: 0.16 },
        { transform: 'translate(15px, -7px) rotate(6deg) scale(.97, 1.03)', offset: 0.36 },
        { transform: 'translate(-11px, 4px) rotate(-4deg) scale(1.02, .98)', offset: 0.56 },
        { transform: 'translate(7px, -3px) rotate(2.5deg)', offset: 0.76 },
        { transform: 'translate(-2px, 1px) rotate(-1deg)', offset: 0.9 },
        { transform: 'none' },
      ], { duration: 760, easing: 'ease-in-out' });
      // Each swing leaves the tokens behind: they lurch the opposite way, and the last one mixes them.
      [[0, 9, -3], [120, -10, 5], [270, 8, -3], [420, -6, 2]].forEach(([at, fx, fy]) => setTimeout(() => { joltPile(pile, fx, fy); kick(); }, at));
      setTimeout(() => { mixPile(pile); kick(); }, 300);
    },
    stop() {
      cancelAnimationFrame(frame);
      removeEventListener('devicemotion', shook); removeEventListener('blur', cancel);
    },
  };
}
function takeToken(at, from) {
  const d = S.game.draw;
  if (d.turn?.phase !== 'pick' || d.tokens[at].seat !== undefined) return;
  document.activeElement?.blur();
  d.tokens[at].seat = d.at;
  d.turn = { phase: 'flip', from, fromBag: true }; // the bag fades only as a token leaves it
  render();
}

// A big token as the player sees it: the ability printed above the art, the name on the rim.
// Text, art and name keep steady proportions: the name is printed smaller than on a seat, and
// fitAbilityTokens centres the art in the room the text leaves, at much the same size every time.
function abilityToken(id, size) {
  const text = ROLES[id].ability;
  const fs = size * (text.length > 90 ? 0.043 : 0.047);
  return token(id, size, { named: true, marks: false, cls: 'with-ability', nameSize: size * 0.082 })
    .replace('<span class="face">', `<span class="face"><span class="ability-text" style="font-size:${fs}px;line-height:${fs * 1.25}px">${esc(text)}</span>`);
}
// Measure each ability as drawn, as the original does, and place the art between it and the name.
function fitAbilityTokens(root = document) {
  for (const tk of root.querySelectorAll('.token.with-ability')) {
    const s = tk.offsetWidth, text = tk.querySelector('.ability-text'), img = tk.querySelector('.art');
    if (!s || !text || !img) continue;
    const below = (text.offsetTop + text.offsetHeight) / s + 0.025; // where the art may start
    const room = 0.775 - below; // down to the top of the printed name
    const size = Math.max(0.26, Math.min(0.4, room));
    Object.assign(img.style, { top: `${(below + (room - size) / 2) * 100}%`, left: `${(1 - size) * 50}%`, width: `${size * 100}%`, height: `${size * 100}%` });
  }
}
function drawView() {
  const g = S.game;
  if (!g?.draw) { location.hash = g ? '#/game' : '#/'; return ''; }
  const d = g.draw;
  const free = d.tokens.flatMap((tk, i) => (tk.seat === undefined ? [i] : []));
  const room = Math.round(Math.max(260, Math.min(innerWidth - 32, innerHeight - 300, 460)));
  const total = Math.min(g.seats.length, d.tokens.length);
  const head = (back = true, right = '') => `<div class="page-head short">${frieze(false)}<div class="ink-texture"></div>
    <div class="head-bar">${back ? `<button type="button" class="back" data-a="drawback" aria-label="Back">${icon('back')}</button>` : ''}<h1>Draw tokens</h1>${right}</div></div>`;
  let body, back = true, right = '';
  if (d.returning) {
    body = `${bagView(room, free, 'still')}<div class="draw-details"><h2>Return to the Storyteller</h2>
      <p>Hand the device back to the Storyteller. The tokens already drawn stay set aside until the deal.</p>
      <button type="button" class="btn primary wide" data-a="drawleave">Open grimoire</button>
      <button type="button" class="link" data-a="drawresume">Continue the draw</button></div>`;
  } else if (d.at === 'done') {
    const short = d.tokens.length < g.seats.length;
    body = `${bagView(room, [], 'still')}<div class="draw-details"><h2>${short ? 'Every token has been drawn.' : 'Everyone has drawn a token.'}</h2>
      <p>Hand the device back to the Storyteller, who deals the tokens onto the grimoire.${short ? ' The seats without a token stay empty.' : ''}</p>
      <button type="button" class="btn primary wide" data-a="drawdeal">Deal the tokens</button></div>`;
  } else {
    const i = d.at, st = g.seats[i], turn = d.turn;
    const mine = d.tokens.find((tk) => tk.seat === i);
    const seen = mine && (mine.shown ?? mine.role); // a Drunk or Lunatic sees their disguise
    const later = g.seats.findIndex((_, k) => k > i && !d.tokens.some((tk) => tk.seat === k));
    const pass = free.length && later >= 0 ? `Hide and pass to ${esc(g.seats[later].name)}` : 'Hide and finish';
    const size = Math.min(360, room);
    right = `<span class="seq">${i + 1} of ${total}</span>`;
    const name = turn.phase === 'pick' ? `<h2 class="draw-seat">${esc(st.name)}</h2>` : `<label class="draw-name"><input data-seatname="${i}" value="${esc(st.name)}" placeholder="Seat ${i + 1}" aria-label="Player name" autocomplete="off">${icon('edit', 18)}</label>`;
    let stage, action;
    if (turn.phase === 'pick') {
      stage = bagView(room, free, 'live');
      action = `<p class="draw-hint">Tap a token or drag it out of the bag.</p>
        ${free.length > 1 ? `<button type="button" class="link" data-a="shakebag">${icon('shuffle', 18)}Shake the bag</button>` : ''}`;
    } else if (turn.phase === 'covered') {
      stage = `<div class="drawn">${tokenBack(size)}</div>`;
      action = `<button type="button" class="btn primary wide" data-a="drawreveal">${icon('show', 20)}Reveal character</button>`;
    } else if (turn.phase === 'flip') {
      stage = `${turn.fromBag ? bagView(room, free, 'leaving') : ''}<div class="drawn"><div class="flip" style="--s:${size}px"><div class="flip-inner"><div class="side">${tokenBack(size)}</div><div class="side front">${abilityToken(seen, size)}</div></div></div></div>`;
      action = `<button type="button" class="btn primary wide" disabled>${pass}</button>`;
    } else {
      stage = `<div class="drawn">${abilityToken(seen, size)}</div>`;
      action = `<button type="button" class="btn primary wide" data-a="drawnext">${pass}</button>`;
    }
    body = `${name}<div class="stage" style="width:${room}px;height:${room}px">${stage}</div><div class="draw-details">${action}</div>`;
  }
  return `<div class="felt-page"><div class="velvet" style="background-color:${THEMES[S.theme].cloth}"><img src="assets/velvet/${THEMES[S.theme].velvet}.webp" alt=""></div><div class="felt-edges"></div>
    ${head(back, right)}<div class="draw-ui"><div class="draw-scene">${body}</div></div></div>`;
}
// After a token is taken it rises from its place in the bag to full size, then turns over.
function animateFlip() {
  const flip = app.querySelector('.flip');
  if (!flip) return;
  const turn = S.game.draw.turn, from = turn.from;
  const size = flip.offsetWidth;
  const lift = from && flip.animate ? flip.animate([
    { transform: `translate(${from.x}px, ${from.y}px) rotate(${from.turn % 360}deg) scale(${from.token / size})` },
    { transform: 'none' },
  ], { duration: 320, easing: 'cubic-bezier(.3,.12,.22,1)' }) : null;
  turn.from = null; // a re-render mid-turn starts from the middle
  const settle = () => { if (S.game?.draw?.turn === turn && turn.phase === 'flip') { turn.phase = 'shown'; turn.seen = true; render(); } };
  const spin = () => { flip.classList.add('on'); setTimeout(settle, 650); };
  if (lift) lift.finished.then(spin, spin); else requestAnimationFrame(() => requestAnimationFrame(spin));
}

// ---------------------------------------------------------------- overlays: sheets, menus, the card
// A sheet is modal, except the phase panel: as in the original, the board stays usable around it.
function sheet(title, body, { footer = '', status = '', right = '', modal = true, closable = true, wide = false } = {}) {
  return `${modal ? '<div class="scrim" data-a="close"></div>' : ''}<div class="sheet-window${wide ? ' wide' : ''}" role="dialog" aria-label="${esc(title)}">
    <div class="sheet-head">${frieze(false)}<div class="ink-texture"></div><div class="sheet-title"><span><b>${esc(title)}</b>${status ? `<small>${esc(status)}</small>` : ''}</span>
      ${right}${closable ? `<button type="button" class="icon-btn" data-a="close" aria-label="Close">${icon('close')}</button>` : ''}</div></div>
    <div class="sheet-body">${body}</div>${footer ? `<div class="sheet-foot">${footer}</div>` : ''}</div>`;
}
function overlayView() {
  const ui = S.ui, g = S.game;
  if (ui.about) return aboutSheet();
  if (ui.sheet?.script || ui.sheet?.page) return SHEETS[ui.sheet.type]();
  if (!g || route().name !== 'game') return '';
  if (ui.card) {
    const c = ui.card;
    return `<div class="card-view" data-a="closecard"><div class="board-bg">${boardBackground()}</div>
      ${c.edit ? `<textarea class="card-words card-edit" data-cardedit rows="1" placeholder="Write your message" aria-label="Your message">${esc(S.ui.cardText ?? '')}</textarea>`
    : c.words ? `<p class="card-words${c.big || /^\d$/.test(c.words) ? ' huge' : ''}">${esc(c.words)}</p>` : ''}<div class="card-tokens">${(c.roles ?? []).map((id, _, all) => cardToken(id, Math.floor(Math.min(all.length > 1 ? 340 : 440, (innerWidth - 64 - (all.length - 1) * 32) / all.length, innerHeight * 0.55)))).join('')}</div>
      ${c.caption ? `<p class="card-caption">${esc(c.caption)}</p>` : ''}<small class="card-hint">${c.edit ? 'Type your message, then tap outside it to close' : 'Tap anywhere to close'}</small></div>`;
  }
  if (ui.menu) {
    const i = ui.menu.seat, st = g.seats[i];
    const item = (a, ic, label) => `<button type="button" data-a="${a}">${icon(ic, 18)}${label}</button>`;
    return `<div class="scrim clear" data-a="close"></div><div class="menu" style="${ui.menu.pos}">
      <button type="button" class="menu-title" data-a="rename">${esc(st.name)} ${icon('edit', 14)}</button>
      ${item('showseat', 'show', 'Show a card')}${item('addrem', 'add', 'Add a reminder')}<hr>
      ${item('change', 'character', 'Change character')}${disguiseOf(st) ? item('disguise', 'show', `What the ${ROLES[disguiseOf(st)].name} sees${(disguiseOf(st) === 'drunk' ? (st.role !== 'drunk' && st.role) : st.shown) ? `: ${ROLES[disguiseOf(st) === 'drunk' ? st.role : st.shown].name}` : ''}`) : ''}${st.role ? item('align', 'alignment', st.evil ? 'Make good' : 'Make evil') : ''}
      ${isDay(g) && !st.dead ? item('execute', 'flag', 'Executed') : ''}${item('death', 'skull', st.dead ? 'Mark alive' : 'Mark dead')}${st.dead ? item('ghost', 'players', st.ghost ? 'Use ghost vote' : 'Return ghost vote') : ''}</div>`;
  }
  if (ui.eyemenu) {
    return `<div class="scrim clear" data-a="close"></div><div class="menu" style="top:68px;right:${(ui.drawer ? 260 : 44) + 12}px">
      <button type="button" data-a="togglehide">${icon(g.hidden ? 'show' : 'hide', 18)}${g.hidden ? 'Show the grimoire' : 'Hide the grimoire'}</button>
      <button type="button" data-a="pickcard">${icon('character', 18)}Show a card</button></div>`;
  }
  if (ui.sheet) return SHEETS[ui.sheet.type]();
  // While a reminder is being placed the panel steps aside, so every seat can be tapped.
  if ((ui.panel || (g.phase === 0 && !g.seats.some((st) => st.role))) && !ui.placing) return phasePanel();
  return '';
}

function phasePanel() {
  const g = S.game;
  const assigned = g.seats.filter((s) => s.role).length;
  if (g.phase === 0) {
    const empty = g.seats.length - assigned;
    const choose = g.bag.length && (g.draw || !assigned);
    const intro = assigned ? '' : `<p class="muted">${g.bag.length ? 'Give every seat a character to begin. Let the players draw their own tokens from the bag, or deal them at random.'
      : 'This game has no characters chosen. Tap a seat and choose Change character to give it one.'}</p>`;
    return sheet('Setup', `${intro}${choose ? `<button type="button" class="btn wide" data-a="drawbegin">${icon('players', 20)}${g.draw ? 'Continue the draw' : 'Let players draw'}</button>
      <button type="button" class="btn wide" data-a="deal">${icon('shuffle', 20)}Deal at random</button>` : ''}${assigned ? setupChecklist(g, empty) : ''}`,
    { modal: false, closable: assigned > 0,
      footer: assigned ? '<button type="button" class="btn primary wide" data-a="nextphase">Start the first night</button>' : '' });
  }
  const night = g.phase % 2;
  return sheet(phaseName(g.phase), `${isDay(g) ? dayTimerControls(g) : ''}
    <button type="button" class="btn wide" data-a="endgame">${icon('flag', 20)}End game</button>
    <button type="button" class="link quiet-link" data-a="prevphase">${icon('undo', 14)}Back to ${phaseName(g.phase - 1)}</button>`,
  { modal: false, status: `Game time ${clock(gameTime(g))}`, footer: `<button type="button" class="btn primary wide" data-a="nextphase">Start ${phaseName(g.phase + 1)}</button>` });
}

const tokenGrid = (ids, attr, size, on = () => false) => `<div class="grid">${ids.map((id) =>
  `<button type="button" class="grid-item${on(id) ? ' on' : ''}" data-${attr}="${id}" aria-label="${esc(ROLES[id].name)}" aria-pressed="${on(id)}">${token(id, size, { named: true, marks: false })}</button>`).join('')}</div>`;
const SHEETS = {
  boardsettings() {
    const moved = S.game?.seats.some((st) => st.pos || st.rems.some((r) => r.a !== undefined));
    const badge = (name) => `<span class="check time" style="${tokenShadow(32)}">${icon(name, 18)}</span>`;
    const row = (name, title, text, side = '') => `<li>${badge(name)}<div><b>${title}</b><span>${text}</span></div>${side}</li>`;
    const go = (name, title, text, attrs, tag = 'button') => `<li class="go"><${tag} ${tag === 'button' ? 'type="button" ' : ''}${attrs}>${badge(name)}<div><b>${title}</b><span>${text}</span></div>${icon('chevronRight', 18)}</${tag}></li>`;
    return sheet('Grimoire settings', `<h3 class="label">Board</h3><ul class="checklist settings-list">
      ${row('token', 'Reminder tokens', 'Their size on the board', `<span class="segment size">${Object.keys(REMINDER_SIZES).map((k) => `<button type="button" class="${S.reminderSize === k ? 'on' : ''}" data-remsize="${k}">${k[0].toUpperCase() + k.slice(1)}</button>`).join('')}</span>`)}
      ${row('players', 'Seat positions', moved ? 'Some seats or reminders have been moved.' : 'Drag a seat or a reminder to move it.', moved ? `<button type="button" class="link quiet-link" data-a="arrange">${icon('reset', 14)}Back in a circle</button>` : '')}
    </ul><h3 class="label">Reference</h3><ul class="checklist settings-list">
      ${go('scroll', 'Rules', 'To read out to new players', 'data-a="rules"')}
      ${go('book', 'Character wiki', 'Every character of the three editions, explained', 'data-a="wiki"')}
      ${S.game ? go('qr', 'Character sheet QR code', 'Players scan it to see this script\'s characters', 'data-a="qr"') : ''}
    </ul>`);
  },
  qr() {
    // From a script page (page), or from Grimoire settings during a game.
    const sh = S.ui.sheet, edition = sh.edition ?? S.game.edition, sc = script(edition), link = sheetLink(edition);
    const note = link.local ? `<p class="qr-note">${icon('info', 16)}<span>${link.url
      ? 'This copy runs from a file on this computer, which phones can\'t open, so the code leads to this edition on the official wiki for now. Once the app has a web address, it leads to the app\'s own character sheet.'
      : 'This copy runs from a file on this computer, which phones can\'t open. Once the app has a web address, this code will lead to the character sheet for this script.'}</span></p>` : '';
    return sheet('Character sheet', `<div class="qr-box">${link.url ? qrSvg(link.url) : `<div class="qr-none">${icon('qr', 40)}</div>`}
      <b>${esc(sc.name)}</b>${link.url ? `<small>${esc(link.url)}</small>` : ''}</div>${note}`, {
      footer: `${sh.page ? '<button type="button" class="btn" data-a="close">Done</button>' : `<button type="button" class="btn" data-a="boardsettings">${icon('back', 18)}Grimoire settings</button>`}${link.url && !link.local
        ? `<a class="btn primary" href="${esc(link.url)}" target="_blank" rel="noopener">Open the sheet</a>` : sh.page ? '' : '<button type="button" class="btn primary" data-a="close">Done</button>'}`,
    });
  },
  rules() {
    return sheet('Rules', `<div class="rules-read">${hasMyRules() ? myRulesText(MY_RULES) : rulesText()}</div>`,
      { wide: true, footer: `<button type="button" class="btn" data-a="boardsettings">${icon('back', 18)}Grimoire settings</button><button type="button" class="btn primary" data-a="close">Done</button>` });
  },
  wiki() {
    const sh = S.ui.sheet;
    return sheet('Character wiki', `<div class="wiki-lists"${sh.id ? ' hidden' : ''}>${wikiEditions(sh.ed)}<div data-wiki-list="${sh.ed}">${wikiList(sh.ed)}</div></div>
      <div class="wiki-slot">${sh.id ? wikiPage(sh.id) : ''}</div>`, { wide: true, footer: wikiFoot(!!sh.id) });
  },
  showpick() {
    const sh = S.ui.sheet, entry = SHOWS[sh.id][sh.tab][sh.n], roles = script(S.game.edition).roles, play = inPlay();
    const { teams, count } = pickSpec(entry);
    const groups = teams.map((t) => {
      const list = roles.filter((r) => ROLES[r].team === t);
      return list.length ? `<h3 class="label ${t}">${TEAM_LABEL[t]}</h3>${tokenGrid(list, 'pickshow', 92, (r) => sh.picked.includes(r))}` : '';
    }).join('');
    return sheet(entry.label, `<p class="muted">Choose ${count === 1 ? 'a token' : `up to ${count} tokens`} to show.${teams.some((t) => roles.some((r) => ROLES[r].team === t && play.has(r))) ? ' Characters in play are included.' : ''}</p>${groups}`, {
      wide: true,
      footer: `<span class="count">${sh.picked.length} of ${count}</span><button type="button" class="btn primary" data-a="pickshowgo" ${sh.picked.length ? '' : 'disabled'}>${icon('show', 18)}Show</button>`,
    });
  },
  // What a Drunk or Lunatic sees, chosen in setup (page) or on a seat during the game.
  disguise() {
    const sh = S.ui.sheet;
    let of, roles, held, current;
    if (sh.page) {
      const st = S.setup;
      of = sh.of; roles = script(st.edition).roles; held = st.picked; current = setupShows(st)[of];
    } else {
      const g = S.game, seat = g.seats[sh.seat];
      of = disguiseOf(seat); roles = script(g.edition).roles;
      held = new Set(g.seats.filter((_, i) => i !== sh.seat).map((x) => x.role).filter(Boolean));
      current = of === 'drunk' ? (seat.role !== 'drunk' ? seat.role : null) : seat.shown;
    }
    const ids = believable(of, roles, held);
    return sheet(`What the ${ROLES[of].name} sees`, `<p class="muted">${of === 'drunk'
      ? 'A Townsfolk that is not in play. The Drunk thinks they are this character, and the grimoire shows it under the Is The Drunk reminder.'
      : 'A Demon: the one in play or another. The Lunatic thinks they are this Demon and keeps the Lunatic token.'}</p>
      ${ids.length ? tokenGrid(ids, 'seeas', 76, (id) => id === current) : '<p class="prose">This script has no character to show.</p>'}`,
    { footer: `<button type="button" class="btn wide" data-a="cleardisguise" data-of="${of}" ${current && (sh.page || of === 'lunatic') ? '' : 'disabled'}>Clear choice</button>` });
  },
  deletescript() {
    const id = S.ui.sheet.script, sc = S.scripts[id], busy = S.game?.edition === id;
    return sheet('Delete script', busy
      ? `<p class="prose">The game in progress uses “${esc(sc.name)}”. End that game first, then delete the script.</p>`
      : `<p class="prose">Delete “${esc(sc.name)}” and its ${sc.roles.length} characters? This can't be undone.</p>`,
    { footer: `<button type="button" class="btn" data-a="close">Cancel</button><button type="button" class="btn danger" data-a="confirmdelete" ${busy ? 'disabled' : ''}>${icon('trash', 20)}Delete</button>` });
  },
  change() {
    const g = S.game, i = S.ui.sheet.seat;
    const ids = script(g.edition).roles;
    return sheet(`Character for ${g.seats[i].name}`, [...TEAMS, 'traveller'].map((t) => {
      const list = ids.filter((id) => ROLES[id].team === t);
      return list.length ? `<h3 class="label ${t}">${TEAM_LABEL[t]}</h3>${tokenGrid(list, 'setrole', 76, (id) => g.seats[i].role === id)}` : '';
    }).join(''), { footer: `<button type="button" class="btn wide" data-setrole="">Clear the character</button>` });
  },
  reminder() {
    const g = S.game, i = S.ui.sheet.seat, play = inPlay();
    const remsOf = (ids) => ids.flatMap((id) => [...new Set(remindersOf(id))].map((label) => ({ role: id, label })));
    const grid = (list) => `<div class="grid">${list.map((r) => `<button type="button" class="grid-item" data-addrem="${r.role}|${esc(r.label)}" aria-label="${esc(r.label)}, ${esc(ROLES[r.role].name)}">${reminderToken(r, 76)}</button>`).join('')}</div>`;
    const roles = script(g.edition).roles;
    return sheet(`Reminder for ${g.seats[i].name}`, `<h3 class="label">In play</h3>${grid(remsOf(roles.filter((id) => play.has(id))))}
      <h3 class="label">Notes</h3><div class="grid"><button type="button" class="grid-item add-note" data-a="note" aria-label="Write a note">${icon('add', 24)}</button></div>
      <h3 class="label">Not in play</h3>${grid(remsOf(roles.filter((id) => !play.has(id))))}`);
  },
  bluffs() {
    const g = S.game, play = inPlay();
    const pick = S.ui.sheet.pick;
    const ids = script(g.edition).roles.filter((id) => ['townsfolk', 'outsider'].includes(ROLES[id].team) && !play.has(id));
    return sheet("Demon's Bluffs", ['townsfolk', 'outsider'].map((t) => {
      const list = ids.filter((id) => ROLES[id].team === t);
      return list.length ? `<h3 class="label ${t}">${TEAM_LABEL[t]}</h3>${tokenGrid(list, 'bluff', 104, (id) => pick.includes(id))}` : '';
    }).join(''), {
      right: `<button type="button" class="icon-btn" data-a="shufflebluffs" aria-label="Shuffle bluffs">${icon('shuffle')}</button>`,
      footer: `<span class="count">${pick.length} of 3</span><button type="button" class="btn" data-a="showbluffs" ${pick.length ? '' : 'disabled'}>Show</button><button type="button" class="btn primary" data-a="savebluffs">Save</button>`,
    });
  },
  rename() {
    const i = S.ui.sheet.seat;
    return sheet('Rename player', `<input class="field" data-name value="${esc(S.game.seats[i].name)}" aria-label="Player name">`,
      { footer: `<button type="button" class="btn primary wide" data-a="savename">Save</button>` });
  },
  note() {
    return sheet('Write a note', '<input class="field" data-note placeholder="A short note" aria-label="Note">',
      { footer: `<button type="button" class="btn primary wide" data-a="savenote">Add the note</button>` });
  },
  pickcard() {
    const roles = script(S.game.edition).roles;
    const words = ['You are', 'This is the Demon', 'These are your minions', 'These characters are not in play', 'Use your ability?', 'Did you nominate today?', 'This character selected you'];
    return sheet('Show a card', `<h3 class="label">Words</h3><div class="word-list">${words.map((w) => `<button type="button" class="btn" data-words="${esc(w)}">${esc(w)}</button>`).join('')}
      <button type="button" class="btn own-words" data-a="writecard">${icon('edit', 18)}Write your own message</button></div>
      ${[...TEAMS, 'traveller'].map((t) => {
        const list = roles.filter((id) => ROLES[id].team === t);
        return list.length ? `<h3 class="label ${t}">${TEAM_LABEL[t]}</h3>${tokenGrid(list, 'showrole', 92)}` : '';
      }).join('')}`, { wide: true });
  },
  endgame() {
    return sheet('End game', '<p class="prose">Who won? The game moves to History.</p>', {
      footer: `<button type="button" class="btn" data-winner="">No winner</button><button type="button" class="btn good" data-winner="Good">Good</button><button type="button" class="btn primary" data-winner="Evil">Evil</button>`,
    });
  },
};

// ---------------------------------------------------------------- routing and rendering
function route() {
  const [name = '', arg = '', extra = ''] = location.hash.replace(/^#\/?/, '').split('/');
  if (name === 'new') return { name: arg ? 'setup' : 'new', arg };
  if (name === 'scripts') return { name: arg ? 'script' : 'scripts', arg };
  if (name === 'compose') return { name: 'compose', arg, extra };
  if (name === 'sheet') return { name: 'sheet', arg, extra };
  return { name: ['game', 'draw', 'history', 'settings'].includes(name) ? name : 'home', arg };
}
const VIEWS = { draw: drawView, compose: composeView, home: homeView, new: chooseView, setup: newGameView, scripts: scriptsView, script: scriptView, history: historyView, settings: settingsView, game: boardView, sheet: sheetView };

// On the same page and theme only the changing part is replaced, so the scenery keeps moving.
function render() {
  const r = route();
  document.documentElement.dataset.theme = S.theme;
  document.documentElement.dataset.animate = S.animate;
  const tpl = document.createElement('template');
  tpl.innerHTML = VIEWS[r.name](r.arg, r.extra);
  const key = `${location.hash}|${S.theme}`;
  let swapped = false;
  const scrolls = ['.drawer-body', '.action-card'].map((sel) => [sel, app.querySelector(sel)?.scrollTop ?? 0]);
  if (app.dataset.key === key) {
    for (const sel of ['.head-bar', 'main.col', '.board-ui', '.draw-ui']) {
      const a = app.querySelector(sel), b = tpl.content.querySelector(sel);
      if (a && b) { a.replaceWith(b); swapped = true; }
    }
  }
  if (!swapped) app.replaceChildren(tpl.content);
  if (swapped) for (const [sel, top] of scrolls) { const el = app.querySelector(sel); if (el) el.scrollTop = top; }
  // The board itself survives a redraw, so its state classes are kept in step here.
  const board = app.querySelector('.board');
  if (board) { board.classList.toggle('revealing', !!S.ui.revealing); board.classList.toggle('hiding', !!S.game?.hidden); }
  const cards = app.querySelector('.home-cover .cards');
  if (cards) cards.style.setProperty('--fan-scale', Math.min(cards.clientWidth / 250, cards.clientHeight / 185));
  fitAbilityTokens(app);
  mountBag();
  animateFlip();
  app.dataset.key = key;
  const before = overlay.querySelector('.sheet-window'), label = before?.getAttribute('aria-label'), scrolled = before?.querySelector('.sheet-body')?.scrollTop ?? 0;
  overlay.innerHTML = overlayView();
  if (overlay.querySelector('.wiki-lists')) wikiPrebuild();
  const after = overlay.querySelector('.sheet-window');
  if (after && label && after.getAttribute('aria-label') === label) {
    after.classList.add('stay');
    const body = after.querySelector('.sheet-body');
    if (body) body.scrollTop = scrolled;
  } else if (after && S.ui.sheet?.returning) {
    after.classList.add('stay');
    const body = after.querySelector('.sheet-body');
    if (body) body.scrollTop = S.ui.sheet.scroll ?? 0;
    delete S.ui.sheet.returning;
  }
  if (after && S.ui.sheet?.jump !== undefined) { const body = after.querySelector('.sheet-body'); if (body) body.scrollTop = S.ui.sheet.jump; delete S.ui.sheet.jump; }
  overlay.querySelector('input.field:not(.nofocus)')?.focus();
  const edit = overlay.querySelector('[data-cardedit]');
  if (edit) { growCard(edit); edit.focus(); edit.setSelectionRange(edit.value.length, edit.value.length); }
}

// ---------------------------------------------------------------- moving tokens
// Drag a seat anywhere on the board, and its reminders come with it. Drag a reminder: drop it by
// its own seat and it stays there, at that angle, on the nearest of four rings; drop it on another
// seat and it moves to that player (the chronicle counts that for the current phase only); drop it
// anywhere else and it goes back. A tap that doesn't move is still a tap. Each move can be undone.
let drag = null, dragged = false;
const ringOf = (s, rs, dist) => Math.max(0, Math.min(3, Math.round((dist - remRing(s, rs, 0)) / (rs + 4))));
document.addEventListener('pointerdown', (e) => {
  if (e.button !== 0 || !S.game || route().name !== 'game' || drag) return;
  const el = e.target.closest('.ring [data-seat], .ring [data-rem]');
  if (!el) return;
  const ring = el.closest('.ring'), seat = el.dataset.seat !== undefined;
  const i = seat ? +el.dataset.seat : +el.dataset.rem.split(':')[0];
  const at = (x) => ({ x, left: parseFloat(x.style.left), top: parseFloat(x.style.top) });
  drag = { el, seat, i, k: seat ? null : +el.dataset.rem.split(':')[1], pointer: e.pointerId, x0: e.clientX, y0: e.clientY, moved: false,
    box: ring.getBoundingClientRect(), W: +ring.dataset.w, H: +ring.dataset.h, s: +ring.dataset.s, rs: +ring.dataset.rs, self: at(el),
    seats: [...ring.querySelectorAll('[data-seat]')].map((x) => ({ i: +x.dataset.seat, ...at(x) })),
    rems: [...ring.querySelectorAll(`[data-rem^="${i}:"]`)].map((x) => ({ k: +x.dataset.rem.split(':')[1], ...at(x) })) };
  drag.home = drag.seats.find((x) => x.i === i);
});
document.addEventListener('pointermove', (e) => {
  const d = drag;
  if (!d || e.pointerId !== d.pointer) return;
  const dx = e.clientX - d.x0, dy = e.clientY - d.y0;
  if (!d.moved) {
    if (Math.hypot(dx, dy) < 8) return;
    d.moved = true;
    d.el.classList.add('dragging');
    try { d.el.setPointerCapture(e.pointerId); } catch { /* the element may be gone */ }
  }
  const { s, rs, W, H, home } = d;
  if (d.seat) {
    const x = Math.min(W - s / 2, Math.max(s / 2, home.left + dx)), y = Math.min(H - s / 2 - 18, Math.max(s / 2, home.top + dy));
    d.to = { x, y };
    d.el.style.left = `${x}px`; d.el.style.top = `${y}px`;
    // Its reminders sit where they will sit when it's dropped.
    const st = S.game.seats[d.i];
    for (const r of d.rems) { const at = remPlace({ x, y }, st.rems[r.k], r.k, s, rs, W, H); r.x.style.left = `${at.x}px`; r.x.style.top = `${at.y}px`; }
    return;
  }
  // A reminder follows the finger, and shows where it would land.
  const x = d.self.left + dx, y = d.self.top + dy;
  d.el.style.left = `${x}px`; d.el.style.top = `${y}px`;
  const near = (q, r) => Math.hypot(x - q.left, y - q.top) <= r;
  const other = d.seats.filter((q) => q.i !== d.i && near(q, s / 2 + rs / 2)).sort((a, b) => Math.hypot(x - a.left, y - a.top) - Math.hypot(x - b.left, y - b.top))[0];
  const target = other ?? (near(home, remRing(s, rs, 3) + rs) ? home : null);
  if (target?.i !== d.target?.i) {
    d.seats.forEach((q) => q.x.classList.toggle('drop', q === target && target !== home));
    d.target = target;
  }
  if (target) {
    const a = Math.atan2(y - target.top, x - target.left);
    d.to = { seat: target.i, a, k: target === home ? ringOf(s, rs, Math.hypot(x - home.left, y - home.top)) : 0 };
  } else d.to = null;
});
const endDrag = (e) => {
  const d = drag;
  if (!d || e.pointerId !== d.pointer) return;
  drag = null;
  if (!d.moved) return;
  dragged = true;
  setTimeout(() => { dragged = false; });
  if (!d.to) { render(); return; }
  snapshot();
  const g = S.game, st = g.seats[d.i];
  if (d.seat) st.pos = { fx: d.to.x / d.W, fy: d.to.y / d.H };
  else if (d.to.seat === d.i) Object.assign(st.rems[d.k], { a: d.to.a, k: d.to.k });
  else {
    // Moved to another player: off the first, onto the second, in this phase's chronicle.
    const [r] = st.rems.splice(d.k, 1);
    logOff(r.role, r.label, d.i);
    g.seats[d.to.seat].rems.push({ ...r, a: d.to.a, k: 0 });
    if (r.role) logPlace(r.role, r.label, d.to.seat);
  }
  render();
};
document.addEventListener('pointerup', endDrag);
document.addEventListener('pointercancel', (e) => { if (drag && e.pointerId === drag.pointer) { drag = null; render(); } });
// The click that ends a drag is not a tap.
document.addEventListener('click', (e) => { if (dragged) { dragged = false; e.stopPropagation(); e.preventDefault(); } }, true);

// ---------------------------------------------------------------- actions
const close = () => { const keep = { revealing: S.ui.revealing, drawer: S.ui.drawer, all: S.ui.all, focus: S.ui.focus, cardText: S.ui.cardText, action: S.ui.action }; S.ui = keep; };
// The message box grows with its text, so it reads like the printed cards.
const growCard = (el) => { el.style.height = 'auto'; el.style.height = `${el.scrollHeight}px`; };
// The window a card was shown from, with its scroll, so closing the card returns to it as it was.
const backTo = () => ({ ...S.ui.sheet, scroll: overlay.querySelector('.sheet-body')?.scrollTop ?? 0 });
const ACTIONS = {
  // A message of your own, shown as a word card.
  // Your own message: the card opens at once and you type on it, in its own large letters.
  writecard() { S.ui = { ...S.ui, card: { edit: true, back: backTo() }, sheet: null }; },
  closecard() {
    const back = S.ui.card?.back;
    close();
    if (back) S.ui.sheet = { ...back, returning: true };
  },
  close() { close(); },
  about() { S.ui.about = true; return 'overlay'; },
  fewer() { S.playerCount = Math.max(5, (S.setup?.count ?? S.playerCount ?? 7) - 1); if (S.setup) S.setup.count = S.playerCount; },
  more() { S.playerCount = Math.min(15, (S.setup?.count ?? S.playerCount ?? 7) + 1); if (S.setup) S.setup.count = S.playerCount; },
  shufflebag() {
    const st = S.setup, roles = script(st.edition).roles;
    st.picked = new Set(TEAMS.flatMap((t, ti) => shuffle(roles.filter((id) => ROLES[id].team === t)).slice(0, COUNTS[st.count][ti])));
  },
  open() { newGame(); return 'none'; },
  disguise(t) {
    if (route().name === 'game') { const seat = S.ui.menu.seat; close(); S.ui.sheet = { type: 'disguise', seat }; } else S.ui.sheet = { type: 'disguise', of: t.dataset.of, page: true };
  },
  cleardisguise(t) {
    const sh = S.ui.sheet;
    if (!sh || sh.page) delete S.setup.shows[t.dataset.of];
    else { snapshot(); S.game.seats[sh.seat].shown = null; }
    close();
  },
  deletescript(t) { S.ui.sheet = { type: 'deletescript', script: t.dataset.script }; },
  confirmdelete() {
    const id = S.ui.sheet.script;
    if (S.game?.edition === id) return;
    delete S.scripts[id];
    if (S.setup?.edition === id) S.setup = null;
    close();
    if (S.draft?.id === id) S.draft = null;
    const r = route();
    if (r.name === 'compose') { location.hash = r.arg === 'scripts' ? '#/scripts' : '#/new'; return 'none'; }
    if (r.arg === id) { location.hash = r.name === 'script' ? '#/scripts' : '#/new'; return 'none'; }
  },
  cleardraft() { S.draft.picked.clear(); },
  savedraft() {
    const d = S.draft;
    if (!d.picked.size) return 'none';
    const id = d.id ?? newScriptId();
    const roles = byTeam([...d.picked]);
    S.scripts[id] = { ...S.scripts[id], name: d.name.trim() || 'My script', author: S.scripts[id]?.author ?? 'Composed by you', roles };
    // A game being set up from this script keeps only the characters still on it.
    if (S.setup?.edition === id) S.setup.picked = new Set([...S.setup.picked].filter((r) => roles.includes(r)));
    S.draft = null;
    location.hash = route().arg === 'scripts' ? `#/scripts/${id}` : `#/new/${id}`;
    return 'none';
  },
  undo() {
    const g = S.game;
    if (!g.undo.length) return 'none';
    (g.redo ??= []).push(fullState(g));
    // Undo also takes back what the undone action wrote in the chronicle.
    const { logLength, ...was } = JSON.parse(g.undo.pop());
    Object.assign(g, was);
    if (g.log && logLength !== undefined) g.log.length = Math.min(g.log.length, logLength);
  },
  redo() {
    const g = S.game;
    if (!g.redo?.length) return 'none';
    const next = JSON.parse(g.redo.pop());
    g.undo.push(JSON.stringify({ seats: g.seats, bluffs: g.bluffs, phase: g.phase, phaseStart: g.phaseStart, startedAt: g.startedAt ?? null, logLength: g.log?.length ?? 0 }));
    Object.assign(g, next);
  },
  panel() { const open = !S.ui.panel; close(); S.ui.panel = open; },
  // Deal at random. Tokens players already drew stay with them; the rest go to the other seats.
  deal() {
    const g = S.game;
    snapshot();
    dealTokens(g, g.draw?.tokens ?? fillBag(g));
    g.draw = null;
    close();
    S.ui.panel = true; // next: Start the first night
  },
  // ---- Let players draw: each player names their seat and takes a face-down token from the bag.
  drawbegin() {
    const g = S.game;
    // Straight to the first player's turn: the bag opens ready to draw from.
    if (!g.draw) { g.draw = { tokens: fillBag(g), turn: null, returning: false }; ACTIONS.drawstart(); }
    resumeTurn(g.draw);
    close();
    location.hash = '#/draw';
    return 'none';
  },
  drawstart() { const d = S.game.draw; d.at = nextDrawer(S.game); d.turn = d.at === 'done' ? null : { phase: 'pick' }; },
  drawback() {
    const d = S.game.draw;
    // A showing character is hidden first; a turn goes to the hand-back screen; anywhere else
    // Back opens the grimoire, keeping the draw so the Setup panel can continue it.
    if (d.turn && (d.turn.phase === 'flip' || d.turn.phase === 'shown')) d.turn.phase = 'covered';
    else if (d.turn && !d.returning) d.returning = true;
    else { d.returning = false; S.ui.panel = true; location.hash = '#/game'; return 'none'; }
  },
  shakebag() { liveBag?.shake(); return 'none'; },
  drawreveal() { Object.assign(S.game.draw.turn, { phase: 'flip', fromBag: false }); },
  drawnext() { const g = S.game, d = g.draw; d.at = nextDrawer(g); d.turn = d.at === 'done' ? null : { phase: 'pick' }; },
  drawresume() { resumeTurn(S.game.draw); },
  drawleave() { S.ui.panel = true; location.hash = '#/game'; return 'none'; },
  drawdeal() {
    const g = S.game;
    snapshot();
    dealTokens(g, g.draw.tokens);
    g.draw = null;
    S.ui.panel = true;
    location.hash = '#/game';
    return 'none';
  },
  nextphase() {
    const g = S.game; if (g.phase === 0 && !g.seats.some((st) => st.role)) return; snapshot();
    if (g.phase === 0) logCast(g);
    g.phase++; g.phaseStart = Date.now(); if (g.phase === 1) g.startedAt ??= Date.now(); g.timer = isDay(g) ? { ...defaultTimer(g), deadline: Date.now() + dayLength(g) } : null; g.nightDone = []; close(); S.ui.action = null; S.ui.focus = null; if (g.phase % 2) { S.ui.drawer = g.phase === 1 ? 'first' : 'other'; } },
  prevphase() { snapshot(); const g = S.game; g.phase = Math.max(0, g.phase - 1); g.phaseStart = Date.now(); if (!g.phase) g.startedAt = null; g.timer = null; close(); },
  timerstart() { changeTimer('start'); },
  boardsettings() { close(); S.ui.sheet = { type: 'boardsettings' }; },
  rules() { close(); S.ui.sheet = { type: 'rules' }; },
  qr() { close(); S.ui.sheet = { type: 'qr' }; },
  scriptqr(t) { S.ui.sheet = { type: 'qr', edition: t.dataset.ed, page: true }; },
  arrange() { snapshot(); for (const st of S.game.seats) { delete st.pos; for (const r of st.rems) { delete r.a; delete r.k; } } },
  wiki() { const ed = S.game?.edition; close(); S.ui.sheet = { type: 'wiki', ed: WIKI_EDITIONS.includes(ed) ? ed : 'tb', id: null, jump: 0 }; },
  wikiback() { S.ui.sheet = { ...S.ui.sheet, id: null, jump: S.ui.sheet.listTop ?? 0 }; wikiNav(); return 'none'; },
  // From the Characters tab: straight to one character's page.
  wikiopen(t) { const id = t.dataset.wikiopen; S.ui.sheet = { type: 'wiki', ed: ROLES[id].edition, id, jump: 0 }; },
  pickshowgo() {
    const sh = S.ui.sheet, entry = SHOWS[sh.id][sh.tab][sh.n];
    S.ui.sheet = null;
    S.ui.card = showEntry(entry, sh.id, sh.picked);
    logShown(sh.id, S.ui.card);
  },
  cancelchoose() { S.ui.choosing = null; },
  closeaction() { S.ui.action = null; S.ui.focus = null; S.ui.placing = null; },
  cancelplace() { S.ui.placing = null; },
  // Dawn ends the night: tick it off and start the day straight away.
  copybio() {
    const g = S.game, text = `${script(g.edition).name}\n\n${chronicleText(g.log ?? [], g.phase, false)}`;
    const done = () => { S.ui.copied = true; render(); setTimeout(() => { S.ui.copied = false; render(); }, 1500); };
    if (navigator.clipboard?.writeText) navigator.clipboard.writeText(text).then(done, () => prompt('Copy the chronicle:', text));
    else prompt('Copy the chronicle:', text);
    return 'none';
  },
  dawnday() { ACTIONS.actnext(); ACTIONS.nextphase(); },
  // Tick the step off and open the next one still to do.
  actnext() {
    const g = S.game, list = nightRows(S.ui.drawer), id = S.ui.action.id;
    g.nightDone = [...new Set([...(g.nightDone ?? []), id])];
    const next = list.slice(list.indexOf(id) + 1).find((x) => !g.nightDone.includes(x));
    S.ui.placing = null;
    S.ui.action = next ? { id: next } : null;
    S.ui.focus = next ?? null;
  },
  daylenadd() { const g = S.game, len = dayLength(g); g.dayLength = clampTime(len + timerStep(len, true)); },
  daylensub() { const g = S.game, len = dayLength(g); g.dayLength = clampTime(len - timerStep(len, false)); },
  daylenauto() { S.game.dayLength = null; },
  timerpause() { changeTimer('pause'); },
  timerreset() { changeTimer('reset'); },
  timeradd() { changeTimer('add'); },
  timersub() { changeTimer('sub'); },
  timerlast() { changeTimer('last'); },
  eyemenu() { close(); S.ui.eyemenu = true; },
  togglehide() {
    const g = S.game;
    g.hidden = !g.hidden;
    close();
    if (!g.hidden) {
      // Draw everything still face down with the reminders invisible, turn the tokens over,
      // then let the reminders fade in once the last token is up.
      S.ui.revealing = true;
      render();
      const flippers = app.querySelectorAll('.flipper');
      requestAnimationFrame(() => requestAnimationFrame(() => flippers.forEach((f) => f.classList.remove('down'))));
      setTimeout(() => { S.ui.revealing = false; app.querySelector('.board')?.classList.remove('revealing'); }, 450 + flippers.length * 70);
      return 'none';
    }
    overlay.innerHTML = overlayView();
    const flippers = app.querySelectorAll('.flipper');
    app.querySelector('.board')?.classList.toggle('hiding', g.hidden);
    flippers.forEach((f) => f.classList.toggle('down', g.hidden));
    // Hidden at once, not after the turn: seats stop answering and say only their names.
    if (g.hidden) app.querySelectorAll('.seat').forEach((el) => { el.removeAttribute('data-seat'); el.setAttribute('aria-label', el.querySelector('.seat-name').textContent); });
    setTimeout(render, 520 + flippers.length * 70);
    return 'none';
  },
  home() { close(); location.hash = '#/'; return 'none'; },
  endgame() { close(); S.ui.sheet = { type: 'endgame' }; return 'overlay'; },
  inplay() { S.ui.all = false; },
  all() { S.ui.all = true; },
  rename() { S.ui = { ...S.ui, menu: null, sheet: { type: 'rename', seat: S.ui.menu.seat } }; return 'overlay'; },
  savename() {
    const v = overlay.querySelector('[data-name]').value.trim();
    if (v) { snapshot(); S.game.seats[S.ui.sheet.seat].name = v; }
    close();
  },
  addrem() { S.ui = { ...S.ui, menu: null, sheet: { type: 'reminder', seat: S.ui.menu.seat } }; return 'overlay'; },
  note() { S.ui.sheet = { type: 'note', seat: S.ui.sheet.seat }; return 'overlay'; },
  savenote() {
    const v = overlay.querySelector('[data-note]').value.trim();
    if (v) { snapshot(); S.game.seats[S.ui.sheet.seat].rems.push({ role: null, label: v }); logText(`Note on ${who(S.ui.sheet.seat)}: ${v}`); }
    close();
  },
  change() { S.ui = { ...S.ui, menu: null, sheet: { type: 'change', seat: S.ui.menu.seat } }; return 'overlay'; },
  align() { snapshot(); const i = S.ui.menu.seat, st = S.game.seats[i]; st.evil = !st.evil; if (S.game.phase) log({ kind: 'align', from: !st.evil, to: st.evil, ...target(i) }); close(); },
  death() { snapshot(); const i = S.ui.menu.seat, st = S.game.seats[i]; st.dead = !st.dead; st.ghost = true; log({ kind: st.dead ? 'death' : 'alive', ...target(i) }); close(); },
  execute() { snapshot(); const i = S.ui.menu.seat, st = S.game.seats[i]; st.dead = true; st.ghost = true; log({ kind: 'exec', ...target(i) }); close(); },
  ghost() { snapshot(); const i = S.ui.menu.seat, st = S.game.seats[i]; st.ghost = !st.ghost; log({ kind: 'ghost', from: !st.ghost, to: st.ghost, ...target(i) }); close(); },
  showseat() {
    const st = S.game.seats[S.ui.menu.seat];
    close();
    const seen = st.shown ?? st.role; // a Lunatic is shown the Demon they believe they are
    S.ui.card = seen ? { words: 'You are', roles: [seen] } : { words: 'No character yet' };
    return 'overlay';
  },
  pickcard() { close(); S.ui.sheet = { type: 'pickcard' }; return 'overlay'; },
  bluffs() { close(); S.ui.sheet = { type: 'bluffs', pick: [...S.game.bluffs] }; return 'overlay'; },
  shufflebluffs() {
    const play = inPlay();
    const ids = script(S.game.edition).roles.filter((id) => ['townsfolk', 'outsider'].includes(ROLES[id].team) && !play.has(id));
    S.ui.sheet.pick = shuffle(ids).slice(0, 3);
    return 'overlay';
  },
  savebluffs() { snapshot(); S.game.bluffs = [...S.ui.sheet.pick]; log({ kind: 'bluffs', list: S.game.bluffs.map((r) => ROLES[r].name) }); close(); if (S.game.phase === 0) S.ui.panel = true; },
  showbluffs() {
    const pick = S.ui.sheet.pick;
    S.ui.card = { words: 'These characters are not in play', roles: [...pick], back: backTo() };
    S.ui.sheet = null;
    return 'overlay';
  },
};

document.addEventListener('click', (e) => {
  if (e.target.closest('[data-cardedit]')) return; // typing on a card does not close it
  const go = e.target.closest('[data-go]');
  if (go) { location.hash = go.dataset.go; return; }
  const t = e.target.closest('[data-a],[data-unlog],[data-actpick],[data-remsize],[data-focus],[data-act],[data-actshow],[data-actwords],[data-actseat],[data-actchoose],[data-pickshow],[data-place],[data-unplace],[data-seeas],[data-compose],[data-pick],[data-seat],[data-rem],[data-tab],[data-focus],[data-setrole],[data-addrem],[data-bluff],[data-showrole],[data-words],[data-winner],[data-pick-theme],[data-wiki],[data-wikied],[data-wikiopen],[data-fold]');
  if (!t) return;
  const d = t.dataset, g = S.game;
  let result;
  if (d.a !== undefined) {
    if (!ACTIONS[d.a]) return;
    result = ACTIONS[d.a](t);
  } else if (d.seeas) {
    const sh = S.ui.sheet;
    if (sh.page) S.setup.shows[sh.of] = d.seeas;
    else {
      snapshot();
      const st = g.seats[sh.seat];
      if (disguiseOf(st) === 'drunk') {
        st.role = d.seeas; st.evil = false;
        if (!isDrunkSeat(st)) st.rems.push({ role: 'drunk', label: 'Is The Drunk' });
      } else st.shown = d.seeas;
    }
    close();
  } else if (d.compose) {
    const p = S.draft.picked;
    if (p.has(d.compose)) p.delete(d.compose); else p.add(d.compose);
  } else if (d.pick) {
    const p = S.setup.picked;
    if (p.has(d.pick)) p.delete(d.pick); else p.add(d.pick);
  } else if (d.pickTheme) {
    S.theme = d.pickTheme;
  } else if (d.focus) {
    S.ui.focus = S.ui.focus === d.focus ? null : d.focus;
  } else if (d.act) {
    const same = S.ui.action?.id === d.act;
    S.ui.action = same ? null : { id: d.act };
    S.ui.focus = same ? null : d.act;
    S.ui.placing = null;
  } else if (d.wiki) {
    S.ui.sheet = { ...S.ui.sheet, id: d.wiki, listTop: overlay.querySelector('.sheet-body')?.scrollTop ?? 0, jump: 0 };
    wikiNav(); result = 'none';
  } else if (d.wikied) {
    S.ui.sheet = { ...S.ui.sheet, ed: d.wikied, jump: 0 };
    wikiNav(); result = 'none';
  } else if (d.fold) {
    if (folded().has(d.fold)) folded().delete(d.fold); else folded().add(d.fold);
  } else if (d.wikiopen) {
    result = ACTIONS.wikiopen(t);
  } else if (d.remsize) {
    S.reminderSize = d.remsize;
  } else if (d.unlog !== undefined) {
    for (const k of String(d.unlog).split(',').map(Number).sort((a, b) => b - a)) g.log.splice(k, 1);
  } else if (d.actpick !== undefined) {
    S.ui.sheet = { type: 'showpick', id: S.ui.action.id, tab: S.ui.drawer, n: +d.actpick, picked: [] };
  } else if (d.actshow !== undefined) {
    const id = S.ui.action.id, tab = S.ui.drawer, entry = SHOWS[id][tab][+d.actshow];
    const marked = entry.fromRem ? markedRole(entry, id).role : null;
    if (marked) S.ui.card = { roles: [marked] };
    else if (entry.pick) S.ui.sheet = { type: 'showpick', id, tab, n: +d.actshow, picked: [] };
    else S.ui.card = showEntry(entry, id);
    if (S.ui.card) logShown(id, S.ui.card);
  } else if (d.actwords !== undefined) {
    S.ui.card = { words: d.actwords, big: true };
  } else if (d.actseat) {
    const [n, i] = d.actseat.split(':').map(Number), id = S.ui.action.id;
    S.ui.card = showEntry(SHOWS[id][S.ui.drawer][n], id, [], i);
    logShown(id, S.ui.card);
  } else if (d.actchoose !== undefined) {
    S.ui.placing = null;
    S.ui.choosing = { n: +d.actchoose };
  } else if (d.pickshow) {
    const sh = S.ui.sheet, max = pickSpec(SHOWS[sh.id][sh.tab][sh.n]).count;
    if (sh.picked.includes(d.pickshow)) sh.picked.splice(sh.picked.indexOf(d.pickshow), 1);
    else if (max === 1) sh.picked = [d.pickshow];
    else if (sh.picked.length < max) sh.picked.push(d.pickshow);
  } else if (d.place) {
    const at = d.place.indexOf('|'), role = d.place.slice(0, at), label = d.place.slice(at + 1);
    S.ui.placing = S.ui.placing?.role === role && S.ui.placing.label === label ? null : { role, label };
  } else if (d.unplace) {
    const [i, k] = d.unplace.split(':').map(Number);
    snapshot();
    logOff(g.seats[i].rems[k].role, g.seats[i].rems[k].label, i);
    g.seats[i].rems.splice(k, 1);
  } else if (d.seat !== undefined && S.ui.choosing) {
    const id = S.ui.action.id;
    S.ui.card = showEntry(SHOWS[id][S.ui.drawer][S.ui.choosing.n], id, [], +d.seat);
    logShown(id, S.ui.card);
    S.ui.choosing = null;
  } else if (d.seat !== undefined && S.ui.placing) {
    // Placing: a character with one of this reminder moves it; one with several adds another.
    const { role, label } = S.ui.placing, count = reminderKinds(role).find(([l]) => l === label)?.[1] ?? 1;
    snapshot();
    const placed = placedOf(role, label);
    if (placed.length >= count) { const [i, k] = placed[0]; logOff(role, label, i); g.seats[i].rems.splice(k, 1); }
    g.seats[+d.seat].rems.push({ role, label });
    logPlace(role, label, +d.seat);
    S.ui.placing = null;
  } else if (d.seat !== undefined) {
    const i = +d.seat;
    const r = t.getBoundingClientRect();
    const left = r.right + 196 < innerWidth ? `left:${r.right + 6}px` : `right:${innerWidth - r.left + 6}px`;
    const top = r.top + 260 < innerHeight ? `top:${Math.max(8, r.top)}px` : `bottom:${Math.max(8, innerHeight - r.bottom)}px`;
    close();
    S.ui.menu = { seat: i, pos: `${left};${top}` };
  } else if (d.rem) {
    const [i, k] = d.rem.split(':').map(Number);
    snapshot();
    logOff(g.seats[i].rems[k].role, g.seats[i].rems[k].label, i);
    g.seats[i].rems.splice(k, 1);
  } else if (d.tab) {
    S.ui.drawer = S.ui.drawer === d.tab ? null : d.tab;
    S.ui.action = null; S.ui.focus = null; S.ui.placing = null;
  } else if (d.setrole !== undefined) {
    snapshot();
    const st = g.seats[S.ui.sheet.seat], was = st.role;
    st.role = d.setrole || null;
    st.evil = isEvil(st.role);
    if (g.phase && was !== st.role) log({ kind: 'role', from: was, to: st.role, ...target(S.ui.sheet.seat) });
    close();
  } else if (d.addrem) {
    const at = d.addrem.indexOf('|');
    snapshot();
    g.seats[S.ui.sheet.seat].rems.push({ role: d.addrem.slice(0, at), label: d.addrem.slice(at + 1) });
    logPlace(d.addrem.slice(0, at), d.addrem.slice(at + 1), S.ui.sheet.seat);
    close();
  } else if (d.bluff) {
    const pick = S.ui.sheet.pick;
    if (pick.includes(d.bluff)) pick.splice(pick.indexOf(d.bluff), 1); else if (pick.length < 3) pick.push(d.bluff);
    result = 'overlay';
  } else if (d.showrole) {
    S.ui = { ...S.ui, card: { roles: [d.showrole], back: backTo() }, sheet: null };
    result = 'overlay';
  } else if (d.words) {
    S.ui = { ...S.ui, card: { words: d.words, back: backTo() }, sheet: null };
    result = 'overlay';
  } else if (d.winner !== undefined) {
    logText(d.winner ? `${d.winner} won` : 'The game ended with no winner', 'end');
    S.past.unshift({ edition: g.edition, name: script(g.edition).name, players: g.seats.length, winner: d.winner, when: new Date().toLocaleString(), log: g.log ?? [], phase: g.phase });
    S.game = null;
    close();
    location.hash = '#/history';
    return;
  }
  if (t.tagName === 'A' || result === 'none') return;
  e.preventDefault();
  render();
});

document.addEventListener('input', (e) => {
  if (e.target.matches('[data-cardedit]')) { S.ui.cardText = e.target.value; growCard(e.target); }
  if (e.target.matches('[data-draftname]')) S.draft.name = e.target.value;
  if (e.target.matches('[data-seatname]')) S.game.seats[+e.target.dataset.seatname].name = e.target.value.trim() || `Seat ${+e.target.dataset.seatname + 1}`;
});
document.addEventListener('change', (e) => {
  // One answer per character per phase: a new one replaces the last.
  if (e.target.matches('[data-learned]')) {
    const g = S.game, id = e.target.dataset.learned, text = e.target.value.trim();
    g.log = (g.log ?? []).filter((x) => !(x.kind === 'learned' && x.role === id && x.phase === g.phase));
    if (text) log({ kind: 'learned', role: id, by: ownerOf(id), text });
    return;
  }
  if (e.target.matches('[data-import]') && e.target.files[0]) importScript(e.target.files[0]);
  if (e.target.matches('[data-animate]')) { S.animate = e.target.checked; render(); }
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && e.target.matches('[data-seatname]')) e.target.blur();
  // Escape hides a drawn token, as in the original, before anyone else sees it.
  if (e.key === 'Escape' && (S.ui.placing || S.ui.choosing)) { S.ui.placing = null; S.ui.choosing = null; render(); return; }
  if (e.key === 'Escape' && route().name === 'draw' && S.game?.draw?.turn && S.game.draw.turn.phase !== 'pick') { S.game.draw.turn.phase = 'covered'; render(); return; }
  if (e.key === 'Escape' && overlay.innerHTML.trim()) { close(); S.ui.about = false; render(); }
  if (e.key === 'Enter' && e.target.matches('[data-name]')) { ACTIONS.savename(); render(); }
  if (e.key === 'Enter' && e.target.matches('[data-learned]')) e.target.blur();
  if (e.key === 'Enter' && e.target.matches('[data-bionote]') && e.target.value.trim()) {
    logText(e.target.value.trim());
    render();
    const field = app.querySelector('[data-bionote]'), body = app.querySelector('.drawer-body');
    if (body) body.scrollTop = body.scrollHeight;
    field?.focus();
  }
  if (e.key === 'Enter' && e.target.matches('[data-note]')) { ACTIONS.savenote(); render(); }
});
addEventListener('hashchange', () => {
  if (route().name !== 'compose' && S.draft?.id) S.draft = null; // leaving an edit discards it
  S.ui = { drawer: S.ui.drawer, all: S.ui.all, panel: S.ui.panel && route().name === 'game' }; render(); });
let resizeTimer;
addEventListener('resize', () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(render, 120); });
// The phase clock on the board.
// Each second: the phase's elapsed time, and a running discussion timer, redrawn when it runs out.
setInterval(() => {
  const g = S.game;
  if (!g) return;
  const el = app.querySelector('.plaque .time');
  if (el) el.textContent = clock(gameTime(g));
  if (g.timer?.deadline) {
    if (timerLeft(g.timer) === 0) { g.timer = { ...g.timer, remaining: 0, deadline: null }; render(); return; }
    document.querySelectorAll('.timer-reading').forEach((r) => { r.textContent = timerText(g.timer); });
  }
}, 250);

render();
