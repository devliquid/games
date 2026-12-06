"use strict";
// Wiggle Worm rules: a 15 x 21 garden, a worm that moves one cell per step, berries that make it
// longer, a golden apple and a blueberry that come and go, and three ways to play:
//   classic - the garden's edges are walls
//   wrap    - go off one edge and come back on the other side
//   maze    - rock gardens, one after another; eat 10 berries to clear each one
// No drawing here, so it can be tested on its own.
const ENGINE = (() => {
  const COLS = 15, ROWS = 21, N = COLS * ROWS;
  const DIRS = { U: [0, -1], D: [0, 1], L: [-1, 0], R: [1, 0] };
  const OPP = { U: "D", D: "U", L: "R", R: "L" };
  const SPEEDS = { slow: { step: .2, mult: 1 }, normal: { step: .14, mult: 2 }, fast: { step: .095, mult: 3 } };
  const LEVEL_GOAL = 10, BONUS_TIME = 8, SLOW_TIME = 6;
  const START = [[7, 17], [7, 18], [7, 19]];               // head first, facing up

  // rock gardens: each returns a list of [x, y] rocks. Column 7 from row 11 down, and rows 16-20 from
  // column 4 to 10, stay clear, so the worm always has room to turn at the start.
  const bar = (x0, x1, y) => { const r = []; for (let x = x0; x <= x1; x++) r.push([x, y]); return r; };
  const col = (x, y0, y1) => { const r = []; for (let y = y0; y <= y1; y++) r.push([x, y]); return r; };
  const block = (x, y, w = 2, h = 2) => { const r = []; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) r.push([x + i, y + j]); return r; };
  const plus = (x, y) => [[x, y], [x - 1, y], [x + 1, y], [x, y - 1], [x, y + 1]];
  const MAZES = [
    { name: "Pebble Patch", rocks: () => [...block(2, 3), ...block(11, 3), ...block(2, 10), ...block(11, 10), ...block(4, 13), ...block(9, 13)] },
    { name: "Garden Fences", rocks: () => [...bar(2, 12, 5), ...bar(0, 4, 10), ...bar(10, 14, 10), ...bar(2, 5, 15), ...bar(9, 12, 15)] },
    { name: "Tall Pillars", rocks: () => [...col(3, 3, 17), ...col(11, 3, 17), ...col(7, 2, 7)] },
    { name: "Four Beds", rocks: () => [...bar(0, 5, 7), ...bar(9, 14, 7), ...bar(0, 5, 14), ...bar(9, 14, 14), ...col(7, 0, 3)] },
    { name: "Zigzag Path", rocks: () => [...bar(0, 9, 3), ...bar(5, 14, 7), ...bar(0, 4, 11), ...bar(10, 14, 11), ...bar(2, 4, 15), ...bar(10, 12, 15)] },
    { name: "Stone Ring", rocks: () => [...bar(3, 6, 4), ...bar(8, 11, 4), ...bar(3, 6, 12), ...bar(8, 11, 12), ...col(3, 5, 7), ...col(3, 9, 11), ...col(11, 5, 7), ...col(11, 9, 11)] },
    { name: "Flower Stars", rocks: () => [...plus(3, 3), ...plus(11, 3), ...plus(7, 8), ...plus(3, 13), ...plus(11, 13), ...plus(2, 17), ...plus(12, 17)] },
    { name: "Hedge Lanes", rocks: () => [...col(2, 0, 8), ...col(5, 4, 13), ...col(9, 0, 9), ...col(12, 5, 14), ...bar(0, 3, 17), ...bar(11, 14, 17)] },
  ];

  const idx = (x, y) => y * COLS + x;

  function create({ mode = "classic", speed = "normal", level = 1, rand = Math.random } = {}) {
    const g = {
      mode, speed, level, rand, rock: Array(N).fill(0), snake: [], prev: [], dir: "U", queue: [],
      grow: 0, score: 0, eaten: 0, levelEaten: 0, berry: null, gold: null, blue: null, slowT: 0,
      acc: 0, started: false, clearing: false, over: false, won: false, cause: null, events: [],
    };
    setupLevel(g);
    return g;
  }
  function setupLevel(g) {
    g.rock = Array(N).fill(0);
    if (g.mode === "maze") for (const [x, y] of MAZES[(g.level - 1) % MAZES.length].rocks()) g.rock[idx(x, y)] = 1;
    g.snake = START.map(([x, y]) => ({ x, y })); g.prev = g.snake.map(s => ({ ...s }));
    g.dir = "U"; g.queue = []; g.grow = 0; g.levelEaten = 0; g.gold = g.blue = null; g.slowT = 0;
    g.acc = 0; g.started = false; g.clearing = false;
    g.berry = freeCell(g);
  }
  function freeCell(g) {
    const used = new Uint8Array(N);
    for (let i = 0; i < N; i++) used[i] = g.rock[i];
    for (const s of g.snake) used[idx(s.x, s.y)] = 1;
    for (const f of [g.berry, g.gold, g.blue]) if (f) used[idx(f.x, f.y)] = 1;
    // keep food off the two cells right in front of the head, so it never pops up under the worm's nose
    const h = g.snake[0], [dx, dy] = DIRS[g.dir];
    for (let k = 1; k <= 2; k++) { const x = h.x + dx * k, y = h.y + dy * k; if (x >= 0 && x < COLS && y >= 0 && y < ROWS) used[idx(x, y)] = 2; }
    const free = [], near = [];
    for (let i = 0; i < N; i++) if (!used[i]) free.push(i); else if (used[i] === 2) near.push(i);
    const list = free.length ? free : near;
    if (!list.length) return null;
    const i = list[Math.floor(g.rand() * list.length)];
    return { x: i % COLS, y: Math.floor(i / COLS) };
  }
  // queue a turn (up to 3 ahead, so quick swipes aren't lost); can't turn straight back into yourself
  function turn(g, d) {
    if (g.over || g.clearing || !DIRS[d]) return false;
    const last = g.queue.length ? g.queue[g.queue.length - 1] : g.dir;
    if (!g.started) {
      if (d === OPP[g.dir]) return false;
      g.started = true; if (d !== g.dir) g.queue.push(d);
      g.events.push({ type: "start" }); return true;
    }
    if (d === last || d === OPP[last] || g.queue.length >= 3) return false;
    g.queue.push(d); return true;
  }
  const mult = g => SPEEDS[g.speed].mult;
  // seconds per step: gets quicker as the worm eats, slower while the blueberry works
  function interval(g) {
    const fed = g.mode === "maze" ? g.levelEaten + (g.level - 1) * 3 : g.eaten;
    return SPEEDS[g.speed].step * Math.max(.55, 1 - fed * .012) * (g.slowT > 0 ? 1.6 : 1);
  }
  function die(g, cause) { g.over = true; g.cause = cause; g.events.push({ type: "over", cause }); }
  function step(g) {
    g.prev = g.snake.map(s => ({ ...s }));
    if (g.queue.length) g.dir = g.queue.shift();
    const h = g.snake[0], [dx, dy] = DIRS[g.dir];
    let x = h.x + dx, y = h.y + dy;
    if (g.mode === "wrap") { x = (x + COLS) % COLS; y = (y + ROWS) % ROWS; }
    else if (x < 0 || x >= COLS || y < 0 || y >= ROWS) return die(g, "wall");
    if (g.rock[idx(x, y)]) return die(g, "rock");
    // the tail moves out of the way this step unless the worm is growing
    const body = g.grow > 0 ? g.snake : g.snake.slice(0, -1);
    if (body.some(s => s.x === x && s.y === y)) return die(g, "self");
    g.snake.unshift({ x, y });
    if (g.grow > 0) g.grow--; else g.snake.pop();
    g.events.push({ type: "step" });
    const m = mult(g);
    if (g.gold && g.gold.x === x && g.gold.y === y) {
      const pts = 50 * m; g.score += pts; g.grow += 2; g.gold = null;
      g.events.push({ type: "gold", x, y, pts });
    }
    if (g.blue && g.blue.x === x && g.blue.y === y) {
      const pts = 5 * m; g.score += pts; g.slowT = SLOW_TIME; g.blue = null;
      g.events.push({ type: "blue", x, y, pts });
    }
    if (g.berry && g.berry.x === x && g.berry.y === y) {
      const pts = 10 * m; g.score += pts; g.grow += 1; g.eaten++; g.levelEaten++; g.berry = null;
      g.events.push({ type: "eat", x, y, pts });
      if (g.mode === "maze" && g.levelEaten >= LEVEL_GOAL) {
        const bonus = 100 * g.level * m; g.score += bonus; g.clearing = true;
        g.events.push({ type: "levelClear", level: g.level, bonus });
        return;
      }
      g.berry = freeCell(g);
      if (!g.berry) { g.over = g.won = true; g.events.push({ type: "win" }); return; }
      if (!g.gold && g.eaten % 5 === 0) { g.gold = freeCell(g); if (g.gold) { g.gold.t = BONUS_TIME; g.events.push({ type: "goldAppears" }); } }
      else if (!g.blue && g.rand() < .12) { g.blue = freeCell(g); if (g.blue) g.blue.t = BONUS_TIME; }
    }
  }
  // the screen calls this after the "garden cleared" moment
  function nextLevel(g) { g.level++; setupLevel(g); }
  // advance time; returns nothing, but g.acc / interval(g) says how far into the next step we are
  function tick(g, dt) {
    if (g.over || g.clearing || !g.started) return;
    if (g.slowT > 0) g.slowT = Math.max(0, g.slowT - dt);
    for (const k of ["gold", "blue"]) if (g[k]) { g[k].t -= dt; if (g[k].t <= 0) { g[k] = null; g.events.push({ type: "fade", what: k }); } }
    g.acc += dt;
    let iv = interval(g);
    while (g.acc >= iv && !g.over && !g.clearing) { g.acc -= iv; step(g); iv = interval(g); }
  }
  const progress = g => (g.started && !g.over && !g.clearing) ? Math.min(1, g.acc / interval(g)) : 1;
  return { COLS, ROWS, DIRS, OPP, SPEEDS, MAZES, LEVEL_GOAL, BONUS_TIME, SLOW_TIME, create, turn, step, tick, nextLevel, interval, progress, freeCell, idx };
})();
if (typeof module !== "undefined") module.exports = ENGINE;
