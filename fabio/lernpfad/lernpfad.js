(() => {
  'use strict';
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* privater Modus */ } },
  };

  // Englische Begriffe ein/aus
  const btn = document.querySelector('[data-entoggle]');
  const applyEn = (on) => {
    document.body.classList.toggle('no-en', !on);
    if (btn) { btn.textContent = on ? 'EN an' : 'EN aus'; btn.setAttribute('aria-pressed', String(on)); }
  };
  applyEn(store.get('lp-en', true));
  if (btn) btn.addEventListener('click', () => { const on = document.body.classList.contains('no-en'); store.set('lp-en', on); applyEn(on); });

  // Fortschritt
  const done = new Set(store.get('lp-done', []));
  const save = () => store.set('lp-done', [...done]);
  document.querySelectorAll('[data-done]').forEach((box) => {
    box.checked = done.has(box.dataset.done);
    box.addEventListener('change', () => { box.checked ? done.add(box.dataset.done) : done.delete(box.dataset.done); save(); });
  });
  const ticks = document.querySelectorAll('[data-tick]');
  ticks.forEach((t) => t.classList.toggle('on', done.has(t.dataset.tick)));
  const count = [...ticks].filter((t) => done.has(t.dataset.tick)).length;
  const p = document.querySelector('[data-progress]');
  if (p) p.textContent = count;
  const bar = document.querySelector('[data-progressbar]');
  if (bar && ticks.length) bar.style.width = `${Math.round((count / ticks.length) * 100)}%`;

  // Weiterlernen: erste nicht erledigte Lektion
  const firstOpen = [...ticks].find((t) => !done.has(t.dataset.tick));
  const cont = document.querySelector('[data-continue]');
  const nextWrap = document.querySelector('[data-next-wrap]');
  if (firstOpen && count > 0) {
    const link = firstOpen.parentElement.querySelector('a');
    if (cont && link) { cont.href = link.href; cont.textContent = 'Weiterlernen'; }
    const n = document.querySelector('[data-next]');
    if (nextWrap && n && link) { n.href = link.href; n.textContent = link.textContent; nextWrap.hidden = false; }
  }

  // Quiz mit sofortiger Auswertung
  const scores = store.get('lp-quiz', {});
  document.querySelectorAll('[data-quiz]').forEach((box) => {
    const items = [...box.querySelectorAll('[data-mc]')];
    const out = box.querySelector('[data-score]');
    const reset = box.querySelector('[data-reset]');
    const update = () => {
      const answered = items.filter((it) => it.dataset.answered);
      if (answered.length < items.length) return;
      const right = answered.filter((it) => it.dataset.answered === 'ok').length;
      out.textContent = `${right} von ${items.length} richtig. ${right === items.length ? 'Stark!' : right >= items.length * 0.7 ? 'Gut, schau dir die Fehler noch einmal an.' : 'Lies die Lektion noch einmal und versuch es erneut.'}`;
      out.hidden = false; reset.hidden = false;
      scores[box.dataset.quiz] = { right, total: items.length };
      store.set('lp-quiz', scores);
      if (right >= items.length * 0.7) {
        const lessonBox = document.querySelector(`[data-done="${box.dataset.quiz}"]`);
        if (lessonBox && !lessonBox.checked) { lessonBox.checked = true; lessonBox.dispatchEvent(new Event('change')); }
      }
    };
    items.forEach((it) => {
      it.querySelectorAll('button').forEach((b) => b.addEventListener('click', () => {
        if (it.dataset.answered) return;
        const ok = b.dataset.ok === '1';
        it.dataset.answered = ok ? 'ok' : 'no';
        b.classList.add(ok ? 'right' : 'wrong');
        if (!ok) { const r = it.querySelector('[data-ok="1"]'); if (r) r.classList.add('right'); }
        const why = it.querySelector('.why');
        if (why && why.textContent.trim()) why.hidden = false;
        update();
      }));
    });
    if (reset) reset.addEventListener('click', () => {
      items.forEach((it) => { delete it.dataset.answered; it.querySelectorAll('button').forEach((b) => b.classList.remove('right', 'wrong')); const w = it.querySelector('.why'); if (w) w.hidden = true; });
      out.hidden = true; reset.hidden = true;
      box.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    const last = scores[box.dataset.quiz];
    if (last && out) { out.textContent = `Letztes Ergebnis: ${last.right} von ${last.total} richtig.`; out.hidden = false; }
  });

  // Karteikarten im Glossar
  const cards = document.querySelector('[data-cards]');
  const startCards = document.querySelector('[data-cards-start]');
  if (cards && startCards) {
    const all = [...document.querySelectorAll('.glossary tbody tr')].map((r) => [r.cells[0].textContent, r.cells[1].textContent]);
    let deck = [];
    let current = null;
    const de = cards.querySelector('[data-card-de]');
    const en = cards.querySelector('[data-card-en]');
    const show = cards.querySelector('[data-card-show]');
    const again = cards.querySelector('[data-card-again]');
    const known = cards.querySelector('[data-card-known]');
    const counter = cards.querySelector('[data-cards-count]');
    const next = () => {
      if (!deck.length) { de.textContent = 'Geschafft! Alle Karten gewusst.'; en.hidden = true; show.hidden = true; again.hidden = true; known.hidden = true; counter.textContent = ''; return; }
      current = deck[Math.floor(Math.random() * deck.length)];
      de.textContent = current[0]; en.textContent = current[1]; en.hidden = true;
      show.hidden = false; again.hidden = true; known.hidden = true;
      counter.textContent = `Noch ${deck.length} Karten`;
    };
    startCards.addEventListener('click', () => {
      const pool = all.slice().sort(() => Math.random() - 0.5);
      deck = pool.slice(0, 20);
      cards.hidden = false; startCards.parentElement.hidden = true; next();
      cards.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    show.addEventListener('click', () => { en.hidden = false; show.hidden = true; again.hidden = false; known.hidden = false; });
    again.addEventListener('click', next);
    known.addEventListener('click', () => { deck = deck.filter((c) => c !== current); next(); });
    cards.querySelector('[data-cards-close]').addEventListener('click', () => { cards.hidden = true; startCards.parentElement.hidden = false; });
  }

  // Glossarsuche
  const search = document.querySelector('[data-search]');
  if (search) {
    const rows = [...document.querySelectorAll('.glossary tbody tr')];
    search.addEventListener('input', () => {
      const q = search.value.trim().toLowerCase();
      rows.forEach((r) => { r.hidden = q && !r.textContent.toLowerCase().includes(q); });
    });
  }
})();
