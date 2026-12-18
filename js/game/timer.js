'use strict';
// The setup checklist and the day's discussion timer.

// As in the original: every day has a timer, 30 seconds per living player (15 s to 1 h), set by
// the half minute, or by 15 seconds under a minute. Until touched it follows the count of the living.
const TIMER = { shortest: 15_000, longest: 3_600_000 };
const isDay = (g) => g.phase > 0 && g.phase % 2 === 0;
const gameTime = (g) => (g.phase && g.startedAt ? Date.now() - g.startedAt : 0);
const clampTime = (ms) => Math.max(TIMER.shortest, Math.min(TIMER.longest, ms));
const perPlayer = (g) => clampTime(g.seats.filter((st) => !st.dead).length * 30_000);
const dayLength = (g) => g.dayLength ?? perPlayer(g);
const defaultTimer = (g) => ({ duration: dayLength(g), remaining: dayLength(g), deadline: null });
// The setup row that sets every day's length, kept quiet: most games use the default.
// Setup, once characters are dealt: what is ready and what still wants doing before the first night.
function setupChecklist(g, empty) {
  const len = dayLength(g), bluffs = g.bluffs.filter(Boolean), wanted = g.seats.length >= 7;
  // Each mark is a small token: the parchment disc with its raised edge, a line icon inked on it.
  const mark = (state) => `<span class="check ${state}" style="${tokenShadow(32)}">${icon({ done: 'check', todo: 'alert', time: 'timer', skip: 'minus' }[state], 18)}</span>`;
  const item = (state, title, text, side = '') => `<li class="${state}">${mark(state)}<div><b>${title}</b><span>${text}</span></div>${side}</li>`;
  const characters = empty
    ? item('todo', 'Characters', `${empty === 1 ? '1 seat has' : `${empty} seats have`} no character. Tap a seat, then Change character.`)
    : item('done', 'Characters', 'Every seat has a character.');
  const bluffRow = !wanted ? item('skip', "Demon's bluffs", `Not used with ${g.seats.length} players.`)
    : bluffs.length === 3 ? item('done', "Demon's bluffs", bluffs.map((id) => ROLES[id].name).join(', '),
      `<button type="button" class="mini-bluffs" data-a="bluffs" aria-label="Change the Demon's bluffs" title="Change">${bluffs.map((id) => token(id, 30, { named: false })).join('')}</button>`)
    : item('todo', "Demon's bluffs", 'The Demon learns 3 good characters not in play.', '<button type="button" class="btn small" data-a="bluffs">Choose</button>');
  const timer = item('time', 'Day timer', g.dayLength ? `Every day starts at ${clock(len)}. <button type="button" class="link quiet-link" data-a="daylenauto">Use 30 s a player</button>` : '30 s for each living player.',
    `<span class="mini-stepper"><button type="button" class="timer-step" data-a="daylensub" aria-label="Shorter days" ${len <= TIMER.shortest ? 'disabled' : ''}>−</button><b>${clock(len)}</b>
      <button type="button" class="timer-step" data-a="daylenadd" aria-label="Longer days" ${len >= TIMER.longest ? 'disabled' : ''}>+</button></span>`);
  const prep = preparing(g), left = prep.filter((id) => unprepared(id).length);
  const prepRow = prep.length ? item(left.length ? 'todo' : 'done', 'Before the first night', `${left.length ? 'Place these reminders before waking anyone:' : 'Setup reminders are placed.'}
    <span class="prep-list">${prep.map((id) => {
      const zero = id === 'librarian' && !unprepared(id).length && !placedOf(id, 'Outsider').length;
      // One chip per token: tap to place it, or to move it once placed; the × takes it off. A character's
      // chips stay together on one line.
      const chips = PREPARE[id].map((label) => {
        const at = placedOf(id, label)[0];
        return at ? `<span class="prep-chip done"><button type="button" data-place="${id}|${esc(label)}" title="Move ${esc(label)}">${icon('check', 12)}${esc(label)} · ${esc(g.seats[at[0]].name)}</button><button type="button" class="x" data-unplace="${at[0]}:${at[1]}" aria-label="Take ${esc(label)} off" title="Take it off">${icon('close', 11)}</button></span>`
          : `<button type="button" class="chip" data-place="${id}|${esc(label)}">${esc(label)}</button>`;
      }).join('');
      return `<span class="prep"><img src="${art(id)}" alt=""><b>${esc(ROLES[id].name)}</b>${zero ? '<small>No Outsider in play: learns zero</small>' : `<span class="prep-chips">${chips}</span>`}
        <span class="prep-ability">${esc(ROLES[id].ability)}</span></span>`;
    }).join('')}</span>`) : '';
  const ready = !empty && (!wanted || bluffs.length === 3) && !left.length;
  return `<p class="setup-lead">${ready ? 'All set. Let the game begin!' : 'Almost ready for the first night.'}</p><ul class="checklist">${characters}${bluffRow}${prepRow}${timer}</ul>`;
}
const timerOf = (g) => g.timer ?? defaultTimer(g);
const timerLeft = (t) => (t.deadline ? Math.max(0, Math.min(t.remaining, t.deadline - Date.now())) : t.remaining);
const timerStep = (left, add) => ((add ? left < 60_000 : left <= 60_000) ? 15_000 : 30_000);
const timerText = (t) => clock(Math.ceil(timerLeft(t) / 1000) * 1000);
function changeTimer(action) {
  const g = S.game, t = { ...timerOf(g) }, now = Date.now(), left = timerLeft(t);
  if (action === 'start' && left > 0) Object.assign(t, { remaining: left, deadline: now + left });
  if (action === 'pause') Object.assign(t, { remaining: left, deadline: null });
  if (action === 'reset') Object.assign(t, { remaining: t.duration, deadline: null });
  if (action === 'last' && left === 0) Object.assign(t, { remaining: 15_000, deadline: now + 15_000 }); // a last call
  if (action === 'add' || action === 'sub') {
    const delta = action === 'add' ? timerStep(left, true) : -timerStep(left, false);
    const duration = Math.max(TIMER.shortest, Math.min(TIMER.longest, t.duration + delta));
    const remaining = Math.max(0, Math.min(TIMER.longest, left + duration - t.duration));
    Object.assign(t, { duration, remaining, deadline: t.deadline ? now + remaining : null });
  }
  g.timer = t;
}
function dayTimerControls(g) {
  const t = timerOf(g), left = timerLeft(t), running = !!t.deadline && left > 0;
  const sub = timerStep(left, false) / 1000, add = timerStep(left, true) / 1000;
  return `<div class="day-timer">
    <button type="button" class="icon-btn ink" data-a="timerreset" aria-label="Reset" title="Reset" ${!running && left === t.duration ? 'disabled' : ''}>${icon('reset')}</button>
    <span class="timer-row"><button type="button" class="timer-step" data-a="timersub" aria-label="Subtract ${sub} seconds" ${t.duration <= TIMER.shortest ? 'disabled' : ''}>−${sub} s</button>
      <b class="timer-reading${left === 0 ? ' up' : ''}" role="timer">${timerText(t)}</b>
      <button type="button" class="timer-step" data-a="timeradd" aria-label="Add ${add} seconds" ${t.duration >= TIMER.longest ? 'disabled' : ''}>+${add} s</button></span>
    <button type="button" class="icon-btn ink" data-a="${running ? 'timerpause' : 'timerstart'}" aria-label="${running ? 'Pause' : left === t.duration ? 'Start' : 'Resume'}" title="${running ? 'Pause' : left === t.duration ? 'Start' : 'Resume'}" ${left === 0 ? 'disabled' : ''}>${icon(running ? 'pause' : 'play')}</button>
  </div>${left === 0 ? '<p class="time-up" role="alert">Time is up</p>' : ''}`;
}
// The plaque's quick key: start, pause, or once time is up a 15 second last call.
const quickReading = (g) => {
  const t = timerOf(g);
  return `<span class="quick-reading">${icon('timer', 16)}<b class="timer-reading${timerLeft(t) === 0 ? ' up' : ''}">${timerText(t)}</b></span>`;
};
function quickKey(g) {
  const t = timerOf(g), left = timerLeft(t), running = !!t.deadline && left > 0;
  const label = left === 0 ? 'Add 15 seconds' : running ? 'Pause' : left === t.duration ? 'Start' : 'Resume';
  return `<button type="button" class="quick-key${running ? ' running' : ''}${left === 0 ? ' last' : ''}" data-a="${left === 0 ? 'timerlast' : running ? 'timerpause' : 'timerstart'}" aria-label="${label}" title="${label}">
    ${left === 0 ? '+15 s' : icon(running ? 'pause' : 'play', 16)}</button>`;
}
