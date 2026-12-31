// Free Games & Apps: helpers shared by the front page, the section pages and every game and app page.
'use strict';
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const $ = id => document.getElementById(id);
const API = 'https://free-games-scores.games-scores.workers.dev';
const getJSON = u => fetch(u, { cache: 'no-cache' }).then(r => r.ok ? r.json() : Promise.reject(new Error(u + ' ' + r.status)));
const ROOT = new URL('./', document.baseURI).href;   // the site's top (item pages set <base href="../../">)
const pageOf = (kind, id) => `${kind}/${encodeURIComponent(id)}/`;

// ---------- top bar ----------
function topbar(current) {
  const links = [['Games', 'games/', 'games'], ['Apps', 'apps/', 'apps'], ['Claude', 'claude/', 'claude'], ['Requests', 'requests/', 'requests'], ['About', 'support.html#about', 'support']];
  return `<header class="topbar"><div class="wrap">
    <a class="home" href="index.html"><span class="logo" aria-hidden="true">★</span><span>Free Games &amp; Apps</span></a>
    <nav aria-label="Sections">${links.map(([t, h, k]) => `<a href="${h}"${k === current ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</nav>
  </div></header>`;
}
const footer = () => `<footer class="foot">Made with care for friends and family. No ads, no purchases, no tracking. Fonts: Fredoka, SIL Open Font License. <a class="tip" href="support.html">Support us</a>
  <a class="lock" href="https://private-area.games-scores.workers.dev" title="Sign in" aria-label="Sign in" rel="nofollow">🔒</a></footer>`;

// ---------- downloads (apps): the buttons find the newest files on the app's GitHub Releases ----------
const fmtMB = n => n < 1048576 ? Math.max(1, Math.round(n / 1024)) + ' KB' : (n / 1048576).toFixed(0) + ' MB';
const releases = {};
const releaseOf = repo => releases[repo] || (releases[repo] = fetch(`https://api.github.com/repos/${repo}/releases/latest`).then(r => r.ok ? r.json() : Promise.reject()));
const verOf = a => ((a.downloads || []).find(d => d.fallbackVersion) || {}).fallbackVersion || '';
function dlCard(a, d, di) {
  const [main, ...rest] = d.files, href = f => esc(f.url || f.fallback), id = fi => `${esc(a.id)}|${di}|${fi}`;
  const meta = d.repo ? `Version ${esc(d.fallbackVersion)}${main.note ? ' · ' + esc(main.note) : ''} · ${esc(d.needs)}` : `${esc(d.needs)}.${d.note ? ' ' + esc(d.note) : ''}`;
  return `<div><h3>${esc(d.platform)}</h3>
    <a class="btn${d.platform === 'Android' ? '' : ''}" data-dl="${id(0)}" href="${href(main)}">${esc(main.label)}</a>
    <p data-dl-meta="${esc(a.id)}|${di}">${meta}</p>
    ${rest.length ? `<p class="more">${rest.map((f, i) => `<a data-dl="${id(i + 1)}" href="${href(f)}">${esc(f.label)}</a>`).join('')}</p>` : ''}${d.guide ? `<p class="more"><a href="${esc(d.guide.url)}">${esc(d.guide.label)}</a></p>` : ''}</div>`;
}
// Cubby installs everything that has a version for this computer. The button opens the program's page in Cubby;
// a page can't know whether Cubby is there, so a hint comes up when nothing took the visitor away.
// An iPad says it is a Mac, but it has a touch screen.
const onMac = /Macintosh/.test(navigator.userAgent) && !(navigator.maxTouchPoints > 1);
const onPC = onMac || /Windows NT|Linux/.test(navigator.userAgent) && !/Android|CrOS/.test(navigator.userAgent);
const cubbyLine = a => onPC && a.id !== 'cubby' && (a.downloads || []).some(d => d.platform.startsWith(onMac ? 'Mac' : /Windows/.test(navigator.userAgent) ? 'Windows' : 'Linux'))
  ? `<div class="viacubby"><a class="btn" href="cubby://open/${esc(a.id)}" data-cubby><img src="apps/cubby/icon.png" alt="" width="26" height="26">Open in Cubby</a><p>New here? <a href="app/cubby/">Get Cubby</a>, our free program that installs and updates all our games and apps.</p><p class="nocubby" role="status"></p></div>` : '';
document.addEventListener('click', e => {
  const b = e.target.closest('[data-cubby]'); if (!b) return;
  const p = b.parentNode.querySelector('.nocubby'); p.textContent = '';
  let left = false; const gone = () => { left = true; };
  addEventListener('blur', gone, { once: true });
  setTimeout(() => { removeEventListener('blur', gone); if (!left) p.innerHTML = 'Did nothing open? <a href="app/cubby/">Get Cubby</a> first. If you have it already, open it and update it: this button needs version 0.1.2 or newer.'; }, 2500);
});
function wireDownloads(a) {
  for (const [di, d] of (a.downloads || []).entries()) if (d.repo) {
    releaseOf(d.repo).then(rel => d.files.forEach((f, fi) => {
      const file = f.asset && rel.assets.find(x => new RegExp(f.asset).test(x.name)); if (!file) return;
      const el = document.querySelector(`[data-dl="${a.id}|${di}|${fi}"]`); if (el) el.href = file.browser_download_url;
      const tag = rel.tag_name.replace(/^v/, ''), ver = document.querySelector(`[data-ver="${a.id}"]`);
      if (ver && di === 0 && fi === 0) ver.textContent = 'v' + tag;
      const m = document.querySelector(`[data-dl-meta="${a.id}|${di}"]`);
      if (fi === 0 && m) m.textContent = `Version ${tag} · ${fmtMB(file.size)}${f.note ? ' · ' + f.note : ''} · ${d.needs}`;
    })).catch(() => {});
  }
}

// ---------- lightbox: tap a picture to see it bigger, arrows to move along ----------
const zoom = { list: [], i: 0 };
function zoomInit() {
  if ($('zoom')) return;
  document.body.insertAdjacentHTML('beforeend', `<div id="zoom" hidden role="dialog" aria-modal="true" aria-label="Picture">
    <button class="nav x" data-z="x" aria-label="Close">✕</button>
    <button class="nav" data-z="-1" aria-label="Previous picture">‹</button>
    <figure><img alt=""><figcaption></figcaption></figure>
    <button class="nav" data-z="1" aria-label="Next picture">›</button></div>`);
  const z = $('zoom');
  z.addEventListener('click', e => {
    const b = e.target.closest('[data-z]');
    if (b && b.dataset.z !== 'x') zoomShow(zoom.i + +b.dataset.z);
    else if (b || e.target === z || e.target.tagName === 'IMG') z.hidden = true;
  });
  document.addEventListener('keydown', e => {
    if (z.hidden) return;
    if (e.key === 'Escape') z.hidden = true;
    if (e.key === 'ArrowRight') zoomShow(zoom.i + 1);
    if (e.key === 'ArrowLeft') zoomShow(zoom.i - 1);
  });
}
function zoomOpen(list, i) { zoomInit(); zoom.list = list; zoomShow(i); $('zoom').hidden = false; $('zoom').querySelector('.x').focus(); }
function zoomShow(i) {
  const n = zoom.list.length; zoom.i = (i + n) % n; const s = zoom.list[zoom.i], z = $('zoom');
  z.querySelector('img').src = s.src; z.querySelector('img').alt = s.title || '';
  z.querySelector('figcaption').innerHTML = s.title ? `<b>${esc(s.title)}</b><span>${esc(s.text || '')}</span>` : '';
  for (const b of z.querySelectorAll('.nav:not(.x)')) b.hidden = n < 2;
}

// ---------- scoreboards (from the score service) ----------
function scoreboard(box, gameId) {
  const st = { board: null, span: 'all', data: null };
  box.innerHTML = '<div class="pickb"></div><div class="sbody"><div class="empty">Loading…</div></div>';
  const tabs = box.querySelector('.pickb'), body = box.querySelector('.sbody');
  tabs.onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.b) st.board = b.dataset.b; else st.span = b.dataset.s; draw(); };
  fetch(`${API}/v1/game?game=${encodeURIComponent(gameId)}`).then(r => r.ok ? r.json() : Promise.reject()).then(d => { st.data = d; draw(); })
    .catch(() => { body.innerHTML = '<div class="empty">The scoreboard isn’t reachable right now. Try again in a little while.</div>'; });
  function draw() {
    const list = st.data.boards || []; if (!list.length) { body.innerHTML = '<div class="empty">No scoreboards yet.</div>'; return; }
    if (!list.some(b => b.id === st.board)) st.board = list[0].id;
    const b = list.find(b => b.id === st.board), span = b.weekly ? st.span : 'all';
    tabs.innerHTML = list.map(x => `<button data-b="${esc(x.id)}" class="${x.id === b.id ? 'on' : ''}">${esc(x.title)}</button>`).join('')
      + (b.weekly ? `<span class="gap"></span><button data-s="all" class="${span === 'all' ? 'on' : ''}">All time</button><button data-s="week" class="${span === 'week' ? 'on' : ''}">This week</button>` : '');
    const rows = ((span === 'week' ? b.week : b.all) || {}).rows || [];
    const medal = i => ['🥇', '🥈', '🥉'][i] || i + 1;
    body.innerHTML = rows.length
      ? `<table class="top10">${rows.map((r, i) => `<tr><td>${medal(i)}</td><td>${esc(r.name)}</td><td>${Number(r.score).toLocaleString()} <small>${esc(b.unit)}</small></td></tr>`).join('')}</table>`
      : `<div class="empty">No scores yet${span === 'week' ? ' this week' : ''}. Be the first!</div>`;
  }
}

