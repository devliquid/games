// The front page and the pages of the three sections: their cards, and one search over everything.
'use strict';
const HERE = window.SECTION, KINDS = { game: ['Games', 'games.json', 'games'], app: ['Apps', 'apps.json', 'apps'], claude: ['Created by Claude', 'claude.json', 'claude'] };
$('top').outerHTML = topbar(HERE === 'home' ? '' : KINDS[HERE][2]);
document.body.insertAdjacentHTML('beforeend', footer());

const all = Object.keys(KINDS), box = $('q'); let things = [], cards = {};
Promise.all([getJSON('site/cards.json').catch(() => ({})), ...all.map(k => getJSON(KINDS[k][1]))]).then(([c, ...lists]) => {
  cards = c;
  things = lists.flatMap((l, i) => l.map((x, n) => ({ kind: all[i], x, n, words: (x.name + ' ' + x.tagline + ' ' + (x.description || x.intro || '') + ' ' + (x.downloads || []).map(d => d.platform).join(' ')).toLowerCase() })));
  $('cardfonts').textContent = [...new Set(Object.values(cards).map(c => c.font).filter(Boolean))].join('\n');
  if (HERE === 'home') front(); else $('cards').innerHTML = things.filter(t => t.kind === HERE).map(card).join('');
  box.addEventListener('input', search);
  const q = new URLSearchParams(location.search).get('q'); if (q && !box.value) box.value = q;
  if (box.value) search();
}).catch(() => { $('page').innerHTML = '<p class="empty">Could not load the list. Check your connection and try again.</p>'; });

function card(t) {
  const { x, kind } = t, c = cards[x.id] || {}, style = c.style ? ` style="${esc(c.style)}"` : '';
  if (kind === 'game' || x.type === 'game') return `
    <a class="card game" href="${pageOf(kind, x.id)}"${style}>
      <div class="txt"><img class="ic" src="${esc(x.icon)}" alt=""><h3>${esc(x.name)}</h3><p class="tl">${esc(x.tagline)}</p><span class="go">${x.comingSoon ? 'Coming soon' : x.play ? '▶ Play now' : '⬇ Get it free'}</span></div>
      ${c.shot ? `<div class="pv${c.landscape ? ' land' : ''}"><img src="${esc(c.shot)}" alt="" loading="lazy"></div>` : ''}
    </a>`;
  return `
    <a class="card app" href="${pageOf(kind, x.id)}"${style}>
      ${x.banner ? `<img class="ban" src="${esc(x.banner)}" alt="" loading="lazy">` : ''}
      <div class="txt"><img class="ic" src="${esc(x.icon)}" alt=""><h3>${esc(x.name)}</h3><p class="tl">${esc(x.tagline)}</p>
        <div class="plats">${(x.downloads || []).map(d => `<span>${esc(d.platform)}</span>`).join('')}${x.online ? '<span>Online</span>' : ''}</div>
        <span class="go">${c.demo ? '▶ Try the demo' : 'Take a look'}</span></div>
    </a>`;
}

// ---------- the front page: pictures on the doors, and the two newest of each section ----------
const DOOR = { game: ['word-finder', 'sweet-cascade', 'reef-guard'], app: ['aquarium-life', 'voice-to-voxel', 'mossbar'], claude: ['cursor-wanted', 'chrono-sphere', 'what-the-stranger-said'] };
function front() {
  for (const k of all) {
    const mine = things.filter(t => t.kind === k), pick = DOOR[k].map(id => mine.find(t => t.x.id === id)).filter(Boolean);
    document.querySelector(`[data-count="${k}"]`).textContent = `${mine.length} ${k === 'game' ? 'games' : k === 'app' ? 'apps' : 'things so far'}`;
    document.querySelector(`[data-art="${k}"]`).innerHTML = (pick.length ? pick : mine.slice(0, 3)).map(t => `<img src="${esc(k === 'game' ? (cards[t.x.id] || {}).shot || t.x.icon : t.x.banner || t.x.icon)}" alt="">`).join('');
  }
  const when = t => (t.x.added || (cards[t.x.id] || {}).added || ''), newer = (a, b) => when(b).localeCompare(when(a)) || b.n - a.n;
  const two = all.flatMap(k => things.filter(t => t.kind === k).sort(newer).slice(0, 2)).sort(newer);
  $('newCards').innerHTML = two.map(t => { const c = cards[t.x.id] || {}; return `
    <a class="card mini" href="${pageOf(t.kind, t.x.id)}"${c.style ? ` style="${esc(c.style)}"` : ''}><img class="ic" src="${esc(t.x.icon)}" alt=""><div class="txt"><small>${esc(KINDS[t.kind][0])}</small><h3>${esc(t.x.name)}</h3><p class="tl">${esc(t.x.tagline)}</p></div></a>`; }).join('');
}

// ---------- search: every section at once, this page's own section first. It stays in the address, so Back returns to it ----------
function search() {
  const q = box.value.trim().toLowerCase(), words = q.split(/\s+/), found = $('found'), url = new URL(location.href);
  if (q) url.searchParams.set('q', box.value.trim()); else url.searchParams.delete('q');
  history.replaceState(null, '', url);
  $('page').hidden = !!q; if ($('doors')) $('doors').hidden = !!q; if ($('cubby')) $('cubby').hidden = !!q; found.hidden = !q; if (!q) return;
  const name = t => words.every(w => t.x.name.toLowerCase().includes(w)) ? 0 : 1, order = [...all].sort((a, b) => (b === HERE) - (a === HERE));
  found.innerHTML = order.map(k => {
    const l = things.filter(t => t.kind === k && words.every(w => t.words.includes(w))).sort((a, b) => name(a) - name(b));
    return l.length ? `<div class="shelf"><h2>${KINDS[k][0]}</h2><div class="cards">${l.map(card).join('')}</div></div>` : '';
  }).join('') || '<p class="empty">Nothing matches that. Try another word, or <a href="requests/">ask for it</a>.</p>';
}
