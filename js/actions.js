'use strict';
// Everything a button can do, by its data-a name.

const close = () => { const keep = { revealing: S.ui.revealing, drawer: S.ui.drawer, wide: S.ui.wide, all: S.ui.all, focus: S.ui.focus, cardText: S.ui.cardText, action: S.ui.action }; S.ui = keep; };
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
    g.phase++; g.phaseStart = Date.now(); if (g.phase === 1) g.startedAt ??= Date.now(); g.timer = isDay(g) ? { ...defaultTimer(g), deadline: Date.now() + dayLength(g) } : null; g.nightDone = []; close(); S.ui.action = null; S.ui.focus = null; if (g.phase % 2) { S.ui.drawer = g.phase === 1 ? 'first' : 'other'; } else if (lastFrame?.covering) S.ui.drawer = null; }, // a paper lying over the seats is put away for the day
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
  widen() { S.ui.wide = !S.ui.wide; },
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
  seatrem(t) { close(); S.ui.sheet = { type: 'reminder', seat: +t.dataset.i }; return 'overlay'; },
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
