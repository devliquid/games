'use strict';
$('top').outerHTML = topbar('requests');
document.body.insertAdjacentHTML('beforeend', footer());

// ---------- what people asked, with the answers (from the score service) ----------
(() => {
  const STATUS = { new: 'Waiting', planned: 'Planned', building: 'Being made', done: 'Done', no: 'Not planned' };
  const day = t => new Date(t).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' });
  const box = $('asked');
  const card = r => `<article class="rqa" id="r-${esc(r.id)}">
    <header><h2>${esc(r.title)}</h2><span class="st st-${esc(r.status)}">${STATUS[r.status] || ''}</span></header>
    <p class="who">${r.name ? esc(r.name) + ' · ' : ''}${day(r.created)}</p>
    <p class="said">${esc(r.details)}</p>
    ${r.answer ? `<div class="ans"><p class="who">Answer · ${day(r.answered)}</p><p class="said">${esc(r.answer)}</p>${/^[a-z]+\/[a-z0-9\/#-]*$/.test(r.link) ? `<a class="btn small" href="${esc(r.link)}">Open the page</a>` : ''}</div>` : '<p class="wait">No answer yet.</p>'}
    <button class="flag" type="button" data-flag="${esc(r.id)}">Report as inappropriate</button></article>`;
  // a moment of its own, so that somebody who just sent something finds it
  fetch(API + '/v1/requests', { cache: 'no-cache' }).then(r => r.ok ? r.json() : Promise.reject()).then(d => {
    box.innerHTML = d.requests.map(card).join('') || '<p class="empty">Nothing here yet. Be the first!</p>';
    const at = location.hash && document.getElementById(location.hash.slice(1)); if (at) at.scrollIntoView();
  }).catch(() => { box.innerHTML = '<p class="empty">The requests could not be loaded. Please try again in a moment.</p>'; });
  box.addEventListener('click', async e => {
    const b = e.target.closest('[data-flag]'); if (!b) return;
    if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = 'Really report it? Click again'; setTimeout(() => { if (b.isConnected && !b.disabled) { delete b.dataset.sure; b.textContent = 'Report as inappropriate'; } }, 5000); return; }
    b.disabled = true;
    try {
      const r = await fetch(API + '/v1/flag', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: b.dataset.flag }) });
      if (!r.ok && r.status !== 429) throw 0;
      b.textContent = r.ok ? 'Thank you. It will be looked at.' : 'That was a lot for one day. Please tell us tomorrow.';
    } catch { b.disabled = false; delete b.dataset.sure; b.textContent = 'That did not go through. Try again'; }
  });
})();
