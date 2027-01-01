// One game's or app's own page. The page (game/<id>/ or app/<id>/, made by tools/build-pages.js) sets
// window.ITEM = { kind, id } and its colours (kind 'claude': claude/<id>/, from claude.json); this draws everything else from games.json / apps.json
// and site/data/<id>.json (theme, captioned screenshots, demo hotspots).
'use strict';
(async () => {
  const { kind, id } = window.ITEM;
  const root = $('root');
  try {
    const [list, data] = await Promise.all([getJSON({ game: 'games.json', app: 'apps.json', claude: 'claude.json' }[kind]), getJSON(`site/data/${id}.json`).catch(() => ({ shots: [] }))]);
    const item = list.find(x => x.id === id);
    if (!item) throw new Error('not listed');
    data.shots = data.shots || [];
    const isGame = kind === 'game' || item.type === 'game';   // something Claude made looks like a game's page or an app's page
    root.innerHTML = topbar({ game: 'games', app: 'apps', claude: 'claude' }[kind]) + (isGame ? gamePage(item, data, list) : appPage(item, data, list)) + footer();
    (isGame ? wireGame : wireApp)(item, data);
    for (const b of document.querySelectorAll('[data-shot]')) b.addEventListener('click', () => zoomOpen(data.shots, +b.dataset.shot));
  } catch (e) {
    root.innerHTML = topbar() + `<div class="wrap"><section class="block"><h2>Couldn’t load this page</h2><p class="sub">Check your connection and try again, or go back to <a href="index.html">all games and apps</a>.</p></section></div>` + footer();
  }
})();

const gallery = (data, land) => data.shots.length ? `<div class="gallery${land ? ' land' : ''}">${data.shots.map((s, i) => `<figure>
  <button data-shot="${i}" aria-label="Bigger picture: ${esc(s.title)}"><img src="${esc(s.src)}" alt="${esc(s.title)}" loading="lazy" onload="const r=this.naturalWidth/this.naturalHeight;this.closest('figure').classList.add(r>1.2?'wide':r<.8?'tall':'square')"></button>
  <figcaption><b>${esc(s.title)}</b><span>${esc(s.text)}</span></figcaption></figure>`).join('')}</div>` : '';
// "models" in site/data/<id>.json: a row of big pictures to swipe or step through
const modelRow = list => `<section class="block" id="models"><div class="sechead"><div><h2>Models</h2><p>Swipe or use the arrows to look through them. Tap one to see it bigger.</p></div>
    <div class="rownav"><span class="step" id="modelStep">1 of ${list.length}</span><button class="btn ghost" id="modelPrev" aria-label="Previous model">‹</button><button class="btn ghost" id="modelNext" aria-label="Next model">›</button></div></div>
  <div class="modelrow" id="modelRow" tabindex="0" role="group" aria-label="Models">${list.map((s, i) => `<figure>
  <button data-model="${i}" aria-label="Bigger picture: ${esc(s.title)}"><img src="${esc(s.src)}" alt="${esc(s.title)}"${i > 1 ? ' loading="lazy"' : ''}></button>
  <figcaption><b>${esc(s.title)}</b><span>${esc(s.text)}</span></figcaption></figure>`).join('')}</div></section>`;
function wireModels(list) {
  const row = $('modelRow'), figs = [...row.children];
  const left = f => Math.min(f.offsetLeft - figs[0].offsetLeft, row.scrollWidth - row.clientWidth);
  let at = 0;
  const show = () => { $('modelStep').textContent = `${at + 1} of ${list.length}`; $('modelPrev').disabled = at === 0; $('modelNext').disabled = at === list.length - 1; };
  const go = n => { at = Math.max(0, Math.min(list.length - 1, n)); row.scrollTo({ left: left(figs[at]), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); show(); };
  // which one is in front after a swipe
  let t; row.addEventListener('scroll', () => { clearTimeout(t); t = setTimeout(() => {
    if (Math.abs(left(figs[at]) - row.scrollLeft) < 4) return;
    at = figs.reduce((b, f, i) => Math.abs(left(f) - row.scrollLeft) < Math.abs(left(figs[b]) - row.scrollLeft) ? i : b, 0); show(); }, 120); });
  $('modelPrev').addEventListener('click', () => go(at - 1)); $('modelNext').addEventListener('click', () => go(at + 1));
  row.addEventListener('keydown', e => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) { e.preventDefault(); go(at + d); } });
  for (const b of row.querySelectorAll('[data-model]')) b.addEventListener('click', () => zoomOpen(list, +b.dataset.model));
  show();
}
const more = (list, kind, id) => window.ITEM.kind !== 'claude' ? `<section class="block"><h2>More free ${kind}s</h2>${others(list, kind, id)}</section>`
  : list.length > 1 ? `<section class="block"><h2>More created by Claude</h2>${others(list, 'claude', id)}</section>` : '';
