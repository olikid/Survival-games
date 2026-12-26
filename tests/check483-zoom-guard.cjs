const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const css = fs.readFileSync(path.join(root, 'style.css'), 'utf8');
assert.match(html, /name="viewport" content="[^"]*maximum-scale=1,user-scalable=no/);
assert.match(html, /src="zoom-guard\.js\?v=0483"/);
assert.match(css, /html,body,body \*\{touch-action:none/);
assert(!/touch-action\s*:\s*(?!none\b)[\w-]+/.test(css), 'All app surfaces must disallow native zoom');

const handlers = new Map();
const document = { addEventListener(name, fn, options) {
  handlers.set(name, { fn, options });
} };
vm.runInNewContext(fs.readFileSync(path.join(root, 'zoom-guard.js'), 'utf8'), { document });
function fire(name, data = {}) {
  const event = { cancelable: true, defaultPrevented: false,
    preventDefault() { this.defaultPrevented = true; }, ...data };
  handlers.get(name)?.fn(event);
  return event.defaultPrevented;
}
for (const name of ['gesturestart', 'gesturechange', 'gestureend', 'dblclick']) {
  assert(fire(name));
  assert.equal(handlers.get(name).options.passive, false);
}
assert(fire('wheel', { ctrlKey: true }));
assert(!fire('wheel', { ctrlKey: false }));

let checks = 0;
const t = (id, x, y) => ({ identifier: id, clientX: x, clientY: y });
for (const id of ['lootPanel', 'bagPanel', 'audioWindow', 'discoveryJournal']) {
  const panel = { scrollHeight: 450, clientHeight: 200, scrollTop: 10, isConnected: true };
  const target = { closest(selector) { assert(selector.includes(id)); return panel; } };
  const start = () => fire('touchstart', { target, touches: [t(1, 50, 180)] });
  const end = () => fire('touchend', { changedTouches: [t(1, 50, 180)] });
  // Two rapid taps: neither is canceled, even in a scrollable panel.
  assert(!start()); assert(!end()); assert(!start()); assert(!end());
  // Small finger jitter does not turn a tap into a drag.
  assert(!start()); assert(!fire('touchmove', { touches: [t(1, 51, 176)] })); assert(!end());
  // Scroll drag from an item tile moves the panel and cancels activation.
  assert(!start()); assert(fire('touchmove', { touches: [t(1, 52, 110)] }));
  assert.equal(panel.scrollTop, 80); assert(end());
  // The next tap is not consumed by a stale drag.
  assert(!start()); assert(!end());
  // Second finger can still press an independent game control.
  assert(!start()); assert(!fire('touchstart', { target, touches: [t(1, 50, 180), t(2, 200, 300)] }));
  assert(!fire('touchmove', { touches: [t(1, 50, 110), t(2, 200, 300)] })); assert(!end());
  assert(!fire('touchstart', { target: { closest: () => null }, touches: [t(3, 20, 20)] }));
  assert(!fire('touchend', { changedTouches: [t(3, 20, 20)] }));
  // Non-overflowing panels should act as ordinary tap surfaces.
  panel.scrollHeight = panel.clientHeight;
  assert(!start()); assert(!fire('touchmove', { touches: [t(1, 50, 110)] })); assert(!end());
  checks++;
}
assert(!handlers.has('click') && !handlers.has('pointerdown') && !handlers.has('pointerup'));
console.log('PASS zoom guard: locked viewport and CSS, native zoom cancellation, rapid taps, drag-to-scroll, tap after drag, multi-touch and short panels (' + checks + ' scroll surfaces).');
