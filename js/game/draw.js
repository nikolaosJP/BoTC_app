'use strict';
// Let players draw: the velvet bag, its pile of tokens and the turning token.

// The open bag, ported from the original's bagPile.ts. Coordinates run from the centre of the
// bag's mouth in a 320 square; speeds are per 60 Hz frame. Discs may overlap a little so they pile
// up and the one on top slides off; velvet grips, so the heap settles and then sleeps.
const MOUTH = 0.39, REF = 320, ALLOW = 0.37, ALLOW_DRAG = 0.2, SLIDE = 0.05, DAMP = 0.88, GRIP = 0.12, BOWL = 0.0014, TUCK = 0.51;
const bagTokenSize = (radius, count) => radius * Math.min(0.64, Math.sqrt(5 / (count + 1)));
const pairKey = (a, b) => Math.min(a.at, b.at) * 1000 + Math.max(a.at, b.at);
const restack = (pile) => pile.discs.sort((a, b) => a.z - b.z).forEach((d, i) => { d.z = i; });
const topZ = (pile) => pile.discs.reduce((m, d) => Math.max(m, d.z), 0);
const above = (pile, d, under) => { if (d.z < under.z) { d.z = under.z + 0.5; restack(pile); } };
const wakePile = (pile) => { pile.asleep = false; pile.quiet = 0; };
// The tokens still in the bag, tipped in around the middle and left to slump to rest.
function openPile(places) {
  const radius = REF * MOUTH, token = bagTokenSize(radius, places.length);
  const spread = Math.min(radius - token * 0.6, token * 0.45 * Math.sqrt(places.length));
  const pile = { radius, token, contacts: new Set(), drag: null, finger: null, quiet: 0, asleep: false, slump: 260, loose: true,
    discs: places.map((at, z) => {
      const r = places.length === 1 ? 0 : Math.sqrt(Math.random()) * spread, a = Math.random() * Math.PI * 2;
      return { at, x: r * Math.cos(a), y: r * Math.sin(a), vx: 0, vy: 0, turn: (Math.random() - 0.5) * 140, spin: 0, z, hop: 0, fx: 0, fy: 0, press: [] };
    }) };
  for (let i = 0; i < 900 && (pile.slump > 0 || !pile.asleep); i++) stepPile(pile);
  pile.slump = 0; pile.loose = false;
  return pile;
}
function bound(pile, d) {
  const limit = pile.radius - pile.token * TUCK, r = Math.hypot(d.x, d.y);
  if (r <= limit) return;
  const nx = d.x / r, ny = d.y / r;
  const beyond = d.hop > 1 ? Math.max(0, Math.hypot(d.x - d.vx, d.y - d.vy) - limit) : 0;
  const reach = Math.min(r, limit + beyond * 0.62);
  d.x = nx * reach; d.y = ny * reach;
  const out = d.vx * nx + d.vy * ny;
  if (out > 0) { d.vx -= 1.4 * out * nx; d.vy -= 1.4 * out * ny; }
}
function stepPile(pile) {
  if (pile.asleep) return 0;
  const D = pile.token, discs = pile.discs, now = new Set();
  for (const d of discs) { d.fx = 0; d.fy = 0; d.press = []; }
  for (let i = 0; i < discs.length; i++) for (let j = i + 1; j < discs.length; j++) {
    const a = discs[i], b = discs[j];
    const dx = b.x - a.x, dy = b.y - a.y, d2 = dx * dx + dy * dy, key = pairKey(a, b), was = pile.contacts.has(key);
    if (d2 >= D * D * (was ? 1.08 : 1)) continue;
    now.add(key);
    const d = Math.sqrt(d2), nx = d ? dx / d : 1, ny = d ? dy / d : 0;
    const wa = a === pile.drag ? 0 : b === pile.drag ? 1 : 0.5, wb = a === pile.drag ? 1 : b === pile.drag ? 0 : 0.5;
    if (!was) {
      if (a === pile.drag) above(pile, a, b); else if (b === pile.drag) above(pile, b, a);
      else if (a.hop && !b.hop) above(pile, a, b); else if (b.hop && !a.hop) above(pile, b, a);
    }
    const minD = D * (1 - (wa === 0 || wb === 0 ? ALLOW_DRAG : ALLOW));
    if (d < minD + 1.5) { a.press.push(nx, ny); b.press.push(-nx, -ny); }
    if (d < minD) {
      const pen = (minD - d) * 0.55;
      a.x -= nx * pen * wa; a.y -= ny * pen * wa; b.x += nx * pen * wb; b.y += ny * pen * wb;
      const vn = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
      if (vn < 0) {
        const kick = -vn * 0.9;
        a.vx -= nx * kick * wa; a.vy -= ny * kick * wa; b.vx += nx * kick * wb; b.vy += ny * kick * wb;
        const across = (b.vx - a.vx) * -ny + (b.vy - a.vy) * nx;
        a.spin += across * 0.35 * wa; b.spin -= across * 0.35 * wb;
      }
    }
    const o = Math.max(0, 1 - d / D), up = a.z > b.z ? a : b, sign = up === b ? 1 : -1;
    if (up !== pile.drag) { up.fx += nx * sign * SLIDE * o; up.fy += ny * sign * SLIDE * o; }
  }
  pile.contacts = now;
  if (pile.slump > 0) pile.slump--;
  const f = pile.finger;
  let energy = 0;
  for (const d of discs) {
    if (d === pile.drag) continue;
    // A finger in the heap pushes discs aside and drags the nearest along.
    if (f && !pile.drag) {
      const dx = d.x - f.x, dy = d.y - f.y, r = Math.hypot(dx, dy) || 0.01, reach = D * 0.75;
      if (r < reach) {
        const k = (reach - r) / reach;
        d.vx += (dx / r) * k * 1.4 + f.vx * k * 0.35; d.vy += (dy / r) * k * 1.4 + f.vy * k * 0.35;
        d.spin += ((f.vx * dy - f.vy * dx) / reach) * 0.4 * k;
      }
    }
    if (pile.slump > 0) { d.fx -= d.x * BOWL; d.fy -= d.y * BOWL; }
    for (let k = 0; k < d.press.length; k += 2) {
      const into = d.fx * d.press[k] + d.fy * d.press[k + 1];
      if (into > 0) { d.fx -= into * d.press[k]; d.fy -= into * d.press[k + 1]; }
    }
    d.vx += d.fx; d.vy += d.fy;
    const speed = Math.hypot(d.vx, d.vy), mu = d.hop || pile.loose ? GRIP * 0.2 : GRIP;
    const keep = speed > mu ? (speed - mu) / speed : 0;
    d.vx *= keep * DAMP; d.vy *= keep * DAMP;
    d.spin = Math.abs(d.spin) < 0.08 ? 0 : d.spin * 0.88;
    d.x += d.vx; d.y += d.vy; d.turn += d.spin;
    bound(pile, d);
    if (d.hop) d.hop--;
    energy = Math.max(energy, Math.hypot(d.vx, d.vy) + Math.abs(d.spin) * 0.05 + (d.hop ? 1 : 0));
  }
  if (pile.drag || f || pile.slump > 0 || energy > 0.05) pile.quiet = 0;
  else if (++pile.quiet > 12) { for (const d of discs) { d.vx = 0; d.vy = 0; d.spin = 0; } pile.asleep = true; return 0; }
  return energy;
}
const liftDisc = (pile, d, hop = 0) => { d.z = topZ(pile) + 1; d.hop = Math.max(d.hop, hop); restack(pile); wakePile(pile); };
const letGo = (pile) => { pile.finger = null; if (pile.drag) { pile.drag.hop = 6; pile.drag = null; } wakePile(pile); };
function dragTo(pile, x, y) {
  const d = pile.drag;
  if (!d) return;
  const reach = pile.radius * 1.12, k = reach / Math.max(reach, Math.hypot(x, y));
  d.vx = (x * k - d.x) * 0.72; d.vy = (y * k - d.y) * 0.72;
  d.x += d.vx; d.y += d.vy;
}
// The bag moved: every disc keeps some of its old speed, so relative to the bag it lurches the other way.
function joltPile(pile, fx, fy) {
  wakePile(pile);
  for (const d of pile.discs) {
    if (d === pile.drag) continue;
    const k = 0.75 + Math.random() * 0.5;
    d.vx += fx * k; d.vy += fy * k; d.spin += (Math.random() - 0.5) * 6; d.hop = Math.max(d.hop, 4);
  }
}
// Shaking the bag throws every token round the middle.
function mixPile(pile) {
  wakePile(pile);
  const dir = Math.random() < 0.5 ? -1 : 1;
  for (const d of pile.discs) {
    const angle = Math.atan2(d.y, d.x) + dir * (1.3 + Math.random() * 1.3), speed = pile.radius * (0.09 + 0.14 * Math.random());
    d.vx = Math.cos(angle) * speed; d.vy = Math.sin(angle) * speed;
    d.spin = dir * (Math.random() * 18 + 5); d.hop = 6 + Math.floor(Math.random() * 12);
  }
}
// How each disc lies: resting with one edge on a neighbour, that edge rises.
function posePile(pile) {
  const D = pile.token, discs = [...pile.discs].sort((a, b) => a.z - b.z);
  const acc = discs.map(() => ({ level: 0, tx: 0, ty: 0, cover: 0, most: 0 }));
  for (let i = 0; i < discs.length; i++) for (let j = 0; j < i; j++) {
    const d = discs[i], u = discs[j], r = Math.hypot(d.x - u.x, d.y - u.y);
    if (r >= D * 0.97) continue;
    const o = 1 - r / D;
    if (o < 0.04) continue;
    acc[i].level = Math.max(acc[i].level, acc[j].level + 1);
    acc[i].tx += ((u.x - d.x) / (r || 1)) * o; acc[i].ty += ((u.y - d.y) / (r || 1)) * o;
    acc[i].most = Math.max(acc[i].most, o); acc[j].cover += o;
  }
  return new Map(discs.map((d, i) => {
    const { level, tx, ty, cover, most } = acc[i], m = Math.hypot(tx, ty);
    const tilt = m > 0.001 ? Math.min(14, 5 + 11 * (1 - most)) * Math.min(1, m * 4) : 0;
    return [d.at, { level, cover, tilt, toward: m ? [tx / m, ty / m] : [0, 0] }];
  }));
}

