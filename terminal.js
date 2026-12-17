// Version « Terminal » : palette de commandes (Ctrl+K ou /) et titre qui se tape. Sans dépendance.
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const dlg = $('#palette'), input = $('#pal-in'), list = $('#pal-list');
  const T = {
    fr: { ph: 'aller à… (projets, contact, langue)', none: 'aucune commande', go: ['Projets', 'Motion', 'Le décompte', 'En chantier', 'Méthode', 'Contact'], lang: 'Passer en anglais', gh: 'Ouvrir GitHub', mail: 'Écrire un e-mail' },
    en: { ph: 'go to… (work, contact, language)', none: 'no command', go: ['Work', 'Motion', 'The tally', 'In progress', 'Method', 'Contact'], lang: 'Switch to French', gh: 'Open GitHub', mail: 'Send an email' }
  };
  const IDS = ['#projets', '#motion', '#chiffres', '#chantier', '#methode', '#contact'];
  const items = () => {
    const t = T[document.documentElement.lang] || T.fr;
    return [...t.go.map((n, i) => [n, IDS[i]]), [t.lang, () => $('#lang').click()],
      [t.gh, 'https://github.com/jesseydenzey-svg'], [t.mail, 'mailto:jesseydenzey@gmail.com']];
  };
  let shown = [], cur = 0;
  function draw() {
    const q = input.value.trim().toLowerCase();
    shown = items().filter(([n]) => n.toLowerCase().includes(q));
    cur = Math.min(cur, Math.max(0, shown.length - 1));
    list.innerHTML = shown.length ? shown.map(([n], i) => `<li role="option" aria-selected="${i === cur}" data-i="${i}">${n}</li>`).join('')
      : `<li class="none">${(T[document.documentElement.lang] || T.fr).none}</li>`;
  }
  function run(i) {
    const it = shown[i]; if (!it) return;
    dlg.close();
    const a = it[1];
    if (typeof a === 'function') a();
    else if (a.startsWith('#')) $(a).scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
    else window.open(a, a.startsWith('mailto') ? '_self' : '_blank', 'noopener');
  }
  function open() {
    if (dlg.open) return;
    input.placeholder = (T[document.documentElement.lang] || T.fr).ph; input.value = ''; cur = 0; draw(); dlg.showModal(); input.focus();
  }
  input.addEventListener('input', () => { cur = 0; draw(); });
  input.addEventListener('keydown', e => {
    if (e.key === 'ArrowDown') { cur = (cur + 1) % Math.max(1, shown.length); draw(); e.preventDefault(); }
    else if (e.key === 'ArrowUp') { cur = (cur - 1 + shown.length) % Math.max(1, shown.length); draw(); e.preventDefault(); }
    else if (e.key === 'Enter') { run(cur); e.preventDefault(); }
  });
  list.addEventListener('click', e => { const li = e.target.closest('[data-i]'); if (li) run(+li.dataset.i); });
  dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
  $('#kbd').addEventListener('click', open);
  addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); open(); }
    else if (e.key === '/' && !/INPUT|TEXTAREA/.test(document.activeElement.tagName) && !document.querySelector('dialog[open]')) { e.preventDefault(); open(); }
  });

  // titre qui se tape (une seule fois ; le changement de langue l'interrompt)
  const h1 = $('h1');
  if (h1 && !reduce) {
    const parts = [...h1.children], txt = parts.map(p => p.textContent);
    h1.style.minHeight = h1.offsetHeight + 'px';
    parts.forEach(p => { p.textContent = ''; });
    let i = 0, j = 0;
    const stop = () => { clearInterval(id); h1.style.minHeight = ''; };
    const id = setInterval(() => {
      if (j >= txt[i].length) { i++; j = 0; if (i >= parts.length) return stop(); }
      parts[i].textContent += txt[i][j++];
    }, 24);
    $('#lang').addEventListener('click', stop, { once: true });
  }
})();
