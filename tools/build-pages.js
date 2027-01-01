// Makes each game's and app's own page (game/<id>/, app/<id>/ and claude/<id>/index.html) and site/cards.json
// for the home page, from games.json, apps.json, claude.json and site/data/<id>.json (theme + captioned screenshots).
// Run after adding or changing a game or an app:  node tools/build-pages.js
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const read = f => JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8').replace(/^﻿/, ''));
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const SITE = 'https://games.kb3dprints.com/';

// a page's colours when its data file is missing
const FALLBACK = { mode: 'dark', bg: '#10141a', bg2: '#1b2230', surface: '#171c24', ink: '#eef2f7', mute: '#a3afbc', accent: '#4cc3a3', accent2: '#ffc93c', onAccent: '#08201a' };
const dataOf = id => { try { return read(`site/data/${id}.json`); } catch { return { missing: true, theme: FALLBACK, shots: [] }; } };
const cssFont = f => !f ? 'Fredoka,system-ui,sans-serif' : /[,"]/.test(f) ? f : `"${f}",Fredoka,system-ui,sans-serif`;
function vars(t) {
  t = { ...FALLBACK, ...t };
  return `--bg:${t.bg};--bg2:${t.bg2};--surface:${t.surface};--ink:${t.ink};--mute:${t.mute};--accent:${t.accent};--accent2:${t.accent2};--on:${t.onAccent};--font:${cssFont(t.font)};--r:${t.radius ?? 18}px;color-scheme:${t.mode === 'light' ? 'light' : 'dark'}`;
}
const fontFace = t => t && t.fontFile && t.font && !/[,"]/.test(t.font)
  ? `@font-face{font-family:"${t.font}";src:url("${t.fontFile}");font-display:swap}` : '';

function page(kind, item, data) {
  const t = { ...FALLBACK, ...data.theme };
  const game = kind === 'game' || item.type === 'game';
  const what = kind === 'claude' ? 'Created by Claude' : game ? 'Free game' : 'Free app';
  const desc = game ? item.description : item.intro;
  const img = game ? (data.shots[0] || {}).src || item.icon : item.banner || item.icon;
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<base href="../../">
<title>${esc(item.name)} · ${what}</title>
<meta name="description" content="${esc(item.tagline)}. ${esc(desc)}">
<meta name="theme-color" content="${esc(t.bg)}">
<meta property="og:title" content="${esc(item.name)}">
<meta property="og:description" content="${esc(item.tagline)}">
<meta property="og:image" content="${SITE}${esc(img)}">
<meta property="og:url" content="${SITE}${kind}/${item.id}/">
<link rel="canonical" href="${SITE}${kind}/${item.id}/">
<link rel="icon" href="${esc(item.icon)}">
<link rel="stylesheet" href="site/site.css">
<style>${fontFace(t)}:root{${vars(t)}}</style>
</head>
<body class="${game ? 'game' : 'app'}">
<div id="root"></div>
<noscript>Turn on JavaScript to play ${esc(item.name)} and see its pictures. <a href="index.html">All games and apps</a></noscript>
<script>window.ITEM = { kind: "${kind}", id: "${item.id}" };</script>
<script src="site/common.js"></script>
<script src="site/item.js"></script>
</body>
</html>
`;
}

const games = read('games.json'), apps = read('apps.json'), made = read('claude.json'), KINDS = [['game', games], ['app', apps], ['claude', made]], cards = {}, before = (() => { try { return read('site/cards.json'); } catch { return {}; } })();
let n = 0;
for (const [kind, list] of KINDS) for (const item of list) {
  const data = dataOf(item.id); data.shots = data.shots || [];
  const dir = path.join(ROOT, kind, item.id);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), page(kind, item, data));
  const t = { ...FALLBACK, ...data.theme };
  cards[item.id] = { style: vars(t), font: fontFace(t), shot: ((kind === 'game' || item.type === 'game' ? data.shots[Math.min(2, data.shots.length - 1)] : data.shots.find(s => !s.device || s.device === 'phone')) || data.shots[0] || {}).src || '', landscape: !!data.landscape, demo: data.shots.length > 0 };
  if (!item.added) { cards[item.id].added = (before[item.id] || {}).added || new Date().toLocaleDateString('en-CA'); console.warn(`  ${item.id}: no "added" date yet, using ${cards[item.id].added} for New here`); }
  // an item that was renamed: its old address ("was" in games.json or apps.json) leads to the new page
  for (const old of item.was || []) {
    const at = old.includes('/') ? old : kind + '/' + old;   // a name with a section, such as game/<id>: it moved here from another section
    const od = path.join(ROOT, at);
    fs.mkdirSync(od, { recursive: true });
    fs.writeFileSync(path.join(od, 'index.html'), `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${esc(item.name)}</title>
<meta http-equiv="refresh" content="0; url=../../${kind}/${item.id}/">
<link rel="canonical" href="${SITE}${kind}/${item.id}/">
</head>
<body><a href="../../${kind}/${item.id}/">${esc(item.name)} is here now</a></body>
</html>
`);
  }
  if (data.missing) console.warn(`  ${item.id}: no site/data/${item.id}.json yet, using plain colours`);
  n++;
}
// pages of games or apps that are no longer listed
for (const [kind, list] of KINDS) {
  const moved = KINDS.flatMap(([k, l]) => l.flatMap(x => (x.was || []).map(o => o.includes('/') ? o : k + '/' + o)));
  const dir = path.join(ROOT, kind); if (!fs.existsSync(dir)) continue;
  for (const d of fs.readdirSync(dir)) if (fs.statSync(path.join(dir, d)).isDirectory() && !list.some(x => x.id === d) && !moved.includes(kind + '/' + d)) { fs.rmSync(path.join(dir, d), { recursive: true }); console.log(`  removed ${kind}/${d}/`); }
}
fs.writeFileSync(path.join(ROOT, 'site', 'cards.json'), JSON.stringify(cards, null, 1) + '\n');
// the list of pages for search engines
const pages = ['', 'games/', 'apps/', 'claude/', 'requests/', 'requests/answers/', 'letters/', 'open/a-place-called/', 'open/blockyonder/', 'open/cursor-wanted/', 'open/easy-does-it/', 'open/long-way-to-pluto/', 'open/one-more-thread/', 'open/still-in-your-hands/', 'open/what-the-stranger-said/', ...KINDS.flatMap(([k, l]) => l.map(x => `${k}/${x.id}/`))];
fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + pages.map(p => `<url><loc>${SITE}${p}</loc></url>\n`).join('') + '</urlset>\n');
console.log(`Made ${n} pages, site/cards.json and sitemap.xml`);
