/* Bird Crash engine: the bird, the obstacles, hits and scoring. No drawing, so it can run in node.
   World units: the play area is H tall (the ground strip at the bottom included); its width
   follows the screen. The bird stays at a fixed x while the obstacles scroll left. */
(function (root) {
  "use strict";
  const H = 640, GROUND_H = 96, GROUND_Y = H - GROUND_H;
  const GRAVITY = 1700, FLAP = -520, TERMINAL = 720;       // units per second (squared)
  const PW = 78;                                           // obstacle width
  const BIRD_HW = 15, BIRD_HH = 12;                        // hitbox half size, a bit smaller than the drawn bird
  const STEP = 1 / 120;
  const WORLD_EVERY = 10;                                  // the scenery changes every 10 points
  const WORLDS = 4;
  const LEVELS = {
    easy:   { speed: 150, spacing: 265, gap: 192, shift: 140, ramp: 0 },
    normal: { speed: 172, spacing: 245, gap: 166, shift: 170, ramp: .015 },
    hard:   { speed: 190, spacing: 236, gap: 150, shift: 150, ramp: .02 },
  };

  // seeded random from a counter kept in the game, so a run can be copied (and tests repeat)
  function rand(G) {
    let t = (G.seed + Math.imul(++G.rc, 0x6D2B79F5)) >>> 0;
    t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }

  function create(opt = {}) {
    const lv = { ...(LEVELS[opt.level] || LEVELS.normal) }, W = Math.max(200, Math.min(720, opt.w || 360));
    const G = {
      level: opt.level in LEVELS ? opt.level : "normal", lv, W, seed: (opt.seed == null ? Math.random() * 2 ** 32 : opt.seed) >>> 0, rc: 0,
      state: "ready", t: 0, acc: 0, score: 0, flaps: 0,
      bird: { x: Math.round(Math.min(W * .3, 130)), y: GROUND_Y * .45, vy: 0, baseY: GROUND_Y * .45 },
      pipes: [], spawned: 0, lastGap: GROUND_Y / 2, scroll: 0, cause: null, events: [],
    };
    const n = Math.ceil((W + PW + 80) / lv.spacing) + 1;   // a small pool, reused as they leave the screen
    for (let i = 0; i < n; i++) { const p = { x: 0 }; place(G, p, W + 140 + i * lv.spacing); G.pipes.push(p); }
    return G;
  }

  // put an obstacle pair at x with a new random gap, never too far from the last one
  function place(G, p, x) {
    const gap = G.lv.gap, lo = gap / 2 + 56, hi = GROUND_Y - gap / 2 - 40;
    let y = lo + rand(G) * (hi - lo);
    y = Math.max(G.lastGap - G.lv.shift, Math.min(G.lastGap + G.lv.shift, y));
    G.lastGap = y;
    p.x = x; p.gapY = y; p.gap = gap; p.scored = false; p.n = G.spawned++;
    p.world = Math.floor(p.n / WORLD_EVERY) % WORLDS;       // the n-th pair gives point n+1
    p.seed = (rand(G) * 1000) | 0;                          // for the look (knots, flowers, rivets)
  }

  const speed = G => G.lv.speed * (1 + Math.min(.12, G.lv.ramp * Math.floor(G.score / 10)));

  function flap(G) {
    if (G.state === "ready") { G.state = "play"; G.events.push({ type: "start" }); }
    if (G.state !== "play") return false;
    G.bird.vy = FLAP; G.flaps++; G.events.push({ type: "flap" });
    return true;
  }

  function hits(G, p) {
    const b = G.bird;
    if (b.x + BIRD_HW <= p.x || b.x - BIRD_HW >= p.x + PW) return false;
    return b.y - BIRD_HH < p.gapY - p.gap / 2 || b.y + BIRD_HH > p.gapY + p.gap / 2;
  }

  function step(G, dt) {
    const b = G.bird; G.t += dt;
    if (G.state === "ready") { b.y = b.baseY + Math.sin(G.t * 5) * 9; b.vy = 0; G.scroll += G.lv.speed * dt; return; }
    if (G.state === "dead") return;
    b.vy = Math.min(TERMINAL, b.vy + GRAVITY * dt);
    b.y += b.vy * dt;
    if (b.y < BIRD_HH + 4) { b.y = BIRD_HH + 4; if (b.vy < 0) b.vy = 0; }   // the sky has a lid
    if (G.state === "play") {
      const v = speed(G) * dt; G.scroll += v;
      let maxX = -Infinity; for (const p of G.pipes) maxX = Math.max(maxX, p.x);
      for (const p of G.pipes) {
        p.x -= v;
        if (!p.scored && p.x + PW / 2 <= b.x) { p.scored = true; G.score++; G.events.push({ type: "score", score: G.score, world: Math.floor(G.score / WORLD_EVERY) % WORLDS }); }
        if (p.x + PW < -20) { place(G, p, maxX + G.lv.spacing); maxX = p.x; }
      }
      for (const p of G.pipes) if (hits(G, p)) { G.state = "falling"; G.cause = "obstacle"; G.events.push({ type: "hit", cause: "obstacle" }); if (b.vy < 0) b.vy = 0; break; }
    }
    if (b.y + BIRD_HH >= GROUND_Y) {
      b.y = GROUND_Y - BIRD_HH; b.vy = 0;
      if (G.state === "play") { G.cause = "ground"; G.events.push({ type: "hit", cause: "ground" }); }
      G.state = "dead"; G.events.push({ type: "dead" });
    }
  }

  function tick(G, dt) {
    G.acc += Math.min(dt, .1);
    while (G.acc >= STEP) { G.acc -= STEP; step(G, STEP); if (G.state === "dead") { G.acc = 0; break; } }
  }

  // the next pair the bird hasn't passed yet (for drawing hints and for the test bot)
  function nextPipe(G) {
    let best = null;
    for (const p of G.pipes) if (p.x + PW >= G.bird.x - BIRD_HW && (!best || p.x < best.x)) best = p;
    return best;
  }

  const api = { H, GROUND_H, GROUND_Y, GRAVITY, FLAP, TERMINAL, PW, BIRD_HW, BIRD_HH, STEP, LEVELS, WORLD_EVERY, WORLDS, create, flap, tick, step, nextPipe, speed, hits };
  if (typeof module !== "undefined" && module.exports) module.exports = api; else root.ENGINE = api;
})(this);
