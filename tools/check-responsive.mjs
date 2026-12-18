// Run with node tools/check-responsive.mjs. Check geometry and rendered markup without a browser.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createContext, runInContext } from 'node:vm';

const read = file => readFileSync(new URL('../' + file, import.meta.url), 'utf8');
const context = createContext({
  window: {}, document: { getElementById: () => ({}), addEventListener() {} },
  getComputedStyle: () => ({ getPropertyValue: () => 0 }),
  location: { hash: '#/game' }, TextEncoder,
});
for (const [, src] of read('index.html').matchAll(/<script src="([^"]+)"/g)) {
  if (src === 'js/main.js') break;
  runInContext(read(src), context, { filename: src });
}
const { S, ACTIONS } = runInContext('({ S, ACTIONS })', context);
const sizes = [[320,568], [360,640], [375,667], [390,844], [430,932], [768,1024],
  [820,1180], [1024,1366], [1280,720], [1440,900], [1920,1080]];
let cases = 0;
for (const count of [5, 10, 15]) {
  S.setup = { edition: 'tb', count, picked: new Set(), shows: {} };
  context.newGame();
  S.game.seats[0].role = 'chef';
  S.game.phase = 1;
  for (const [width, height] of sizes.flatMap(([w,h]) => [[w,h], [h,w]])) {
    context.innerWidth = width;
    context.innerHeight = height;
    for (const wide of [true, false]) {
      for (const drawer of ['chars', 'first', 'other', 'bio', null]) {
        const id = { chars: 'chef', first: 'chef', other: 'imp' }[drawer];
        S.ui = { drawer, all: true, wide, focus: id };
        if (id && drawer !== 'chars') S.ui.action = { id };
        const html = context.boardView();
        const f = runInContext('lastFrame', context);
        assert(f.ring.size >= 44 && f.ring.band.width <= f.columnWidth && f.visible > 0);
        assert(!html.includes('NaN'));
        // The paper's widths are the interface's own at its scale: 1 on a phone, more on a bigger screen.
        assert(f.u >= 1 && f.u <= 1.9 && (Math.min(width, height) > 640 || f.u === 1));
        assert(f.dw + 32 * f.u <= width + 0.01);
        // The four tabs keep the right edge at every size, and the paper has its two stops.
        assert.equal((html.match(/class="tab[ "]/g) ?? []).length, 4);
        assert.equal(f.dw, wide ? f.mw : f.cw);
        if (!f.pocket) assert.equal(f.cw, Math.min((width <= 480 ? 168 : 192) * f.u, f.mw));
        else assert(f.cw >= Math.min(168, f.mw) && f.cw <= 240);
        if (drawer) {
          // The seats give the paper all its width, the first stop's, or none, and never scroll to do it on a phone.
          assert([0, f.cw, f.dw].includes(f.reserve));
          assert.equal(f.docked, f.reserve >= f.dw);
          assert.equal(f.covering, !f.docked);
          if (width - f.dw - 32 * f.u >= 320 && width < 1200) assert(f.docked);
          if (f.reserve && width < 1200) assert(f.columnWidth >= 320);
          if (f.pocket && height > width) assert(f.covering && f.reserve === 0); // an upright phone: the paper lies over the seats, which stay put
        } else assert(f.reserve === 0 && !f.docked && !f.covering);
        if (id && width < 1200) {
          assert.match(html, /class="ref [^"]*open/);
          assert.match(html, /data-wikiopen/);
          assert.match(html, /class="drawer-head"/);
          assert.doesNotMatch(html, /drawer-back/);
          // An open night step always shows the ability.
          if (drawer !== 'chars') assert.match(html, f.compact ? /<section class="action-card"[^>]*>\s*<p class="act-main">/ : /<div class="act-ability"><h4>Ability/);
          // Nothing at the table is folded: an open step shows its tools and Done, the notes alone fold to a line.
          assert.doesNotMatch(html, /class="ref-preview"|class="night-tools"|data-readmore/);
          if (drawer === 'chars' && f.compact) assert.match(html, /<\/button><div class="ref-more-row"><details class="ref-more"><summary>.*?More<\/summary><div class="ref-more-body">\s*<section><h4>Keep in mind<\/h4>/s);
          if (drawer === 'first' && f.compact) assert.match(html, /<section class="action-card"[^>]*>\s*<p class="act-main">[^<]*<\/p>(<div class="act-tokens">.*?)?<input [^>]*data-learned="chef"[^>]*><details class="ref-more">.*?<\/details>\s*<button[^>]+data-a="actnext"/s);
        }
        if (drawer === 'chars') assert.doesNotMatch(html.replace(/<details class="ref-more">.*?<\/details>/gs, ''), /data-a="actnext"|data-learned|class="act-tokens"/);
        if (f.compact && drawer && drawer !== 'chars' && id) assert.doesNotMatch(html, /Tap a reminder|Choose a token anyway|place the \w+ reminder first/);
        // A row shows its text when tapped, or on the whole paper, where every row does.
        if (drawer === 'chars') assert.equal((html.match(/data-focus="[^>]*>\s*<img[^>]*><span>.*?<\/span>\s*<p>/gs) ?? []).length, wide ? (html.match(/data-focus="/g) ?? []).length : id ? 1 : 0);
        if (drawer === 'first') assert.match(html, /data-learned="chef"/);
        assert.equal(f.columnWidth, width - f.side); // nothing but the paper stands beside the seats
        if (id) {
          ACTIONS.closeaction();
          assert.doesNotMatch(context.boardView(), /class="ref [^"]*open|class="action-card/);
          const closed = runInContext('lastFrame', context);
          assert.equal(f.dw, closed.dw);
          if (f.compact) assert.equal(f.columnWidth, closed.columnWidth);
        }
        cases++;
      }
    }
  }
}
console.log(cases, 'responsive board cases passed');

// Walk every first-night step, including special entries, with a simulated notch.
context.innerWidth = 667;
context.innerHeight = 375;
context.getComputedStyle = () => ({ getPropertyValue: key => /left|right/.test(key) ? '44px' : '0px' });
S.ui = { drawer: 'first', all: true };
const order = context.nightRows('first');
S.ui.action = { id: order[0] };
for (const id of order) {
  assert.equal(S.ui.action.id, id);
  const html = context.boardView();
  assert.match(html, /class="ref [^"]*open/);
  assert.match(html, /<section class="action-card"/);
  assert.match(html, /data-a="(actnext|dawnday)"/);
  ACTIONS.actnext();
}
assert.equal(S.ui.action, null);
assert.equal(context.safeViewport().width, 579);
assert.doesNotMatch(context.boardView(), /class="action-card/);
console.log('First night progression and safe area checks passed');

// Wiki links open the existing sheet and leave the selected row intact.
context.innerWidth = 1440;
context.innerHeight = 900;
for (const drawer of ['chars', 'first']) {
  S.ui = { drawer, focus: 'chef', all: true };
  if (drawer === 'first') S.ui.action = { id: 'chef' };
  assert.match(context.boardView(), /data-wikiopen="chef"/);
  ACTIONS.wikiopen({ dataset: { wikiopen: 'chef' } });
  assert.equal(S.ui.sheet.type, 'wiki');
  assert.equal(S.ui.sheet.id, 'chef');
  assert.equal(S.ui.focus, 'chef');
  assert.equal(S.ui.drawer, drawer);
}
console.log('Wiki popup checks passed');
