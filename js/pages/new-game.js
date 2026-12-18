'use strict';
// New game: choose a script, pick the bag, and compose or import a script.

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
// How many players, and what that many are made of, as one panel: each column a value over its label.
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
