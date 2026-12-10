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
