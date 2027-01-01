'use strict';
$('top').outerHTML = topbar('requests');
document.body.insertAdjacentHTML('beforeend', footer());

// ---------- requests (sent to the score service, shown on requests/answers/) ----------
(() => {
  const form = $('req-form'), msg = $('req-msg'), opened = Date.now();
  const title = $('req-title'), details = $('req-details');
  details.addEventListener('input', () => { $('req-count').textContent = details.value.length + ' / 2000'; });

  // pictures: made smaller here and saved anew as JPEG, which also leaves out hidden data such as where a photo was taken
  const MAX = 4, pics = []; let working = Promise.resolve();
  const picMsg = t => { $('req-picmsg').textContent = t; };
  function drawPics() {
    $('req-thumbs').replaceChildren(...pics.map((p, i) => {
      const d = document.createElement('div'), im = new Image(), x = document.createElement('button');
      im.src = p.url; im.alt = 'Picture ' + (i + 1);
      x.type = 'button'; x.textContent = '×'; x.setAttribute('aria-label', 'Remove picture ' + (i + 1));
      x.onclick = () => { URL.revokeObjectURL(p.url); pics.splice(pics.indexOf(p), 1); picMsg(''); drawPics(); $('req-add').focus(); };
      d.append(im, x); return d;
    }));
    $('req-add').disabled = pics.length >= MAX;
  }
  async function shrink(file) {
    const url = URL.createObjectURL(file), im = new Image();
    try {
      im.src = url; await im.decode();
      const w = im.naturalWidth || 1000, h = im.naturalHeight || 1000, c = document.createElement('canvas');
      for (const [side, q] of [[2000, .85], [1600, .75], [1100, .65]]) {
        const k = Math.min(1, side / Math.max(w, h));
        c.width = Math.max(1, Math.round(w * k)); c.height = Math.max(1, Math.round(h * k));
        const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(im, 0, 0, c.width, c.height);
        const b = await new Promise(r => c.toBlob(r, 'image/jpeg', q));
        if (b && b.size <= 1900000) return b;
      }
      throw new Error('size');
    } finally { URL.revokeObjectURL(url); }
  }
  function addPics(files) {
    files = [...files]; picMsg('');
    working = working.then(async () => {
      for (const f of files) {
        if (pics.length >= MAX) { picMsg('Up to 4 pictures fit with one idea.'); break; }
        try { const blob = await shrink(f); pics.push({ blob, url: URL.createObjectURL(blob) }); drawPics(); }
        catch (e) { picMsg(`Could not open "${f.name}" as a picture. A JPG, PNG or WebP file works best.`); }
      }
    });
  }
  $('req-add').onclick = () => $('req-files').click();
  $('req-files').onchange = e => { addPics(e.target.files); e.target.value = ''; };
  document.addEventListener('paste', e => {
    const files = [...(e.clipboardData ? e.clipboardData.files : [])].filter(f => f.type.startsWith('image/'));
    if (!files.length || form.hidden) return;
    // copied text can bring a picture of itself along; in a text box the text is what's wanted
    if (e.target.closest && e.target.closest('input,textarea') && e.clipboardData.types.includes('text/plain')) return;
    e.preventDefault(); addPics(files);
  });
  const hasFiles = e => e.dataTransfer && [...e.dataTransfer.types].includes('Files');
  form.addEventListener('dragover', e => { if (hasFiles(e)) { e.preventDefault(); $('req-pics').classList.add('over'); } });
  form.addEventListener('dragleave', e => { if (!form.contains(e.relatedTarget)) $('req-pics').classList.remove('over'); });
  form.addEventListener('drop', e => { if (hasFiles(e)) { e.preventDefault(); $('req-pics').classList.remove('over'); addPics(e.dataTransfer.files); } });

  const ERR = { 'picture-size': 'Those pictures are too big. Please take one out and try again.', 'picture-type': 'One of the pictures could not be read. Please take it out and try again.', title: 'Please give it a name or a short title.', details: 'Please say a little more about what it should do.', links: 'Please leave out web links.',
    'too-many': "That's plenty of ideas for one day, thank you! Try again tomorrow.", busy: 'Lots of ideas came in today. Please try again tomorrow.' };
  form.addEventListener('submit', async e => {
    e.preventDefault(); msg.className = 'req-msg'; msg.textContent = '';
    if (title.value.trim().length < 3) { msg.textContent = ERR.title; title.focus(); return; }
    if (details.value.trim().length < 10) { msg.textContent = ERR.details; details.focus(); return; }
    const btn = $('req-send'); btn.disabled = true; btn.textContent = 'Sending…';
    try {
      await working;
      const data = JSON.stringify({
        kind: form.querySelector('input[name=kind]:checked').value, title: title.value, details: details.value,
        devices: [...form.querySelectorAll('.dev input:checked')].map(i => i.value), name: $('req-name').value,
        website: $('req-website').value, open: true, ms: Date.now() - opened });
      const send = new FormData(); send.append('data', data);
      pics.forEach((p, i) => send.append('picture', p.blob, `picture-${i + 1}.jpg`));
      const r = await fetch(API + '/v1/request', pics.length ? { method: 'POST', body: send } : { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: data });
      const d = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(ERR[d.error] || 'That didn\'t go through. Please try again in a moment.');
      form.reset(); pics.splice(0).forEach(p => URL.revokeObjectURL(p.url)); picMsg(''); drawPics(); $('req-count').textContent = '0 / 2000';
      $('req-where').textContent = d.shown === false ? 'Your request is on its way. It will be looked at before it shows on the page below, and the answer will be there too.' : 'Your request is on the page below. Look there again in a day or two for the answer.';
      form.hidden = true; $('req-thanks').hidden = false;
    } catch (err) { msg.textContent = err.message.startsWith('Failed') || err.message.includes('NetworkError') ? 'No connection. Please try again in a moment.' : err.message; }
    btn.disabled = false; btn.textContent = 'Send my idea';
  });
  $('req-again').onclick = () => { $('req-thanks').hidden = true; form.hidden = false; title.focus(); };
})();