const others = (list, kind, id) => `<div class="others">${list.filter(x => x.id !== id).map(x =>
  `<a href="${pageOf(kind, x.id)}" title="${esc(x.tagline)}"><img src="${esc(x.icon)}" alt="" loading="lazy">${esc(x.name)}</a>`).join('')}</div>`;

// "video" in site/data/<id>.json: a silent gameplay film that plays while it is on screen
// a tall film of a wide game gets the "Watch it played" part, not the big place on top
const tall = data => !!data.video && !!data.landscape && data.video.h > data.video.w;
const clip = (g, data) => `<video class="clip${data.landscape && !tall(data) ? ' land' : ''}" id="clip" src="${esc(data.video.src)}" poster="${esc(data.video.poster)}" width="${data.video.w}" height="${data.video.h}" controls muted loop playsinline preload="none" aria-label="${window.ITEM.kind === 'app' ? 'Video' : 'Gameplay video'} of ${esc(g.name)}"></video>`;
function wireClip() {
  const v = $('clip');
  if (!v || !window.IntersectionObserver || matchMedia('(prefers-reduced-motion: reduce)').matches || (navigator.connection || {}).saveData) return;   // these press play themselves
  let seen = false, byUs = false, stopped = false;
  v.muted = true;
  v.addEventListener('pause', () => { if (!byUs && seen) stopped = true; byUs = false; });   // the visitor paused it: leave it paused
  v.addEventListener('play', () => { stopped = false; });
  new IntersectionObserver(es => {
    seen = es[es.length - 1].intersectionRatio >= .5;
    if (seen) { if (!stopped && v.paused) v.play().catch(() => {}); }
    else if (!v.paused && document.fullscreenElement !== v) { byUs = true; v.pause(); }
  }, { threshold: [0, .5] }).observe(v);
}

