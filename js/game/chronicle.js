'use strict';
// The Chronicle: the raw log of choices, told back as sentences per night and day.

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
    <button type="button" class="icon-btn ink" data-a="copybio" aria-label="Copy as text" title="Copy as text">${icon(S.ui.copied ? 'check' : 'copy', 18)}</button>${widenKey()}</div>
    ${chronicleList(g.log ?? [], g.phase, false, true)}`;
}
