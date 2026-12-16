'use strict';
// Where the board puts its seats, after the original app (botcgrimoire src/features/board: ring.ts,
// ringLayout.ts, boardGeometry.ts). The ring is as large as fits between the corner controls, seats
// are spaced by arc length so a phone's tall oval doesn't bunch them at the top and bottom, and no
// token covers another's name. A board too short or too crowded for that keeps its smallest
// readable seats and scrolls instead of shrinking them further.

const SEAT_METRICS = { maximum: 136, minimum: 44, nameOverhang: 8, nameGap: 2, nameHeight: 14, largeName: { from: 64, height: 16 }, padding: 12, gap: 4 };
// The name's line under a token of this size: the label size, or the seat-name size from 64 px up.
const nameHeightAt = (size) => (size >= SEAT_METRICS.largeName.from ? SEAT_METRICS.largeName.height : SEAT_METRICS.nameHeight);

// Parameters on the ellipse at equal arc lengths, from the top (-90 degrees) clockwise.
function alongTheArc(rx, ry, n) {
  const samples = 720, len = new Float64Array(samples + 1);
  let px = 0, py = -ry;
  for (let i = 1; i <= samples; i++) {
    const t = -Math.PI / 2 + (2 * Math.PI * i) / samples, x = rx * Math.cos(t), y = ry * Math.sin(t);
    len[i] = len[i - 1] + Math.hypot(x - px, y - py);
    px = x; py = y;
  }
  const total = len[samples], out = [];
  let k = 0;
  for (let j = 0; j < n; j++) {
    const target = (total * j) / n;
    while (k < samples - 1 && len[k + 1] <= target) k++;
    const a = len[k], b = len[k + 1], frac = b > a ? (target - a) / (b - a) : 0;
    out.push(-Math.PI / 2 + (2 * Math.PI * (k + frac)) / samples);
  }
  return out;
}
// The centres of n seats on the ellipse of radii rx, ry centred in the band. Seat 1 is at the top.
const seatPositions = (band, rx, ry, n) => alongTheArc(rx, ry, n).map((t) => ({ x: band.width / 2 + rx * Math.cos(t), y: band.height / 2 + ry * Math.sin(t) }));

// Whether two seats of this size leave each other's token and name clear. Discs and name labels are
// checked separately, so a diagonal neighbour can use the room beside a disc without covering a name.
function seatsClear(size) {
  const { nameOverhang, nameGap, gap } = SEAT_METRICS, nameHeight = nameHeightAt(size);
  const half = size / 2, halfWidth = half + nameOverhang;
  const discDistSq = (size + gap) ** 2, labelDistSq = (half + gap) ** 2;
  const nameMinX = size + 2 * nameOverhang + gap, nameMinY = nameHeight + gap;
  const discClearsName = (p, q) => {
    const top = q.y + half + nameGap;
    const dx = Math.max(0, Math.abs(p.x - q.x) - halfWidth), dy = Math.max(top - p.y, 0, p.y - top - nameHeight);
    return dx * dx + dy * dy >= labelDistSq;
  };
  return (p, q) => {
    const dx = p.x - q.x, dy = p.y - q.y;
    return dx * dx + dy * dy >= discDistSq && (Math.abs(dx) >= nameMinX || Math.abs(dy) >= nameMinY) && discClearsName(p, q) && discClearsName(q, p);
  };
}

// The largest seats that fit the band, in steps of 4 px. If even the smallest don't, the band grows
// taller (and on a very narrow window wider) until they do, and the board scrolls.
function fitRing(viewport, count, maxSize = SEAT_METRICS.maximum) {
  const { maximum, minimum, nameOverhang, nameGap, padding, gap } = SEAT_METRICS;
  const topSize = Math.min(maximum, maxSize);
  const candidate = (band, size) => {
    const below = size / 2 + nameGap + nameHeightAt(size), halfWidth = size / 2 + nameOverhang;
    const ry = Math.max(0, band.height / 2 - below - padding), rx = Math.max(0, band.width / 2 - halfWidth - padding);
    // Large discs can fit a shallow oval by alternating between its two sides: keep a seat's height
    // between the upper names and the lower discs before accepting that size.
    const openCentre = count < 3 || band.width <= band.height || 2 * ry - size - nameGap - nameHeightAt(size) >= minimum;
    if (!openCentre) return { band, size, rx, ry, positions: [], fits: false };
    const positions = seatPositions(band, rx, ry, count), clear = seatsClear(size);
    let fits = true;
    for (let i = 0; i < positions.length && fits; i++) {
      const p = positions[i];
      if (!(p.x - halfWidth >= padding - 0.01 && p.x + halfWidth <= band.width - padding + 0.01 && p.y - size / 2 >= padding - 0.01 && p.y + below <= band.height - padding + 0.01)) fits = false;
      for (let j = i + 1; j < positions.length && fits; j++) if (!clear(p, positions[j])) fits = false;
    }
    return { band, size, rx, ry, positions, fits };
  };
  const steps = topSize >= minimum ? Math.floor((topSize - minimum) / 4) : -1;
  if (steps >= 0) {
    const first = candidate(viewport, topSize);
    if (first.fits) return first;
    let lo = 1, hi = steps, best;
    while (lo <= hi) {
      const mid = (lo + hi) >> 1, res = candidate(viewport, topSize - mid * 4);
      if (res.fits) { best = res; hi = mid - 1; } else lo = mid + 1;
    }
    if (best) return best;
  }
  let width = Math.max(viewport.width, 2 * (minimum + 2 * nameOverhang) + gap + 2 * padding);
  let height = Math.max(viewport.height, minimum + nameGap + nameHeightAt(minimum) + 2 * padding);
  for (;;) {
    const result = candidate({ width, height }, minimum);
    if (result.fits) return result;
    height += 32;
    if (height > width * 4) width += 32;
  }
}

// Corner controls need clearance only where a seat reaches them: grow that margin, top or bottom,
// until the whole ring clears them, rather than reserving full-width strips. Undefined when the ring
// can't fit beside them, and the board then keeps the band under the toolbar instead.
function fitRingAroundControls(viewport, count, controls) {
  const { gap, nameOverhang, nameGap } = SEAT_METRICS;
  const topLimit = Math.max(0, ...controls.top.map((c) => c.top + c.height + gap));
  const bottomLimit = Math.max(0, ...controls.bottom.map((c) => viewport.height - c.top + gap));
  let maxSize = SEAT_METRICS.maximum;
  for (let top = 0, bottom = 0; top <= topLimit + 4 && bottom <= bottomLimit + 4;) {
    const band = { width: viewport.width, height: Math.max(0, viewport.height - top - bottom) };
    const geometry = fitRing(band, count, maxSize);
    if (geometry.band.width > band.width || geometry.band.height > band.height) return undefined;
    maxSize = geometry.size;
    const halfWidth = geometry.size / 2 + nameOverhang, below = geometry.size / 2 + nameGap + nameHeightAt(geometry.size);
    const overlaps = (bounds) => geometry.positions.some((at) => bounds.some((c) => at.x + halfWidth + gap > c.left && at.x - halfWidth - gap < c.left + c.width
      && at.y + top + below + gap > c.top && at.y + top - geometry.size / 2 - gap < c.top + c.height));
    const topOverlap = overlaps(controls.top), bottomOverlap = overlaps(controls.bottom);
    if (!topOverlap && !bottomOverlap) return { top, band, geometry };
    if (topOverlap) top += 4;
    if (bottomOverlap) bottom += 4;
  }
  return undefined;
}
