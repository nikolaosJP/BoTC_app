'use strict';
// Home: the cover with its scenery, the dealt fan of tokens and the menu.

let fan = null;
// The main page's painted village: birds and three smoking chimneys over the picture.
function chimney(depth) {
  const wisps = Array.from({ length: 12 }, (_, i) => `<i style="--phase:${-i / 12}"></i>`);
  return `<span class="chimney ${depth}">${wisps.join('')}</span>`;
}
const villagePainting = `<span class="painting">${flock('high-flight')}${chimney('near')}${chimney('middle')}${chimney('distant')}</span>`;
function homeView() {
  if (!fan) fan = shuffle(Object.keys(ROLES).filter((id) => ROLES[id].team !== 'traveller')).slice(0, 3);
  const scene = S.theme;
  const landscape = {
    village: villagePainting,
    belfry: `${starlight}${bellTower()}<span class="roofs"></span>`,
    woodland: `<span class="wood"></span><span class="glow"></span>${lantern()}${lantern(true)}${leaves}${fireflies}`,
  }[scene];
  const motes = scene === 'woodland' ? '' : `<span class="motes">${Array.from({ length: 18 }, (_, i) =>
    `<i style="left:${(i * 47.31) % 100}%;top:${26 + ((i * 31.7) % 74)}%;animation-delay:${-i * 0.71}s;animation-duration:${6 + (i % 7)}s"></i>`).join('')}</span>`;
  const side = innerWidth >= 520 && innerHeight <= 600 && innerWidth > innerHeight;
  const wide = !side && innerWidth >= 900;
  const key = (kind, ic, name, href, hint = '') => `<button type="button" class="key ${kind}" data-go="${href}">${icon(ic)}<span>${esc(name)}${hint ? `<small>${esc(hint)}</small>` : ''}</span>${kind !== 'play' ? icon('chevronRight', 18) : ''}</button>`;
  const g = S.game;
  return `<div class="home-cover cover-${scene} is-ready${side ? ' side' : wide ? ' wide' : ''}" data-dealt="true" data-current="${!!g}">
    <span class="landscape" data-scenery aria-hidden="true"><span class="heavens"></span>${landscape}<span class="haze"></span>${motes}</span>
    <div class="texture"></div><div class="felt-edges"></div>
    <div class="sheet">
      <header class="identity">
        <div class="cards"><div class="fan">${fan.map((id, i) => `<div class="disc">${token(id, i === 2 ? 145 : 126, { named: false })}</div>`).join('')}</div></div>
        <h1>BotC Grimoire${scene === 'belfry' ? '<span>Storyteller</span>' : ''}</h1>
        <svg class="emblem" viewBox="-130 -11 260 22" fill="currentColor" aria-hidden="true"><path d="M-129 0L-34-.75 -23 0 -34 .75ZM129 0L34-.75 23 0 34 .75Z"/><path d="M-18-3l2.2 3-2.2 3-2.2-3ZM18-3l2.2 3-2.2 3-2.2-3Z"/><path d="M1-9A9.1 9.1 0 1 0 8.5 4 8.2 8.2 0 0 1 1-9ZM5-8Q5-4 9-4 5-4 5 0 5-4 1-4 5-4 5-8Z"/></svg>
      </header>
      <div class="controls">
        ${g ? key('play', 'resume', 'Resume', '#/game', `${script(g.edition).name}, ${g.seats.length} players`) + key('another', 'play', 'New game', '#/new')
    : key('play', 'play', 'New game', '#/new')}
        <nav class="shortcuts">${key('library', 'scroll', 'Scripts', '#/scripts')}${key('past', 'archive', 'History', '#/history')}</nav>
      </div>
    </div>
    <footer><img src="assets/community/ccc-parchment.webp" alt="Community created content"><button type="button" data-a="about">${icon('info', 18)}About this app</button></footer>
  </div>`;
}
const aboutSheet = () => sheet('About this app', `<p class="prose">BotC Grimoire is a digital grimoire for Blood on the Clocktower Storytellers. Keep the seating circle,
  character tokens, reminders and night order on one screen. You resolve abilities, decide who dies and call the winner. The app records your choices.</p>
  <p class="prose">This is a modified version of <a href="https://github.com/btroussel/botcgrimoire" target="_blank" rel="noopener">BotC Grimoire</a>
  by Benoît Roussel and contributors, used under the MIT licence. The design, artwork and most of the app are their work.</p>
  <p class="prose muted">A free, non-commercial fan project with no affiliation to The Pandemonium Institute. The character art, ability text and name belong to them.</p>
  <img class="ccc" src="assets/community/ccc-parchment.webp" alt="Community created content">`);