// ===================================================================== games
function gamePage(g, data, games) {
  // A computer game (downloads instead of an APK and a phone to play in), maybe without a scoreboard.
  const scores = g.scores !== false, pc = !g.apk && (g.downloads || []).length > 0, big = (data.shots[1] || data.shots[0] || {}).src;
  const note = data.note ? `<section class="block" id="note"><h2>${esc(data.note.title)}</h2>${data.note.text.map(t => `<p style="max-width:68ch;line-height:1.65">${esc(t)}</p>`).join('')}<p><b>${esc(data.note.by)}</b></p></section>` : '';   // a game that is still to come says it first, the others at the end
  return `<main class="wrap">
  <div class="hero${data.landscape ? ' app' : ''}">
    <div>
      <div class="idrow"><img src="${esc(g.icon)}" alt=""><div><h1>${esc(g.name)}</h1><p class="tag">${esc(g.tagline)}</p></div></div>
      <p class="lead">${esc(g.description)}</p>
      <div class="actions">
        ${g.apk ? `<a class="btn" href="${esc(g.apk)}">⬇ Download for Android</a>` : ''}
        ${pc ? `<a class="btn" href="javascript:void 0" data-go="get">⬇ Get it for ${esc(g.downloads.map(d => d.platform).join(' and '))}</a>` : ''}
        ${g.play ? `<a class="btn ghost" href="${esc(g.play)}">Play full screen</a>` : ''}
        ${pc && data.shots.length ? '<a class="btn ghost" href="javascript:void 0" data-go="shots">See it in action</a>' : ''}
        ${scores ? '<a class="btn ghost" href="javascript:void 0" data-go="scores">🏆 Scoreboard</a>' : ''}
      </div>
      ${g.comingSoon ? '<div class="meta"><b>Coming soon</b> · Free, no ads</div>' : `<div class="meta">Version ${esc(g.version)}${g.apkSize ? ' · ' + esc(g.apkSize) : ''}${g.android ? ' · Android ' + esc(g.android) + ' or newer' : ''}${pc ? ' · ' + esc(g.downloads.length > 1 ? 'for ' + g.downloads.map(d => d.platform).join(' and ') : g.downloads[0].needs) : ''} · Free, no ads</div>`}
      ${g.qr && g.apk ? `<div class="qr"><img src="${esc(g.qr)}" alt="QR code to download ${esc(g.name)} for Android">
        <p><b>On a computer?</b><br>Scan this with your Android phone’s camera to put the game straight on the phone.</p></div>` : ''}
      ${g.comingSoon ? '' : `<div class="chips">${pc ? g.downloads.map(d => `<span>${esc(d.platform)}</span>`).join('') : ''}<span>No ads</span><span>No purchases</span>${scores ? '<span>Online scoreboard</span>' : ''}<span>Works offline</span><span>Updates itself</span></div>`}
    </div>
    ${!g.play && data.video && !tall(data) ? `<div class="stage">${clip(g, data)}</div>` : !g.play && big ? `<div class="stage"><button class="shotbig" data-shot="${Math.max(0, data.shots.findIndex(s => s.src === big))}" aria-label="Bigger picture" style="padding:0;border:0;background:none;cursor:zoom-in;width:100%"><img src="${esc(big)}" alt="${esc(g.name)}" style="display:block;width:100%;border-radius:calc(var(--r) * 1.2);border:1px solid var(--line);box-shadow:0 20px 50px #0006"></button></div>` : ''}
    ${g.play ? `<div class="stage" id="stage">
      <div class="phone-box" id="phoneBox"></div>
      <div class="ph-ctrl">
        <button class="btn ghost small" id="phRestart" disabled>↻ Restart</button>
        <button class="btn ghost small" id="phFull" disabled>⛶ Full screen</button>
        ${data.landscape ? '' : '<button class="btn ghost small" id="phRotate" title="Turn the phone">⟲ Turn</button>'}
      </div>
      <p class="meta" style="margin:0;text-align:center">${data.landscape ? 'This one plays sideways. ' : ''}Plays right here, just like on a phone.</p>
    </div>` : ''}
  </div>

  ${(g.play || tall(data)) && data.video ? `<section class="block watch${data.landscape && !tall(data) ? ' land' : ''}" id="video"><div><h2>Watch it played</h2><p class="sub">Real gameplay, recorded straight from the game.${tall(data) ? ' It has a voice: turn the sound on.' : ''}</p></div>${clip(g, data)}</section>` : ''}

  ${g.comingSoon ? note : ''}

  ${data.shots.length ? `<section class="block" id="shots"><h2>${g.comingSoon ? 'How it looked so far' : 'See it in action'}</h2><p class="sub">${g.comingSoon ? 'Pictures from the first version. The library will look different.' : `What every part of ${esc(g.name)} does. Tap a picture to see it bigger.`}</p>${gallery(data, data.landscape)}</section>` : ''}

  ${pc ? `<section class="block" id="get"><h2>Get ${esc(g.name)}</h2><p class="sub">Free, with no ads and nothing to buy. It keeps itself up to date.</p>
    <div class="dl">${g.downloads.map((d, di) => dlCard(g, d, di)).join('')}</div>
    ${cubbyLine(g)}
    ${helpBoxes(g)}</section>` : ''}

  ${scores ? `<section class="block" id="scores"><h2>🏆 Scoreboard</h2>
    <p class="sub">The first time you play, the game asks for a nickname and a 4-digit PIN. Use the same name and PIN in every game to keep your scores together.</p>
    <div id="board"></div></section>` : ''}

  ${g.apk ? `<section class="block"><h2>Installing on Android</h2>
    <ol>
      <li>Tap <b>Download for Android</b> on your phone or tablet (or scan the QR code from a computer).</li>
      <li>If your browser warns that the file might be harmful, tap <b>Download anyway</b>. Browsers say this about every app that doesn’t come from the Play Store.</li>
      <li>Open the downloaded file. The first time, Android asks to allow your browser to <b>install unknown apps</b>: turn it on, go back, and tap <b>Install</b>.</li>
      <li>If Play Protect asks to scan the app, let it. Then tap <b>Open</b> and have fun!</li>
    </ol>
    <p class="fine">Games update themselves: small changes arrive in the background, and when a new version of the app is out, the game shows an <b>Update</b> button. Install it over the old one; your progress stays.</p></section>` : ''}

  ${g.comingSoon ? '' : note}

  ${more(games, 'game', g.id)}
  </main>`;
}

