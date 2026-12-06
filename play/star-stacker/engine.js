"use strict";
// Star Stacker rules: an 11-wide, 22-tall well (plus 2 hidden rows on top), seven four-square
// shapes dealt from a shuffled bag of seven, rotation with wall kicks, hold, ghost, lock delay,
// line clears, levels and scoring. No drawing here, so it can be tested on its own.
const ENGINE = (() => {
  const COLS = 11, VISIBLE = 22, HIDDEN = 2, ROWS = VISIBLE + HIDDEN;
  const SHAPES = {
    I: [[0, 0, 0, 0], [1, 1, 1, 1], [0, 0, 0, 0], [0, 0, 0, 0]],
    J: [[1, 0, 0], [1, 1, 1], [0, 0, 0]],
    L: [[0, 0, 1], [1, 1, 1], [0, 0, 0]],
    O: [[1, 1], [1, 1]],
    S: [[0, 1, 1], [1, 1, 0], [0, 0, 0]],
    T: [[0, 1, 0], [1, 1, 1], [0, 0, 0]],
    Z: [[1, 1, 0], [0, 1, 1], [0, 0, 0]],
  };
  const KINDS = Object.keys(SHAPES);
  const rotCW = m => m.map((row, r) => row.map((_, c) => m[m.length - 1 - c][r]));
  // every rotation state of every shape, as lists of [x, y] cells
  const CELLS = {};
  for (const k of KINDS) {
    CELLS[k] = []; let m = SHAPES[k];
    for (let s = 0; s < 4; s++) { const cells = []; m.forEach((row, y) => row.forEach((v, x) => v && cells.push([x, y]))); CELLS[k].push(cells); m = rotCW(m); }
  }
  // wall kicks, written with y pointing down the screen; key "from>to"
  const KICK = {
    "0>1": [[0, 0], [-1, 0], [-1, -1], [0, 2], [-1, 2]], "1>0": [[0, 0], [1, 0], [1, 1], [0, -2], [1, -2]],
    "1>2": [[0, 0], [1, 0], [1, 1], [0, -2], [1, -2]], "2>1": [[0, 0], [-1, 0], [-1, -1], [0, 2], [-1, 2]],
    "2>3": [[0, 0], [1, 0], [1, -1], [0, 2], [1, 2]], "3>2": [[0, 0], [-1, 0], [-1, 1], [0, -2], [-1, -2]],
    "3>0": [[0, 0], [-1, 0], [-1, 1], [0, -2], [-1, -2]], "0>3": [[0, 0], [1, 0], [1, -1], [0, 2], [1, 2]],
  };
  const KICK_I = {
    "0>1": [[0, 0], [-2, 0], [1, 0], [-2, 1], [1, -2]], "1>0": [[0, 0], [2, 0], [-1, 0], [2, -1], [-1, 2]],
    "1>2": [[0, 0], [-1, 0], [2, 0], [-1, -2], [2, 1]], "2>1": [[0, 0], [1, 0], [-2, 0], [1, 2], [-2, -1]],
    "2>3": [[0, 0], [2, 0], [-1, 0], [2, -1], [-1, 2]], "3>2": [[0, 0], [-2, 0], [1, 0], [-2, 1], [1, -2]],
    "3>0": [[0, 0], [1, 0], [-2, 0], [1, 2], [-2, -1]], "0>3": [[0, 0], [-1, 0], [2, 0], [-1, -2], [2, 1]],
  };
  const LINE_POINTS = [0, 100, 300, 500, 800];
  const LOCK_DELAY = 0.5, MAX_RESETS = 15;
  // seconds for a piece to fall one row at a level
  const gravity = lv => Math.pow(Math.max(0.05, 0.8 - (lv - 1) * 0.007), lv - 1);

  function create(rand = Math.random, startLevel = 1) {
    const g = {
      grid: Array.from({ length: ROWS }, () => Array(COLS).fill(null)),
      bag: [], queue: [], piece: null, hold: null, holdUsed: false,
      score: 0, lines: 0, level: startLevel, startLevel, combo: -1, b2b: false,
      fallT: 0, lockT: 0, resets: 0, over: false, pendingRows: [], events: [], rand,
    };
    refill(g); spawn(g);
    return g;
  }
  function refill(g) {
    while (g.queue.length < 7) {
      if (!g.bag.length) { g.bag = KINDS.slice(); for (let i = 6; i > 0; i--) { const j = Math.floor(g.rand() * (i + 1)); [g.bag[i], g.bag[j]] = [g.bag[j], g.bag[i]]; } }
      g.queue.push(g.bag.pop());
    }
  }
  const cellsOf = (p, rot = p.rot, x = p.x, y = p.y) => CELLS[p.kind][rot].map(([cx, cy]) => [x + cx, y + cy]);
  function fits(g, p, rot = p.rot, x = p.x, y = p.y) {
    for (const [cx, cy] of cellsOf(p, rot, x, y)) {
      if (cx < 0 || cx >= COLS || cy >= ROWS) return false;
      if (cy >= 0 && g.grid[cy][cx]) return false;
    }
    return true;
  }
  function newPiece(kind) {
    const w = SHAPES[kind].length;
    return { kind, rot: 0, x: Math.floor((COLS - w) / 2), y: HIDDEN - 1 };
  }
  function spawn(g, kind) {
    if (!kind) { kind = g.queue.shift(); refill(g); }
    const p = newPiece(kind);
    g.piece = p; g.fallT = 0; g.lockT = 0; g.resets = 0;
    if (!fits(g, p)) { g.over = true; g.events.push({ type: "over" }); return; }
    if (fits(g, p, p.rot, p.x, p.y + 1)) p.y++;          // drop into view right away, like a real well
  }
  const onFloor = g => !fits(g, g.piece, g.piece.rot, g.piece.x, g.piece.y + 1);
  function touched(g) { if (onFloor(g) && g.resets < MAX_RESETS) { g.lockT = 0; g.resets++; } }
  function move(g, dx) {
    if (g.over || !g.piece) return false;
    const p = g.piece;
    if (!fits(g, p, p.rot, p.x + dx, p.y)) return false;
    p.x += dx; touched(g); g.events.push({ type: "move" }); return true;
  }
  function rotate(g, dir) {        // dir 1 = clockwise, -1 = counter-clockwise
    if (g.over || !g.piece) return false;
    const p = g.piece; if (p.kind === "O") { g.events.push({ type: "rotate" }); return true; }
    const to = (p.rot + (dir > 0 ? 1 : 3)) % 4, table = p.kind === "I" ? KICK_I : KICK;
    for (const [kx, ky] of table[p.rot + ">" + to]) {
      if (fits(g, p, to, p.x + kx, p.y + ky)) { p.rot = to; p.x += kx; p.y += ky; touched(g); g.events.push({ type: "rotate" }); return true; }
    }
    return false;
  }
  function ghostY(g) { const p = g.piece; let y = p.y; while (fits(g, p, p.rot, p.x, y + 1)) y++; return y; }
  function softDrop(g) {
    if (g.over || !g.piece) return false;
    const p = g.piece;
    if (!fits(g, p, p.rot, p.x, p.y + 1)) return false;
    p.y++; g.fallT = 0; g.score += 1; return true;
  }
  function hardDrop(g) {
    if (g.over || !g.piece) return;
    const p = g.piece, y = ghostY(g);
    g.score += 2 * (y - p.y); g.events.push({ type: "hard", from: p.y, to: y });
    p.y = y; lock(g);
  }
  function holdPiece(g) {
    if (g.over || !g.piece || g.holdUsed) return false;
    const cur = g.piece.kind;
    if (g.hold) spawn(g, g.hold); else spawn(g);
    g.hold = cur; g.holdUsed = true; g.events.push({ type: "hold" }); return true;
  }
  function lock(g) {
    const p = g.piece; let above = true;
    for (const [x, y] of cellsOf(p)) { if (y >= 0) g.grid[y][x] = p.kind; if (y >= HIDDEN) above = false; }
    g.piece = null; g.holdUsed = false;
    const full = [];
    for (let y = 0; y < ROWS; y++) if (g.grid[y].every(Boolean)) full.push(y);
    if (full.length) {
      const n = full.length, big = n === 4;
      const b2b = big && g.b2b;
      let pts = LINE_POINTS[n] * g.level;
      if (b2b) pts = Math.floor(pts * 1.5);
      g.combo++; if (g.combo > 0) pts += 50 * g.combo * g.level;
      g.score += pts; g.b2b = big;
      g.lines += n;
      const lv = g.startLevel + Math.floor(g.lines / 10);
      const up = lv > g.level; g.level = lv;
      g.events.push({ type: "clear", rows: full, n, pts, combo: g.combo, b2b, levelUp: up });
      // remove the rows (the screen animates first, then calls collapse)
    } else { g.combo = -1; g.events.push({ type: "lock" }); }
    g.pendingRows = full;
    if (above && !full.length) { g.over = true; g.events.push({ type: "over" }); return; }
    if (!full.length) spawn(g);
  }
  function collapse(g) {
    const rows = g.pendingRows || [];
    if (!rows.length) return;
    g.grid = g.grid.filter((_, y) => !rows.includes(y));
    while (g.grid.length < ROWS) g.grid.unshift(Array(COLS).fill(null));
    g.pendingRows = [];
    spawn(g);
  }
  // advance time; soft = soft drop held (falls 20x faster)
  function tick(g, dt, soft = false) {
    if (g.over || !g.piece) return;
    const p = g.piece, sec = gravity(g.level) / (soft ? 20 : 1);
    if (onFloor(g)) {
      g.lockT += dt;
      if (g.lockT >= LOCK_DELAY || g.resets >= MAX_RESETS && g.lockT >= LOCK_DELAY / 3) lock(g);
      return;
    }
    g.fallT += dt;
    while (g.fallT >= sec && g.piece && !onFloor(g)) { g.fallT -= sec; p.y++; if (soft) g.score += 1; g.lockT = 0; }
  }
  return { COLS, ROWS, VISIBLE, HIDDEN, KINDS, CELLS, SHAPES, create, move, rotate, softDrop, hardDrop, holdPiece, tick, collapse, ghostY, cellsOf, fits, gravity };
})();
if (typeof module !== "undefined") module.exports = ENGINE;
