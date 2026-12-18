'use strict';
// Night actions: the card for each character that wakes, what it shows and what it places.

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
  minioninfo: { first: [{ label: 'This is the Demon', words: 'This is the Demon' }] },
  demoninfo: { first: [{ label: 'These are your minions', words: 'These are your minions' }, { label: 'Not in play: the bluffs', words: 'These characters are not in play', from: 'bluffs' }] },
  // Trouble Brewing
  // These three are shown the character of the player their own reminder marks.
  washerwoman: { first: [{ label: 'A Townsfolk token', fromRem: 'Townsfolk', pick: ['townsfolk'], count: 1 }] },
  librarian: { first: [{ label: 'An Outsider token', fromRem: 'Outsider', pick: ['outsider'], count: 1 }] },
  investigator: { first: [{ label: 'A Minion token', fromRem: 'Minion', pick: ['minion'], count: 1 }] },
  undertaker: { other: [{ label: 'The executed player', seat: true, hint: 'Died Today' }] },
  ravenkeeper: { other: [{ label: 'The chosen player', seat: true }] },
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
// Under a tapped character in the drawer, one quiet line that opens on the Storyteller's notes and
// the way into the wiki.
const moreFold = (id) => {
  const notes = notesView(id);
  const wiki = WIKI[id] ? `<button type="button" class="wiki-link" data-wikiopen="${id}">${icon('book', 13)}Read in the wiki</button>` : '';
  return notes || wiki ? `<details class="ref-more"><summary>${icon('chevronRight', 12)}More</summary><div class="ref-more-body">
    ${notes ? `<section><h4>Keep in mind</h4>${notes}</section>` : ''}${wiki}</div></details>` : '';
};
// Characters told by a finger signal, a nod or a pointed finger: their card can record what they learned.
const HAND_INFO = ['chef', 'empath', 'fortuneteller', 'clockmaker', 'chambermaid', 'mathematician', 'oracle', 'juggler', 'seamstress', 'flowergirl', 'towncrier', 'dreamer', 'sage', 'barista'];
const learnedNow = (id) => [...(S.game.log ?? [])].reverse().find((e) => e.kind === 'learned' && e.role === id && e.phase === S.game.phase)?.text ?? '';
// The card slides in when a step opens, not on every redraw while it stays open.
let actionShown = null;
// The buttons for one entry: numbers and nods as rows of choices, players marked by a reminder
// as one button each, and everything else as one button.
// Whether a show can be given now. One that waits on its reminder, or has nothing in play to show,
// is left out of the drawer's step, whose reminder tokens already lead to it.
function showReady(entry, id) {
  const g = S.game;
  if (entry.seat) return true;
  if (entry.fromRem) return g.seats.some((st) => entry.pick.includes(ROLES[realRole(st)]?.team)) && markedRole(entry, id).placed;
  return !(entry.from && entry.from !== 'self' && !showRoles(entry.from, id).length);
}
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
// A character's reminder tokens in a row: tap one, then a player. The players holding one are named
// under it, and a tap on a name takes it back off.
function reminderTokens(id) {
  const g = S.game, placing = S.ui.placing, kinds = reminderKinds(id);
  if (!kinds.length) return '';
  return `<div class="act-tokens">${kinds.map(([label, count]) => {
    const placed = placedOf(id, label), armed = placing?.role === id && placing.label === label;
    return `<div class="act-tok${armed ? ' armed' : ''}"><button type="button" class="act-token" data-place="${id}|${esc(label)}" ${g.hidden ? 'disabled' : ''} aria-label="Place ${esc(label)}" title="${count > 1 ? `Place ${esc(label)} (up to ${count})` : `Place ${esc(label)}`}">${reminderToken({ role: id, label }, 44)}</button>
      ${placed.map(([i, k]) => `<button type="button" class="placed" data-unplace="${i}:${k}" title="Take it off">${esc(g.seats[i].name)} ${icon('close', 11)}</button>`).join('')}</div>`;
  }).join('')}</div>`;
}
function actionPanel(g, embedded = false) {
  const tab = S.ui.drawer, id = S.ui.action.id;
  const enter = !embedded && actionShown !== id;
  actionShown = id;
  const special = SPECIAL[id];
  const text = (special ? special[tab] : ROLES[id][tab]) ?? '';
  const seats = special ? [] : seatsOf(id);
  const img = special ? `assets/night/${id}.webp` : art(id, seats.length ? g.seats[seats[0]].evil : isEvil(id));
  const entries = SHOWS[id]?.[tab] ?? [];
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
  const list = nightRows(tab);
  // The ability is always in sight.
  const done = id === 'dawn' && g.phase % 2 ? `<button type="button" class="btn primary wide" data-a="dawnday">${icon('sun', 18)}Start ${phaseName(g.phase + 1)}</button>`
    : list.includes(id) ? `<button type="button" class="btn primary wide" data-a="actnext" aria-label="${list.indexOf(id) < list.length - 1 ? 'Done and advance to next step' : 'Done'}">${icon('check', 18)}${list.indexOf(id) < list.length - 1 ? 'Done · next' : 'Done'}</button>` : '';
  if (embedded) {
    // In the drawer, only what the step needs: the ability, its reminder tokens, a show that can be
    // given now, what they learned, and Done, with the notes and the wiki one quiet line away. Dusk,
    // Dawn and the evil team's waking have no ability: tonight's words are their main text.
    const ready = entries.map((entry, n) => (showReady(entry, id) ? showButtons(entry, n, id) : '')).join('');
    const quiet = ready ? `<div class="act-quiet">${ready}</div>` : '';
    const learned = HAND_INFO.includes(id) ? `<input class="field nofocus learned" data-learned="${id}" value="${esc(learnedNow(id))}" placeholder="They learned…" aria-label="What they learned (optional, for the chronicle)" title="Optional, for the chronicle" autocomplete="off">` : '';
    return `<section class="action-card" aria-label="${esc(special ? special.name : ROLES[id].name)}">
      <p class="act-main">${fmt(special ? text : ROLES[id].ability)}</p>${believes}${special ? '' : reminderTokens(id)}${quiet}${learned}${special ? '' : moreFold(id)}${done}
    </section>`;
  }
  const intro = `<header><img src="${img}" alt=""><div><b>${esc(special ? special.name : ROLES[id].name)}</b>${seats.length ? `<small>${seats.map((i) => esc(g.seats[i].name)).join(', ')}</small>` : ''}</div>
      <button type="button" class="icon-btn" data-a="closeaction" aria-label="Close">${icon('close', 20)}</button></header>
      ${special ? `<div class="act-tonight"><h4>${tab === 'first' ? 'First night' : 'Tonight'}</h4><p class="act-text">${fmt(text)}</p></div>`
    : `<div class="act-ability"><h4>Ability</h4><p>${fmt(ROLES[id].ability)}</p>${believes}${WIKI[id] ? `<button type="button" class="wiki-link" data-wikiopen="${id}">${icon('book', 13)}More in the wiki</button>` : ''}</div>
      ${NOTES[id] ? `<div class="act-ability"><h4>Keep in mind</h4>${notesView(id)}</div>` : ''}`}`;
  const tools = `${entries.length ? `<div class="act-group"><h4>Show</h4>${entries.map((entry, n) => showButtons(entry, n, id)).join('')}</div>` : ''}
    ${HAND_INFO.includes(id) ? `<div class="act-group"><h4>What they learned <small>Optional, for the chronicle</small></h4>
      <input class="field nofocus learned" data-learned="${id}" value="${esc(learnedNow(id))}" placeholder="For example: 1, yes, Seat 3" aria-label="What they learned" autocomplete="off"></div>` : ''}
    ${kinds.length ? `<div class="act-group"><h4>Reminders <small>${g.hidden ? 'Show the grimoire to place them' : 'Tap one, then a player'}</small></h4>${reminders}</div>` : ''}`.trim();
  return `<section class="action-card${enter ? ' enter' : ''}" aria-label="${esc(special ? special.name : ROLES[id].name)}">
    ${intro}${tools}${done}
  </section>`;
}