// ---------- visitor count: each browser counts once a day per page. Only totals are kept, never who. ----------
// The owner opens the site with ?count=off (or ?count=on) to leave a device out (or put it back).
(function countVisit() {
  try {
    const want = new URLSearchParams(location.search).get('count');
    if (want === 'off' || want === 'on') {
      if (want === 'off') localStorage.setItem('nocount', '1'); else localStorage.removeItem('nocount');
      history.replaceState(null, '', location.pathname + location.hash);
      const note = document.createElement('div');
      note.setAttribute('role', 'status'); note.style.cssText = 'position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:99;width:max-content;max-width:90vw;padding:14px 20px;border-radius:14px;background:#111827;color:#fff;box-shadow:0 10px 30px #0008;text-align:center';
      note.textContent = want === 'off' ? 'Visits from this browser are no longer counted.' : 'Visits from this browser are counted again.';
      document.body.append(note); setTimeout(() => note.remove(), 8000);
    }
    if (localStorage.getItem('nocount') || navigator.webdriver || !['games.kb3dprints.com', 'devliquid.github.io'].includes(location.hostname)) return;
    const send = () => {
      const page = window.ITEM ? `${window.ITEM.kind}/${window.ITEM.id}` : /support\.html$/.test(location.pathname) ? 'support' : 'home';
      const day = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York' }).format(new Date());
      let seen = {}; try { seen = JSON.parse(localStorage.getItem('visits')) || {}; } catch (e) {}
      const first = seen.day !== day, pages = first ? [] : seen.pages || [];
      if (pages.includes(page)) return;
      localStorage.setItem('visits', JSON.stringify({ day, pages: [...pages, page] }));
      fetch(API + '/v1/visit', { method: 'POST', body: JSON.stringify({ page, first }), keepalive: true }).catch(() => {});
    };
    if (document.visibilityState === 'visible') send();   // not for pages a browser loads ahead of time
    else document.addEventListener('visibilitychange', send, { once: true });
  } catch (e) {}   // storage turned off: not counted
})();
