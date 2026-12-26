/* The game owns touch gestures. Do not cancel taps or multi-finger controls;
   only cancel browser zoom and actual scrolling drags in overflow panels. */
(() => {
  'use strict';
  const prevent = event => { if (event.cancelable) event.preventDefault(); };
  const cancelOptions = { capture: true, passive: false };

  // Safari can ignore viewport scale limits. Block its native zoom gesture,
  // plus browser double-click and trackpad pinch defaults. Normal clicks,
  // ordinary wheel scrolling and joystick/attack pointer events still work.
  for (const name of ['gesturestart', 'gesturechange', 'gestureend', 'dblclick']) {
    document.addEventListener(name, prevent, cancelOptions);
  }
  document.addEventListener('wheel', event => {
    if (event.ctrlKey) prevent(event);
  }, cancelOptions);

  // touch-action:none is applied to the entire app to avoid iOS double-tap
  // zoom even on nested controls. Restore vertical touch scrolling only
  // for the existing overflow panels, without turning a drag into a loot tap.
  const scrollable = '#lootPanel, #bagPanel, .audioWindow, .discoveryJournal';
  let drag = null;

  document.addEventListener('touchstart', event => {
    drag = null;
    if (event.touches.length !== 1) return;
    const panel = event.target.closest?.(scrollable);
    if (!panel || panel.scrollHeight <= panel.clientHeight) return;
    const t = event.touches[0];
    drag = { panel, id: t.identifier, x: t.clientX, y: t.clientY,
      top: panel.scrollTop, moved: false };
  }, { capture: true, passive: true });

  document.addEventListener('touchmove', event => {
    if (!drag) return;
    if (event.touches.length !== 1 || !drag.panel.isConnected) {
      drag = null;
      return;
    }
    const t = event.touches[0];
    if (t.identifier !== drag.id) return;
    const dx = t.clientX - drag.x, dy = t.clientY - drag.y;
    if (!drag.moved && Math.abs(dy) > 7 && Math.abs(dy) >= Math.abs(dx)) {
      drag.moved = true;
    }
    if (!drag.moved) return;
    prevent(event);
    drag.panel.scrollTop = drag.top - dy;
  }, cancelOptions);

  document.addEventListener('touchend', event => {
    if (!drag || !Array.from(event.changedTouches).some(t => t.identifier === drag.id)) return;
    if (drag.moved) prevent(event);
    drag = null;
  }, cancelOptions);
  document.addEventListener('touchcancel', () => { drag = null; },
    { capture: true, passive: true });
})();
