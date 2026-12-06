"use strict";
// Coin pusher physics (top-down, world units). y grows toward the player.
// The pusher shelf slides between FMIN and FMAX. Coins dropped from the chute land on the shelf (lv 1),
// get scraped off its front edge by the fixed back wall, and are shoved by the shelf face across the
// deck (lv 0). A deck coin whose centre passes the front edge (L) falls into the payout tray; one
// that slides out through a side gutter (y > GUT_Y) falls into the house box.
const PHYS = (() => {
  const W = 100, B = 0, FMIN = 16, FMAX = 34, L = 118, R = 5, GUT_Y = 100, PERIOD = 3.2, SHELF_H = 7, ITER = 6;
  const RADIUS = { c: R, card: 6.4, gem: 4.6, marble: 4.2, trophy: 6 };
  const W_ = { pile: [], F: FMIN, phase: 0, walls: false };

  function add(x, y, lv, t = "c", k = null) {
    const c = { x, y, lv, t, k, r: RADIUS[t] || R, drop: 0 };
    W_.pile.push(c); return c;
  }
  function seed(rand = Math.random) {
    W_.pile = [];
    let row = 0;
    for (let y = FMAX + R + 1; y < L - R * 1.4; y += R * 1.74, row++)
      for (let x = R + (row % 2 ? R : 0); x <= W - R; x += 2 * R)
        if (rand() > .07) add(x + (rand() - .5), y + (rand() - .5), 0);
    for (let i = 0; i < 9; i++) add(R + rand() * (W - 2 * R), B + R + rand() * (FMIN - 2 * R), 1);
  }
  function separate() {
    const P = W_.pile, n = P.length;
    for (let i = 0; i < n; i++) {
      const a = P[i];
      for (let j = i + 1; j < n; j++) {
        const b = P[j];
        if (a.lv !== b.lv) continue;
        const dx = b.x - a.x, dy = b.y - a.y, m = (a.r + b.r) * .94;
        if (dx > m || dx < -m || dy > m || dy < -m) continue;
        let d2 = dx * dx + dy * dy;
        if (d2 >= m * m) continue;
        let d = Math.sqrt(d2), nx, ny;
        if (d < 1e-4) { nx = Math.random() - .5; ny = .5; d = 0; const l = Math.hypot(nx, ny); nx /= l; ny /= l; }
        else { nx = dx / d; ny = dy / d; }
        const o = (m - d) / 2;
        a.x -= nx * o; a.y -= ny * o; b.x += nx * o; b.y += ny * o;
      }
    }
  }
  function constrain() {
    const F = W_.F;
    for (const c of W_.pile) {
      if (c.lv === 1) {
        if (c.y < B + c.r) c.y = B + c.r;
        if (c.x < c.r) c.x = c.r; else if (c.x > W - c.r) c.x = W - c.r;
        if (c.y > F) { c.lv = 0; c.drop = 1; if (c.y < F + c.r) c.y = F + c.r; }
      } else {
        if (c.y < F + c.r) c.y = F + c.r;
        if (W_.walls || c.y < GUT_Y) { if (c.x < c.r) c.x = c.r; else if (c.x > W - c.r) c.x = W - c.r; }
      }
    }
  }
  // Put the shelf at a saved phase without moving any coins (used when restoring a saved game).
  function setPhase(ph) { W_.phase = ph; W_.F = FMIN + (FMAX - FMIN) * (.5 - .5 * Math.cos(ph)); }
  // Advance dt seconds. Calls out.pay(c) / out.house(c) for coins that leave the playfield.
  function step(dt, out) {
    const prevF = W_.F;
    W_.phase = (W_.phase + dt * 2 * Math.PI / PERIOD) % (2 * Math.PI);
    W_.F = FMIN + (FMAX - FMIN) * (.5 - .5 * Math.cos(W_.phase));
    const dF = W_.F - prevF;
    for (const c of W_.pile) { if (c.lv === 1) c.y += dF; if (c.drop > 0) c.drop = Math.max(0, c.drop - dt * 6); }
    for (let i = 0; i < ITER; i++) { separate(); constrain(); }
    const keep = [];
    for (const c of W_.pile) {
      if (c.lv === 0 && c.y > L) out.pay(c);
      else if (c.lv === 0 && !W_.walls && c.y > GUT_Y && (c.x < -c.r * .3 || c.x > W + c.r * .3)) out.house(c);
      else keep.push(c);
    }
    W_.pile = keep;
  }
  return { W, B, FMIN, FMAX, L, R, GUT_Y, SHELF_H, RADIUS, world: W_, add, seed, step, setPhase };
})();
if (typeof module !== "undefined") module.exports = PHYS;
