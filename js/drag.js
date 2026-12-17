'use strict';
// Moving seats and reminders around the board.

// Drag a seat anywhere on the board, and its reminders come with it. Drag a reminder: drop it by
// its own seat and it stays there, at that angle, on the nearest of four rings; drop it on another
// seat and it moves to that player (the chronicle counts that for the current phase only); drop it
// anywhere else and it goes back. A tap that doesn't move is still a tap. Each move can be undone.
let drag = null, dragged = false;
const ringOf = (s, rs, dist) => Math.max(0, Math.min(3, Math.round((dist - remRing(s, rs, 0)) / (rs + 4))));
document.addEventListener('pointerdown', (e) => {
  if (e.button !== 0 || !S.game || route().name !== 'game' || drag) return;
  const el = e.target.closest('.ring [data-seat], .ring [data-rem]');
  if (!el || e.target.closest('.add-rem')) return;
  const ring = el.closest('.ring'), seat = el.dataset.seat !== undefined;
  const i = seat ? +el.dataset.seat : +el.dataset.rem.split(':')[0];
  const at = (x) => ({ x, left: parseFloat(x.style.left), top: parseFloat(x.style.top) });
  drag = { el, seat, i, k: seat ? null : +el.dataset.rem.split(':')[1], pointer: e.pointerId, x0: e.clientX, y0: e.clientY, moved: false,
    box: ring.getBoundingClientRect(), W: +ring.dataset.w, H: +ring.dataset.h, s: +ring.dataset.s, rs: +ring.dataset.rs, self: at(el),
    seats: [...ring.querySelectorAll('[data-seat]')].map((x) => ({ i: +x.dataset.seat, ...at(x) })),
    rems: [...ring.querySelectorAll(`[data-rem^="${i}:"]`)].map((x) => ({ k: +x.dataset.rem.split(':')[1], ...at(x) })) };
  drag.home = drag.seats.find((x) => x.i === i);
});
document.addEventListener('pointermove', (e) => {
  const d = drag;
  if (!d || e.pointerId !== d.pointer) return;
  const dx = e.clientX - d.x0, dy = e.clientY - d.y0;
  if (!d.moved) {
    if (Math.hypot(dx, dy) < 8) return;
    d.moved = true;
    d.el.classList.add('dragging');
    try { d.el.setPointerCapture(e.pointerId); } catch { /* the element may be gone */ }
  }
  const { s, rs, W, H, home } = d;
  if (d.seat) {
    const x = Math.min(W - s / 2, Math.max(s / 2, home.left + dx)), y = Math.min(H - s / 2 - 18, Math.max(s / 2, home.top + dy));
    d.to = { x, y };
    d.el.style.left = `${x}px`; d.el.style.top = `${y}px`;
    // Its reminders sit where they will sit when it's dropped.
    const st = S.game.seats[d.i];
    for (const r of d.rems) { const at = remPlace({ x, y }, st.rems[r.k], r.k, s, rs, W, H); r.x.style.left = `${at.x}px`; r.x.style.top = `${at.y}px`; }
    return;
  }
  // A reminder follows the finger, and shows where it would land.
  const x = d.self.left + dx, y = d.self.top + dy;
  d.el.style.left = `${x}px`; d.el.style.top = `${y}px`;
  const near = (q, r) => Math.hypot(x - q.left, y - q.top) <= r;
  const other = d.seats.filter((q) => q.i !== d.i && near(q, s / 2 + rs / 2)).sort((a, b) => Math.hypot(x - a.left, y - a.top) - Math.hypot(x - b.left, y - b.top))[0];
  const target = other ?? (near(home, remRing(s, rs, 3) + rs) ? home : null);
  if (target?.i !== d.target?.i) {
    d.seats.forEach((q) => q.x.classList.toggle('drop', q === target && target !== home));
    d.target = target;
  }
  if (target) {
    const a = Math.atan2(y - target.top, x - target.left);
    d.to = { seat: target.i, a, k: target === home ? ringOf(s, rs, Math.hypot(x - home.left, y - home.top)) : 0 };
  } else d.to = null;
});
const endDrag = (e) => {
  const d = drag;
  if (!d || e.pointerId !== d.pointer) return;
  drag = null;
  if (!d.moved) return;
  dragged = true;
  setTimeout(() => { dragged = false; });
  if (!d.to) { render(); return; }
  snapshot();
  const g = S.game, st = g.seats[d.i];
  if (d.seat) st.pos = { fx: d.to.x / d.W, fy: d.to.y / d.H };
  else if (d.to.seat === d.i) Object.assign(st.rems[d.k], { a: d.to.a, k: d.to.k });
  else {
    // Moved to another player: off the first, onto the second, in this phase's chronicle.
    const [r] = st.rems.splice(d.k, 1);
    logOff(r.role, r.label, d.i);
    g.seats[d.to.seat].rems.push({ ...r, a: d.to.a, k: 0 });
    if (r.role) logPlace(r.role, r.label, d.to.seat);
  }
  render();
};
document.addEventListener('pointerup', endDrag);
document.addEventListener('pointercancel', (e) => { if (drag && e.pointerId === drag.pointer) { drag = null; render(); } });
// The click that ends a drag is not a tap.
document.addEventListener('click', (e) => { if (dragged) { dragged = false; e.stopPropagation(); e.preventDefault(); } }, true);
