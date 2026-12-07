/* Reef Guard engine: the sub, its bubbles, the marching critter school, their drops, the coral rocks,
   the treasure turtle and pearls. No drawing, so it can run in node. World: W x H units. */
(function (root) {
  "use strict";
  const W = 360, H = 640, STEP = 1 / 120;
  const SUB_Y = H - 52, SUB_HW = 15, SUB_HH = 9;          // the sub's half width/height for hits
  const BUB_V = 560, RELOAD = .32, RAPID = .12;
  const COLS = 8, DX = 36, DY = 32, MARGIN = 14, FLOOR = SUB_Y - 22;
  const CORAL_Y = SUB_Y - 70, CELL = 4, CW = 11, CH = 7;   // coral rocks: CW x CH cells of CELL units
  const SPEED_UP = 2000;                                   // an extra sub every this many points
  // hw/hh: half size for hits, pts, hp, drop: what it lets fall
  const KINDS = {
    crab: { hw: 13, hh: 10, pts: 10, hp: 1, drop: "pebble" },
    puffer: { hw: 12, hh: 11, pts: 20, hp: 1, drop: "spike" },
    jelly: { hw: 11, hh: 12, pts: 30, hp: 1, drop: "zap" },
    shell: { hw: 13, hh: 11, pts: 40, hp: 2, drop: "pebble" },
  };
  const DROPS = { pebble: { v: 170, r: 4 }, spike: { v: 230, r: 3.5 }, zap: { v: 150, r: 4 } };
  // the rows of a school, top to bottom, by wave
  function rowsFor(n) {
    if (n === 1) return ["jelly", "puffer", "crab", "crab"];
    if (n === 2) return ["jelly", "puffer", "puffer", "crab", "crab"];
    const r = ["jelly", "jelly", "puffer", "puffer", "crab"];
    if (n >= 3) r[1] = "shell";
    if (n >= 6) r[3] = "shell";
    if (n >= 9) r.push("crab");
    return r;
  }

  function rand(G) {
    let t = (G.seed + Math.imul(++G.rc, 0x6D2B79F5)) >>> 0;
    t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }
  const between = (G, a, b) => a + rand(G) * (b - a);

  function create(opt = {}) {
    const G = {
      seed: (opt.seed == null ? Math.random() * 2 ** 32 : opt.seed) >>> 0, rc: 0,
      state: "play", t: 0, acc: 0, score: 0, lives: opt.lives == null ? 3 : opt.lives, nextLife: SPEED_UP,
      wave: 0, waveHit: false, banner: 0,
      sub: { x: W / 2, inv: 0, cool: 0, rapid: 0 },
      bubbles: [], drops: [], critters: [], items: [], coral: [], turtle: null, turtleT: 0,
      march: { dir: 1, t: 0, frame: 0 }, dropT: 0,
      events: [], kills: 0, hits: 0, id: 0,
    };
    startWave(G, opt.wave || 1);
    return G;
  }

  function makeCoral(G) {
    G.coral = [];
    const n = 4, gap = (W - n * CW * CELL) / (n + 1);
    for (let i = 0; i < n; i++) {
      const cells = [];
      for (let y = 0; y < CH; y++) for (let x = 0; x < CW; x++) {
        const top = (y === 0 && (x < 2 || x > CW - 3)) || (y === 1 && (x === 0 || x === CW - 1));   // rounded top
        const arch = y >= CH - 2 && x >= 4 && x <= CW - 5;                                          // a little cave under it
        cells.push(top || arch ? 0 : 1);
      }
      G.coral.push({ x: gap + i * (CW * CELL + gap), y: CORAL_Y, cells });
    }
  }

  function startWave(G, n) {
    G.wave = n; G.waveHit = false; G.banner = 2; G.drops = []; G.bubbles = [];
    const rows = rowsFor(n);
    const top = 70 + Math.min(5, (n - 1) % 8) * 12;         // a little lower each wave, then back up
    G.critters = [];
    rows.forEach((k, r) => {
      for (let c = 0; c < COLS; c++) {
        const K = KINDS[k];
        G.critters.push({ id: ++G.id, kind: k, col: c, row: r, x: MARGIN + 20 + c * DX, y: top + r * DY, hp: K.hp, hw: K.hw, hh: K.hh, flash: 0 });
      }
    });
    G.total = G.critters.length;
    G.march = { dir: 1, t: .6, frame: 0 };
    G.dropT = 1.5;
    if (n === 1 || (n - 1) % 4 === 0) makeCoral(G);         // fresh coral every 4 waves
    G.turtleT = between(G, 12, 18); G.turtle = null;
    G.events.push({ type: "wave", wave: n });
  }

  // how long between march steps: faster as the school gets smaller and the waves go on
  function marchDelay(G) {
    const left = G.critters.length / G.total;
    return Math.max(.03, (.05 + .5 * left) / (1 + (G.wave - 1) * .09));
  }

  function bounds(G) {
    let l = Infinity, r = -Infinity, b = -Infinity;
    for (const c of G.critters) { l = Math.min(l, c.x - c.hw); r = Math.max(r, c.x + c.hw); b = Math.max(b, c.y + c.hh); }
    return { l, r, b };
  }

  function marchStep(G) {
    const M = G.march;
    M.frame ^= 1;
    const bd = bounds(G), step = 6;
    if ((M.dir > 0 && bd.r + step > W - MARGIN) || (M.dir < 0 && bd.l - step < MARGIN)) { M.dir = -M.dir; for (const c of G.critters) c.y += 12; }
    else for (const c of G.critters) c.x += step * M.dir;
    G.events.push({ type: "march", n: M.frame });
    // critters chew through coral they swim into
    for (const c of G.critters) for (const rk of G.coral) chew(rk, c.x - c.hw, c.y - c.hh, c.x + c.hw, c.y + c.hh);
    if (bounds(G).b >= FLOOR) { G.lives = 0; G.state = "over"; G.events.push({ type: "reached" }, { type: "over" }); }
  }

  function chew(rk, x0, y0, x1, y1) {
    if (x1 < rk.x || x0 > rk.x + CW * CELL || y1 < rk.y || y0 > rk.y + CH * CELL) return;
    for (let y = 0; y < CH; y++) for (let x = 0; x < CW; x++) {
      const cx = rk.x + x * CELL, cy = rk.y + y * CELL;
      if (cx + CELL > x0 && cx < x1 && cy + CELL > y0 && cy < y1) rk.cells[y * CW + x] = 0;
    }
  }
  // a point hits coral? then break a small bit around it
  function coralHit(G, px, py, r, big) {
    for (const rk of G.coral) {
      if (px + r < rk.x || px - r > rk.x + CW * CELL || py + r < rk.y || py - r > rk.y + CH * CELL) continue;
      const gx = Math.floor((px - rk.x) / CELL), gy = Math.floor((py - rk.y) / CELL);
      for (let y = gy - 1; y <= gy + 1; y++) for (let x = gx - 1; x <= gx + 1; x++) {
        if (x < 0 || y < 0 || x >= CW || y >= CH || !rk.cells[y * CW + x]) continue;
        // found a cell: crumble around it (a bigger bite for spikes)
        const R = big ? 1.6 : 1.2;
        for (let yy = y - 2; yy <= y + 2; yy++) for (let xx = x - 2; xx <= x + 2; xx++) {
          if (xx < 0 || yy < 0 || xx >= CW || yy >= CH) continue;
          const d = Math.hypot(xx - x, yy - y);
          if (d <= R || (d <= R + 1 && rand(G) < .35)) rk.cells[yy * CW + xx] = 0;
        }
        return { x: rk.x + x * CELL + 2, y: rk.y + y * CELL + 2 };
      }
    }
    return null;
  }

  // critters at the bottom of each column let things fall, now and then aimed near the sub
  function dropSomething(G) {
    const bottom = {};
    for (const c of G.critters) if (!bottom[c.col] || c.y > bottom[c.col].y) bottom[c.col] = c;
    const list = Object.values(bottom);
    if (!list.length) return;
    let c;
    if (rand(G) < .45) { list.sort((a, b) => Math.abs(a.x - G.sub.x) - Math.abs(b.x - G.sub.x)); c = list[0]; }
    else c = list[Math.floor(rand(G) * list.length)];
    const type = KINDS[c.kind].drop, D = DROPS[type];
    G.drops.push({ type, x: c.x, y: c.y + c.hh, vy: D.v * (1 + Math.min(.4, (G.wave - 1) * .04)), r: D.r, t: 0, x0: c.x });
    G.events.push({ type: "drop", drop: type });
  }
  const maxDrops = G => Math.min(6, 2 + Math.floor((G.wave + 1) / 3));
  const dropDelay = G => Math.max(.28, 1.15 - G.wave * .07) * (.7 + .5 * G.critters.length / G.total);

  function hurt(G) {
    const s = G.sub;
    if (s.inv > 0) return;
    G.waveHit = true; G.lives--; G.hits++; s.inv = 2.2; s.rapid = 0;
    G.drops = [];
    G.events.push({ type: "ouch", lives: G.lives });
    if (G.lives <= 0) { G.state = "over"; G.events.push({ type: "over" }); }
  }

  function addScore(G, n) {
    G.score += n;
    while (G.score >= G.nextLife) { G.nextLife += SPEED_UP; if (G.lives < 6) { G.lives++; G.events.push({ type: "life" }); } }
  }

  function moveSub(G, x) { G.sub.x = Math.max(SUB_HW + 4, Math.min(W - SUB_HW - 4, x)); }

  function step(G, dt) {
    if (G.state !== "play") return;
    G.t += dt;
    const s = G.sub;
    s.inv = Math.max(0, s.inv - dt); s.rapid = Math.max(0, s.rapid - dt);
    if (G.banner > 0) { G.banner -= dt; if (G.banner > .4) return; }   // the school waits during the banner
    // the sub blows bubbles by itself: 2 at a time, more with a pearl
    s.cool -= dt;
    const most = s.rapid > 0 ? 5 : 2;
    if (s.cool <= 0 && G.bubbles.length < most) {
      s.cool = s.rapid > 0 ? RAPID : RELOAD;
      G.bubbles.push({ x: s.x, y: SUB_Y - 14 });
      G.events.push({ type: "shoot" });
    }
    for (const b of G.bubbles) b.y -= BUB_V * dt;
    // march
    const M = G.march;
    M.t -= dt;
    if (M.t <= 0 && G.critters.length) { M.t += marchDelay(G); marchStep(G); if (G.state !== "play") return; }
    for (const c of G.critters) c.flash = Math.max(0, c.flash - dt);
    // bubbles hit critters, the turtle, or pop at the top (they pass through coral)
    for (const b of G.bubbles) {
      if (b.y < 30) { b.dead = true; continue; }
      if (G.turtle && Math.abs(b.x - G.turtle.x) < 20 && Math.abs(b.y - G.turtle.y) < 12) { b.dead = true; hitTurtle(G); continue; }
      for (const c of G.critters) {
        if (c.dead || Math.abs(b.x - c.x) > c.hw + 2 || Math.abs(b.y - c.y) > c.hh + 4) continue;
        b.dead = true; c.hp--; c.flash = .1;
        if (c.hp <= 0) {
          c.dead = true; G.kills++;
          const pts = KINDS[c.kind].pts;
          addScore(G, pts);
          G.events.push({ type: "kill", kind: c.kind, x: c.x, y: c.y, pts });
        } else G.events.push({ type: "crack", x: c.x, y: c.y });
        break;
      }
    }
    G.bubbles = G.bubbles.filter(b => !b.dead);
    G.critters = G.critters.filter(c => !c.dead);
    // drops
    G.dropT -= dt;
    if (G.dropT <= 0 && G.drops.length < maxDrops(G)) { dropSomething(G); G.dropT = dropDelay(G) * between(G, .6, 1.3); }
    for (const d of G.drops) {
      d.t += dt; d.y += d.vy * dt;
      if (d.type === "zap") d.x = d.x0 + Math.sin(d.t * 9) * 7;
      if (d.y > H - 20) { d.dead = true; G.events.push({ type: "splat", x: d.x }); continue; }
      const hit = coralHit(G, d.x, d.y, d.r, d.type === "spike");
      if (hit) { d.dead = true; G.events.push({ type: "crumble", x: hit.x, y: hit.y }); continue; }
      if (Math.abs(d.x - s.x) < SUB_HW + d.r - 3 && Math.abs(d.y - SUB_Y) < SUB_HH + d.r - 2) { d.dead = true; hurt(G); if (G.state !== "play") return; }
    }
    G.drops = G.drops.filter(d => !d.dead);
    // the treasure turtle swims across the top now and then
    if (G.turtle) {
      const tu = G.turtle; tu.x += tu.vx * dt; tu.t += dt;
      if (tu.x < -40 || tu.x > W + 40) G.turtle = null;
    } else if (G.critters.length > 6) {
      G.turtleT -= dt;
      if (G.turtleT <= 0) {
        const dir = rand(G) < .5 ? 1 : -1;
        G.turtle = { x: dir > 0 ? -30 : W + 30, y: 44, vx: dir * 70, t: 0 };
        G.turtleT = between(G, 16, 24);
        G.events.push({ type: "turtle" });
      }
    }
    // pearls sink; the sub catches them
    for (const it of G.items) {
      it.t += dt; it.y += 90 * dt;
      if (Math.abs(it.x - s.x) < SUB_HW + 8 && Math.abs(it.y - SUB_Y) < SUB_HH + 10) {
        it.got = true; s.rapid = 9;
        G.events.push({ type: "pearl", x: it.x, y: it.y });
      }
    }
    G.items = G.items.filter(it => !it.got && it.y < H);
    // a critter touching the sub
    for (const c of G.critters) if (Math.abs(c.x - s.x) < c.hw + SUB_HW - 4 && Math.abs(c.y - SUB_Y) < c.hh + SUB_HH - 2) { hurt(G); if (G.state !== "play") return; }
    // wave cleared?
    if (!G.critters.length) {
      const bonus = G.waveHit ? 0 : 100 * G.wave;
      addScore(G, bonus);
      G.events.push({ type: "waveClear", wave: G.wave, bonus });
      startWave(G, G.wave + 1);
    }
  }

  function hitTurtle(G) {
    const tu = G.turtle, pts = [50, 100, 150, 300][Math.floor(rand(G) * 4)];
    addScore(G, pts); G.turtle = null;
    G.items.push({ type: "pearl", x: tu.x, y: tu.y, t: 0 });
    G.events.push({ type: "turtleHit", x: tu.x, y: tu.y, pts });
  }

  function tick(G, dt) {
    G.acc += Math.min(dt, .1);
    while (G.acc >= STEP) { G.acc -= STEP; step(G, STEP); if (G.state !== "play") { G.acc = 0; break; } }
  }

  const api = { W, H, STEP, SUB_Y, SUB_HW, SUB_HH, FLOOR, CELL, CW, CH, KINDS, DROPS, create, tick, step, moveSub, rowsFor };
  if (typeof module !== "undefined" && module.exports) module.exports = api; else root.ENGINE = api;
})(this);