// The velvet bag from the original: both drawings share a 1000 square, the opening at (500, 490), radius 350.
const BAG_TINT = { village: 'none', woodland: 'hue-rotate(184deg) saturate(.62) brightness(1.35)', belfry: 'hue-rotate(230deg) saturate(.5) brightness(1.4)' };
const tokenBack = (size) => `<span class="token" style="--s:${size}px;${tokenShadow(size)}"><span class="face"><img class="bg" src="assets/tokens/character_back.webp" alt=""></span></span>`;
// The pile lives with the draw, so the tokens stay where they were between turns and re-renders.
function pileFor(free) {
  const d = S.game.draw, sig = free.join(',');
  if (d.pile?.sig !== sig) {
    if (d.pile && free.every((at) => d.pile.discs.some((x) => x.at === at))) d.pile.discs = d.pile.discs.filter((x) => free.includes(x.at));
    else d.pile = openPile(free);
    d.pile.sig = sig;
    wakePile(d.pile);
  }
  return d.pile;
}
// `mode`: 'live' (tokens can be moved and taken), 'still' (the bag before or after a turn), 'leaving' (fading as a token rises).
function bagView(room, free, mode) {
  const k = (room * MOUTH) / 350, scale = room / REF;
  const pile = free.length ? pileFor(free) : null;
  const D = pile ? Math.round(pile.token * scale) : 0;
  const inset = room / 2 - REF * MOUTH * scale;
  const discs = pile ? pile.discs.map((d) => `<button type="button" class="draw-disc" data-disc="${d.at}" style="width:${D}px;height:${D}px" ${mode === 'live' ? '' : 'tabindex="-1"'}
    aria-label="Take face-down token ${d.at + 1}"><div>${tokenBack(D)}</div><span class="shade"></span></button>`).join('') : '';
  return `<div class="bag ${mode}" style="width:${room}px;height:${room}px" data-room="${room}"><div class="bag-cloth" style="left:${room / 2 - 500 * k}px;top:${room / 2 - 490 * k}px;width:${1000 * k}px;height:${1000 * k}px">
    <img src="assets/velvet/bag.webp" alt="" style="filter:${BAG_TINT[S.theme]}"><img src="assets/velvet/drawstring.webp" alt=""></div>
    <div class="mouth" style="inset:${inset}px">${discs}</div></div>`;
}

