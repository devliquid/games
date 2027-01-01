"use strict";
const $ = s => document.querySelector(s), esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
// ---------- the parts of the mountain ----------
const PARTS = {
  meadow: { name: "Meadow", size: "4 × 4", how: "Very easy", sky: ["#bfe3e0", "#f4f0cf"], map: "#a9d48a" },
  brook: { name: "Brook", size: "6 × 6", how: "Easy", sky: ["#b5dcec", "#eaf3d6"], map: "#8fcfc4" },
  easy: { name: "Forest", size: "9 × 9", how: "Easy", sky: ["#bfe0cf", "#f6f0d8"], map: "#7dbb86" },
  medium: { name: "Hills", size: "9 × 9", how: "Medium", sky: ["#f5d9a8", "#fbf1d9"], map: "#e2b969" },
  hard: { name: "Cliffs", size: "9 × 9", how: "Hard", sky: ["#f2bf9f", "#fbeedd"], map: "#dd9468" },
  expert: { name: "Ridge", size: "9 × 9", how: "Expert", sky: ["#d9b8cf", "#f8e9e2"], map: "#8d5a80", dark: 1 },
  twelve: { name: "Snowfield", size: "12 × 12", how: "Large", sky: ["#b9cdea", "#f3f6fb"], map: "#4f719f", dark: 1 },
  fifteen: { name: "Summit", size: "15 × 15", how: "Giant", sky: ["#a9b4e0", "#eef0fb"], map: "#2c3a6b", dark: 1 },
};
const ORDER = Object.keys(PARTS), LAST = LEVELS.length, firstOf = {}; LEVELS.forEach((l, i) => { if (!(l[0] in firstOf)) firstOf[l[0]] = i + 1; });
// ---------- what is kept ----------
const KEY = "sudokuclimb.v1"; let S = { stars: {}, open: 1, games: {}, set: { sound: true, check: true, clock: true }, met: false };
try { const o = JSON.parse(localStorage.getItem(KEY) || "{}"); S = { ...S, ...o, set: { ...S.set, ...o.set } }; } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const beaten = () => Object.keys(S.stars).length, starSum = () => Object.values(S.stars).reduce((a, b) => a + b, 0);
const nextLevel = () => { for (let i = S.open; i >= 1; i--) if (!S.stars[i] && i === S.open) return i; for (let i = 1; i <= S.open; i++) if (!S.stars[i]) return i; return LAST; };
// ---------- sound ----------
let ac; const beep = (f, t = .09, v = .07, at = 0, type = "sine") => { if (!S.set.sound) return; try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === "suspended") ac.resume(); const o = ac.createOscillator(), g = ac.createGain(), n = ac.currentTime + at; o.type = type; o.frequency.value = f; g.gain.setValueAtTime(v, n); g.gain.exponentialRampToValueAtTime(.0001, n + t); o.connect(g).connect(ac.destination); o.start(n); o.stop(n + t); } catch (e) {} };
const sfx = { put: () => beep(520, .1), note: () => beep(700, .05, .04), bad: () => { beep(190, .2, .07, 0, "triangle"); }, unit: () => [523, 659, 784].forEach((f, i) => beep(f, .16, .06, i * .07)), win: () => [523, 659, 784, 1047, 1319].forEach((f, i) => beep(f, .35, .07, i * .11)) };
// ---------- screens ----------
let scr = "menu", from = "menu";
function show(id) {
  if (scr === "play" && id !== "play") stopClock();
  scr = id; for (const e of document.querySelectorAll(".scr")) e.classList.toggle("on", e.id === id);
  if (id !== "play") sky(id === "menu" ? LEVELS[nextLevel() - 1][0] : "meadow");
  if (id === "menu") drawMenu(); if (id === "map") drawMap(); if (id === "free") drawFree();
}
function sky(part) { const [a, b] = PARTS[part].sky, r = document.documentElement.style; r.setProperty("--sky", a); r.setProperty("--sky2", b); }
function back() {
  if ($("#ov").classList.contains("on")) { if (!sticky) closeCard(); return true; }
  if (scr === "play") { keep(); show(from); return true; }
  if (scr !== "menu") { show("menu"); return true; }
  return false;
}
window.scBack = () => (window.HUB && HUB.back && HUB.back()) || back();
document.querySelectorAll("[data-back]").forEach(b => b.onclick = back);
// ---------- boxes ----------
let sticky = false, lastFocus;
function card(html, { low = false, left = false, stay = false } = {}) { sticky = stay; lastFocus = document.activeElement; $("#card").innerHTML = html; $("#card").className = "card" + (left ? " left" : ""); $("#ov").className = "ov on" + (low ? " low" : ""); const b = $("#card button"); if (b) b.focus({ preventScroll: true }); $("#card").scrollTop = 0; }
function closeCard() { $("#ov").className = "ov"; sticky = false; if (G) { G.unit = null; if (scr === "play") { paint(); startClock(); } } if (lastFocus && lastFocus.isConnected) lastFocus.focus({ preventScroll: true }); }
$("#ov").onclick = e => { if (e.target.id === "ov" && !sticky) closeCard(); };
const on = (id, f) => { const e = document.getElementById(id); if (e) e.onclick = f; };
// ---------- menu: the mountain, and how far up we are ----------
const WAY = [[112, 384], [160, 372], [178, 350], [126, 320], [176, 296], [232, 276], [196, 244], [226, 214], [214, 182], [200, 150]];
function drawMenu() {
  const lv = nextLevel(), g = S.games["L" + lv], all = beaten() >= LAST, p = PARTS[LEVELS[lv - 1][0]];
  $("#bGo").innerHTML = all ? "You did it all!<small>Play any level again</small>" : `${g ? "Go on" : beaten() ? "Climb on" : "Start climbing"}<small>Level ${lv}, ${p.name}, ${p.size}</small>`;
  const t = beaten() / LAST * (WAY.length - 1), k = Math.min(WAY.length - 2, Math.floor(t)), f = t - k, x = WAY[k][0] + (WAY[k + 1][0] - WAY[k][0]) * f, y = WAY[k][1] + (WAY[k + 1][1] - WAY[k][1]) * f;
  $("#hill").innerHTML = `<circle cx="318" cy="150" r="30" fill="#ffe9a8"/><path d="M-1500 400V330L-900 250-520 320-240 236-60 300 20 232 70 270 130 210 190 262 300 176 360 238 470 190 700 300 980 220 1900 330V400Z" fill="#8fb7b6"/><path d="M-20 400L90 288 140 246 200 146 246 214 290 240 420 400Z" fill="#3f7f77"/><path d="M200 146L140 246 168 232 188 250 208 224 228 240 246 214Z" fill="#fff"/><path d="M-1500 400V380Q-700 340-60 372 60 330 170 352T460 340Q1000 330 1900 380V400Z" fill="#1c6b5a"/>
  <polyline points="${WAY.map(w => w.join()).join(" ")}" fill="none" stroke="#f0bd55" stroke-width="3.500" stroke-dasharray="1 8" stroke-linecap="round" stroke-linejoin="round"/>
  <g transform="translate(200 146)"><path d="M0 2V-26" stroke="#1d2b3a" stroke-width="3" stroke-linecap="round"/><path d="M1-26L24-19 1-11Z" fill="#d9542b"/></g>
  <g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><rect x="-13" y="-30" width="26" height="26" rx="5" fill="#fffdf7" stroke="#1d2b3a" stroke-width="2.500"/><path d="M-4-29V-5M5-29V-5M-12-21H12M-12-12H12" stroke="#b9c2c4" stroke-width="1.200"/><circle cx="-5" cy="-19" r="2.200"/><circle cx="5" cy="-19" r="2.200"/><path d="M-5-13Q0-8 5-13" fill="none" stroke="#1d2b3a" stroke-width="2" stroke-linecap="round"/><path d="M-5-3V3M5-3V3" stroke="#1d2b3a" stroke-width="3" stroke-linecap="round"/></g>`;
}
$("#bGo").onclick = () => { if (!S.met) return first(); if (beaten() >= LAST) return show("map"); from = "menu"; level(nextLevel()); };
$("#bMap").onclick = () => show("map"); $("#bFree").onclick = () => show("free"); $("#bScores").onclick = () => HUB.open(); $("#bHelp").onclick = help; $("#bSet").onclick = settings;
function first() {
  card(`<h2>Have you played Sudoku before?</h2><p>The first ${firstOf.easy - 1} levels are small boards to learn on.</p><button class="big go" id="k1">No, start small<small>4 × 4, with help</small></button><button class="big" id="k2">Yes, I know it<small>Start at level ${firstOf.easy}, 9 × 9</small></button>`);
  const go = n => () => { S.met = true; S.open = Math.max(S.open, n); save(); closeCard(); from = "menu"; level(n); if (n === 1) help(); };
  on("k1", go(1)); on("k2", go(firstOf.easy));
}
function help() {
  card(`<h2>How to play</h2><p>Fill every empty square with a number. In every <b>row</b>, every <b>column</b> and every outlined <b>box</b>, each number may be there only once.</p><p>No guessing is ever needed: there is always a next step you can work out.</p>
  <h3>Putting in a number</h3><p>Tap a square, then a number below. The small figure under a number says how many are still missing.</p>
  <h3>Notes</h3><p>With Notes on, numbers go in small, to remember what could be there. They go away by themselves when they no longer fit.</p>
  <h3>Hint</h3><p>Shows you where to look and why. You can still find the number yourself.</p>
  <h3>Stars</h3><p>Three stars without a mistake or a hint, two with up to three of them, one for getting there.</p>
  <h3>Big boards</h3><p>12 × 12 and 15 × 15 use the numbers up to 12 and 15. The magnifying glass makes the squares bigger.</p><button class="big go" id="k1">Got it</button>`, { left: true }); on("k1", closeCard);
}
function settings() {
  const sw = (k, t) => `<button class="sw" role="switch" aria-checked="${S.set[k]}" data-k="${k}"><span>${t}</span><i></i></button>`;
  card(`<h2>Settings</h2>${sw("sound", "Sounds")}${sw("check", "Show wrong numbers right away")}${sw("clock", "Show the time")}<p style="margin-top:14px;font-size:15px">Sudoku Climb is free, with no ads.<br>It was made because a visitor asked for it.</p><button class="big go" id="k1">Done</button>`);
  document.querySelectorAll(".sw").forEach(b => b.onclick = () => { const k = b.dataset.k; S.set[k] = !S.set[k]; b.setAttribute("aria-checked", S.set[k]); save(); }); on("k1", closeCard);
}
// ---------- all levels, the summit on top ----------
const starText = n => "★".repeat(n) + "☆".repeat(3 - n);
function drawMap() {
  const now = nextLevel(); $("#mapSum").textContent = `${beaten()} of ${LAST} levels, ${starSum()} of ${LAST * 3} stars`;
  $("#parts").innerHTML = ORDER.slice().reverse().map(id => { const p = PARTS[id]; let b = ""; LEVELS.forEach((l, i) => { if (l[0] !== id) return; const n = i + 1, s = S.stars[n]; b += `<button data-l="${n}" ${n > S.open ? "disabled" : ""} class="${n === now && !s ? "now" : ""}" aria-label="Level ${n}${s ? ", " + s + " stars" : n > S.open ? ", locked" : ""}">${n}<i>${s ? starText(s) : S.games["L" + n] ? "•••" : "&nbsp;"}</i></button>`; }); return `<div class="part${p.dark ? " dark" : ""}" style="background:${p.map}"><div class="in"><h3>${p.name}</h3><p>${p.size}, ${p.how.toLowerCase()}</p><div class="lv">${b}</div></div></div>`; }).join("");
  const e = $("#parts .now") || $("#parts [data-l='1']"); if (e) e.scrollIntoView({ block: "center" });
}
$("#parts").onclick = e => { const b = e.target.closest("[data-l]"); if (!b || b.disabled) return; S.met = true; from = "map"; level(+b.dataset.l); };
// ---------- free play: one of the levels, turned and shuffled so that nobody knows it again ----------
function drawFree() {
  const g = S.games.F; $("#goOn").innerHTML = g ? `<button class="big go" id="k9">Go on<small>${PARTS[g.part].size}, ${PARTS[g.part].how.toLowerCase()}</small></button>` : ""; on("k9", () => { from = "free"; start(S.games.F); });
  $("#pick").innerHTML = ORDER.map(id => `<button class="big" data-p="${id}">${PARTS[id].how}<small>${PARTS[id].size}</small></button>`).join("");
}
$("#pick").onclick = e => { const b = e.target.closest("[data-p]"); if (!b) return; const go = () => { closeCard(); from = "free"; start(fresh(b.dataset.p)); }; if (!S.games.F) return go(); card(`<h2>Start a new puzzle?</h2><p>The one you began in free play will be gone.</p><button class="big go" id="k1">New puzzle</button><button class="big" id="k2">Keep the old one</button>`); on("k1", go); on("k2", closeCard); };
const mix = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }, seq = n => Array.from({ length: n }, (_, i) => i);
function fresh(part) {
  const of = LEVELS.filter(l => l[0] === part), [, br, bc, p, s] = of[Math.floor(Math.random() * of.length)], N = br * bc;
  const R = mix(seq(bc)).flatMap(b => mix(seq(br)).map(r => b * br + r)), C = mix(seq(br)).flatMap(b => mix(seq(bc)).map(c => b * bc + c)), D = [0, ...mix(seq(N)).map(d => d + 1)], turn = br === bc && Math.random() < .5;
  const go = t => { let o = ""; for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) o += D[parseInt(t[turn ? C[c] * N + R[r] : R[r] * N + C[c]], 16)].toString(16); return o; };
  return game("F", part, br, bc, go(p), go(s));
}
const game = (id, part, br, bc, p, s) => ({ id, part, br, bc, p, s, v: p, n: {}, miss: 0, hints: 0, time: 0 });
function level(n) { start(S.games["L" + n] || game("L" + n, ...LEVELS[n - 1])); }
// ---------- a game ----------
let G = null, tick = 0, zoom = false, notes = false;
function start(g) {
  const N = g.br * g.bc; stopClock(); notes = false; zoom = false;
  G = { ...g, N, v: [...g.v].map(x => parseInt(x, 16)), given: [...g.p].map(x => x !== "0"), sol: [...g.s].map(x => parseInt(x, 16)), notes: Array.from({ length: N * N }, (_, i) => g.n[i] || 0), sel: -1, undo: [], unit: null, said: "" };
  const box = (r, c) => Math.floor(r / g.br) * g.br + Math.floor(c / g.bc); G.units = Array.from({ length: 3 * N }, () => []); G.of = [];
  for (let i = 0; i < N * N; i++) { const r = Math.floor(i / N), c = i % N; G.of[i] = [box(r, c), N + r, 2 * N + c]; for (const u of G.of[i]) G.units[u].push(i); }
  G.peers = G.of.map((u, i) => new Set(u.flatMap(k => G.units[k]).filter(j => j !== i)));
  const p = PARTS[g.part]; sky(g.part); show("play");
  $("#pTitle").innerHTML = `${g.id === "F" ? "Free play" : "Level " + g.id.slice(1)}<small id="sub"></small>`; $("#bZoom").style.display = N > 9 ? "" : "none";
  const b = $("#board"); b.style.gridTemplateColumns = `repeat(${N},1fr)`; b.innerHTML = G.v.map((_, i) => { const r = Math.floor(i / N), c = i % N; return `<div class="c${c % g.bc === g.bc - 1 && c < N - 1 ? " rr" : ""}${r % g.br === g.br - 1 && r < N - 1 ? " b" : ""}" data-i="${i}" role="gridcell"></div>`; }).join("");
  const pad = $("#pad"), per = N <= 9 ? N : N === 12 ? 6 : 8; pad.style.gridTemplateColumns = `repeat(${per},1fr)`; pad.className = "pad" + (N > 9 ? " three" : ""); pad.innerHTML = seq(N).map(d => `<button data-d="${d + 1}"></button>`).join("");
  G.cells = [...b.children]; G.keys = [...pad.children]; size(); paint(); startClock(); if (g.id === "L1" && g.v === g.p) { G.said = "Tap an empty square, then a number below."; info(); }
}
function size() {
  if (!G || scr !== "play") return; const h = $("#hold"), s = Math.max(140, Math.min(h.clientWidth, h.clientHeight) - 2), cell = Math.floor((s - 6 - G.N + 1) / G.N) * (zoom ? 1.8 : 1), b = $("#board"), full = Math.round(cell * G.N + G.N + 5);
  b.style.width = b.style.height = full + "px"; b.style.gridTemplateRows = `repeat(${G.N},1fr)`; b.style.fontSize = Math.round(cell * (G.N > 9 ? .56 : .6)) + "px"; G.cell = cell; if (G.sel >= 0 && zoom) G.cells[G.sel].scrollIntoView({ block: "center", inline: "center" });
}
addEventListener("resize", () => { if (scr === "play" && G) { size(); paint(); } });
const wrong = i => G.v[i] && !G.given[i] && G.v[i] !== G.sol[i];
function paint() {
  const { N, sel } = G, d = sel >= 0 ? G.v[sel] : 0, near = sel >= 0 ? G.peers[sel] : null, unit = G.unit !== null ? new Set(G.units[G.unit]) : null, across = N <= 4 ? 2 : N <= 9 ? 3 : 4, ns = Math.max(5, Math.floor(G.cell / across * (N > 9 ? .78 : .88)));
  G.v.forEach((v, i) => {
    const e = G.cells[i], k = e.classList, m = G.notes[i]; k.toggle("g", G.given[i]); k.toggle("sel", i === sel); k.toggle("unit", !!unit && unit.has(i)); k.toggle("peer", !unit && !!near && near.has(i)); k.toggle("same", !!v && v === d && i !== sel); k.toggle("bad", S.set.check && !!wrong(i));
    const t = v ? String(v) : m ? `<span class="n" style="grid-template-columns:repeat(${across},1fr);font-size:${ns}px">${seq(N).map(x => `<b class="${m >> x & 1 && x + 1 === d ? "hl" : ""}">${m >> x & 1 ? x + 1 : ""}</b>`).join("")}</span>` : "";
    if (e.dataset.t !== t) { e.innerHTML = t; e.dataset.t = t; }
    e.setAttribute("aria-label", `Row ${Math.floor(i / N) + 1}, column ${i % N + 1}, ${v || "empty"}`);
  });
  G.keys.forEach((b, k) => { const left = N - G.v.filter(v => v === k + 1).length, t = `${k + 1}<small>${left > 0 ? left : "✓"}</small>`; if (b.innerHTML !== t) b.innerHTML = t; b.disabled = left <= 0 && !notes; b.setAttribute("aria-label", `${k + 1}, ${Math.max(0, left)} missing`); });
  $("#pad").classList.toggle("notes", notes); $("#tNotes").setAttribute("aria-pressed", notes); $("#tUndo").disabled = !G.undo.length; info();
}
function info() {
  const m = G.sel >= 0 && !G.v[G.sel] ? G.notes[G.sel] : 0, p = PARTS[G.part], t = G.time;
  $("#sub").textContent = `${p.size}, ${p.how.toLowerCase()}${S.set.clock ? "  ·  " + Math.floor(t / 60) + ":" + String(t % 60).padStart(2, "0") : ""}`;
  $("#info").innerHTML = G.said ? esc(G.said) : m ? "Notes here: <b>" + seq(G.N).filter(x => m >> x & 1).map(x => x + 1).join("&ensp;") + "</b>" : G.miss + G.hints ? [G.miss ? G.miss + (G.miss === 1 ? " mistake" : " mistakes") : "", G.hints ? G.hints + (G.hints === 1 ? " hint" : " hints") : ""].filter(Boolean).join(", ") : "";
}
function startClock() { stopClock(); if (scr === "play" && G && !G.over) tick = setInterval(() => { if (document.hidden) return; G.time++; info(); if (G.time % 10 === 0) keep(); }, 1000); }
function stopClock() { clearInterval(tick); tick = 0; }
function keep() { if (!G || G.over) return; const n = {}; G.notes.forEach((m, i) => { if (m) n[i] = m; }); S.games[G.id] = { id: G.id, part: G.part, br: G.br, bc: G.bc, p: G.p, s: G.s, v: G.v.map(x => x.toString(16)).join(""), n, miss: G.miss, hints: G.hints, time: G.time }; save(); }
document.addEventListener("visibilitychange", () => { if (document.hidden && scr === "play") keep(); }); addEventListener("pagehide", () => { if (scr === "play") keep(); });
function pick(i) { G.sel = i; G.said = ""; paint(); }
$("#board").onclick = e => { const c = e.target.closest("[data-i]"); if (c && !G.over) pick(+c.dataset.i); };
const remember = () => { G.undo.push([G.v.slice(), G.notes.slice()]); if (G.undo.length > 300) G.undo.shift(); };
function put(d, hinted) {
  const i = G.sel; if (G.over) return; if (i < 0) { G.said = "Tap a square first."; return info(); } G.said = "";
  if (G.given[i]) { G.said = "This number was there from the start."; return info(); }
  if (notes && !hinted) { if (G.v[i]) { G.said = "Erase the number first to write notes here."; return info(); } remember(); G.notes[i] ^= 1 << d - 1; sfx.note(); paint(); return keep(); }
  if (G.v[i] === d) return; remember(); G.v[i] = d; G.notes[i] = 0;
  const ok = d === G.sol[i]; if (ok || !S.set.check) for (const j of G.peers[i]) G.notes[j] &= ~(1 << d - 1);
  if (!ok) { G.miss++; if (S.set.check) { sfx.bad(); G.said = clash(i, d); } else sfx.put(); } else { G.of[i].some(u => G.units[u].every(j => G.v[j] === G.sol[j])) ? sfx.unit() : sfx.put(); }
  paint(); G.cells[i].classList.remove("pop"); void G.cells[i].offsetWidth; G.cells[i].classList.add("pop"); keep();
  if (G.v.every((v, j) => v === G.sol[j])) return win(); if (G.v.every(v => v)) { G.said = S.set.check ? "Nearly! The red numbers are not right yet." : "Nearly! Something isn't right yet. A hint can show you where."; info(); }
}
const unitName = u => u < G.N ? "box" : u < 2 * G.N ? "row" : "column";
function clash(i, d) { for (const u of G.of[i]) if (G.units[u].some(j => j !== i && G.v[j] === d)) return `There is a ${d} in this ${unitName(u)} already.`; return `${d} doesn't go here.`; }
$("#pad").onclick = e => { const b = e.target.closest("[data-d]"); if (b && !b.disabled) put(+b.dataset.d); };
$("#tNotes").onclick = () => { notes = !notes; paint(); };
$("#tUndo").onclick = () => { const u = G.undo.pop(); if (!u || G.over) return; [G.v, G.notes] = u; G.said = ""; paint(); keep(); };
$("#tErase").onclick = () => { const i = G.sel; if (G.over || i < 0 || G.given[i] || !(G.v[i] || G.notes[i])) return; remember(); G.v[i] = 0; G.notes[i] = 0; G.said = ""; paint(); keep(); };
$("#bZoom").onclick = e => { zoom = !zoom; e.currentTarget.setAttribute("aria-pressed", zoom); size(); paint(); };
// ---------- hints: where to look, and why ----------
function findHint() {
  const { N, v } = G, w = v.findIndex((_, i) => wrong(i)); if (w >= 0) return { i: w, wrong: true, say: `The ${v[w]} here isn't right.` };
  const all = (1 << N) - 1, can = v.map((x, i) => { if (x) return 0; let m = all; for (const j of G.peers[i]) if (v[j]) m &= ~(1 << v[j] - 1); return m; });
  for (let u = 0; u < 3 * N; u++) for (let d = 0; d < N; d++) { const at = G.units[u].filter(i => can[i] >> d & 1); if (at.length === 1) return { i: at[0], u, d: d + 1, say: `In this ${unitName(u)}, a number fits in only one square. Which one?`, tell: `It's the ${d + 1}. Every other empty square in this ${unitName(u)} has a ${d + 1} in its row, column or box.` }; }
  for (let i = 0; i < v.length; i++) if (can[i] && !(can[i] & can[i] - 1)) return { i, d: G.sol[i], say: "Only one number still fits in this square. Which one?", tell: `It's ${G.sol[i]}. All the others are in its row, column or box already.` };
  let b = -1; const n = m => { let k = 0; while (m) { m &= m - 1; k++; } return k; }; can.forEach((m, i) => { if (m && (b < 0 || n(m) < n(can[b]))) b = i; });
  return { i: b, d: G.sol[b], say: "This one takes a longer chain of thought. Notes help: look for two squares that can only hold the same two numbers.", tell: `This square is ${G.sol[b]}.` };
}
$("#tHint").onclick = () => {
  if (G.over) return; stopClock(); const h = findHint(); if (h.i < 0) return; G.hints++; G.said = ""; G.unit = h.u ?? null; G.sel = h.u === undefined ? h.i : -1; paint(); keep(); if (zoom) G.cells[h.i].scrollIntoView({ block: "center", inline: "center" });
  const fill = () => { closeCard(); G.sel = h.i; put(h.d, true); };
  if (h.wrong) { card(`<h2>Look here</h2><p>${h.say}</p><button class="big go" id="k1">Erase it</button><button class="big" id="k2">Leave it</button>`, { low: true }); on("k1", () => { closeCard(); G.sel = h.i; $("#tErase").onclick(); }); on("k2", closeCard); return; }
  card(`<h2>Look here</h2><p>${h.say}</p><button class="big go" id="k1">I'll find it</button><button class="big" id="k2">Tell me</button>`, { low: true }); on("k1", closeCard);
  on("k2", () => { G.sel = h.i; paint(); card(`<h2>${h.d}</h2><p>${h.tell}</p><button class="big go" id="k1">Put it in</button>`, { low: true }); on("k1", fill); });
};
// ---------- done ----------
function win() {
  G.over = true; stopClock(); delete S.games[G.id]; const off = G.miss + G.hints, stars = off === 0 ? 3 : off <= 3 ? 2 : 1, t = `${Math.floor(G.time / 60)}:${String(G.time % 60).padStart(2, "0")}`; let text = "", buttons = "", n = 0;
  sfx.win();
  if (G.id !== "F") {
    n = +G.id.slice(1); S.stars[n] = Math.max(S.stars[n] || 0, stars); S.open = Math.max(S.open, Math.min(LAST, n + 1)); HUB.submit("levels", beaten()); HUB.submit("stars", starSum());
    const nx = n < LAST && LEVELS[n], up = nx && nx[0] !== G.part; text = n === LAST ? "You are at the top of the mountain. What a climb!" : up ? `You reached the ${PARTS[nx[0]].name}: ${PARTS[nx[0]].size}, ${PARTS[nx[0]].how.toLowerCase()}.` : "";
    buttons = (n < LAST ? `<button class="big go" id="k1">Next level</button>` : "") + `<button class="big" id="k2">All levels</button>`;
  } else buttons = `<button class="big go" id="k1">Another one<small>${PARTS[G.part].size}, ${PARTS[G.part].how.toLowerCase()}</small></button><button class="big" id="k2">Something else</button>`;
  save(); G.sel = -1; paint(); const was = G.part, free = G.id === "F";
  const mine = G; setTimeout(() => { if (G !== mine || scr !== "play") return; card(`<h2>${n === LAST ? "The summit!" : "Solved!"}</h2><div class="stars" aria-label="${stars} of 3 stars">${"★".repeat(stars)}<i>${"★".repeat(3 - stars)}</i></div><p>${text ? text + "<br>" : ""}${[S.set.clock ? "Time " + t : "", G.miss ? G.miss + (G.miss === 1 ? " mistake" : " mistakes") : "", G.hints ? G.hints + (G.hints === 1 ? " hint" : " hints") : ""].filter(Boolean).join(", ")}</p>${buttons}`, { stay: true });
    on("k1", () => { closeCard(); free ? start(fresh(was)) : level(n + 1); }); on("k2", () => { closeCard(); show(free ? "free" : "map"); }); }, 650);
}
// ---------- keyboard ----------
let typed = "", typedAt = 0;
document.addEventListener("keydown", e => {
  if (e.key === "Escape") { if (back()) e.preventDefault(); return; }
  if (scr !== "play" || !G || G.over || $("#ov").classList.contains("on") || document.querySelector(".hub-ov") || e.ctrlKey && e.key.toLowerCase() !== "z" || e.altKey || e.metaKey) return; const N = G.N, k = e.key, mv = { ArrowUp: -N, ArrowDown: N, ArrowLeft: -1, ArrowRight: 1 }[k];
  if (mv) { e.preventDefault(); let i = G.sel < 0 ? 0 : G.sel + mv; if (G.sel >= 0 && (i < 0 || i >= N * N || Math.abs(mv) === 1 && Math.floor(i / N) !== Math.floor(G.sel / N))) i = G.sel; pick(i); if (zoom) G.cells[i].scrollIntoView({ block: "nearest", inline: "nearest" }); typed = ""; return; }
  if (/^\d$/.test(k)) { // 1 and then 2, quickly, is 12
    const two = +(typed + k); if (N > 9 && typed && Date.now() - typedAt < 900 && two >= 10 && two <= N) { const u = $("#tUndo"); if (typedDid) { u.onclick(); if (typedMiss) G.miss--; } put(two); typed = ""; return; }
    if (k === "0" || +k > N) return; const undo = G.undo.length, miss = G.miss; put(+k); if (G.over) return; typed = k; typedAt = Date.now(); typedDid = G.undo.length > undo; typedMiss = G.miss > miss; return; }
  if (k === "Backspace" || k === "Delete") $("#tErase").onclick(); else if (k.toLowerCase() === "n") $("#tNotes").onclick(); else if (k.toLowerCase() === "h") $("#tHint").onclick(); else if (k.toLowerCase() === "z" || k.toLowerCase() === "u") $("#tUndo").onclick();
});
let typedDid = false, typedMiss = false;
// ---------- go ----------
HUB.init({ game: "sudoku-climb", accent: "#d9542b" }); HUB.sync(beaten() ? { levels: beaten(), stars: starSum() } : {}); show("menu");