function wireGame(g, data) {
  wireClip();
  if (g.scores !== false) scoreboard($('board'), g.id);
  for (const b of document.querySelectorAll('[data-go]')) b.addEventListener('click', () => $(b.dataset.go).scrollIntoView());
  if (g.downloads) wireDownloads(g);
  if (!g.play) return;
  const box = $('phoneBox');
  let land = !!data.landscape, frame = null;
  const first = (data.shots[0] || {}).src;
  function build() {
    const W = land ? 844 : 390, H = land ? 390 : 844;   // the screen the game sees, in CSS pixels
    box.innerHTML = `<div class="phone${land ? ' land' : ''}" id="phone"><div class="ph-screen" style="width:${W}px;height:${H}px">
      ${land ? '<span class="ph-cam"></span>' : `<div class="ph-status"><span class="ph-time"></span><span class="ph-cam"></span><span>${ICONS}</span></div>`}
      <div class="ph-view" id="phView">
        <button class="ph-start" id="phStart" style="--shot:${first ? `url('${esc(new URL(first, ROOT).href)}')` : 'none'}">
          <img src="${esc(g.icon)}" alt=""><b>${esc(g.name)}</b><span class="play">▶ Tap to play</span><small>Mouse, touch and keyboard all work</small></button>
      </div>
      ${land ? '' : '<div class="ph-nav"><span></span></div>'}</div></div>`;
    $('phStart').onclick = start;
    frame = null; $('phRestart').disabled = $('phFull').disabled = true;
    clock(); fit();
  }
  function start() {
    const view = $('phView');
    view.innerHTML = `<iframe src="${esc(g.play)}index.html" title="${esc(g.name)}, playable" allow="autoplay; fullscreen; gamepad" allowfullscreen></iframe>`;
    frame = view.querySelector('iframe');
    frame.addEventListener('load', () => {
      try {   // the game's "Play a different game" button: come back here instead of opening the site inside the phone
        const w = frame.contentWindow; if (w.HUB) w.HUB.home = () => { location.href = ROOT + 'games/'; };
      } catch (e) {}
      frame.focus();
    });
    $('phRestart').disabled = $('phFull').disabled = false;
  }
  function fit() {
    const ph = $('phone'); if (!ph) return;
    const ow = ph.offsetWidth, oh = ph.offsetHeight;
    const availW = Math.min(box.parentElement.clientWidth || ow, window.innerWidth - 32);
    const availH = Math.max(420, window.innerHeight - 170);
    const k = Math.min(1, availW / (ow + 12), availH / oh);
    ph.style.transform = `scale(${k})`;
    box.style.width = ow * k + 'px'; box.style.height = oh * k + 'px';
  }
  function clock() { const t = document.querySelector('.ph-time'); if (t) t.textContent = new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }).replace(/\s?[AP]M/i, ''); }
  setInterval(clock, 15000);
  window.addEventListener('resize', fit);
  $('phRestart').onclick = () => { if (frame) { frame.src = frame.src; } };
  $('phFull').onclick = () => { if (frame && frame.requestFullscreen) frame.requestFullscreen().catch(() => {}); };
  if ($('phRotate')) $('phRotate').onclick = () => { const playing = !!frame; land = !land; build(); if (playing) start(); };
  build();
}
const ICONS = '<svg viewBox="0 0 18 12" aria-hidden="true"><path d="M1 11h2V8H1zm4 0h2V6H5zm4 0h2V3.5H9zm4 0h2V1h-2z"/></svg>'
  + '<svg viewBox="0 0 16 12" aria-hidden="true"><path d="M8 11.5 0.8 4.3a10.2 10.2 0 0 1 14.4 0z"/></svg>'
  + '<svg viewBox="0 0 24 12" aria-hidden="true"><rect x="0.5" y="0.5" width="20" height="11" rx="2.5" fill="none" stroke="#fff"/><rect x="2" y="2" width="14" height="8" rx="1.3"/><rect x="21.5" y="4" width="2" height="4" rx="1"/></svg>';