// Bring a rendered bag to life: paint the pile, run it while it moves, and follow the pointer.
// A tap on a token takes it; a drag moves it among the others, and dragged out over the rim and
// let go it is taken; a drag from an empty spot stirs the heap.
let liveBag = null;
function mountBag() {
  liveBag?.stop();
  liveBag = null;
  const el = app.querySelector('.bag');
  const pile = S.game?.draw?.pile;
  if (!el || !pile) return;
  const room = +el.dataset.room, scale = room / REF, R = REF * MOUTH, D = pile.token * scale;
  const mouth = el.querySelector('.mouth');
  const buttons = new Map([...el.querySelectorAll('.draw-disc')].map((b) => [+b.dataset.disc, b]));
  const live = el.classList.contains('live');
  const hint = app.querySelector('.draw-hint');
  let frame = 0, press = null;
  const paint = () => {
    const poses = posePile(pile);
    for (const d of pile.discs) {
      const b = buttons.get(d.at), pose = poses.get(d.at);
      if (!b || !pose) continue;
      const held = press?.target === d, [x, y] = pose.toward;
      const height = 1 + Math.min(pose.level, 3) * 0.012 + d.hop * 0.006;
      const tilt = held ? 'rotateX(10deg)' : `rotate3d(${y}, ${-x}, 0, ${pose.tilt}deg)`;
      b.style.transform = `translate3d(${(R + d.x) * scale - D / 2}px, ${(R + d.y) * scale - D / 2}px, 0) perspective(${D * 6}px) ${tilt} scale(${height}) rotate(${d.turn}deg)`;
      b.style.zIndex = String(held ? 100 : Math.round(d.z));
      b.lastElementChild.style.opacity = String(held ? 0 : Math.min(0.3, 0.03 + pose.cover * 0.27));
    }
  };
  const tick = (time) => {
    const steps = tick.last ? Math.min(3, Math.round((time - tick.last) / (1000 / 60))) : 1;
    if (steps) tick.last = time;
    for (let i = 0; i < steps; i++) {
      if (press && pile.drag) dragTo(pile, press.x + press.offX, press.y + press.offY);
      stepPile(pile);
    }
    paint();
    frame = pile.asleep && !press ? 0 : requestAnimationFrame(tick);
    if (!frame) tick.last = 0;
  };
  const kick = () => { if (!frame) frame = requestAnimationFrame(tick); };
  const point = (e) => { const box = mouth.getBoundingClientRect(); return [(e.clientX - box.left) / scale - R, (e.clientY - box.top) / scale - R]; };
  const setHint = (out) => { if (hint) { hint.textContent = out ? 'Release to reveal your character.' : 'Tap a token or drag it out of the bag.'; hint.classList.toggle('pull', out); } };
  const take = (d, lifted) => takeToken(d.at, { x: d.x * scale, y: d.y * scale, token: lifted ? D * 1.18 : D, turn: d.turn });
  const down = (e) => {
    if (press || !e.isPrimary || e.button !== 0) return;
    e.preventDefault();
    mouth.setPointerCapture(e.pointerId);
    const [x, y] = point(e);
    const target = pile.discs.find((d) => buttons.get(d.at)?.contains(e.target));
    press = { id: e.pointerId, sx: e.clientX, sy: e.clientY, x, y, target, moved: false, outside: false, offX: target ? target.x - x : 0, offY: target ? target.y - y : 0 };
    if (target) { buttons.get(target.at).dataset.held = 'in'; pile.drag = target; liftDisc(pile, target); }
    kick();
  };
  const move = (e) => {
    if (!press || press.id !== e.pointerId) return;
    if (!press.moved && Math.hypot(e.clientX - press.sx, e.clientY - press.sy) <= 8) return; // a tap, not a drag
    const [x, y] = point(e);
    press.moved = true;
    if (press.target) {
      const outside = Math.hypot(x, y) > R + 5;
      if (outside !== press.outside) { press.outside = outside; buttons.get(press.target.at).dataset.held = outside ? 'out' : 'in'; setHint(outside); }
    } else { pile.finger = { x, y, vx: x - press.x, vy: y - press.y }; wakePile(pile); }
    press.x = x; press.y = y;
    kick();
  };
  const cancel = () => {
    const p = press;
    if (!p) return null;
    press = null;
    if (p.target) delete buttons.get(p.target.at)?.dataset.held;
    if (p.outside) setHint(false);
    letGo(pile);
    kick();
    return p;
  };
  const up = (e) => {
    if (!press || press.id !== e.pointerId) return;
    move(e);
    const p = cancel();
    if (p.target && (!p.moved || p.outside)) take(p.target, p.outside);
  };
  // Keyboard: Tab to a token and press Enter or Space to take it.
  const click = (e) => { const b = e.target.closest('.draw-disc'); if (b && e.detail === 0) take(pile.discs.find((d) => d.at === +b.dataset.disc), false); };
  const lost = (e) => { if (press?.id === e.pointerId) cancel(); };
  const shook = (e) => { // a phone shaken mixes the tokens
    const a = e.accelerationIncludingGravity;
    if (!a || press) return;
    const strength = Math.hypot(a.x ?? 0, a.y ?? 0, a.z ?? 0);
    if (strength > 24 && performance.now() - (shook.last ?? 0) > 700) { shook.last = performance.now(); liveBag?.shake(); }
  };
  if (live) {
    mouth.addEventListener('pointerdown', down); mouth.addEventListener('pointermove', move); mouth.addEventListener('pointerup', up);
    mouth.addEventListener('pointercancel', lost); mouth.addEventListener('lostpointercapture', lost); mouth.addEventListener('click', click);
    addEventListener('devicemotion', shook); addEventListener('blur', cancel);
  }
  paint();
  kick();
  liveBag = {
    shake() {
      if (press || el.getAnimations().length) return;
      el.animate([
        { transform: 'none' },
        { transform: 'translate(-14px, 5px) rotate(-6deg) scale(1.03, .97)', offset: 0.16 },
        { transform: 'translate(15px, -7px) rotate(6deg) scale(.97, 1.03)', offset: 0.36 },
        { transform: 'translate(-11px, 4px) rotate(-4deg) scale(1.02, .98)', offset: 0.56 },
        { transform: 'translate(7px, -3px) rotate(2.5deg)', offset: 0.76 },
        { transform: 'translate(-2px, 1px) rotate(-1deg)', offset: 0.9 },
        { transform: 'none' },
      ], { duration: 760, easing: 'ease-in-out' });
      // Each swing leaves the tokens behind: they lurch the opposite way, and the last one mixes them.
      [[0, 9, -3], [120, -10, 5], [270, 8, -3], [420, -6, 2]].forEach(([at, fx, fy]) => setTimeout(() => { joltPile(pile, fx, fy); kick(); }, at));
      setTimeout(() => { mixPile(pile); kick(); }, 300);
    },
    stop() {
      cancelAnimationFrame(frame);
      removeEventListener('devicemotion', shook); removeEventListener('blur', cancel);
    },
  };
}
function takeToken(at, from) {
  const d = S.game.draw;
  if (d.turn?.phase !== 'pick' || d.tokens[at].seat !== undefined) return;
  document.activeElement?.blur();
  d.tokens[at].seat = d.at;
  d.turn = { phase: 'flip', from, fromBag: true }; // the bag fades only as a token leaves it
  render();
}

