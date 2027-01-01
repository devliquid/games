/* Free Games hub: shared by every game (copy this file into each game's assets).
   - players join the online scoreboards with a nickname and a 4-digit PIN (same in every game)
   - games send their best scores; offline scores wait and go later
   - a scoreboard screen for the game's boards (all time and this week)
   - in the Android app: tells the player when a new app version or a game update is ready
   Use:  HUB.init({ game: "star-stacker", accent: "#ff7aa6" });
         HUB.submit("score", 1234);        HUB.sync({ score: bestSoFar });     HUB.open();
         window back button: if (HUB.back()) return true;      menu button: HUB.home()  */
(function () {
  "use strict";
  const API = "https://free-games-scores.games-scores.workers.dev";
  const SITE = "https://devliquid.github.io/games/";
  const KEY = "freegames.hub";
  const A = window.HubAndroid || null;            // the Android app's bridge, if there is one
  let cfg = { game: "", accent: "#ff6f91" }, boardsInfo = null, root = null, banner = null;
  // pending: "game|board" (a new result) or "game|board|old" (a best from before joining) -> score
  // sent: the best sent per board; day: the best sent today, so a weekly board still gets this week's best
  let st = { player: null, asked: false, pending: {}, sent: {}, day: {} };
  try { Object.assign(st, JSON.parse(localStorage.getItem(KEY) || "{}")); } catch (e) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const fmt = n => Number(n).toLocaleString();

  // ---------- look ----------
  function css() {
    if (document.getElementById("hub-css")) return;
    const s = document.createElement("style"); s.id = "hub-css";
    s.textContent = `
.hub-ov{position:fixed;inset:0;z-index:9000;display:flex;align-items:center;justify-content:center;padding:16px;background:#0a0a1acc;font-family:Fredoka,"Trebuchet MS",system-ui,sans-serif}
.hub-card{width:100%;max-width:400px;max-height:92vh;overflow:auto;background:#fffdf8;color:#2b2340;border-radius:24px;padding:20px;box-shadow:0 20px 60px #000a;animation:hubpop .22s;text-align:center}
@keyframes hubpop{from{transform:scale(.9);opacity:0}}
.hub-card h2{margin:0 0 4px;font-size:26px;color:var(--hub-ink)}
.hub-card p{margin:6px 0;font-size:15px;color:#5d5470;line-height:1.35}
.hub-card small{color:#8a819c}
.hub-in{display:block;width:100%;margin:8px 0;padding:12px 14px;border:2px solid #e2dcef;border-radius:14px;font:600 19px Fredoka,system-ui,sans-serif;color:#2b2340;background:#fff;text-align:center;user-select:text;-webkit-user-select:text}
.hub-in:focus{outline:none;border-color:var(--hub)}
.hub-pin{letter-spacing:12px;-webkit-text-security:disc}
.hub-btn{display:block;width:100%;margin-top:10px;border:0;border-radius:15px;padding:12px;font:700 18px Fredoka,system-ui,sans-serif;color:var(--hub-on);background:var(--hub);box-shadow:0 4px 0 #0003;cursor:pointer}
.hub-btn.dim{background:#efeaf7;color:#4b4260}
.hub-btn:active{transform:translateY(3px);box-shadow:none}
.hub-btn:disabled{opacity:.5}
.hub-err{color:#d63a52 !important;font-weight:600;min-height:20px}
.hub-tabs{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:10px 0 6px}
.hub-tabs button{border:2px solid #e2dcef;background:#fff;border-radius:999px;padding:5px 12px;font:600 14px Fredoka,system-ui,sans-serif;color:#4b4260;cursor:pointer}
.hub-tabs button.on{background:var(--hub);border-color:var(--hub);color:var(--hub-on)}
.hub-list{list-style:none;margin:8px 0 0;padding:0;text-align:left}
.hub-list li{display:flex;align-items:center;gap:10px;padding:8px 10px;border-radius:12px;font-size:16px}
.hub-list li:nth-child(odd){background:#f5f1fb}
.hub-list li.me{background:#fff1c9;font-weight:700}
.hub-list b{width:30px;text-align:center;color:#8a819c}
.hub-list span{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.hub-list em{font-style:normal;font-weight:700;font-variant-numeric:tabular-nums}
.hub-foot{margin-top:12px;font-size:14px;color:#8a819c}
.hub-ver{margin-top:6px;font-size:11px;color:#b4adc4}
.hub-foot a{color:var(--hub-ink);font-weight:600;cursor:pointer;text-decoration:underline}
.hub-banner{position:fixed;left:50%;top:calc(env(safe-area-inset-top) + 8px);transform:translateX(-50%);z-index:8500;display:flex;align-items:center;gap:8px;max-width:94vw;padding:8px 8px 8px 14px;border-radius:16px;background:#fffdf8;color:#2b2340;box-shadow:0 8px 24px #0007;font:600 15px Fredoka,system-ui,sans-serif;animation:hubpop .25s}
.hub-banner button{border:0;border-radius:11px;padding:7px 12px;font:700 15px Fredoka,system-ui,sans-serif;background:var(--hub);color:var(--hub-on);cursor:pointer}
.hub-banner button.x{background:#efeaf7;color:#4b4260;padding:7px 10px}
.hub-toast{position:fixed;left:50%;bottom:calc(env(safe-area-inset-bottom) + 90px);transform:translateX(-50%);z-index:9500;padding:10px 16px;border-radius:14px;background:#2b2340ee;color:#fff;font:600 16px Fredoka,system-ui,sans-serif;box-shadow:0 8px 24px #0006;pointer-events:none;animation:hubpop .2s;max-width:90vw;text-align:center}`;
    document.head.appendChild(s);
  }
  // a light accent (gold, yellow) gets dark text on it, and a darker shade for text on the cream card
  function setAccent(el) {
    const m = /^#([0-9a-f]{6})$/i.exec(cfg.accent), c = m ? [0, 2, 4].map(i => parseInt(m[1].substr(i, 2), 16)) : [255, 111, 145];
    const lum = c.map(v => { v /= 255; return v <= .04045 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }).reduce((a, v, i) => a + v * [.2126, .7152, .0722][i], 0);
    const light = lum > .3, dark = "#" + c.map(v => Math.round(v * .62).toString(16).padStart(2, "0")).join("");
    el.style.setProperty("--hub", cfg.accent);
    el.style.setProperty("--hub-on", light ? "#2b2340" : "#fff");
    el.style.setProperty("--hub-ink", light ? dark : cfg.accent);
  }
  function toast(t) {
    css(); const el = document.createElement("div"); el.className = "hub-toast"; el.textContent = t; setAccent(el);
    document.body.appendChild(el); setTimeout(() => el.remove(), 2600);
  }
  function open(html) {
    css(); close();
    root = document.createElement("div"); root.className = "hub-ov"; setAccent(root);
    root.innerHTML = `<div class="hub-card">${html}</div>`;
    // typing a name must not steer the game behind, and the game's keys must not swallow letters
    for (const t of ["keydown", "keyup", "keypress"]) root.addEventListener(t, e => { e.stopPropagation(); if (t === "keydown" && e.key === "Escape") close(); });
    root.addEventListener("pointerdown", e => { e.stopPropagation(); if (e.target === root) close(); });
    document.body.appendChild(root);
    return root.querySelector(".hub-card");
  }
  function close() { if (root) { root.remove(); root = null; if (cfg.onClose) cfg.onClose(); } }

  // ---------- talking to the score service ----------
  async function call(path, body) {
    const r = await fetch(API + path, body ? { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) } : {});
    const j = await r.json().catch(() => ({}));
    if (!r.ok) { const e = new Error(j.error || "http-" + r.status); e.code = j.error; e.status = r.status; throw e; }
    return j;
  }
  // send every waiting score; keep the ones that fail for next time
  let flushing = false;
  async function flush(quiet = true) {
    if (!st.player || flushing) return;
    flushing = true;
    try {
      for (const [k, v] of Object.entries(st.pending)) {
        const [game, board, old] = k.split("|"), bk = game + "|" + board;
        try {
          const j = await call("/v1/score", { token: st.player.token, game, board, score: v, old: old === "old" });
          delete st.pending[k]; st.sent[bk] = Math.max(st.sent[bk] || 0, v); save();
          if (!quiet && j.best === v && j.rank <= 10) toast(`🏆 #${j.rank} on the ${boardTitle(board)} board!`);
        } catch (e) {
          if (e.status === 401) { st.player = null; save(); break; }    // signed out somewhere: ask again later
          if (e.status === 400) { delete st.pending[k]; save(); }        // the board won't take it: drop it
          else break;                                                     // offline: try later
        }
      }
    } finally { flushing = false; }
  }
  function boardTitle(id) { const b = boardsInfo && boardsInfo.find(b => b.id === id); return b ? b.title : id; }

  // ---------- joining ----------
  function join(after) {
    const card = open(`<h2>Join the scoreboard</h2>
      <p>Pick a nickname and a 4-digit PIN. Use the <b>same name and PIN in all our games</b> to keep your scores together, and on a new phone.</p>
      <input class="hub-in" id="hubName" maxlength="14" placeholder="Nickname" autocomplete="nickname" autocapitalize="words" spellcheck="false">
      <input class="hub-in hub-pin" id="hubPin" maxlength="4" inputmode="numeric" pattern="[0-9]*" placeholder="PIN" autocomplete="off">
      <p class="hub-err" id="hubErr"></p>
      <button class="hub-btn" id="hubGo">Join</button><button class="hub-btn dim" id="hubLater">Not now</button>
      <p><small>Your nickname shows on the scoreboards for everyone to see, so don't use your full name.</small></p>`);
    const name = card.querySelector("#hubName"), pin = card.querySelector("#hubPin"), err = card.querySelector("#hubErr"), go = card.querySelector("#hubGo");
    pin.addEventListener("input", () => { pin.value = pin.value.replace(/\D/g, "").slice(0, 4); });
    card.querySelector("#hubLater").onclick = () => { st.asked = true; save(); close(); };
    const submit = async () => {
      err.textContent = "";
      if (name.value.trim().length < 2) return err.textContent = "Your nickname needs at least 2 letters.";
      if (!/^\d{4}$/.test(pin.value)) return err.textContent = "The PIN is 4 numbers.";
      go.disabled = true; go.textContent = "Joining…";
      try {
        const j = await call("/v1/join", { name: name.value, pin: pin.value });
        st.player = { id: j.id, name: j.name, token: j.token }; st.asked = true;
        // scores played before joining count too
        for (const [k, v] of Object.entries(st.sent)) st.pending[k + "|old"] = Math.max(st.pending[k + "|old"] || 0, v);
        save(); close(); toast(j.created ? `Welcome, ${j.name}!` : `Welcome back, ${j.name}!`);
        flush(false).then(() => after && after());
      } catch (e) {
        go.disabled = false; go.textContent = "Join";
        err.textContent = ({
          "wrong-pin": "That name is taken, or the PIN is wrong. If it's yours, check the PIN.",
          "too-many-tries": "Too many wrong PINs. Wait 10 minutes and try again.",
          "name-rude": "Please pick a different nickname.",
          "name-chars": "Use letters, numbers, spaces, - _ . or ' only.",
          "name-length": "Nicknames are 2 to 14 letters.",
          "name-taken": "Someone just took that name. Pick another.",
        })[e.code] || "Can't reach the scoreboard right now. Check the internet and try again.";
      }
    };
    go.onclick = submit;
    for (const el of [name, pin]) el.addEventListener("keydown", e => { if (e.key === "Enter") submit(); });
    setTimeout(() => name.focus(), 250);
  }

  // ---------- the scoreboard ----------
  let view = { board: null, week: false };
  async function show(boardId) {
    if (boardId) view.board = boardId;
    const card = open(`<h2>Scoreboard</h2><p id="hubBody">Loading…</p>`);
    let data;
    try { data = await call(`/v1/game?game=${encodeURIComponent(cfg.game)}${st.player ? "&me=" + st.player.id : ""}`); }
    catch (e) { if (root && root.contains(card)) card.querySelector("#hubBody").textContent = "Can't reach the scoreboard right now. Check the internet and try again."; return; }
    if (!root || !root.contains(card)) return;
    boardsInfo = data.boards;
    const draw = () => {
      const b = data.boards.find(b => b.id === view.board) || data.boards[0]; view.board = b.id;
      if (!b.weekly) view.week = false;
      const list = (view.week ? b.week : b.all) || { rows: [] };
      const medal = i => ["🥇", "🥈", "🥉"][i] || i + 1;
      card.innerHTML = `<h2>Scoreboard</h2>
        ${data.boards.length > 1 ? `<div class="hub-tabs">${data.boards.map(x => `<button data-b="${esc(x.id)}" class="${x.id === b.id ? "on" : ""}">${esc(x.title)}</button>`).join("")}</div>` : `<p>${esc(b.title)}</p>`}
        ${b.weekly ? `<div class="hub-tabs"><button data-w="0" class="${view.week ? "" : "on"}">All time</button><button data-w="1" class="${view.week ? "on" : ""}">This week</button></div>` : ""}
        ${list.rows.length ? `<ol class="hub-list">${list.rows.map((r, i) => `<li class="${r.me ? "me" : ""}"><b>${medal(i)}</b><span>${esc(r.name)}</span><em>${fmt(r.score)}</em></li>`).join("")}</ol>` : `<p>No scores yet${view.week ? " this week" : ""}. Be the first!</p>`}
        ${list.mine ? `<ol class="hub-list"><li class="me"><b>${list.mine.rank}</b><span>${esc(st.player.name)}</span><em>${fmt(list.mine.score)}</em></li></ol>` : ""}
        <div class="hub-foot">${st.player ? `Playing as <b>${esc(st.player.name)}</b> · <a id="hubSwitch">switch</a>` : `<a id="hubJoin">Join the scoreboard</a> to get your name up here`}</div>
        ${A ? `<div class="hub-ver">Version ${esc(HUB.version())}</div>` : ""}
        <button class="hub-btn" id="hubClose">Close</button>`;
      card.querySelectorAll("[data-b]").forEach(x => x.onclick = () => { view.board = x.dataset.b; draw(); });
      card.querySelectorAll("[data-w]").forEach(x => x.onclick = () => { view.week = x.dataset.w === "1"; draw(); });
      card.querySelector("#hubClose").onclick = close;
      const j = card.querySelector("#hubJoin"); if (j) j.onclick = () => join(() => show());
      const s = card.querySelector("#hubSwitch"); if (s) s.onclick = () => { if (confirm("Sign out of " + st.player.name + " on this game? Your scores stay on the board.")) { st.player = null; st.sent = {}; st.day = {}; st.pending = {}; save(); join(() => show()); } };   // a new player doesn't inherit the last one's scores
    };
    draw();
  }

  // ---------- updates (Android app only) ----------
  function showBanner(text, btn, onClick) {
    css(); if (banner) banner.remove();
    banner = document.createElement("div"); banner.className = "hub-banner"; setAccent(banner);
    banner.innerHTML = `<span>${text}</span><button>${btn}</button><button class="x" aria-label="Close">✕</button>`;
    const [b, x] = banner.querySelectorAll("button");
    b.onclick = onClick; x.onclick = () => { banner.remove(); banner = null; };
    document.body.appendChild(banner);
  }
  const newer = (a, b) => { const p = s => String(s).split(".").map(n => parseInt(n, 10) || 0); const x = p(a), y = p(b); for (let i = 0; i < Math.max(x.length, y.length); i++) { if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) > (y[i] || 0); } return false; };
  async function checkApp() {
    if (!A || !A.appVersion) return;
    try {
      const games = await (await fetch(SITE + "games.json?t=" + Date.now(), { cache: "no-store" })).json();
      const me = games.find(g => g.id === cfg.game);
      if (me && me.apk && newer(me.version, A.appVersion()))
        showBanner(`New version ${esc(me.version)} is out`, "Update", () => { A.openUrl(me.apk); banner.remove(); banner = null; toast("Open the download, then tap Install"); });
    } catch (e) {}
  }
  // called by the app when it has downloaded new game files
  function updateReady() {
    showBanner("Game update ready", "Restart", () => {
      // let the game save first, as it does when the app is put away
      try { Object.defineProperty(document, "hidden", { configurable: true, get: () => true }); document.dispatchEvent(new Event("visibilitychange")); } catch (e) {}
      setTimeout(() => A && A.applyUpdate && A.applyUpdate(), 150);
    });
  }

  // ---------- what the games call ----------
  window.HUB = {
    init(o) {
      Object.assign(cfg, o);
      css(); setTimeout(() => flush(true), 1500);
      window.addEventListener("online", () => flush(true));
      if (A) setTimeout(checkApp, 3000);
      if (A && A.updateWaiting && A.updateWaiting()) setTimeout(updateReady, 2500);
      if (!st.player && !st.asked && o.askToJoin !== false) setTimeout(() => { if (!root) join(); }, 1200);
    },
    // a finished game's score (only the best per board is kept)
    submit(board, value, quiet = false, old = false) {
      value = Math.floor(value); if (!(value > 0)) return;
      const k = cfg.game + "|" + board; let k2;
      if (old) {
        if (value <= (st.sent[k] || 0)) return;
        k2 = k + "|old";
      } else {
        const d = Math.floor(Date.now() / 864e5), t = (st.day || (st.day = {}))[k];
        if (t && t.d === d && value <= t.v) return;
        st.day[k] = { d, v: value }; k2 = k;
      }
      st.pending[k2] = Math.max(st.pending[k2] || 0, value); save();
      flush(quiet);
    },
    // bests the game already knew about before the scoreboards: sent quietly, and they count
    // for "All time" only, not for this week
    sync(bests) { for (const [b, v] of Object.entries(bests || {})) this.submit(b, v, true, true); },
    open: show, join: () => join(), close,
    isOpen: () => !!root,
    back() { if (root) { close(); return true; } return false; },
    get player() { return st.player ? st.player.name : null; },
    updateReady, toast,
    // "Play a different game": the Free Games page (in the phone's browser when we're in the app)
    home() { if (A && A.openUrl) { A.openUrl(SITE); toast("Opening the Free Games page…"); } else location.href = SITE; },
    // "1.2 · files 4" in the app, "web" in the browser: handy for "which version do you have?"
    version() { return A && A.appVersion ? A.appVersion() + (A.content ? " · files " + A.content() : "") : "web"; },
  };
})();