// ===================================================================== apps
const HELP = [
  { plat: 'Windows', title: 'Help installing on Windows', html: `<ol>
    <li>Click <b>Download for Windows</b> and open the file when it has downloaded. If it’s a <b>.zip</b>, open it, click <b>Extract all</b>, then open the app inside.</li>
    <li>If Windows says <b>Windows protected your PC</b>, click <b>More info</b>, then <b>Run anyway</b>. Windows says this about apps from small makers that haven’t bought a code-signing certificate.</li>
    <li>Follow the installer, or for a .zip, run the program inside the folder you extracted. It keeps itself up to date after that.</li></ol>` },
  { plat: 'Mac', title: 'Help installing on a Mac', html: `<ol>
    <li>If there is more than one file for the Mac: open the <b>Apple menu &gt; About This Mac</b>. If it says <b>Intel</b>, take the Intel one. If it says <b>M1</b> or newer, take the one for Apple chips.</li>
    <li>Open the downloaded file and drag the app into <b>Applications</b>.</li>
    <li>Open it from there. The Mac says it can’t check the app, because it isn’t signed with a paid Apple account. Close that message.</li>
    <li>Open <b>System Settings &gt; Privacy &amp; Security</b>, scroll down and click <b>Open Anyway</b>. On older Macs it is <b>System Preferences &gt; Security &amp; Privacy &gt; General</b>. You only do this once.</li></ol>` },
  { plat: 'Linux', title: 'Help installing on Linux', linux: true },
  { plat: 'Android', title: 'Help installing on Android', html: `<ol>
    <li>Tap the Android download button on your phone or tablet.</li>
    <li>If your browser warns that the file might be harmful, tap <b>Download anyway</b>. Browsers say this about every app that doesn’t come from the Play Store.</li>
    <li>Open the downloaded file. The first time, Android asks to allow your browser to <b>install unknown apps</b>: turn it on, go back, and tap <b>Install</b>.</li></ol>` },
  { app: 'kvmglide', title: 'KVMGlide on a Mac: let it use the mouse and keyboard', html: `<ol>
    <li>A Mac lets no app move the pointer or type until you say so. The first time KVMGlide opens, the Mac asks about <b>Accessibility</b>: click <b>Open System Settings</b> and switch on <b>KVMGlide</b> in the list.</li>
    <li>If you closed that message, open <b>System Settings &gt; Privacy &amp; Security &gt; Accessibility</b>. On older Macs it is <b>System Preferences &gt; Security &amp; Privacy &gt; Privacy &gt; Accessibility</b>.</li>
    <li>You do this once. KVMGlide starts working as soon as it is switched on.</li></ol>` },
  { app: 'aquarium-life', title: 'Help installing on a Roku', html: `<ol>
    <li>On the Roku remote, press <b>Home</b> 3 times, <b>Up</b> 2 times, then <b>Right, Left, Right, Left, Right</b>.</li>
    <li>Turn on the developer mode, choose a password, and write down the address it shows. The Roku restarts.</li>
    <li>On a computer in the same home network, open that address in a browser. The user name is <code>rokudev</code>, with the password you chose.</li>
    <li>Choose the <b>AquariumLife-Roku.zip</b> file you downloaded (don’t unzip it) and press <b>Install</b>.</li>
    <li>On the Roku, open <b>Settings &gt; Theme &gt; Screensavers</b> (on some models <b>Settings &gt; Screensaver</b>) and pick Aquarium Life.</li></ol>
    <p>A Roku holds only one app installed this way at a time, so this replaces any other. To get a newer version, install the new file the same way.</p>` },
  { app: 'breaker-40-cb', title: 'Running your own base station', html: `<p>You don’t need one: the radio connects to the free hosted base station by itself. Run your own if you want a private set of channels for your family or friends.</p><ol>
    <li><b>Windows:</b> open <b>Breaker40-BaseStation.exe</b> (click <b>More info</b>, then <b>Run anyway</b> if Windows warns you). It shows the addresses to use and who’s on. If Windows Firewall asks, click <b>Allow</b>.</li>
    <li><b>Linux:</b> run <code>chmod +x Breaker40-BaseStation-linux-*</code>, then start it with <code>./Breaker40-BaseStation-linux-x64</code> (or the arm64 one on a Raspberry Pi).</li>
    <li>On each radio, open <b>SETUP</b>, type the base station computer’s address (such as <code>192.168.1.20</code>) under <b>Base station address</b> and click <b>Connect</b>.</li>
    <li>To reach it from outside your home, forward TCP port <b>7140</b> on your router to that computer.</li></ol>` },
  { app: 'shamanic-dawn', title: 'Setting up your own server', html: `<p>A server lets up to 16 people share one world. Download the <b>Server</b> for your system above, unzip it, open it and press <b>START</b>. The guide shows every step with pictures, and how to let friends join from outside your home.</p>
    <p><a class="btn small" href="game/shamanic-dawn/server/">Open the server guide</a></p>` },
];
function helpBoxes(a) {
  const plats = (a.downloads || []).map(d => d.platform), files = (a.downloads || []).flatMap(d => d.files || []);
  const has = re => files.some(f => re.test((f.asset || '') + ' ' + (f.fallback || '') + ' ' + (f.url || '')));
  return HELP.filter(h => h.app ? h.app === a.id : plats.some(p => p.startsWith(h.plat))).map(h => {
    let html = h.html;
    if (h.plat === 'Android' && has(/play\.google\.com\/store/)) html = `<ol>
    <li>Tap <b>Get it on Google Play</b> on your phone or tablet, then tap <b>Install</b>.</li>
    <li>Google Play keeps it up to date after that.</li></ol>`;
    if (h.linux) {
      const li = [];
      if (has(/AppImage/)) li.push('<li><b>AppImage</b> (any distro): make it runnable with <code>chmod +x</code> and the file’s name, or tick <b>Allow executing file as program</b> in the file’s Properties, then double-click it.</li>',
        '<li>If it says FUSE is missing, install it with <code>sudo apt install libfuse2t64</code> (<code>libfuse2</code> on Ubuntu 22.04 and older).</li>');
      if (has(/\.deb/)) li.push('<li><b>.deb</b> (Ubuntu, Mint, Debian): run <code>sudo apt install ./</code> followed by the file’s name. The app then shows up in the app menu.</li>');
      if (!li.length) li.push('<li>Download the file for Linux, make it runnable with <code>chmod +x</code> and the file’s name, then start it.</li>');
      html = `<ol>${li.join('')}</ol>`;
    }
    return `<details class="fold"><summary>${esc(h.title)}</summary>${html}</details>`;
  }).join('');
}
const changesHtml = list => `<summary>What’s new in each version</summary>${list.map(v => `<div class="v"><h4>Version ${esc(v.version)}${v.date ? `<small>${esc(new Date(v.date + 'T12:00:00').toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }))}</small>` : ''}</h4>${(v.groups || []).map(g => `<h5>${esc(g.title)}</h5><ul>${g.items.map(i => `<li>${esc(i)}</li>`).join('')}</ul>`).join('')}</div>`).join('')}`;

