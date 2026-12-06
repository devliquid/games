"use strict";
// Beach Rally rules: a 90 x 160 sand court with a paddle at each end (side 0 = bottom, side 1 = top).
// The ball bounces off the side boards; where it hits a paddle sets its angle, a moving paddle adds
// a little curve, and every hit makes it faster. Miss it and the other side scores.
//   cpu   - you (bottom) against the computer (top)
//   two   - two players on one phone
//   rally - on your own against a wall at the top; score = hits in a row
// Beach toys (optional) float in the middle; the ball gives them to whoever hit it last.
// No drawing here, so it can be tested on its own.
const ENGINE = (() => {
  const W = 90, H = 160, R = 2.4;                    // court size, ball radius
  const PY = [H - 12, 12], PH = 3.2, PW = 18, BIG = 1.55;
  const BASE = 78, GROW = 1.045, MAX = 200, MAX_ANGLE = Math.PI / 3;
  const LEVELS = {                                    // computer player: top speed, aim error, how soon it reacts
    easy: { speed: 52, err: 14, react: .5 },
    normal: { speed: 82, err: 10, react: .72 },
    hard: { speed: 128, err: 7, react: 1 },
  };
  const TOYS = ["big", "multi", "shield"], TOY_R = 5.5, TOY_TIME = 10, BIG_TIME = 10;

  function create({ mode = "cpu", level = "normal", target = 7, toys = true, rand = Math.random } = {}) {
    const g = {
      W, H, mode, level, target, toysOn: toys && mode !== "rally", rand,
      paddles: [0, 1].map(s => ({ side: s, x: W / 2, tx: W / 2, vx: 0, bigT: 0, shield: false, err: 0 })),
      balls: [], score: [0, 0], serveT: 1.2, server: 0, toys: [], toyT: 6, rally: 0, longest: 0,
      over: false, winner: -1, events: [], time: 0,
    };
    return g;
  }
  const width = p => PW * (p.bigT > 0 ? BIG : 1);
  const face = s => s === 0 ? PY[0] - PH / 2 : PY[1] + PH / 2;
  const wallY = 4;                                   // rally mode: the wall's face at the top

  // the ball heads toward `to` (0 = bottom, 1 = top) at a slight random angle
  function serve(g, to) {
    const a = (g.rand() - .5) * .7, sp = g.mode === "rally" ? BASE * .9 : BASE;
    g.balls = [{ x: W / 2, y: H / 2, vx: Math.sin(a) * sp, vy: (to === 0 ? 1 : -1) * Math.cos(a) * sp, speed: sp, spin: 0, last: -1, trail: [] }];
    const L = LEVELS[g.level] || LEVELS.normal; for (const p of g.paddles) p.err = (g.rand() - .5) * L.err;   // a fresh guess for each serve
    g.rally = 0; g.events.push({ type: "serve", to });
  }
  // a player's finger says where its paddle should go
  function setTarget(g, side, x) { const p = g.paddles[side]; p.tx = Math.max(0, Math.min(W, x)); }
  function nudge(g, side, dx) { const p = g.paddles[side]; setTarget(g, side, p.tx + dx); }

  // where a ball will cross height y, folding in the bounces off the side boards
  function predictX(b, y) {
    if (!b.vy) return b.x;
    const t = (y - b.y) / b.vy; if (t < 0) return b.x;
    const span = W - 2 * R; let x = b.x - R + b.vx * t;
    x = ((x % (2 * span)) + 2 * span) % (2 * span); if (x > span) x = 2 * span - x;
    return x + R;
  }
  function ai(g, p, dt) {
    const L = LEVELS[g.level] || LEVELS.normal, fy = face(1);
    let best = null;
    for (const b of g.balls) if (b.vy < 0 && b.y > fy && (b.y - fy) < H * L.react) { const t = (b.y - fy) / -b.vy; if (!best || t < best.t) best = { b, t }; }
    const goal = best ? predictX(best.b, fy) + p.err : W / 2;
    const d = goal - p.x, step = L.speed * dt;
    p.tx = p.x + Math.max(-step, Math.min(step, d));
  }
  function movePaddle(g, p, dt) {
    const max = 420 * dt, w = width(p) / 2;
    const nx = Math.max(w, Math.min(W - w, p.x + Math.max(-max, Math.min(max, p.tx - p.x))));
    p.vx = dt > 0 ? (nx - p.x) / dt : 0; p.x = nx;
  }
  function hit(g, b, p) {
    const s = p.side, off = Math.max(-1, Math.min(1, (b.x - p.x) / (width(p) / 2 + R)));
    b.speed = Math.min(MAX, b.speed * (g.mode === "rally" ? 1.035 : GROW));
    const a = off * MAX_ANGLE;
    b.vx = Math.sin(a) * b.speed; b.vy = (s === 0 ? -1 : 1) * Math.cos(a) * b.speed;
    b.spin = Math.max(-45, Math.min(45, p.vx * .3));
    b.y = s === 0 ? face(0) - R : face(1) + R;
    b.last = s; g.rally++; g.longest = Math.max(g.longest, g.rally);
    if (g.mode === "rally") g.score[0] = g.rally;
    // the other side's computer guesses a little wrong each time, and worse when the ball is fast
    const other = g.paddles[1 - s], L = LEVELS[g.level] || LEVELS.normal; other.err = (g.rand() - .5) * 2 * L.err * Math.pow(b.speed / BASE, .9);
    g.events.push({ type: "hit", side: s, x: b.x, y: b.y, speed: b.speed, edge: Math.abs(off) > .75 });
  }
  function point(g, scorer) {
    g.balls = []; g.serveT = 1.1;
    if (g.mode === "rally") { g.over = true; g.winner = -1; g.events.push({ type: "over", winner: -1 }); return; }
    g.score[scorer]++; g.server = 1 - scorer;       // the ball goes to whoever just lost the point
    g.events.push({ type: "point", side: scorer, score: g.score.slice() });
    if (g.score[scorer] >= g.target) { g.over = true; g.winner = scorer; g.events.push({ type: "over", winner: scorer }); }
  }
  function stepBall(g, b, dt) {
    // curve from paddle movement fades out; speed stays the same and the ball never goes too flat
    if (b.spin) { b.vx += b.spin * dt; b.spin *= Math.exp(-1.4 * dt); if (Math.abs(b.spin) < .5) b.spin = 0; }
    const maxX = b.speed * Math.sin(MAX_ANGLE * 1.08); b.vx = Math.max(-maxX, Math.min(maxX, b.vx));
    b.vy = Math.sign(b.vy || 1) * Math.sqrt(Math.max(0, b.speed * b.speed - b.vx * b.vx));
    const py = b.y; b.x += b.vx * dt; b.y += b.vy * dt;
    if (b.x < R) { b.x = R; b.vx = Math.abs(b.vx); b.spin = 0; g.events.push({ type: "wall", x: b.x, y: b.y }); }
    else if (b.x > W - R) { b.x = W - R; b.vx = -Math.abs(b.vx); b.spin = 0; g.events.push({ type: "wall", x: b.x, y: b.y }); }
    const P = g.paddles;
    // bottom paddle
    if (b.vy > 0 && py + R <= face(0) + .01 && b.y + R >= face(0) && Math.abs(b.x - P[0].x) <= width(P[0]) / 2 + R) hit(g, b, P[0]);
    // top paddle, or the wall in rally mode
    else if (b.vy < 0 && g.mode === "rally" && b.y - R <= wallY) { b.y = wallY + R; b.vy = Math.abs(b.vy); b.spin = 0; b.last = -1; g.events.push({ type: "bounce", x: b.x, y: b.y }); }
    else if (b.vy < 0 && g.mode !== "rally" && py - R >= face(1) - .01 && b.y - R <= face(1) && Math.abs(b.x - P[1].x) <= width(P[1]) / 2 + R) hit(g, b, P[1]);
    // sand-castle shields stop one missed ball
    if (b.vy > 0 && b.y > H - 3 - R && P[0].shield) { P[0].shield = false; b.y = H - 3 - R; b.vy = -Math.abs(b.vy); b.last = 0; g.events.push({ type: "shield", side: 0, x: b.x }); }
    if (b.vy < 0 && b.y < 3 + R && P[1].shield && g.mode !== "rally") { P[1].shield = false; b.y = 3 + R; b.vy = Math.abs(b.vy); b.last = 1; g.events.push({ type: "shield", side: 1, x: b.x }); }
    // toys
    for (let i = g.toys.length - 1; i >= 0; i--) {
      const t = g.toys[i];
      if (b.last < 0 || Math.hypot(b.x - t.x, b.y - t.y) > TOY_R + R) continue;
      g.toys.splice(i, 1); give(g, t.kind, b.last, b);
    }
    if (b.y > H + R * 2) return 1;                    // past the bottom: top scores
    if (b.y < -R * 2) return 0;                       // past the top: bottom scores
    return -1;
  }
  function give(g, kind, side, b) {
    const p = g.paddles[side];
    if (kind === "big") p.bigT = BIG_TIME;
    else if (kind === "shield") p.shield = true;
    else if (kind === "multi" && g.balls.length < 3) g.balls.push({ ...b, vx: -b.vx, spin: -b.spin, trail: [] });
    g.events.push({ type: "toy", kind, side, x: b.x, y: b.y });
  }
  function update(g, dt) {
    if (g.over) return;
    g.time += dt;
    for (const p of g.paddles) if (p.bigT > 0) p.bigT = Math.max(0, p.bigT - dt);
    if (!g.balls.length) {
      g.serveT -= dt;
      if (g.serveT <= 0) serve(g, g.mode === "rally" ? 0 : g.server);
    }
    if (g.toysOn) {
      for (const t of g.toys) t.t -= dt;
      const gone = g.toys.filter(t => t.t <= 0); if (gone.length) { g.toys = g.toys.filter(t => t.t > 0); g.events.push({ type: "toyGone" }); }
      g.toyT -= dt;
      if (g.toyT <= 0 && g.toys.length < 2 && g.balls.length) {
        g.toyT = 7 + g.rand() * 5;
        g.toys.push({ kind: TOYS[Math.floor(g.rand() * TOYS.length)], x: 14 + g.rand() * (W - 28), y: H / 2 + (g.rand() - .5) * 50, t: TOY_TIME });
        g.events.push({ type: "toySpawn" });
      }
    }
    // small steps so a fast ball never jumps through a paddle
    const n = Math.max(1, Math.ceil(dt / (1 / 240)));
    const h = dt / n;
    for (let k = 0; k < n && !g.over; k++) {
      if (g.mode === "cpu") ai(g, g.paddles[1], h);
      for (const p of g.paddles) movePaddle(g, p, h);
      for (let i = g.balls.length - 1; i >= 0; i--) {
        const r = stepBall(g, g.balls[i], h);
        if (r >= 0) {
          if (g.balls.length > 1) { g.balls.splice(i, 1); g.events.push({ type: "lost", side: 1 - r }); }   // extra balls just vanish
          else { point(g, r); break; }
        }
      }
    }
    for (const b of g.balls) { b.trail.push([b.x, b.y]); if (b.trail.length > 8) b.trail.shift(); }
  }
  return { W, H, R, PY, PH, PW, BASE, MAX, LEVELS, TOY_R, TOY_TIME, create, update, setTarget, nudge, serve, predictX, width, face };
})();
if (typeof module !== "undefined") module.exports = ENGINE;
