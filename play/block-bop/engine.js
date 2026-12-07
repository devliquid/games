/* Block Bop engine: the ball(s), the cart, the blocks, toys that drop, lives and levels.
   No drawing, so it can run in node. World: W x H units, the cart near the bottom. */
(function (root) {
  "use strict";
  const W = 360, H = 560, COLS = 10, BW = 30, BH = 14, GAP = 4, LEFT = 12, TOP = 56, ROW = 18;
  const PY = 512, PH = 12, PW = 72, R = 6, STEP = 1 / 240;
  const BASE = 290, MAXV = 480, MAX_BALLS = 12;
  // toys that drop out of blocks: weight (how often), seconds it lasts
  const TOYS = {
    wide: { w: 20, t: 15, name: "Wide cart" }, multi: { w: 18, name: "Triple ball" }, slow: { w: 14, t: 10, name: "Slow ball" },
    glue: { w: 12, t: 15, name: "Sticky cart" }, fire: { w: 9, t: 8, name: "Fire ball" }, life: { w: 5, name: "Extra life" },
    tiny: { w: 10, t: 10, name: "Tiny cart" },
  };
  const DROP_CHANCE = .12;
  // maps: . empty, 1-7 a color (1 hit), a-g that color (2 hits), A-G (3 hits), # tin (can't break), * gold (always drops a toy)
  const LEVELS = [
    { name: "First Steps", map: ["..........", "1111111111", "2222222222", "3333333333", "4444444444", "5555555555"] },
    { name: "Pyramid", map: ["....66....", "...5555...", "..444444..", ".33333333.", "2222222222", "1111111111"] },
    { name: "Checkers", map: ["1.2.3.4.5.", ".2.3.4.5.6", "3.4.5.6.7.", ".4.5.6.7.1", "5.6.7.1.2.", ".6.7.1.2.3"] },
    { name: "Big Heart", map: [".77....77.", "7777..7777", "7777777777", "7777*77777", ".77777777.", "..777777..", "...7777...", "....77...."] },
    { name: "Tough Stripes", map: ["aaaaaaaaaa", "..........", "3333333333", "bbbbbbbbbb", "..........", "5555555555", "cccccccccc"] },
    { name: "Smiley", map: ["..333333..", ".33333333.", "33#3333#33", "3333**3333", "3#333333#3", ".33####33.", "..333333.."] },
    { name: "Castle", map: ["1.1.11.1.1", "1111111111", "11dd11dd11", "1111111111", "11dd**dd11", "1111..1111", "1111..1111"] },
    { name: "Rainbow", map: ["..111111..", ".12222221.", "1233333321", "1234444321", "1234..4321", "123....321"] },
    { name: "Diamond", map: ["....**....", "...4554...", "..456654..", ".45677654.", "..456654..", "...4554...", "....44...."] },
    { name: "Tin Gates", map: ["BBBBBBBBBB", "2222222222", "##..##..##", "3333333333", "4444444444", "..##..##..", "5555555555"] },
    { name: "Staircase", map: ["1........1", "21......12", "321....123", "4321..1234", "5432112345", "6543*.3456", "7654..4567"] },
    { name: "Flower", map: ["...3..3...", "..3*33*3..", "...3333...", "..aa44aa..", "....44....", "..4.44.4..", "...4444..."] },
    { name: "Fortress", map: ["#AAAAAAAA#", "#a......a#", "#a.****.a#", "#a......a#", "#aaa..aaa#", "..........", "5555555555"] },
    { name: "Bars", map: ["A.B.C.D.E.", "a.b.c.d.e.", "1.2.3.4.5.", ".a.b.c.d.e", ".1.2.3.4.5", ".A.B.C.D.E"] },
    { name: "Big Wall", map: ["gggggggggg", "ffffffffff", "eeeeeeeeee", "dddddddddd", "cccccccccc", "bbbbbbbbbb", "aaaaaaaaaa"] },
    { name: "Grand Finale", map: ["*AAAAAAAA*", "#BBBBBBBB#", "cccccccccc", "DDD#DD#DDD", "eeeeeeeeee", "..........", "7777777777"] },
  ];

  function rand(G) {                       // seeded by a counter in the game, so a game can be saved and copied
    let t = (G.seed + Math.imul(++G.rc, 0x6D2B79F5)) >>> 0;
    t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }
  const levelInfo = n => LEVELS[(n - 1) % LEVELS.length];
  const round = n => Math.floor((n - 1) / LEVELS.length);       // 0 the first time through, 1 after level 16...

  function buildBricks(n) {
    const out = [];
    levelInfo(n).map.forEach((row, r) => [...row].forEach((ch, c) => {
      if (ch === ".") return;
      const b = { x: LEFT + c * (BW + GAP), y: TOP + r * ROW, w: BW, h: BH, col: 0, hp: 1, max: 1, kind: "n" };
      if (ch === "#") Object.assign(b, { kind: "tin", hp: Infinity, max: Infinity });
      else if (ch === "*") Object.assign(b, { kind: "gold" });
      else if (ch >= "1" && ch <= "7") b.col = ch.charCodeAt(0) - 49;
      else if (ch >= "a" && ch <= "g") Object.assign(b, { col: ch.charCodeAt(0) - 97, hp: 2, max: 2 });
      else if (ch >= "A" && ch <= "G") Object.assign(b, { col: ch.charCodeAt(0) - 65, hp: 3, max: 3 });
      out.push(b);
    }));
    return out;
  }
  const baseSpeed = G => Math.min(MAXV - 60, BASE + 5 * ((G.level - 1) % LEVELS.length) + 45 * round(G.level));

  function create(opt = {}) {
    const G = {
      seed: (opt.seed == null ? Math.random() * 2 ** 32 : opt.seed) >>> 0, rc: 0,
      level: opt.level || 1, score: opt.score || 0, lives: opt.lives == null ? 3 : opt.lives,
      state: "serve", t: 0, acc: 0, idle: 0, px: W / 2, pw: PW, combo: 0, bestCombo: 0, lost: 0,
      timers: { wide: 0, slow: 0, glue: 0, fire: 0, tiny: 0 },
      bricks: buildBricks(opt.level || 1), balls: [], drops: [], events: [],
    };
    serve(G);
    return G;
  }
  function serve(G) {
    G.state = "serve"; G.drops = []; G.combo = 0; G.idle = 0;
    for (const k in G.timers) G.timers[k] = 0;
    G.pw = PW;
    G.balls = [{ x: G.px, y: PY - R - 1, vx: 0, vy: -1, sp: baseSpeed(G), stuck: 0, stuckT: 0 }];
  }
  function nextLevel(G) {
    G.level++; G.bricks = buildBricks(G.level); serve(G);
    G.events.push({ type: "level", level: G.level });
  }

  function setPaddle(G, x) {
    G.px = Math.max(G.pw / 2, Math.min(W - G.pw / 2, x));
  }
  function aim(b, off) {                   // off -1..1 across the cart: steeper in the middle, wider at the ends
    const a = Math.max(-1, Math.min(1, off)) * 1.08;
    b.vx = Math.sin(a); b.vy = -Math.cos(a);
  }
  function launch(G) {
    if (G.state !== "serve" && G.state !== "play") return false;
    let any = false;
    for (const b of G.balls) if (b.stuck != null) {
      aim(b, b.stuck / (G.pw / 2) * .7 + (b.stuck === 0 ? (rand(G) - .5) * .3 : 0));
      b.stuck = null; any = true;
    }
    if (any) { if (G.state === "serve") G.state = "play"; G.events.push({ type: "launch" }); }
    return any;
  }

  function keepAngle(b) {                  // never let a ball go nearly flat (it would bounce side to side forever)
    const l = Math.hypot(b.vx, b.vy) || 1; b.vx /= l; b.vy /= l;
    if (Math.abs(b.vy) < .3) { b.vy = (b.vy < 0 ? -1 : 1) * .3; b.vx = Math.sign(b.vx || 1) * Math.sqrt(1 - .09); }
  }

  function breakable(G) { for (const b of G.bricks) if (b.kind !== "tin") return true; return false; }

  function hitBrick(G, br, ball) {
    if (br.kind === "tin") { G.events.push({ type: "tin", x: br.x + br.w / 2, y: br.y + br.h / 2 }); return false; }
    br.hp--; G.combo++; G.idle = 0; G.bestCombo = Math.max(G.bestCombo, G.combo);
    ball.sp = Math.min(baseSpeed(G) * 1.3, ball.sp + 2.5);
    const pts = (br.kind === "gold" ? 50 : 10 * br.max) + 5 * Math.min(G.combo - 1, 20);
    if (br.hp > 0) { G.score += 5; G.events.push({ type: "crack", x: br.x + br.w / 2, y: br.y + br.h / 2, col: br.col }); return false; }
    G.score += pts;
    G.bricks.splice(G.bricks.indexOf(br), 1);
    G.events.push({ type: "brick", x: br.x + br.w / 2, y: br.y + br.h / 2, col: br.col, kind: br.kind, pts, combo: G.combo });
    if (br.kind === "gold" || rand(G) < DROP_CHANCE) {
      let r = rand(G) * Object.values(TOYS).reduce((s, t) => s + t.w, 0), type = "wide";
      for (const [k, t] of Object.entries(TOYS)) { r -= t.w; if (r < 0) { type = k; break; } }
      if (type === "life" && G.lives >= 6) type = "wide";
      G.drops.push({ x: br.x + br.w / 2, y: br.y + br.h / 2, type });
    }
    if (!breakable(G)) {
      const bonus = 500 + 100 * G.lives;
      G.score += bonus; G.state = "clear"; G.events.push({ type: "clear", bonus });
    }
    return true;
  }

  function moveBall(G, b, dist) {
    const n = Math.max(1, Math.ceil(dist / 3)), d = dist / n;
    for (let i = 0; i < n; i++) {
      const py = b.y;
      b.x += b.vx * d; b.y += b.vy * d;
      if (b.x < R) { b.x = R; b.vx = Math.abs(b.vx); G.events.push({ type: "wall" }); }
      if (b.x > W - R) { b.x = W - R; b.vx = -Math.abs(b.vx); G.events.push({ type: "wall" }); }
      if (b.y < R) { b.y = R; b.vy = Math.abs(b.vy); G.events.push({ type: "wall" }); }
      // the cart: only its top, only coming down
      if (b.vy > 0 && py + R <= PY + 1 && b.y + R >= PY && b.x >= G.px - G.pw / 2 - R && b.x <= G.px + G.pw / 2 + R) {
        b.y = PY - R; G.combo = 0;
        const off = (b.x - G.px) / (G.pw / 2);
        aim(b, off);
        if (G.timers.glue > 0) { b.stuck = Math.max(-G.pw / 2, Math.min(G.pw / 2, b.x - G.px)); b.stuckT = 2.5; }
        G.events.push({ type: "paddle", glue: G.timers.glue > 0 });
        return;
      }
      // blocks: the first one the ball overlaps
      for (const br of G.bricks) {
        const cx = Math.max(br.x, Math.min(br.x + br.w, b.x)), cy = Math.max(br.y, Math.min(br.y + br.h, b.y));
        let nx = b.x - cx, ny = b.y - cy;
        if (nx * nx + ny * ny >= R * R) continue;
        const fire = G.timers.fire > 0 && br.kind !== "tin";
        if (fire) { br.hp = 1; hitBrick(G, br, b); if (G.state !== "play") return; break; }
        if (nx === 0 && ny === 0) { nx = -b.vx; ny = -b.vy; }       // center inside: back out the way it came
        if (Math.abs(nx) * (br.h / br.w) > Math.abs(ny)) { b.vx = Math.sign(nx) * Math.abs(b.vx); b.x = cx + Math.sign(nx) * R; }
        else { b.vy = Math.sign(ny) * Math.abs(b.vy); b.y = cy + Math.sign(ny) * R; }
        keepAngle(b);
        hitBrick(G, br, b);
        if (G.state !== "play") return;
        break;
      }
    }
  }

  function applyToy(G, type) {
    const T = G.timers;
    if (type === "wide") { T.wide = TOYS.wide.t; T.tiny = 0; }
    else if (type === "tiny") { T.tiny = TOYS.tiny.t; T.wide = 0; }
    else if (type === "slow") T.slow = TOYS.slow.t;
    else if (type === "glue") T.glue = TOYS.glue.t;
    else if (type === "fire") T.fire = TOYS.fire.t;
    else if (type === "life") G.lives++;
    else if (type === "multi") {
      for (const b of [...G.balls]) {
        if (G.balls.length >= MAX_BALLS) break;
        if (b.stuck != null) { aim(b, b.stuck / (G.pw / 2) * .7); b.stuck = null; }
        for (const a of [-.4, .4]) {
          if (G.balls.length >= MAX_BALLS) break;
          const c = Math.cos(a), s = Math.sin(a);
          const nb = { ...b, vx: b.vx * c - b.vy * s, vy: b.vx * s + b.vy * c, stuck: null };
          keepAngle(nb); G.balls.push(nb);
        }
      }
    }
    G.events.push({ type: "toy", toy: type });
  }

  function step(G, dt) {
    G.t += dt;
    if (G.state !== "play" && G.state !== "serve") return;
    const T = G.timers;
    for (const k in T) if (T[k] > 0) { T[k] = Math.max(0, T[k] - dt); if (T[k] === 0) G.events.push({ type: "toyEnd", toy: k }); }
    const target = PW * (T.wide > 0 ? 1.5 : 1) * (T.tiny > 0 ? .62 : 1);
    G.pw += (target - G.pw) * Math.min(1, dt * 10);
    setPaddle(G, G.px);
    const slow = T.slow > 0 ? .68 : 1;
    for (const b of G.balls) {
      if (b.stuck != null) {
        b.stuck = Math.max(-G.pw / 2, Math.min(G.pw / 2, b.stuck)); b.x = G.px + b.stuck; b.y = PY - R - 1;
        if (G.state === "play") { b.stuckT -= dt; if (b.stuckT <= 0) launch(G); }
        continue;
      }
      moveBall(G, b, b.sp * slow * dt);
      if (G.state !== "play") return;
    }
    const before = G.balls.length;
    G.balls = G.balls.filter(b => b.y - R < H);
    if (G.balls.length < before) G.events.push({ type: "drop" });
    for (const d of G.drops) {
      d.y += 120 * dt;
      if (d.y + 9 >= PY && d.y - 9 <= PY + PH && Math.abs(d.x - G.px) <= G.pw / 2 + 11) { d.got = true; applyToy(G, d.type); }
    }
    G.drops = G.drops.filter(d => !d.got && d.y < H + 20);
    // nothing broken for a long while (hunting the last blocks): send a triple-ball toy down to the cart
    if (G.state === "play") { G.idle += dt; if (G.idle > 20) { G.idle = 0; G.drops.push({ x: G.px, y: 30, type: "multi", help: true }); G.events.push({ type: "help" }); } }
    if (!G.balls.length) {
      G.lives--; G.lost++;
      if (G.lives <= 0) { G.state = "over"; G.events.push({ type: "over" }); }
      else { G.events.push({ type: "lifeLost" }); serve(G); }
    }
  }

  function tick(G, dt) {
    G.acc += Math.min(dt, .1);
    while (G.acc >= STEP) { G.acc -= STEP; step(G, STEP); if (G.state !== "play" && G.state !== "serve") { G.acc = 0; break; } }
  }

  const api = { W, H, COLS, BW, BH, LEFT, TOP, ROW, PY, PH, PW, R, STEP, TOYS, LEVELS, levelInfo, round, create, serve, nextLevel, setPaddle, launch, tick, step, baseSpeed };
  if (typeof module !== "undefined" && module.exports) module.exports = api; else root.ENGINE = api;
})(this);