function appPage(a, data, apps) {
  const shots = data.shots;
  return `<main class="wrap">
  <div class="hero app">
    <div>
      ${a.banner ? `<img src="${esc(a.banner)}" alt="" style="display:block;width:100%;aspect-ratio:1024/380;object-fit:cover;border-radius:calc(var(--r) * 1.2);border:1px solid var(--line);margin-bottom:26px;box-shadow:0 20px 50px #0006">` : ''}
      <div class="idrow"><img src="${esc(a.icon)}" alt=""><div><h1>${esc(a.name)}${verOf(a) ? `<span class="ver" data-ver="${esc(a.id)}">v${esc(verOf(a))}</span>` : ''}</h1><p class="tag">${esc(a.tagline)}</p>
        <div class="chips">${(a.downloads || []).map(d => `<span>${esc(d.platform)}</span>`).join('')}${a.online ? '<span>Online</span>' : ''}<span>No ads</span><span>${a.account ? 'Free account' : 'No account'}</span></div></div></div>
      <p class="lead">${esc(a.intro)}</p>
      <div class="actions">${a.web ? `<a class="btn" href="${esc(a.web)}" target="_blank" rel="noopener">▶ Open ${esc(a.name)}</a>` : ''}${a.online ? `<a class="btn" href="${esc(a.online.url)}" target="_blank" rel="noopener">🌐 Use it online</a>` : ''}${shots.length ? `<a class="btn${a.web || a.online ? ' ghost' : ''}" href="javascript:void 0" data-go="demo">${a.web ? 'Look around first' : '▶ Try the demo'}</a>` : ''}${a.web ? '' : '<a class="btn ghost" href="javascript:void 0" data-go="get">⬇ Get it free</a>'}</div>
    </div>
  </div>

  ${(data.models || []).length ? modelRow(data.models) : ''}

  ${data.video ? `<section class="block watch" id="video"><div><h2>Watch it</h2><p class="sub">Filmed from the real app. It starts without sound: press the speaker to hear it.</p></div>${clip(a, data)}</section>` : ''}

  ${shots.length ? `<section class="block" id="demo"><div class="sechead"><div><h2>Try the demo</h2>
    <p>Click around ${esc(a.name)} right here. The glowing spots work like the real buttons; Next and Back walk you through everything.</p></div></div>
    <div class="demo" id="demoBox"></div><div class="thumbs" id="thumbs"></div></section>` : ''}

  <section class="block"><h2>What it does</h2><p class="sub">${esc(a.tagline)}.</p>
    <div class="feat">${(a.sections || []).map(x => `<div><h3>${esc(x.title)}</h3><ul>${x.items.map(i => `<li>${esc(i)}</li>`).join('')}</ul></div>`).join('')}</div>
    ${a.compat ? `<div class="compat" style="margin-top:22px"><h3>${esc(a.compat.title)}</h3>${a.compat.intro ? `<p class="sub">${esc(a.compat.intro)}</p>` : ''}<table>${a.compat.rows.map(r => `<tr><th>${esc(r.brand)}</th><td><b>${esc(r.works)}</b><span>${esc(r.how || '')}</span></td></tr>`).join('')}</table></div>` : ''}
  </section>

  ${shots.length ? `<section class="block"><h2>Pictures</h2><p class="sub">Every screen, with what it’s for. Tap one to see it bigger.</p>${gallery(data, data.device === 'desktop')}</section>` : ''}

  <section class="block" id="get"><h2>${a.web ? 'Open' : 'Get'} ${esc(a.name)}</h2><p class="sub">${a.web ? 'Free, with no ads and no account. Nothing to install: it runs in your browser.' : 'Free, with no ads and no account. It keeps itself up to date.'}</p>
    <div class="dl">${(a.downloads || []).map((d, di) => dlCard(a, d, di)).join('')}${a.soon ? `<div><h3>${esc(a.soon.platform)}</h3><p>${esc(a.soon.note)}</p></div>` : ''}${a.online ? `<div><h3>Online</h3><a class="btn" href="${esc(a.online.url)}" target="_blank" rel="noopener">🌐 Open it online</a><p>${esc(a.online.note)}</p></div>` : ''}</div>
    ${cubbyLine(a)}
    ${helpBoxes(a)}
    ${a.changes ? '<details class="fold" id="changes" hidden></details>' : ''}
    ${(a.footer || []).map(f => `<p class="fine">${esc(f)}</p>`).join('')}
    <div class="links">${a.more ? `<a href="${esc(a.more.url)}">${esc(a.more.label)}</a>` : ''}${a.manual ? `<a href="${esc(a.manual)}">User manual</a>` : ''}${a.privacy ? `<a href="${esc(a.privacy)}">Privacy</a>` : ''}</div>
  </section>

  ${more(apps, 'app', a.id)}
  </main>`;
}

