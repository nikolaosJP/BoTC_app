'use strict';
// Constants, the in-memory state and small helpers shared by every part.
// Everything lives in memory: refresh the page to clear it. The scripts share one global scope and load in
// the order index.html lists them; like the original, the app records the Storyteller's choices and never
// resolves abilities.


const { roles: ROLES, editions: EDITIONS, night: NIGHT, special: SPECIAL } = DATA;
const TEAMS = ['townsfolk', 'outsider', 'minion', 'demon'];
const TEAM_LABEL = { townsfolk: 'Townsfolk', outsider: 'Outsiders', minion: 'Minions', demon: 'Demons', traveller: 'Travellers' };
// Townsfolk, Outsiders, Minions, Demons for each player count.
const COUNTS = {
  5: [3, 0, 1, 1], 6: [3, 1, 1, 1], 7: [5, 0, 1, 1], 8: [5, 1, 1, 1], 9: [5, 2, 1, 1], 10: [7, 0, 2, 1],
  11: [7, 1, 2, 1], 12: [7, 2, 2, 1], 13: [9, 0, 3, 1], 14: [9, 1, 3, 1], 15: [9, 2, 3, 1],
};
// Where the app lives on the web. A copy opened from a file, or from this computer, can't be reached
// from a phone, so its QR codes lead here.
const SITE = 'https://nikolaosjp.github.io/BoTC_app/';
const THEMES = {
  village: { name: 'The village', velvet: 'burgundy', cloth: '#551728' },
  belfry: { name: 'The bell tower', velvet: 'midnight', cloth: '#17283e' },
  woodland: { name: 'The woodland', velvet: 'forest', cloth: '#15322b' },
};

const REMINDER_SIZES = { small: 0.42, medium: 0.52, large: 0.62 };
const S = {
  theme: 'village', animate: true, reminderSize: 'medium',
  scripts: {}, // imported scripts: id -> { name, author, roles }
  setup: null, // { edition, count, picked: Set }
  game: null,
  past: [], // games ended this session
  ui: {}, // { sheet, menu, drawer, panel, card, focus, tab }
};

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