// A big token as the player sees it: the ability printed above the art, the name on the rim.
// Text, art and name keep steady proportions: the name is printed smaller than on a seat, and
// fitAbilityTokens centres the art in the room the text leaves, at much the same size every time.
function abilityToken(id, size) {
  const text = ROLES[id].ability;
  const fs = size * (text.length > 90 ? 0.043 : 0.047);
  return token(id, size, { named: true, marks: false, cls: 'with-ability', nameSize: size * 0.082 })
    .replace('<span class="face">', `<span class="face"><span class="ability-text" style="font-size:${fs}px;line-height:${fs * 1.25}px">${esc(text)}</span>`);
}
// Measure each ability as drawn, as the original does, and place the art between it and the name.
function fitAbilityTokens(root = document) {
  for (const tk of root.querySelectorAll('.token.with-ability')) {
    const s = tk.offsetWidth, text = tk.querySelector('.ability-text'), img = tk.querySelector('.art');
    if (!s || !text || !img) continue;
    const below = (text.offsetTop + text.offsetHeight) / s + 0.025; // where the art may start
    const room = 0.775 - below; // down to the top of the printed name
    const size = Math.max(0.26, Math.min(0.4, room));
    Object.assign(img.style, { top: `${(below + (room - size) / 2) * 100}%`, left: `${(1 - size) * 50}%`, width: `${size * 100}%`, height: `${size * 100}%` });
  }
}
function drawView() {
  const g = S.game;
  if (!g?.draw) { location.hash = g ? '#/game' : '#/'; return ''; }
  const d = g.draw;
  const free = d.tokens.flatMap((tk, i) => (tk.seat === undefined ? [i] : []));
  const { width, height } = safeViewport();
  const beside = innerWidth >= 600 && innerHeight <= 560;
  const room = Math.round(Math.min(width - 32, Math.max(240, Math.min(
    beside ? width / 2 : 460, height - (beside ? 80 : 300), 460))));
  const total = Math.min(g.seats.length, d.tokens.length);
  const head = (back = true, right = '') => `<div class="page-head short">${frieze(false)}<div class="ink-texture"></div>
    <div class="head-bar">${back ? `<button type="button" class="back" data-a="drawback" aria-label="Back">${icon('back')}</button>` : ''}<h1>Draw tokens</h1>${right}</div></div>`;
  let body, back = true, right = '';
  if (d.returning) {
    body = `${bagView(room, free, 'still')}<div class="draw-details"><h2>Return to the Storyteller</h2>
      <p>Hand the device back to the Storyteller. The tokens already drawn stay set aside until the deal.</p>
      <button type="button" class="btn primary wide" data-a="drawleave">Open grimoire</button>
      <button type="button" class="link" data-a="drawresume">Continue the draw</button></div>`;
  } else if (d.at === 'done') {
    const short = d.tokens.length < g.seats.length;
    body = `${bagView(room, [], 'still')}<div class="draw-details"><h2>${short ? 'Every token has been drawn.' : 'Everyone has drawn a token.'}</h2>
      <p>Hand the device back to the Storyteller, who deals the tokens onto the grimoire.${short ? ' The seats without a token stay empty.' : ''}</p>
      <button type="button" class="btn primary wide" data-a="drawdeal">Deal the tokens</button></div>`;
  } else {
    const i = d.at, st = g.seats[i], turn = d.turn;
    const mine = d.tokens.find((tk) => tk.seat === i);
    const seen = mine && (mine.shown ?? mine.role); // a Drunk or Lunatic sees their disguise
    const later = g.seats.findIndex((_, k) => k > i && !d.tokens.some((tk) => tk.seat === k));
    const pass = free.length && later >= 0 ? `Hide and pass to ${esc(g.seats[later].name)}` : 'Hide and finish';
    const size = Math.min(360, room);
    right = `<span class="seq">${i + 1} of ${total}</span>`;
    // Before the first token is taken the bag is just a bag: the seat's name appears from the first pick
    // on. Its place is kept, so the bag does not move when it does.
    const first = turn.phase === 'pick' && d.tokens.every((tk) => tk.seat === undefined);
    const name = turn.phase === 'pick' ? `<h2 class="draw-seat"${first ? ' style="visibility:hidden" aria-hidden="true"' : ''}>${esc(st.name)}</h2>` : `<label class="draw-name"><input data-seatname="${i}" value="${esc(st.name)}" placeholder="Seat ${i + 1}" aria-label="Player name" autocomplete="off">${icon('edit', 18)}</label>`;
    let stage, action;
    if (turn.phase === 'pick') {
      stage = bagView(room, free, 'live');
      action = `<p class="draw-hint">Tap a token or drag it out of the bag.</p>
        ${free.length > 1 ? `<button type="button" class="link" data-a="shakebag">${icon('shuffle', 18)}Shake the bag</button>` : ''}`;
    } else if (turn.phase === 'covered') {
      stage = `<div class="drawn">${tokenBack(size)}</div>`;
      action = `<button type="button" class="btn primary wide" data-a="drawreveal">${icon('show', 20)}Reveal character</button>`;
    } else if (turn.phase === 'flip') {
      stage = `${turn.fromBag ? bagView(room, free, 'leaving') : ''}<div class="drawn"><div class="flip" style="--s:${size}px"><div class="flip-inner"><div class="side">${tokenBack(size)}</div><div class="side front">${abilityToken(seen, size)}</div></div></div></div>`;
      action = `<button type="button" class="btn primary wide" disabled>${pass}</button>`;
    } else {
      stage = `<div class="drawn">${abilityToken(seen, size)}</div>`;
      action = `<button type="button" class="btn primary wide" data-a="drawnext">${pass}</button>`;
    }
    body = `${name}<div class="stage" style="width:${room}px;height:${room}px">${stage}</div><div class="draw-details">${action}</div>`;
  }
  return `<div class="felt-page"><div class="velvet" style="background-color:${THEMES[S.theme].cloth}"><img src="assets/velvet/${THEMES[S.theme].velvet}.webp" alt=""></div><div class="felt-edges"></div>
    ${head(back, right)}<div class="draw-ui"><div class="draw-scene">${body}</div></div></div>`;
}
// After a token is taken it rises from its place in the bag to full size, then turns over.
function animateFlip() {
  const flip = app.querySelector('.flip');
  if (!flip) return;
  const turn = S.game.draw.turn, from = turn.from;
  const size = flip.offsetWidth;
  const lift = from && flip.animate ? flip.animate([
    { transform: `translate(${from.x}px, ${from.y}px) rotate(${from.turn % 360}deg) scale(${from.token / size})` },
    { transform: 'none' },
  ], { duration: 320, easing: 'cubic-bezier(.3,.12,.22,1)' }) : null;
  turn.from = null; // a re-render mid-turn starts from the middle
  const settle = () => { if (S.game?.draw?.turn === turn && turn.phase === 'flip') { turn.phase = 'shown'; turn.seen = true; render(); } };
  const spin = () => { flip.classList.add('on'); setTimeout(settle, 650); };
  if (lift) lift.finished.then(spin, spin); else requestAnimationFrame(() => requestAnimationFrame(spin));
}
