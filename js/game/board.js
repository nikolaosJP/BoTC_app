'use strict';
// The board: the bag, seats in a ring, reminders, undo and the side drawer.

// Everyone at the table may know these: how many play, live and can vote, and the votes an
// execution needs, half of the living rounded up.
// From 7 players the Demon is shown 3 bluffs; Teensyville (5 or 6 players) has none.
const needsBluffs = (g) => g.seats.length >= 7 && g.bluffs.filter(Boolean).length < 3;
// The plaque's second line: who lives, and the raised hands an execution needs.
function countsLine(g) {
  const alive = g.seats.filter((st) => !st.dead).length, need = Math.ceil(alive / 2);
  return `<span class="counts" title="${alive} of ${g.seats.length} players alive. ${need} votes needed to execute: half the living, rounded up."><span>${icon('players', 13)}<b>${alive}</b>&nbsp;/&nbsp;${g.seats.length} alive</span><span aria-label="${need} votes to execute">${icon('hand', 13)}<b>${need}</b></span></span>`;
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

// The board's frame, after the original's (boardLayout.ts and boardGeometry.ts): Undo and Redo in
// the top left, the eye in the top right, the bluffs and the phase plaque at the foot. The
// drawer docks when the remaining space can fit a usable board and otherwise overlays it. An upright window
// keeps its foot as a band the seats stay above; on its side the ring may rise between the corners.
// A list opens as the original's does: a paper drawn out from the tabs on the right edge, to a
// first stop that shows names and a second, the whole paper, for reading. Where the seats keep a
// board worth reading beside the paper they move aside and stay in view. Where they cannot, as on
// an upright phone, nothing moves: the paper lies over them, a pull draws it back for a look, and a
// tap on the board puts it away.
let lastFrame = null; // the frame the board was last drawn in, for menus that open from its controls
const TABS = 32, TOOLBAR = 68, EDGE = 12; // TABS: the index tabs' width, slimmer than the original's 40
// The paper's two stops, reached by its key or by pulling it. A phone's first stop is the original's
// 168 px, and wider, for the abilities it prints, by whatever a board of 320 px can spare.
// Both in screen pixels, at the interface's scale u.
const compactWidth = (vw, pocket, u) => (pocket ? Math.max(168, Math.min(240, vw - TABS - 320)) : (vw <= 480 ? 168 : 192) * u);
const maximumWidth = (vw, u) => Math.max(0, Math.min(540 * u, vw <= 480 ? vw - TABS - 8 : Math.floor(vw * 0.6)));
// The interface's scale: 1 on a phone and in any window whose shorter side is under 640 px, then
// rising smoothly with that side, to about 1.15 on a tablet, 1.2 on a laptop, 1.5 on a 1080p monitor
// and 1.9 on a 1440p one. The controls, the paper, the menus and the sheets are drawn at it (css: --ui), so they
// keep their size beside seats that grow with the screen; the board's layout works in it too.
const uiScale = () => Math.round(Math.min(1.9, Math.max(1, 1 + (Math.min(innerWidth, innerHeight) - 640) / 860)) * 1000) / 1000;
const widenKey = () => `<button type="button" class="icon-btn ink widen" data-a="widen" aria-label="${S.ui.wide ? 'Narrower' : 'Wider'}" title="${S.ui.wide ? 'Narrower: beside the seats' : 'Wider: the whole paper'}">${icon(S.ui.wide ? 'chevronRight' : 'back', 18)}</button>`;
// CSS resolves the device insets in pixels, including landscape cutouts.
function safeViewport() {
  const style = getComputedStyle(document.documentElement);
  const inset = edge => parseFloat(style.getPropertyValue('--safe-' + edge)) || 0;
  const left = inset('left'), top = inset('top');
  return { left, top, width: innerWidth - left - inset('right'), height: innerHeight - top - inset('bottom') };
}
function boardFrame(g, drawer) {
  const { width: vw, height: vh } = safeViewport();
  const upright = vh >= vw, phone = vw < 768;
  const pocket = upright ? vw < 600 : vh < 500; // a phone, either way up
  // The controls' sizes in screen pixels: the interface's own, at its scale.
  const u = uiScale(), T = TABS * u, TB = TOOLBAR * u, E = EDGE * u;
  const mw = maximumWidth(vw, u), cw = Math.min(compactWidth(vw, pocket, u), mw);
  // While the paper is pulled by hand its width follows the finger and the seats wait where they were.
  const pull = drawer ? S.ui.pull : null;
  const stop = S.ui.wide ? mw : cw, dw = pull ? pull.w : stop;
  // A screen this size keeps the board beside the paper narrower than a large one does.
  const compact = vw < 1200 || vh < 560;
  const short = vh < 560;
  const well = phone ? 46 : 62; // the Demon's bluffs: the original's sizes
  const bluffs = { width: (3 * (well + 2) + 2) * u, height: (well + 2 + (short ? 0 : 16)) * u };
  const plaqueW = vw < 380 ? 140 : 160, plaqueH = isDay(g) ? 104 : 64; // in the interface's own pixels
  const keys = { left: E, top: E, width: (2 * 48 + 2) * u, height: 50 * u };
  const toolbar = { left: vw - E - 48 * u, top: E, width: 48 * u, height: 50 * u };
  const choosing = !!(S.ui.placing || S.ui.choosing) && !g.hidden;
  const n = g.seats.length;
  // The seats in the column a paper of some width leaves them.
  const seated = (reserve, docked) => {
    const side = T + reserve, columnWidth = vw - side;
    // Keep the plaque clear of the list when the board has room for both corners.
    const plaqueOffset = compact && docked && vw - dw >= (phone ? 350 : 390) ? dw : 0;
    // Beside the seats the paper's own top row asks for the player; over them it steps away, and
    // the words stand in a band at the foot.
    const asking = compact && docked && choosing;
    const selecting = compact && choosing && !asking;
    const footHeight = selecting ? 92 * u : 2 * E + Math.max(plaqueH * u, bluffs.height);
    const statusHeight = upright || selecting ? footHeight : 0;
    const controls = { top: [keys, toolbar], bottom: statusHeight ? [] : [
      { left: E, top: vh - E - bluffs.height, ...bluffs },
      { left: vw - plaqueOffset - E - plaqueW * u, top: vh - E - plaqueH * u, width: plaqueW * u, height: plaqueH * u }] };
    const around = fitRingAroundControls({ width: columnWidth, height: vh - statusHeight }, n, controls);
    // When it can't, the seats take the band between the toolbar and the foot, and scroll if they must.
    const band = Math.max(0, vh - TB - footHeight);
    const ring = around?.geometry ?? fitRing({ width: columnWidth, height: band }, n);
    return { side, columnWidth, plaqueOffset, asking, statusHeight, ring, top: around ? around.top : TB,
      visible: vh - (around ? statusHeight : footHeight) - (around ? around.top : TB) };
  };
  // The seats give the paper its width while they keep a board worth reading: the original's 520 px
  // upright or 760 on its side where a card also opens beside them, and 320 px on smaller screens.
  // A narrower column holds a ring but leaves no room between its seats for their reminders.
  const roomBeside = (w) => vw - T - w >= (compact ? 320 : upright ? 520 : 760);
  const reserve = !drawer ? 0 : pull ? pull.reserve : roomBeside(stop) ? stop : roomBeside(cw) ? cw : 0;
  const docked = !!drawer && !pull && reserve >= stop; // the paper covers no seat
  const seats = seated(reserve, docked);
  // The tabs centre between the toolbar and the plaque, and turn to icons when their words don't fit.
  // Both in the interface's own pixels, as the tabs are drawn in them.
  const clearance = plaqueH + 2 * EDGE;
  const iconTabs = vh / u - TOOLBAR - clearance < 470;
  // A phone's whole paper is a page: larger words, and an open night step with nothing folded.
  const page = pocket && !!drawer && stop >= 280 && S.ui.wide;
  return { u, E, TB, vw, vh, pocket, page, compact, upright, phone, docked, covering: !!drawer && reserve < dw, reserve, dw, cw, mw, well, short, plaqueW, plaqueH,
    keys, toolbar, clearance, iconTabs, ...seats };
}

// The plus on a seat's rim that adds a reminder, as the original has it. A mouse reveals it by
// pointing at the seat; touch reaches the same window from the seat's menu. It sits in whichever
// upper gap lies further from the reminders, which point to the middle, and stays clear of the
// token's centre, where a click belongs to the seat.
const PLUS_CORNERS = [-140, -40].map((d) => ({ x: Math.cos(d * Math.PI / 180), y: Math.sin(d * Math.PI / 180) }));
function addBadge(st, p, s, W, H, i) {
  const ix = W / 2 - p.x, iy = H / 2 - p.y, len = Math.hypot(ix, iy) || 1;
  const c = PLUS_CORNERS.reduce((best, k) => (k.x * ix + k.y * iy) / len < (best.x * ix + best.y * iy) / len - 0.01 ? k : best);
  const hit = Math.min(44, Math.round(s * 0.6));
  return `<button type="button" class="add-rem" data-a="seatrem" data-i="${i}" style="left:${Math.round(s / 2 * (1 + c.x) - hit / 2)}px;top:${Math.round(s / 2 * (1 + c.y) - hit / 2)}px;width:${hit}px;height:${hit}px" aria-label="Add a reminder to ${esc(st.name)}" title="Add a reminder">${icon('add', 16)}</button>`;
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
  const frame = boardFrame(g, drawer);
  lastFrame = frame;
  const { size: s, positions: pts, band } = frame.ring, W = band.width, H = band.height;
  const left = Math.max(0, (frame.columnWidth - W) / 2); // a band wider than the column (very narrow windows) starts at its edge
  const rs = Math.round(Math.max(28, s * REMINDER_SIZES[S.reminderSize]));
  // A hand-positioned seat may be closer to the edge after rotation.
  const at = g.seats.map((st, i) => st.pos ? {
    x: Math.max(s / 2, Math.min(W - s / 2, st.pos.fx * W)),
    y: Math.max(s / 2, Math.min(H - s / 2 - 18, st.pos.fy * H)),
  } : pts[i]);
  // The banner for tapping a player never covers a seat: in the top row between the keys and the
  // toolbar when that is clear, else at the clear spot nearest the middle of the table, on one line
  // or two, else docked at an upright board's foot over the bluffs and the plaque, as the original
  // docks its vote there.
  const below = s / 2 + SEAT_METRICS.nameGap + nameHeightAt(s);
  const clear = (l, t, w, h) => at.every((p) => p.x + left + s / 2 < l || p.x + left - s / 2 > l + w || p.y + frame.top + below < t || p.y + frame.top - s / 2 > t + h);
  const middle = () => {
    const ys = at.map((p) => p.y + frame.top), mid = (Math.min(...ys) + Math.max(...ys)) / 2, cx = left + W / 2;
    for (const [w, h] of [[440 * frame.u, 40 * frame.u], [240 * frame.u, 60 * frame.u]]) {
      if (w > frame.columnWidth - 24) continue;
      for (let d = 0; d < frame.vh / 2; d += 8) for (const y of [mid - h / 2 - d, mid - h / 2 + d]) {
        if (y > frame.TB && y + h < frame.vh - frame.statusHeight && clear(cx - w / 2, y, w, h)) return { top: y, left: cx, max: w };
      }
    }
    return null;
  };
  const gapL = frame.keys.left + frame.keys.width + 8, gapR = frame.toolbar.left - 8, gapW = Math.min(440 * frame.u, gapR - gapL);
  const banner = frame.compact ? { left: frame.vw / 2, max: frame.vw - 24, top: frame.vh - 86, foot: true }
    : (gapW >= 300 && clear((gapL + gapR) / 2 - gapW / 2, frame.E, gapW, 48 * frame.u) ? { top: frame.E + 4, left: (gapL + gapR) / 2, max: gapW } : null)
    ?? middle() ?? (frame.upright ? { top: frame.vh - frame.E - 48 * frame.u, left: frame.vw / 2, max: frame.vw - 24, foot: true } : { top: frame.TB, left: frame.vw / 2, max: Math.min(440 * frame.u, frame.vw - 24) });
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
      ${!hidden && g.phase <= 1 && unprepared(st.role).length ? `<span class="prep-badge" title="Setup needed before the first night: ${esc(unprepared(st.role).join(', '))}"></span>` : ''}
      <span class="seat-name">${esc(st.name)}</span>${hidden || S.ui.placing || S.ui.choosing ? '' : addBadge(st, p, s, W, H, i)}</span>`;
  }).join('');
  const phaseIcon = g.phase === 0 ? 'setup' : g.phase % 2 ? 'order' : 'sun';
  const placing = (S.ui.placing || S.ui.choosing) && !hidden;
  // The paper is drawn at the interface's scale, so its width is given in its pixels.
  const ui = [frame.pocket && 'pocket', frame.page && 'page', frame.covering && 'covering', frame.plaqueOffset && 'side-plaque', frame.compact && 'compact', frame.phone && 'phone', placing && 'placing', frame.iconTabs && 'icon-tabs', frame.short && 'short', placing && !frame.asking && banner.foot && 'banner-foot'].filter(Boolean).join(' ');
  return `<div class="board${S.ui.revealing ? ' revealing' : ''}">${boardBackground()}<div class="board-ui ${ui}" style="--side:${frame.side / frame.u}px;--drawer:${frame.dw / frame.u}px;--clearance:${frame.clearance}px;--plaque-width:${frame.plaqueW}px">
    <div class="ring-scroll" style="top:${frame.top}px;width:${frame.columnWidth}px;height:${frame.visible}px">
      <div class="ring${s < SEAT_METRICS.largeName.from ? ' small-names' : ''}" style="left:${left}px;width:${W}px;height:${H}px" data-w="${W}" data-h="${H}" data-s="${s}" data-rs="${rs}">${seats}</div></div>
    <div class="board-block corner tl"><button type="button" data-a="undo" aria-label="Undo" title="Undo" ${g.undo.length ? '' : 'disabled'}>${icon('undo')}</button><button type="button" data-a="redo" aria-label="Redo" title="Redo" ${g.redo?.length ? '' : 'disabled'}>${icon('redo')}</button></div>
    <div class="board-block corner tr"><button type="button" class="${hidden ? 'armed' : ''}" data-a="eyemenu" aria-label="Show a card, hide the grimoire, settings and more" title="Show a card, hide the grimoire, settings and more">${icon(hidden ? 'hide' : 'show')}</button></div>
    <div class="bluffs"><small>Demon's Bluffs</small><button type="button" data-a="bluffs" aria-label="Set bluffs" ${hidden ? 'disabled' : ''}>${[0, 1, 2].map((j) =>
    `<span class="well${!g.bluffs[j] && g.phase === 0 && needsBluffs(g) && g.seats.every((st) => st.role) ? ' wanted' : ''}">${g.bluffs[j] && !hidden ? token(g.bluffs[j], frame.well - 4, { named: false }) : ''}</span>`).join('')}</button></div>
    <div class="board-block plaque"><button type="button" class="plaque-main" data-a="panel">
      <span class="phase">${icon(phaseIcon, 18)}<b>${phaseName(g.phase)}</b>${g.phase ? `<span class="time" title="Game time">${clock(gameTime(g))}</span>` : ''}${icon(S.ui.panel ? 'chevronDown' : 'chevronUp', 14)}</span>
      ${countsLine(g)}${isDay(g) ? quickReading(g) : ''}</button>${isDay(g) ? quickKey(g) : ''}</div>
    ${railView(frame)}
    ${frame.asking ? '' : S.ui.choosing ? `<div class="place-banner" style="top:${banner.foot ? 'auto' : banner.top / frame.u + 'px'};left:${banner.left / frame.u}px;max-width:${banner.max / frame.u}px">Tap a player to show their character<button type="button" class="link" data-a="cancelchoose">Cancel</button></div>` : ''}
    ${frame.asking ? '' : S.ui.placing ? `<div class="place-banner" style="top:${banner.foot ? 'auto' : banner.top / frame.u + 'px'};left:${banner.left / frame.u}px;max-width:${banner.max / frame.u}px">Tap a player for <b>${esc(S.ui.placing.label)}</b> <span>(${esc(ROLES[S.ui.placing.role].name)})</span><button type="button" class="link" data-a="cancelplace">Cancel</button></div>` : ''}
  </div></div>`;
}

function railView(frame = lastFrame) {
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
  const tabIcon = { chars: icon('script', 18), first: `${icon('order', 18)}<sup>1</sup>`, other: `${icon('order', 18)}<sup>2+</sup>`, bio: icon('book', 18) };
  const segment = `<div class="segment"><button type="button" class="${S.ui.all ? '' : 'on'}" data-a="inplay">In play</button><button type="button" class="${S.ui.all ? 'on' : ''}" data-a="all">All</button></div>`;
  // While a player is being chosen beside an open paper, its top row asks for them and nothing moves.
  const head = frame.asking ? `<div class="drawer-head asking" role="status">${S.ui.choosing ? '<span>Tap a player to show their character</span>'
    : `<span>Tap a player for <b>${esc(S.ui.placing.label)}</b> <small>(${esc(ROLES[S.ui.placing.role].name)})</small></span>`}<button type="button" class="link" data-a="${S.ui.choosing ? 'cancelchoose' : 'cancelplace'}">Cancel</button></div>`
    : tab === 'bio' ? '' : `<div class="drawer-head">${segment}${widenKey()}</div>`;
  return `<div class="rail${tab ? ' open' : ''}${frame?.docked ? ' docked' : ''}">
    <div class="tabs">${tabs.map(([k, label]) => `<button type="button" class="tab${tab === k ? ' on' : ''}" data-tab="${k}" aria-expanded="${tab === k}" aria-label="${label}" title="${label}"><span class="tab-word">${label}</span><span class="tab-icon">${tabIcon[k]}</span></button>`).join('')}</div>
    ${tab ? `<aside class="drawer${tab === 'bio' ? ' bio-drawer' : ''}">${head}
      <div class="drawer-body" data-list="${tab}">${body}</div></aside>` : ''}</div>`;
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
  // A row shows its name until it is tapped, as the original's do: then a character shows its
  // ability, and a night step its ability, reminder tokens and Done. Under either, one quiet line
  // opens on the notes and the wiki. The whole paper is for reading, so there
  // every row shows its text.
  const inlineNight = !reading && open; // an open night step unfolds under its row at every size
  const more = reading && open ? `<div class="ref-more-row">${moreFold(id)}</div>` : '';
  const showText = (reading && open) || (!inlineNight && S.ui.wide && text);
  return `<button type="button" aria-expanded="${open}" class="ref ${kind}${open ? ' open' : ''}${done ? ' done' : ''}${seats.length && seats.every((i) => S.game.seats[i].dead) ? ' gone' : ''}" ${reading ? `data-focus="${id}"` : `data-act="${id}"`}>
    <img src="${img}" alt=""><span><b>${esc(name)}${PREPARE[id] && S.ui.drawer === 'first' ? `<i class="prep-star${unprepared(id).length ? ' due' : ''}" title="Needs setup before the first night"></i>` : ''}</b>${seats.length ? `<small>${seats.map((i) => esc(S.game.seats[i].name) + (S.game.seats[i].shown === id ? ' (sees)' : '')).join(', ')}</small>` : ''}</span>
    ${showText ? `<p>${fmt(text)}</p>` : ''}</button>${more}${inlineNight ? actionPanel(S.game) : ''}`;
}
