'use strict';
// Overlays: sheets, menus and the card shown to a player.

// A sheet is modal, except the phase panel: as in the original, the board stays usable around it.
function sheet(title, body, { footer = '', status = '', right = '', modal = true, closable = true, wide = false } = {}) {
  return `${modal ? '<div class="scrim" data-a="close"></div>' : ''}<div class="sheet-window${wide ? ' wide' : ''}" role="dialog" aria-label="${esc(title)}">
    <div class="sheet-head">${frieze(false)}<div class="ink-texture"></div><div class="sheet-title"><span><b>${esc(title)}</b>${status ? `<small>${esc(status)}</small>` : ''}</span>
      ${right}${closable ? `<button type="button" class="icon-btn" data-a="close" aria-label="Close">${icon('close')}</button>` : ''}</div></div>
    <div class="sheet-body">${body}</div>${footer ? `<div class="sheet-foot">${footer}</div>` : ''}</div>`;
}
// The tokens on a card shown to the players, as large as the screen allows: in one row, or in rows of
// fewer, whichever gives the bigger tokens. Three bluffs on a phone are two over one.
function cardTokens(roles, width, height) {
  if (!roles.length) return '<div class="card-tokens"></div>';
  const gap = width < 600 ? 16 : 32, cap = roles.length > 1 ? 340 : 440, room = height * 0.6;
  let best = { size: 0, per: roles.length };
  for (let per = roles.length; per >= 1; per--) {
    const rows = Math.ceil(roles.length / per);
    const size = Math.floor(Math.min(cap, (width - 32 - (per - 1) * gap) / per, (room - (rows - 1) * gap) / rows));
    if (size > best.size) best = { size, per };
  }
  return `<div class="card-tokens" style="gap:${gap}px;max-width:${best.per * best.size + (best.per - 1) * gap}px">${roles.map((id) => cardToken(id, best.size)).join('')}</div>`;
}
function overlayView() {
  const ui = S.ui, g = S.game;
  if (ui.about) return aboutSheet();
  if (ui.sheet?.script || ui.sheet?.page) return SHEETS[ui.sheet.type]();
  if (!g || route().name !== 'game') return '';
  if (ui.card) {
    const c = ui.card, { width, height } = safeViewport();
    return `<div class="card-view" data-a="closecard"><div class="board-bg">${boardBackground()}</div>
      ${c.edit ? `<textarea class="card-words card-edit" data-cardedit rows="1" placeholder="Write your message" aria-label="Your message">${esc(S.ui.cardText ?? '')}</textarea>`
    : c.words ? `<p class="card-words${c.big || /^\d$/.test(c.words) ? ' huge' : ''}">${esc(c.words)}</p>` : ''}${cardTokens(c.roles ?? [], width, height)}
      ${c.caption ? `<p class="card-caption">${esc(c.caption)}</p>` : ''}<small class="card-hint">${c.edit ? 'Type your message, then tap outside it to close' : 'Tap anywhere to close'}</small></div>`;
  }
  if (ui.menu) {
    const i = ui.menu.seat, st = g.seats[i];
    const item = (a, ic, label) => `<button type="button" data-a="${a}">${icon(ic, 18)}${label}</button>`;
    return `<div class="scrim clear" data-a="close"></div><div class="menu">
      <button type="button" class="menu-title" data-a="rename">${esc(st.name)} ${icon('edit', 14)}</button>
      ${item('showseat', 'show', 'Show a card')}${item('addrem', 'add', 'Add a reminder')}<hr>
      ${item('change', 'character', 'Change character')}${disguiseOf(st) ? item('disguise', 'show', `What the ${ROLES[disguiseOf(st)].name} sees${(disguiseOf(st) === 'drunk' ? (st.role !== 'drunk' && st.role) : st.shown) ? `: ${ROLES[disguiseOf(st) === 'drunk' ? st.role : st.shown].name}` : ''}`) : ''}${st.role ? item('align', 'alignment', st.evil ? 'Make good' : 'Make evil') : ''}
      ${isDay(g) && !st.dead ? item('execute', 'flag', 'Executed') : ''}${item('death', 'skull', st.dead ? 'Mark alive' : 'Mark dead')}${st.dead ? item('ghost', 'players', st.ghost ? 'Use ghost vote' : 'Return ghost vote') : ''}</div>`;
  }
  // The eye: what the players may see, then the Grimoire's settings, ending the game, and the way home.
  if (ui.eyemenu) {
    return `<div class="scrim clear" data-a="close"></div><div class="menu">
      <button type="button" data-a="togglehide">${icon(g.hidden ? 'show' : 'hide', 18)}${g.hidden ? 'Show the grimoire' : 'Hide the grimoire'}</button>
      <button type="button" data-a="pickcard">${icon('character', 18)}Show a card</button><hr>
      <button type="button" data-a="boardsettings">${icon('settings', 18)}Grimoire settings</button>
      <button type="button" data-a="endgame">${icon('flag', 18)}End game</button><hr>
      <button type="button" data-a="home">${icon('home', 18)}Home</button></div>`;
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

// A sheet's tokens on a phone: as many to a row as keep each at 56 px or more, filling the row,
// and never larger than they are on a wider screen.
function gridToken(size) {
  if (innerWidth >= 600) return size;
  const room = Math.min(640, innerWidth - 24) - (innerWidth <= 560 ? 20 : 32) - 4, cols = Math.max(3, Math.floor((room + 8) / 64));
  return Math.min(size, Math.floor((room - (cols - 1) * 8) / cols));
}
const tokenGrid = (ids, attr, size, on = () => false) => `<div class="grid">${ids.map((id) =>
  `<button type="button" class="grid-item${on(id) ? ' on' : ''}" data-${attr}="${id}" aria-label="${esc(ROLES[id].name)}" aria-pressed="${on(id)}">${token(id, gridToken(size), { named: true, marks: false })}</button>`).join('')}</div>`;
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
    const sh = S.ui.sheet, edition = sh.edition ?? S.game.edition, sc = script(edition), url = sheetLink(edition);
    return sheet('Character sheet', `<div class="qr-box">${qrSvg(url, true)}<b>${esc(sc.name)}</b><small>${esc(url)}</small></div>`, {
      footer: `${sh.page ? '<button type="button" class="btn" data-a="close">Done</button>' : `<button type="button" class="btn" data-a="boardsettings">${icon('back', 18)}Grimoire settings</button>`}<a class="btn primary" href="${esc(url)}" target="_blank" rel="noopener">Open the sheet</a>`,
    });
  },
  rules() {
    return sheet('Rules', `<div class="rules-read">${rulesText()}</div>`,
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
    const grid = (list) => `<div class="grid">${list.map((r) => `<button type="button" class="grid-item" data-addrem="${r.role}|${esc(r.label)}" aria-label="${esc(r.label)}, ${esc(ROLES[r.role].name)}">${reminderToken(r, gridToken(76))}</button>`).join('')}</div>`;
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
