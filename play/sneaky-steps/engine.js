/* Sneaky Steps engine: one room at a time. A level is data (a tile map plus triggers); every trap is a
   group of tiles or a thing that a trigger moves, drops, hides or shows. No drawing, so it runs in node.
   Room: COLS x ROWS tiles of T units. y grows downward. */
(function (root) {
  "use strict";
  const T = 20, COLS = 24, ROWS = 14, W = COLS * T, H = ROWS * T, STEP = 1 / 120;
  const SPEED = 130, ACC_GROUND = 3000, ACC_AIR = 2200, GRAV = 1000, JUMP = 360, MAXFALL = 520;
  const SPRING = 560, BOUNCE = 470, COYOTE = .1, BUFFER = .12, PW = 12, PH = 22;

  // ---------- loading a level ----------
  // def: { map: [rows, top to bottom; missing top rows are empty], h: hidden groups, f: fake groups
  //   (look solid, aren't), i: invisible solid groups, sv: spike groups that start shown,
  //   saws: [{ path: [[dx,dy]...] tiles from the X, v: tiles/s, loop, hide, go, r }],
  //   tr: [triggers], start: { grav, inv, size } }
  function load(def) {
    const rows = def.map.slice();
    while (rows.length < ROWS) rows.unshift("");
    const L = { def, solid: [], spikes: [], groups: {}, saws: [], springs: [], jelly: [], portals: {}, buttons: [], key: null, door: null, start: null, timed: false };
    const at = (c, r) => (r >= 0 && r < ROWS && c >= 0 && c < COLS ? (rows[r][c] || ".") : (c < 0 || c >= COLS ? "#" : "."));
    const isSolidCh = ch => ch === "#" || ch === "J" || (/[a-z]/.test(ch) && !(def.f || "").includes(ch) && !(def.h || "").includes(ch));
    const orient = (c, r) => isSolidCh(at(c, r + 1)) ? "u" : isSolidCh(at(c, r - 1)) ? "d" : isSolidCh(at(c - 1, r)) ? "r" : isSolidCh(at(c + 1, r)) ? "l" : "u";
    for (let r = 0; r < ROWS; r++) {
      L.solid.push([]);
      for (let c = 0; c < COLS; c++) {
        const ch = at(c, r), x = c * T, y = r * T;
        L.solid[r].push(ch === "#" || ch === "J" ? 1 : 0);
        if (ch === "J") L.jelly.push([c, r]);
        if (/[a-z]/.test(ch) || /[1-9]/.test(ch)) {
          const g = L.groups[ch] || (L.groups[ch] = { ch, kind: /[a-z]/.test(ch) ? "block" : "spike", tiles: [] });
          g.tiles.push(g.kind === "spike" ? [c, r, orient(c, r)] : [c, r]);
        }
        if (ch === "^") L.spikes.push([c, r, orient(c, r)]);
        if (ch === "S") L.start = [x + T / 2, y + T];
        if (ch === "D") L.door = [x + T / 2, y + T];
        if (ch === "Z") L.springs.push([c, r]);
        if (ch === "K") L.key = [x + T / 2, y + T / 2];
        if (ch === "B") L.buttons.push([c, r]);
        if ("PQMN".includes(ch)) L.portals[ch] = [x + T / 2, y + T / 2];
        if (ch === "X") L.saws.push([x + T / 2, y + T / 2]);
      }
    }
    if (!L.start || !L.door) throw new Error("level needs S and D");
    L.timed = (def.tr || []).some(t => (t.t != null || (t.a != null && t.w)) && t.d.some(x => x[0] !== "say")) || (def.saws || []).some(s => s.loop) || !!def.bl || !!def.mv;
    return L;
  }

  // ---------- a fresh room ----------
  function room(L) {
    const d = L.def, st = d.start || {};
    const size = st.size || 1;
    const R = {
      t: 0, status: "play", grav: st.grav || 1, inv: !!st.inv, size,
      p: { x: 0, y: 0, w: PW * size, h: PH * size, vx: 0, vy: 0, gr: false, coy: 0, buf: 0, held: false, cut: false, on: "", port: false, face: 1 },
      groups: {}, saws: [], door: { x: L.door[0], y: L.door[1], vis: true, locked: !!L.key, tw: null },
      key: false, btn: L.buttons.map(() => false), fired: (d.tr || []).map(() => -1), ev: [], jumped: false, say: null,
    };
    R.p.x = L.start[0] - R.p.w / 2;
    R.p.y = R.grav > 0 ? L.start[1] - R.p.h : L.start[1] - T;
    for (const ch in L.groups) {
      const g = L.groups[ch], blk = g.kind === "block";
      const hidden = blk ? (d.h || "").includes(ch) : !(d.sv || "").includes(ch);
      R.groups[ch] = { ox: 0, oy: 0, vis: !hidden && !(d.i || "").includes(ch), solid: blk && !hidden && !(d.f || "").includes(ch), tw: null, fall: null, pop: hidden ? 0 : 1 };
    }
    L.saws.forEach((s, i) => { const sd = (d.saws || [])[i] || {}; R.saws.push({ x: s[0], y: s[1], i: 0, on: !!sd.go, vis: !sd.hide }); });
    return R;
  }

  // ---------- geometry ----------
  const over = (a, x, y, w, h) => a.x < x + w && a.x + a.w > x && a.y < y + h && a.y + a.h > y;
  function solidsNear(L, R, box) {
    const out = [];
    const c0 = Math.floor(box.x / T) - 1, c1 = Math.floor((box.x + box.w) / T) + 1, r0 = Math.floor(box.y / T) - 1, r1 = Math.floor((box.y + box.h) / T) + 1;
    for (let r = Math.max(0, r0); r <= Math.min(ROWS - 1, r1); r++) for (let c = Math.max(0, c0); c <= Math.min(COLS - 1, c1); c++) if (L.solid[r][c]) out.push({ x: c * T, y: r * T, g: "" });
    for (const ch in L.groups) {
      const g = L.groups[ch], s = R.groups[ch];
      if (g.kind !== "block" || !s.solid) continue;
      for (const [c, r] of g.tiles) out.push({ x: c * T + s.ox, y: r * T + s.oy, g: ch });
    }
    out.push({ x: -T, y: -1000, g: "", w: T, h: 3000 }, { x: W, y: -1000, g: "", w: T, h: 3000 });   // the room's side walls
    return out;
  }
  const hitsSolid = (L, R, box) => solidsNear(L, R, box).some(s => over(box, s.x, s.y, s.w || T, s.h || T));
  function spikeBox(c, r, o, ox = 0, oy = 0) {
    const x = c * T + ox, y = r * T + oy;
    return o === "u" ? [x + 4, y + 9, 12, 11] : o === "d" ? [x + 4, y, 12, 11] : o === "r" ? [x, y + 4, 11, 12] : [x + 9, y + 4, 11, 12];
  }

  // ---------- triggers ----------
  function check(L, R, tr, i) {
    const p = R.p, cx = p.x + p.w / 2, cy = p.y + p.h / 2;
    if (tr.x && !(cx >= tr.x[0] * T && cx < tr.x[1] * T)) return false;
    if (tr.y && !(cy >= tr.y[0] * T && cy < tr.y[1] * T)) return false;
    if (tr.z && !over(p, tr.z[0] * T, tr.z[1] * T, tr.z[2] * T, tr.z[3] * T)) return false;
    if (tr.j && !R.jumped) return false;
    if (tr.g && !p.gr) return false;
    if (tr.t != null && R.t < tr.t) return false;
    if (tr.nd != null && Math.abs(cx - R.door.x) >= tr.nd * T) return false;   // near the door: side to side, so jumping over doesn't dodge it
    if (tr.k && !R.key) return false;
    if (tr.b != null && !R.btn[tr.b]) return false;
    if (tr.on && !(p.gr && p.on === tr.on)) return false;
    if (tr.a != null && (R.fired[tr.a] < 0 || R.t - R.fired[tr.a] < (tr.w || 0))) return false;
    return true;
  }
  function act(L, R, a) {
    const [k, g] = a, s = R.groups[g];
    if (k === "fall") { s.fall = 0; s.solid = false; s.tw = null; }
    else if (k === "hide") { s.vis = false; s.solid = false; s.pop = 0; }
    else if (k === "show") { s.vis = true; if (L.groups[g].kind === "block") s.solid = true; R.ev.push({ type: "pop" }); }
    else if (k === "solid") { s.solid = true; }
    else if (k === "move") s.tw = [s.ox + a[2] * T, s.oy + a[3] * T, a[4] * T];
    else if (k === "spike") { s.vis = true; R.ev.push({ type: "spike" }); }
    else if (k === "saw") { const sw = R.saws[g]; sw.on = true; sw.vis = true; R.ev.push({ type: "saw" }); }
    else if (k === "door") R.door.tw = [R.door.x + a[1] * T, R.door.y + a[2] * T, a[3] * T];
    else if (k === "doorTo") { R.door.x = a[1] * T + T / 2; R.door.y = a[2] * T + T; R.door.tw = null; R.ev.push({ type: "pop" }); }
    else if (k === "doorHide") R.door.vis = false;
    else if (k === "doorShow") R.door.vis = true;
    else if (k === "lock") R.door.locked = true;
    else if (k === "unlock") R.door.locked = false;
    else if (k === "grav") { R.grav = -R.grav; R.p.gr = false; R.p.coy = 0; R.ev.push({ type: "grav" }); }
    else if (k === "inv") { R.inv = !R.inv; R.ev.push({ type: "inv", on: R.inv }); }
    else if (k === "size") resize(L, R, a[1]);
    else if (k === "say") { R.say = { text: a[1], t: R.t }; }
  }
  function resize(L, R, size) {
    const p = R.p, nw = PW * size, nh = PH * size;
    const nb = { x: p.x + p.w / 2 - nw / 2, y: R.grav > 0 ? p.y + p.h - nh : p.y, w: nw, h: nh };
    if (hitsSolid(L, R, nb)) return false;
    Object.assign(p, nb); R.size = size; R.ev.push({ type: "size", size });
    return true;
  }

  function die(R, why) { if (R.status !== "play") return; R.status = "dead"; R.ev.push({ type: "die", why, x: R.p.x + R.p.w / 2, y: R.p.y + R.p.h / 2 }); }

  // ---------- one step. input: { dir: -1|0|1, jump: held? } ----------
  function step(L, R, input, dt = STEP) {
    if (R.status !== "play") return;
    R.t += dt; R.jumped = false;
    const p = R.p, gv = R.grav;
    // moving groups (and the player riding them)
    for (const ch in R.groups) {
      const s = R.groups[ch], g = L.groups[ch];
      let dx = 0, dy = 0;
      if (s.tw) {
        const [tx, ty, v] = s.tw, ex = tx - s.ox, ey = ty - s.oy, d = Math.hypot(ex, ey), m = v * dt;
        if (d <= m) { dx = ex; dy = ey; s.tw = null; } else { dx = ex / d * m; dy = ey / d * m; }
      } else if (s.fall != null) { s.fall = Math.min(600, s.fall + 1400 * dt); dy = s.fall * dt; if (s.oy > H + 40) { s.fall = null; s.vis = false; } }
      if (s.pop < 1 && s.vis) s.pop = Math.min(1, s.pop + dt / .07);
      const bl = L.def.bl && L.def.bl[ch];
      if (bl) {                                   // blinking: on for bl[0] s, off for bl[1] s, shifted by bl[2]
        const on = (R.t + (bl[2] || 0)) % (bl[0] + bl[1]) < bl[0];
        if (on !== s.vis) { s.vis = on; s.pop = on ? 1 : 0; if (g.kind === "block") s.solid = on && !(L.def.f || "").includes(ch); }
      }
      const mv = L.def.mv && L.def.mv[ch];
      if (mv && !s.tw && s.fall == null && s.vis) {   // back and forth: mv = [dx, dy, tiles/s, pause]
        s.wait = (s.wait == null ? (mv[4] || 0) : s.wait) - dt;
        if (s.wait <= 0) { const home = !s.out; s.tw = home ? [mv[0] * T, mv[1] * T, mv[2] * T] : [0, 0, mv[2] * T]; s.out = home; s.wait = mv[3] || 0; }
      }
      if (!dx && !dy) continue;
      const riding = g.kind === "block" && s.solid && p.gr && p.on === ch;
      s.ox += dx; s.oy += dy;
      if (g.kind === "block" && s.solid) {
        if (riding) { p.x += dx; p.y += dy; }
        else if (g.tiles.some(([c, r]) => over(p, c * T + s.ox, r * T + s.oy, T, T))) { p.x += dx; p.y += dy; }   // pushed
        if (hitsSolid(L, R, p)) return die(R, "squish");
      }
    }
    // saws along their paths
    L.saws.forEach((base, i) => {
      const sw = R.saws[i], sd = (L.def.saws || [])[i] || {}, path = sd.path || [];
      if (!sw.on || !path.length) return;
      const tgt = path[sw.i], tx = base[0] + tgt[0] * T, ty = base[1] + tgt[1] * T, ex = tx - sw.x, ey = ty - sw.y, d = Math.hypot(ex, ey), m = (sd.v || 6) * T * dt;
      if (d <= m) { sw.x = tx; sw.y = ty; sw.i++; if (sw.i >= path.length) { if (sd.loop) sw.i = 0; else sw.on = false; } }
      else { sw.x += ex / d * m; sw.y += ey / d * m; }
    });
    // door glides
    const D = R.door;
    if (D.tw) { const [tx, ty, v] = D.tw, ex = tx - D.x, ey = ty - D.y, d = Math.hypot(ex, ey), m = v * dt; if (d <= m) { D.x = tx; D.y = ty; D.tw = null; } else { D.x += ex / d * m; D.y += ey / d * m; } }
    // input
    let dir = input.dir || 0; if (R.inv) dir = -dir;
    if (dir) p.face = dir;
    const target = dir * SPEED, acc = (p.gr ? ACC_GROUND : ACC_AIR) * dt;
    p.vx = p.vx < target ? Math.min(target, p.vx + acc) : Math.max(target, p.vx - acc);
    if (input.jump && !p.held) p.buf = BUFFER;
    p.held = !!input.jump;
    p.buf = Math.max(0, p.buf - dt);
    p.coy = p.gr ? COYOTE : Math.max(0, p.coy - dt);
    if (p.buf > 0 && p.coy > 0) { p.vy = -JUMP * gv; p.buf = 0; p.coy = 0; p.gr = false; p.cut = false; R.jumped = true; R.ev.push({ type: "jump" }); }
    if (!p.held && !p.cut && p.vy * gv < 0) { p.vy *= .5; p.cut = true; }
    p.vy += GRAV * gv * dt;
    p.vy = Math.max(-MAXFALL, Math.min(MAXFALL, p.vy));
    // move x
    p.x += p.vx * dt;
    for (const s of solidsNear(L, R, p)) if (over(p, s.x, s.y, s.w || T, s.h || T)) { if (p.vx > 0) p.x = s.x - p.w; else if (p.vx < 0) p.x = s.x + (s.w || T); p.vx = 0; }
    // move y
    p.y += p.vy * dt;
    const wasGr = p.gr; p.gr = false; p.on = "";
    let jellyHit = false;
    for (const s of solidsNear(L, R, p)) if (over(p, s.x, s.y, s.w || T, s.h || T)) {
      const down = p.vy * gv >= 0;
      if (p.vy > 0) p.y = s.y - p.h; else if (p.vy < 0) p.y = s.y + (s.h || T); else continue;
      if (down) { p.gr = true; p.on = s.g; if (!s.g && L.solid[Math.round(s.y / T)] && L.jelly.some(([c, r]) => c * T === s.x && r * T === s.y)) jellyHit = true; }
      p.vy = 0;
    }
    // standing still on a surface: look just below (or above, upside down) to keep the ground
    if (!p.gr && p.vy === 0) {
      const probe = { x: p.x, y: p.y + gv, w: p.w, h: p.h };
      for (const s of solidsNear(L, R, probe)) if (over(probe, s.x, s.y, s.w || T, s.h || T)) { p.gr = true; p.on = s.g; break; }
    }
    if (jellyHit) { p.vy = -BOUNCE * gv; p.gr = false; p.coy = 0; R.ev.push({ type: "boing" }); }
    if (p.gr && !wasGr && !jellyHit) R.ev.push({ type: "land" });
    // springs
    for (const [c, r] of L.springs) if (p.vy * gv >= 0 && over(p, c * T + 2, r * T + 12, 16, 8)) { p.vy = -SPRING * gv; p.gr = false; p.coy = 0; R.ev.push({ type: "spring", c, r }); }
    // buttons
    L.buttons.forEach(([c, r], i) => { if (!R.btn[i] && over(p, c * T + 2, r * T + 12, 16, 8)) { R.btn[i] = true; R.ev.push({ type: "button", i }); } });
    // key
    if (L.key && !R.key && over(p, L.key[0] - 7, L.key[1] - 7, 14, 14)) { R.key = true; R.door.locked = false; R.ev.push({ type: "key" }); }
    // portals: P <-> Q, M <-> N
    let inPortal = false;
    for (const [a, b] of [["P", "Q"], ["Q", "P"], ["M", "N"], ["N", "M"]]) {
      const A = L.portals[a], B = L.portals[b];
      if (!A || !B || !over(p, A[0] - 6, A[1] - 6, 12, 12)) continue;
      inPortal = true;
      if (!p.port) {
        p.x = B[0] - p.w / 2; p.y = B[1] - p.h / 2; p.port = true; R.ev.push({ type: "warp" });
        for (let k = 0; k < 12 && hitsSolid(L, R, p); k++) p.y -= gv * 2;   // step up out of the floor
      }
    }
    if (!inPortal) p.port = false;
    // triggers
    (L.def.tr || []).forEach((tr, i) => {
      if (R.fired[i] >= 0 || !check(L, R, tr, i)) return;
      R.fired[i] = R.t;
      for (const a of tr.d) act(L, R, a);
    });
    // dangers
    for (const [c, r, o] of L.spikes) { const b = spikeBox(c, r, o); if (over(p, b[0], b[1], b[2], b[3])) return die(R, "spike"); }
    for (const ch in L.groups) {
      const g = L.groups[ch], s = R.groups[ch];
      if (g.kind !== "spike" || !s.vis || s.pop < .5) continue;
      for (const [c, r, o] of g.tiles) { const b = spikeBox(c, r, o, s.ox, s.oy); if (over(p, b[0], b[1], b[2], b[3])) return die(R, "spike"); }
    }
    L.saws.forEach((base, i) => {
      const sw = R.saws[i], rad = (((L.def.saws || [])[i] || {}).r || .9) * T - 2;
      if (!sw.vis) return;
      const nx = Math.max(p.x, Math.min(sw.x, p.x + p.w)), ny = Math.max(p.y, Math.min(sw.y, p.y + p.h));
      if (Math.hypot(nx - sw.x, ny - sw.y) < rad) die(R, "saw");
    });
    if (R.status !== "play") return;
    if (p.y > H + 30 || p.y + p.h < -30) return die(R, "fall");
    if (hitsSolid(L, R, p)) return die(R, "squish");
    // the door: in you go
    if (D.vis && !D.locked && over(p, D.x - 7, D.y - 26, 14, 24)) { R.status = "win"; R.ev.push({ type: "win" }); }
  }

  const api = { T, COLS, ROWS, W, H, STEP, PW, PH, load, room, step, spikeBox };
  if (typeof module !== "undefined" && module.exports) module.exports = api; else root.ENGINE = api;
})(this);
