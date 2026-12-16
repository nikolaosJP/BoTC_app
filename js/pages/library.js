'use strict';
// Scripts, History and the Settings page.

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
function historyView() {
  const rows = S.past.map((g) => `<details class="past-game"><summary class="row static"><img src="${logo(g.edition)}" alt=""><span><b>${esc(g.name)}</b>
    <span>${g.players} players · ${g.winner ? `${g.winner} won` : 'No winner recorded'}</span><small>${esc(g.when)}</small></span>${(g.log ?? []).length ? `<small class="open-bio">Chronicle ${icon('chevronDown', 16)}</small>` : ''}</summary>
    ${(g.log ?? []).length ? `<div class="past-bio">${chronicleList(g.log, g.phase ?? 0, true, false)}</div>` : ''}</details>`).join('');
  return page('History', rows || `<div class="empty-state">${icon('archive', 40)}<b>No games yet</b><span>Games you end this session appear here. They're gone when you refresh the page.</span>
    <a class="btn primary" href="#/new">${icon('play', 18)}New game</a></div>`);
}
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
