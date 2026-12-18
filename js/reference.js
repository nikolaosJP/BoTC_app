'use strict';
// The rules explanation and the character wiki, both in our own words.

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
  return `<div class="wiki-page"><div class="wiki-top">${token(id, innerWidth < 600 ? 80 : 120, { named: true })}<div><h2>${esc(r.name)}</h2>
      <small class="label ${r.team}">${esc(TEAM_LABEL[r.team].replace(/s$/, ''))} · ${esc(DATA.editions[r.edition]?.name ?? '')}</small>
      <p class="wiki-ability">${inkNames(r.ability)}</p></div></div>
    <div class="rules-read">${sections}</div>
    <p class="muted rules-links"><a href="${wikiUrl(id)}" target="_blank" rel="noopener">${esc(r.name)} on the official wiki</a></p></div>`;
}
