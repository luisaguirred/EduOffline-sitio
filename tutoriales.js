// Página de tutoriales: lee la lista de tutoriales.json y reproduce los videos
// desde el repositorio de tutoriales (GitHub Pages). Todo se arma con textContent.
(function () {
  const root = document.getElementById('tutoriales');
  if (!root) return;
  const L = document.documentElement.lang === 'es' ? 'es' : 'en';
  const TXT = {
    es: { error: 'No se pudo cargar la lista de tutoriales.', video: 'Video', subs: 'Español', min: 'min' },
    en: { error: 'The tutorial list could not be loaded.', video: 'Video', subs: 'English', min: 'min' }
  }[L];
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const player = root.querySelector('.tu-video');
  const titleEl = root.querySelector('.tu-now-title');
  const descEl = root.querySelector('.tu-now-desc');
  const metaEl = root.querySelector('.tu-now-meta');
  const grid = root.querySelector('.tu-grid');
  let data = null, cards = {};

  function show(v, play) {
    const t = v[L], url = data.base + L + '/' + v.archivo;
    player.pause();
    player.poster = url + '.webp';
    player.src = url + '.mp4';
    player.querySelectorAll('track').forEach(x => x.remove());
    const tr = document.createElement('track');
    tr.kind = 'subtitles'; tr.srclang = L; tr.label = TXT.subs; tr.src = url + '.vtt';
    player.appendChild(tr);
    player.setAttribute('aria-label', TXT.video + ': ' + t.titulo);
    titleEl.textContent = v.id + ' · ' + t.titulo;
    descEl.textContent = t.descripcion;
    metaEl.textContent = t.duracion + ' ' + TXT.min;
    Object.values(cards).forEach(c => c.removeAttribute('aria-current'));
    if (cards[v.id]) cards[v.id].setAttribute('aria-current', 'true');
    if (play) { player.play().catch(() => {}); }
  }

  fetch(root.dataset.json, { cache: 'no-cache' }).then(r => r.json()).then(d => {
    data = d;
    for (const b of d.bloques) {
      const vids = d.videos.filter(v => v.bloque === b.id);
      if (!vids.length) continue;
      const sec = el('section', 'tu-block');
      sec.appendChild(el('h2', 'tu-block-h', b[L]));
      const list = el('div', 'tu-list');
      for (const v of vids) {
        const t = v[L];
        const a = el('a', 'tu-card'); a.href = '#t' + v.id;
        const fig = el('span', 'tu-thumb');
        const img = el('img'); img.src = d.base + L + '/' + v.archivo + '.webp'; img.alt = ''; img.loading = 'lazy'; img.width = 480; img.height = 270;
        fig.appendChild(img); fig.appendChild(el('span', 'tu-dur', t.duracion));
        a.appendChild(fig);
        a.appendChild(el('span', 'tu-num', v.id));
        a.appendChild(el('span', 'tu-title', t.titulo));
        a.addEventListener('click', e => { e.preventDefault(); history.replaceState(null, '', '#t' + v.id); show(v, true); root.querySelector('.tu-now').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }); });
        cards[v.id] = a;
        list.appendChild(a);
      }
      sec.appendChild(list);
      grid.appendChild(sec);
    }
    const want = (location.hash.match(/^#t(\d+)$/) || [])[1];
    show(d.videos.find(v => v.id === want) || d.videos[0], false);
  }).catch(() => { grid.appendChild(el('p', 'tu-error', TXT.error)); });
})();
