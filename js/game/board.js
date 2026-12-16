'use strict';
// The board: the bag, seats in a ring, reminders, undo and the side drawer.

// Everyone at the table may know these: how many play, live and can vote, and the votes an
// execution needs, half of the living rounded up.
// From 7 players the Demon is shown 3 bluffs; Teensyville (5 or 6 players) has none.
const needsBluffs = (g) => g.seats.length >= 7 && g.bluffs.filter(Boolean).length < 3;
function countsView(g, right, top) {
  const alive = g.seats.filter((st) => !st.dead).length;
  const cell = (n, label, title) => `<span title="${title}"><b>${n}</b><small>${label}</small></span>`;
  return `<div class="board-block counts" style="right:${right}px;top:${top}px" aria-label="${g.seats.length} players, ${alive} alive, ${Math.ceil(alive / 2)} votes to execute">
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

// The board's frame for this window. Wide screens keep the drawer and the night card beside the
// seats. Narrower ones lay the night card over the board; phones held upright lay the drawer over it
// too. The counts, and on the smallest phones the eye, move to a second row when the top row is full.
// `blocks` are the controls the seats keep clear of, in board coordinates.
let lastFrame = null; // the frame the board was last drawn in, for menus that open from its controls
// Sizes of the board's controls, in pixels: the tabs, drawer and night card, a corner key, the counts,
// and where the four top-left keys end.
const EDGE_ROW = 12; // the top row's top edge
const BOARD_SIZES = { RAIL: 44, DRAWER: 216, CARD: 340, KEY: 48, GAP: 8, EDGE: 12, COUNTS: 190, KEYS_END: 234 };
function boardFrame(g, drawer, acting) {
  const { RAIL, DRAWER, CARD, KEY, GAP, EDGE, COUNTS, KEYS_END } = BOARD_SIZES;
  const vw = innerWidth, vh = innerHeight, phone = vw < 700;
  const side = RAIL + (drawer && !phone ? DRAWER : 0); // the board's right edge, from the window's
  const cardSide = acting && vw - side - CARD >= 640;
  const right = side + EDGE; // the eye's and the plaque's right edge
  const row2 = EDGE + KEY + GAP;
  const eyeTop = vw - right - KEY - GAP < KEYS_END ? row2 : EDGE;
  const countsTop = eyeTop === row2 || vw - right - KEY - GAP - COUNTS - GAP < KEYS_END ? row2 : EDGE;
  const countsRight = countsTop === eyeTop ? right + KEY + GAP : right;
  const bar = (countsTop === row2 ? row2 : EDGE) + KEY + GAP; // below the top controls
  const plaqueW = phone ? Math.min(160, Math.max(136, vw - 224)) : 160, plaqueH = g.phase && g.phase % 2 === 0 ? 104 : 60;
  const well = phone ? 46 : 62, bluffsW = 3 * (well + 4), bluffsH = 18 + well;
  const blocks = [
    { l: EDGE, t: EDGE, r: KEYS_END, b: EDGE + KEY },
    { l: vw - right - KEY, t: eyeTop, r: vw - right, b: eyeTop + KEY },
    { l: vw - countsRight - COUNTS, t: countsTop, r: vw - countsRight, b: countsTop + KEY },
    { l: EDGE, t: vh - EDGE - bluffsH, r: EDGE + bluffsW, b: vh - EDGE },
    { l: vw - right - plaqueW, t: vh - EDGE - plaqueH, r: vw - right, b: vh - EDGE },
  ];
  // The banner for tapping a player: in the top row when it fits between the keys and the counts.
  const W = vw - side - (cardSide ? CARD : 0);
  const banner = W / 2 - 220 > KEYS_END + GAP && vw - countsRight - COUNTS > W / 2 + 220 ? { top: EDGE + 2, left: W / 2, max: 440 } : null;
  return { W, H: vh, phone, side, cardSide, right, eyeTop, countsTop, countsRight, bar, banner,
    well, blocks, top: bar - GAP, bottom: vh - EDGE - Math.max(bluffsH, plaqueH) };
}

// Seats sit on an ellipse inside the board, as large as the spacing allows, each with its name
// below, clear of the other seats and of the controls. Big screens get bigger tokens.
function ringLayout(n, frame, names = []) {
  const { W, H } = frame, pad = 14, nameH = 18;
  const cap = Math.max(136, Math.floor(Math.min(W, H) / 7 / 2) * 2);
  const boxes = [[0, H], [frame.top, H], [0, frame.bottom], [frame.top, frame.bottom]];
  const hit = (a, b) => a.l < b.r && b.l < a.r && a.t < b.b && b.t < a.b;
  // Seats at equal angles from the centre, or, when that crowds the narrow ends of a long oval,
  // at equal distances along it.
  const place = (s, [y0, y1], even) => {
    const rx = W / 2 - s / 2 - pad, ry = (y1 - y0 - nameH) / 2 - s / 2 - pad;
    if (rx <= 0 || ry <= 0) return null;
    const at = (a) => ({ x: W / 2 + rx * Math.cos(a), y: y0 + (y1 - y0 - nameH) / 2 + ry * Math.sin(a) + 4 });
    if (!even) return Array.from({ length: n }, (_, i) => at(-Math.PI / 2 + (2 * Math.PI * i) / n));
    const steps = 720, len = [0];
    for (let k = 1; k <= steps; k++) {
      const p = at(-Math.PI / 2 + (2 * Math.PI * k) / steps), q = at(-Math.PI / 2 + (2 * Math.PI * (k - 1)) / steps);
      len.push(len[k - 1] + Math.hypot(p.x - q.x, p.y - q.y));
    }
    let k = 0;
    return Array.from({ length: n }, (_, i) => {
      while (len[k + 1] < (len[steps] * i) / n) k++;
      return at(-Math.PI / 2 + (2 * Math.PI * k) / steps);
    });
  };
  const least = innerWidth < 700 || innerHeight < 500 ? 36 : 44;
  for (let s = cap; s >= least; s -= 2) {
    for (const [box, even] of boxes.flatMap((box) => [[box, false], [box, true]])) {
      const pts = place(s, box, even);
      if (!pts) continue;
      const gap = Math.min(...pts.map((p, i) => Math.hypot(p.x - pts[(i + 1) % n].x, p.y - pts[(i + 1) % n].y)));
      if (gap < s * 1.14) continue;
      const rects = pts.map((p, i) => {
        const half = Math.max(s / 2, Math.min(s + 40, (names[i] ?? '').length * 8.2 + 4) / 2);
        return { l: p.x - half, t: p.y - s / 2, r: p.x + half, b: p.y + s / 2 + 5 + nameH };
      });
      if (rects.some((r, i) => frame.blocks.some((b) => hit(r, b)) || rects.some((o, j) => j > i && hit(r, o)))) continue;
      return { s, pts };
    }
  }
  // Too many seats for the room: the smallest tokens, on the largest ellipse that fits.
  const pts = place(least, [frame.top, frame.bottom], true) ?? place(least, [0, H], true) ?? Array.from({ length: n }, () => ({ x: W / 2, y: H / 2 }));
  return { s: least, pts };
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
  const frame = boardFrame(g, drawer, acting), { W, H } = frame;
  lastFrame = frame;
  const { s, pts } = ringLayout(g.seats.length, frame, g.seats.map((st) => st.name));
  const rs = Math.round(Math.max(28, s * REMINDER_SIZES[S.reminderSize]));
  // The banner for tapping a player never covers a seat. On phones it takes the counts' row, and the
  // counts step aside meanwhile. Elsewhere it sits in the top row when that is clear, else at the
  // clear spot nearest the middle of the table, on one line or two.
  const at = g.seats.map((st, i) => (st.pos ? { x: st.pos.fx * W, y: st.pos.fy * H } : pts[i]));
  const clear = (l, t, w, h) => at.every((p) => p.x + s / 2 < l || p.x - s / 2 > l + w || p.y + s / 2 + 23 < t || p.y - s / 2 > t + h);
  const middle = () => {
    const ys = at.map((p) => p.y), mid = (Math.min(...ys) + Math.max(...ys)) / 2;
    for (const [w, h] of [[440, 40], [240, 60]]) {
      if (w > W - 24) continue;
      for (let d = 0; d < H / 2; d += 8) for (const y of [mid - h / 2 - d, mid - h / 2 + d]) if (y > frame.bar && y + h < frame.bottom && clear(W / 2 - w / 2, y, w, h)) return { top: y, left: W / 2, max: w };
    }
    return null;
  };
  const top = frame.banner;
  const banner = frame.countsTop > EDGE_ROW ? { top: frame.countsTop, left: innerWidth / 2, max: innerWidth - 24, counts: true }
    : (top && clear(top.left - 220, top.top, 440, 40) ? top : null) ?? middle() ?? { top: frame.bar, left: W / 2, max: Math.min(440, W - 24) };
  const focusSeats = S.ui.focus ? g.seats.flatMap((st, i) => (st.role === S.ui.focus ? [i] : [])) : [];
  const seats = g.seats.map((st, i) => {
    const p = at[i];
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
  const placing = (S.ui.placing || S.ui.choosing) && !hidden;
  return `<div class="board${S.ui.revealing ? ' revealing' : ''}">${boardBackground()}<div class="board-ui${frame.phone ? ' phone' : ''}${frame.cardSide ? '' : ' card-over'}${placing ? ' placing' : ''}" style="--side:${frame.side}px;--bar:${frame.bar}px">
    <div class="ring" style="width:${W}px" data-w="${W}" data-h="${H}" data-s="${s}" data-rs="${rs}">${seats}</div>
    <button type="button" class="board-block corner tl" data-a="home" aria-label="Home" title="Home">${icon('home')}</button>
    <button type="button" class="board-block corner tl4" data-a="boardsettings" aria-label="Grimoire settings" title="Grimoire settings">${icon('settings')}</button>
    <button type="button" class="board-block corner tl2" data-a="undo" aria-label="Undo" title="Undo" ${g.undo.length ? '' : 'disabled'}>${icon('undo')}</button>
    <button type="button" class="board-block corner tl3" data-a="redo" aria-label="Redo" title="Redo" ${g.redo?.length ? '' : 'disabled'}>${icon('redo')}</button>
    ${placing && banner.counts ? '' : countsView(g, frame.countsRight, frame.countsTop)}
    <button type="button" class="board-block corner tr${hidden ? ' armed' : ''}" style="right:${frame.right}px;top:${frame.eyeTop}px" data-a="eyemenu" aria-label="Show a card or hide the grimoire" title="Show a card or hide the grimoire">${icon(hidden ? 'hide' : 'show')}</button>
    <div class="bluffs"><small>Demon's Bluffs</small><button type="button" data-a="bluffs" aria-label="Set bluffs" ${hidden ? 'disabled' : ''}>${[0, 1, 2].map((j) =>
    `<span class="well${!g.bluffs[j] && g.phase === 0 && needsBluffs(g) && g.seats.every((st) => st.role) ? ' wanted' : ''}">${g.bluffs[j] && !hidden ? token(g.bluffs[j], frame.well - 4, { named: false }) : ''}</span>`).join('')}</button></div>
    <div class="board-block plaque" style="right:${frame.right}px"><button type="button" class="plaque-main" data-a="panel">
      <span class="phase">${icon(phaseIcon, 18)}<b>${phaseName(g.phase)}</b>${g.phase ? `<span class="time" title="Game time">${clock(gameTime(g))}</span>` : ''}${icon(S.ui.panel ? 'chevronDown' : 'chevronUp', 14)}</span>
      ${isDay(g) ? quickReading(g) : ''}</button>${isDay(g) ? quickKey(g) : ''}</div>
    ${railView()}
    ${acting ? actionPanel(g) : (actionShown = null, '')}
    ${S.ui.choosing ? `<div class="place-banner" style="top:${banner.top}px;left:${banner.left}px;max-width:${banner.max}px">Tap a player to show their character<button type="button" class="link" data-a="cancelchoose">Cancel</button></div>` : ''}
    ${S.ui.placing ? `<div class="place-banner" style="top:${banner.top}px;left:${banner.left}px;max-width:${banner.max}px">Tap a player for <b>${esc(S.ui.placing.label)}</b> <span>(${esc(ROLES[S.ui.placing.role].name)})</span><button type="button" class="link" data-a="cancelplace">Cancel</button></div>` : ''}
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
