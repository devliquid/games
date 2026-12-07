/* Star Sweeper engine: the ship, its shots, the space critters, their bullets, toys, waves and bosses.
   No drawing, so it can run in node. World: W x H units; the ship stays in the lower part. */
(function (root) {
  "use strict";
  const W = 360, H = 640, STEP = 1 / 120;
  const SHIP_R = 7, SHIP_TOP = H * .42, FIRE = .15, SHOT_V = 620, BULLET_R = 5;
  // r: size, hp, pts, from: first wave it shows up in, cost: how much of a wave's budget it uses
  const FOES = {
    gloop: { r: 14, hp: 2, pts: 10, from: 1, cost: 1 },
    dart: { r: 11, hp: 1, pts: 15, from: 2, cost: 1 },
    rock: { r: 20, hp: 5, pts: 20, from: 3, cost: 2 },
    pebble: { r: 10, hp: 1, pts: 5, from: 99, cost: 0 },
    spinner: { r: 13, hp: 3, pts: 25, from: 4, cost: 2 },
    zapper: { r: 16, hp: 6, pts: 40, from: 6, cost: 3 },
    boss: { r: 46, hp: 110, pts: 500, from: 5, cost: 0 },
  };
  const ITEMS = { power: .06, shield: .025, bomb: .02, gem: .05 };
  const SHOTS = [[0], [-6, 6], [-.14, 0, .14], [-.26, -.12, 0, .12, .26]];   // gun levels: x offsets (lvl 2) or angles

  function rand(G) {
    let t = (G.seed + Math.imul(++G.rc, 0x6D2B79F5)) >>> 0;
    t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }
  const between = (G, a, b) => a + rand(G) * (b - a);

  function create(opt = {}) {
    const G = {
      seed: (opt.seed == null ? Math.random() * 2 ** 32 : opt.seed) >>> 0, rc: 0,
      state: "play", t: 0, acc: 0, score: 0, lives: opt.lives == null ? 3 : opt.lives, bombs: 2,
      wave: 0, waveHit: false, queue: [], banner: 0, bossN: 0,
      ship: { x: W / 2, y: H - 90, inv: 0, shield: 0, power: 1, cool: 0 },
      shots: [], foes: [], bullets: [], items: [], events: [], kills: 0, hits: 0, id: 0,
    };
    startWave(G, opt.wave || 1);
    return G;
  }

  // a wave is a list of groups that come in one after another
  function startWave(G, n) {
    G.wave = n; G.waveHit = false; G.queue = []; G.banner = 2;
    const boss = n % 5 === 0;
    G.events.push({ type: "wave", wave: n, boss });
    let t = 2.2;                                     // after the banner
    if (boss) {
      G.queue.push({ t, type: "boss" });
      return;
    }
    let budget = 6 + n * 2.2;
    const kinds = Object.keys(FOES).filter(k => FOES[k].from <= n && FOES[k].cost > 0);
    while (budget > 0) {
      const type = kinds[Math.floor(rand(G) * kinds.length)], f = FOES[type];
      const count = Math.max(1, Math.min(Math.floor(budget / f.cost), type === "zapper" ? 1 + Math.floor(n / 8) : type === "rock" ? 3 : 5 + Math.floor(n / 6)));
      const form = ["line", "v", "column", "random"][Math.floor(rand(G) * 4)];
      const side = rand(G) < .5 ? -1 : 1, cx = between(G, 70, W - 70);
      for (let i = 0; i < count; i++) {
        let x = cx;
        if (form === "line") x = W * (i + 1) / (count + 1);
        else if (form === "v") x = cx + (i - (count - 1) / 2) * 34;
        else if (form === "random") x = between(G, 30, W - 30);
        G.queue.push({ t: t + (form === "column" ? i * .45 : form === "v" ? Math.abs(i - (count - 1) / 2) * .25 : i * .18), type, x: Math.max(24, Math.min(W - 24, x)), side });
      }
      budget -= count * f.cost;
      t += count * (form === "column" ? .45 : .2) + between(G, 1.2, 2.4) - Math.min(.8, n * .04);
    }
    G.queue.sort((a, b) => a.t - b.t);
  }

  function spawn(G, q) {
    const f = FOES[q.type], k = Math.floor(G.wave / 5);
    const e = { id: ++G.id, type: q.type, r: f.r, hp: f.hp, max: f.hp, x: q.x ?? W / 2, y: -f.r - 4, vx: 0, vy: 0, t: 0, x0: q.x, cool: 0, flash: 0 };
    if (q.type === "gloop") { e.vy = 70 + G.wave * 2; e.ph = rand(G) * 6; }
    else if (q.type === "dart") { e.vy = 210 + G.wave * 3; e.vx = Math.max(-90, Math.min(90, (G.ship.x - e.x) * .45)); }
    else if (q.type === "rock") { e.vy = 55 + rand(G) * 25; e.vx = (rand(G) - .5) * 50; e.spin = (rand(G) - .5) * 2; }
    else if (q.type === "spinner") { e.x = q.side < 0 ? -f.r : W + f.r; e.y = between(G, 70, 230); e.vx = -q.side * (95 + G.wave * 2); e.cool = .8; }
    else if (q.type === "zapper") { e.ty = between(G, 80, 190); e.vy = 90; e.cool = 1.5; e.life = 9; }
    else if (q.type === "boss") { e.hp = e.max = f.hp + 45 * G.bossN; e.pts = f.pts * (G.bossN + 1); e.y = -60; e.vy = 60; e.cool = 2; e.phase = 0; e.spawnT = 7; }
    G.foes.push(e);
    if (q.type === "boss") G.events.push({ type: "boss", hp: e.max });
  }

  const bulletSpeed = G => Math.min(250, 160 + G.wave * 4);
  function fire(G, x, y, ang, v = bulletSpeed(G)) {
    if (G.bullets.length > 320) return;
    G.bullets.push({ x, y, vx: Math.sin(ang) * v, vy: Math.cos(ang) * v });
  }
  const aimAt = (G, e) => Math.atan2(G.ship.x - e.x, G.ship.y - e.y);   // angle from straight down

  function foeAct(G, e, dt) {
    e.t += dt; e.flash = Math.max(0, e.flash - dt);
    const s = G.ship;
    if (e.type === "gloop") { e.y += e.vy * dt; e.x = e.x0 + Math.sin(e.t * 2 + e.ph) * 40; }
    else if (e.type === "dart") { e.x += e.vx * dt; e.y += e.vy * dt; }
    else if (e.type === "rock" || e.type === "pebble") { e.x += e.vx * dt; e.y += e.vy * dt; if (e.x < e.r || e.x > W - e.r) e.vx = -e.vx; }
    else if (e.type === "spinner") {
      e.x += e.vx * dt; e.y += Math.sin(e.t * 3) * 20 * dt;
      e.cool -= dt; if (e.cool <= 0 && e.x > 10 && e.x < W - 10) { e.cool = Math.max(.8, 1.5 - G.wave * .03); fire(G, e.x, e.y + e.r, 0); G.events.push({ type: "pew" }); }
    }
    else if (e.type === "zapper") {
      if (e.life > 0) { e.y += (e.ty - e.y) * Math.min(1, dt * 1.5); e.x = e.x0 + Math.sin(e.t * 1.3) * 30; e.life -= dt; }
      else e.y -= 120 * dt;                           // gives up and leaves
      e.cool -= dt; e.charge = e.cool < .5;
      if (e.cool <= 0 && e.life > 0) { e.cool = Math.max(1.1, 1.8 - G.wave * .03); fire(G, e.x, e.y + e.r, aimAt(G, e)); G.events.push({ type: "zap" }); }
    }
    else if (e.type === "boss") {
      if (e.y < 110) e.y += e.vy * dt;
      else {
        e.x = W / 2 + Math.sin(e.t * .7) * 110;
        e.cool -= dt;
        if (e.cool <= 0) {
          const p = e.phase++ % 3, v = bulletSpeed(G) * .85;
          if (p === 0) { const n = 7 + Math.min(4, G.bossN * 2); for (let i = 0; i < n; i++) fire(G, e.x, e.y + 30, (i - (n - 1) / 2) * .16, v); }
          else if (p === 1) { const a = aimAt(G, e); for (const d of [-.15, 0, .15]) fire(G, e.x, e.y + 30, a + d, v * 1.15); }
          else { const n = 14 + G.bossN * 2, o = rand(G); for (let i = 0; i < n; i++) fire(G, e.x, e.y, (i + o) / n * Math.PI * 2, v * .8); }
          e.cool = Math.max(1.1, 2 - G.bossN * .2);
          G.events.push({ type: "bossFire" });
        }
        e.spawnT -= dt;
        if (e.spawnT <= 0) { e.spawnT = 8; for (const dx of [-60, 60]) spawn(G, { type: "gloop", x: e.x + dx }); }
      }
    }
    return e.y < H + 40 && e.y > -120 && e.x > -60 && e.x < W + 60;
  }

  function kill(G, e) {
    const f = FOES[e.type], pts = e.pts || f.pts;
    G.score += pts; G.kills++;
    G.events.push({ type: "kill", foe: e.type, x: e.x, y: e.y, pts, r: e.r });
    if (e.type === "rock") for (const d of [-1, 1]) G.foes.push({ id: ++G.id, type: "pebble", r: FOES.pebble.r, hp: 1, max: 1, x: e.x + d * 8, y: e.y, vx: d * 70, vy: 90, t: 0, flash: 0 });
    if (e.type === "boss") {
      G.bossN++; G.bullets = [];
      for (const [type, dx] of [["power", -30], ["shield", 0], ["gem", 30]]) G.items.push({ type, x: e.x + dx, y: e.y, t: 0 });
      if (G.lives < 6) G.items.push({ type: "life", x: e.x, y: e.y - 30, t: 0 });
      G.events.push({ type: "bossDown", x: e.x, y: e.y });
      return;
    }
    let r = rand(G);
    for (const [type, p] of Object.entries(ITEMS)) { if (r < p) { G.items.push({ type, x: e.x, y: e.y, t: 0 }); break; } r -= p; }
  }

  function damage(G, e, n) {
    e.hp -= n; e.flash = .08;
    if (e.hp <= 0) { kill(G, e); return true; }
    G.events.push({ type: "hit", x: e.x, y: e.y });
    return false;
  }

  function hurt(G) {
    const s = G.ship;
    if (s.inv > 0) return;
    G.waveHit = true;
    if (s.shield > 0) { s.shield = 0; s.inv = 1; G.events.push({ type: "shieldPop" }); return; }
    G.lives--; G.hits++; s.power = Math.max(1, s.power - 1); s.inv = 2.5;
    G.bullets = G.bullets.filter(b => Math.hypot(b.x - s.x, b.y - s.y) > 140);   // a little room to breathe
    G.events.push({ type: "ouch", lives: G.lives });
    if (G.lives <= 0) { G.state = "over"; G.events.push({ type: "over" }); }
  }

  function bomb(G) {
    if (G.state !== "play" || G.bombs <= 0) return false;
    G.bombs--; G.bullets = []; G.ship.inv = Math.max(G.ship.inv, .6);
    G.events.push({ type: "bomb" });
    for (const e of [...G.foes]) if (e.y > -e.r) { if (damage(G, e, 12)) G.foes.splice(G.foes.indexOf(e), 1); }
    return true;
  }

  function moveShip(G, x, y) {
    G.ship.x = Math.max(16, Math.min(W - 16, x));
    G.ship.y = Math.max(SHIP_TOP, Math.min(H - 30, y));
  }

  function step(G, dt) {
    if (G.state !== "play") return;
    G.t += dt;
    const s = G.ship;
    s.inv = Math.max(0, s.inv - dt); s.shield = Math.max(0, s.shield - dt);
    // spawn what's due
    if (G.banner > 0) G.banner -= dt;
    for (const q of G.queue) q.t -= dt;
    while (G.queue.length && G.queue[0].t <= 0) spawn(G, G.queue.shift());
    // the ship fires by itself
    s.cool -= dt;
    if (s.cool <= 0 && G.banner < 1.6) {
      s.cool = FIRE;
      const lv = Math.min(4, s.power);
      for (const o of SHOTS[lv - 1]) {
        if (lv === 2) G.shots.push({ x: s.x + o, y: s.y - 14, vx: 0, vy: -SHOT_V });
        else G.shots.push({ x: s.x, y: s.y - 14, vx: Math.sin(o) * SHOT_V, vy: -Math.cos(o) * SHOT_V });
      }
      G.events.push({ type: "shoot" });
    }
    for (const p of G.shots) { p.x += p.vx * dt; p.y += p.vy * dt; }
    G.shots = G.shots.filter(p => p.y > -10 && p.x > -10 && p.x < W + 10 && !p.dead);
    // critters
    G.foes = G.foes.filter(e => foeAct(G, e, dt));
    for (const p of G.shots) for (const e of G.foes) {
      if (e.y < -e.r || p.dead) continue;
      const dx = p.x - e.x, dy = p.y - e.y;
      if (dx * dx + dy * dy < (e.r + 3) ** 2) { p.dead = true; if (damage(G, e, 1)) e.dead = true; }
    }
    G.foes = G.foes.filter(e => !e.dead);
    // bullets
    for (const b of G.bullets) { b.x += b.vx * dt; b.y += b.vy * dt; }
    G.bullets = G.bullets.filter(b => b.y < H + 10 && b.y > -20 && b.x > -10 && b.x < W + 10);
    for (const b of G.bullets) if (Math.hypot(b.x - s.x, b.y - s.y) < SHIP_R + BULLET_R - 1) { b.dead = true; hurt(G); if (G.state !== "play") return; }
    G.bullets = G.bullets.filter(b => !b.dead);
    for (const e of G.foes) if (Math.hypot(e.x - s.x, e.y - s.y) < SHIP_R + e.r * .8) { hurt(G); if (G.state !== "play") return; if (e.type !== "boss" && damage(G, e, 99)) e.dead = true; }
    G.foes = G.foes.filter(e => !e.dead);
    // toys drift down, and toward the ship when it's close
    for (const it of G.items) {
      it.t += dt; it.y += 80 * dt; it.x += Math.sin(it.t * 3) * 12 * dt;
      const dx = s.x - it.x, dy = s.y - it.y, d = Math.hypot(dx, dy);
      if (d < 90) { it.x += dx / d * 160 * dt; it.y += dy / d * 160 * dt; }
      if (d < 22) {
        it.got = true;
        if (it.type === "power") { if (s.power < 4) s.power++; else G.score += 200; }
        else if (it.type === "shield") s.shield = 12;
        else if (it.type === "bomb") G.bombs = Math.min(5, G.bombs + 1);
        else if (it.type === "life") G.lives++;
        else if (it.type === "gem") G.score += 100;
        G.events.push({ type: "item", item: it.type, x: it.x, y: it.y });
      }
    }
    G.items = G.items.filter(it => !it.got && it.y < H + 20);
    // wave over?
    if (!G.queue.length && !G.foes.length && G.banner <= 0) {
      const bonus = G.waveHit ? 0 : 100 * G.wave;
      G.score += bonus;
      G.events.push({ type: "waveClear", wave: G.wave, bonus });
      startWave(G, G.wave + 1);
    }
  }

  function tick(G, dt) {
    G.acc += Math.min(dt, .1);
    while (G.acc >= STEP) { G.acc -= STEP; step(G, STEP); if (G.state !== "play") { G.acc = 0; break; } }
  }

  const api = { W, H, STEP, SHIP_R, SHIP_TOP, BULLET_R, FOES, create, tick, step, moveShip, bomb };
  if (typeof module !== "undefined" && module.exports) module.exports = api; else root.ENGINE = api;
})(this);