function wireApp(a, data) {
  wireClip();
  wireDownloads(a);
  for (const b of document.querySelectorAll('[data-go]')) b.addEventListener('click', () => $(b.dataset.go).scrollIntoView());
  if (a.changes) (Array.isArray(a.changes) ? Promise.resolve(a.changes) : getJSON(a.changes)).then(list => {
    list = list.filter(v => v.date); if (!list.length) return;
    $('changes').innerHTML = changesHtml(list); $('changes').hidden = false;
  }).catch(() => {});
  if ((data.models || []).length) wireModels(data.models);
  if (data.shots.length) demo(a, data);
}

// The demo: the app's screens in a phone or a window; glowing spots on the real buttons lead to the screen they open.
function demo(a, data) {
  const shots = data.shots, box = $('demoBox'), thumbs = $('thumbs');
  const devOf = s => s.device || data.device || 'phone';
  let i = 0, timer = null, showHot = true, curDev = null;
  for (const s of shots) { const im = new Image(); im.src = s.src; }   // ready before they're clicked
  thumbs.innerHTML = shots.map((s, n) => `<button data-n="${n}" aria-label="${esc(s.title)}"><img src="${esc(s.src)}" alt="" loading="lazy"></button>`).join('');
  thumbs.onclick = e => { const b = e.target.closest('button'); if (b) { stop(); go(+b.dataset.n); } };
  function frame(dev) {
    box.classList.toggle('desk', dev === 'desktop');
    box.innerHTML = (dev === 'desktop'
      ? `<div class="dev window"><div class="win-bar"><img src="${esc(a.icon)}" alt="">${esc(a.name)}<span class="sp"></span><i>–</i><i>▢</i><i>✕</i></div><div class="shot"><img alt=""></div></div>`
      : `<div class="dev ${dev === 'bare' ? 'bare' : 'phonedev'}"><div class="shot"><img alt=""></div></div>`)
      + `<div class="cap" aria-live="polite"><div class="step"></div><h3></h3><p></p>
        <div class="row"><button class="btn ghost small" data-d="-1">← Back</button><button class="btn small" data-d="1">Next →</button><span class="sp"></span><button class="btn ghost small" data-d="tour">▶ Tour</button></div>
        <label><input type="checkbox"${showHot ? ' checked' : ''}> Show where to click</label>
        <div class="hint">Tip: the arrow keys move along too.</div></div>`;
    box.querySelector('.row').onclick = e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.d === 'tour') { timer ? stop() : startTour(); return; }
      stop(); go(i + +b.dataset.d);
    };
    box.querySelector('input').onchange = e => { showHot = e.target.checked; box.querySelector('.shot').classList.toggle('showhot', showHot); };
    curDev = dev;
  }
  function go(n) {
    i = (n + shots.length) % shots.length;
    const s = shots[i], dev = devOf(s);
    if (dev !== curDev) frame(dev);
    const shot = box.querySelector('.shot'), img = shot.querySelector('img');
    img.classList.add('fade');
    const done = () => { img.classList.remove('fade'); };
    img.onload = done; img.src = s.src; img.alt = s.title; if (img.complete) setTimeout(done, 30);
    shot.classList.toggle('showhot', showHot);
    for (const h of shot.querySelectorAll('.hot')) h.remove();
    for (const h of s.hotspots || []) {
      if (!(h.to >= 0 && h.to < shots.length)) continue;
      const b = document.createElement('button');
      b.className = 'hot'; b.style.cssText = `left:${h.x}%;top:${h.y}%;width:${h.w}%;height:${h.h}%`;
      b.setAttribute('aria-label', `${h.label || 'Open'}: go to ${shots[h.to].title}`);
      b.innerHTML = `<span class="tip">${esc(h.label || shots[h.to].title)}</span>`;
      b.onclick = () => { stop(); go(h.to); };
      shot.appendChild(b);
    }
    box.querySelector('.step').textContent = `Screen ${i + 1} of ${shots.length}`;
    box.querySelector('h3').textContent = s.title;
    box.querySelector('.cap p').textContent = s.text;
    for (const t of thumbs.children) t.setAttribute('aria-current', +t.dataset.n === i);
    const cur = thumbs.children[i]; if (cur) thumbs.scrollTo({ left: cur.offsetLeft - thumbs.clientWidth / 2 + cur.offsetWidth / 2, behavior: 'smooth' });
  }
  function startTour() { timer = setInterval(() => go(i + 1), 4500); tourBtn().textContent = '❚❚ Stop'; }
  function stop() { if (timer) { clearInterval(timer); timer = null; } const b = tourBtn(); if (b) b.textContent = '▶ Tour'; }
  const tourBtn = () => box.querySelector('[data-d="tour"]');
  document.addEventListener('keydown', e => {
    if (/INPUT|TEXTAREA|SELECT/.test(e.target.tagName) || ($('zoom') && !$('zoom').hidden)) return;
    const r = box.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return;   // only while the demo is on screen
    if (e.key === 'ArrowRight') { stop(); go(i + 1); } else if (e.key === 'ArrowLeft') { stop(); go(i - 1); }
  });
  go(0);
}
