// Portfolio : contenu (FR par défaut dans le HTML, EN ici), rendu des projets, interactions.
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(pointer: fine)').matches;

/* ---------- Contenu ---------- */
const EN = {
  nav_work: 'Work', nav_motion: 'Motion', nav_lab: 'In progress', nav_method: 'Method', nav_cta: 'Contact me',
  avail: 'Available for new projects',
  h1a: 'I build web and mobile products', h1b: 'that work in real life.',
  lead: 'Developer based in Yaoundé. Apps, online shops, 3D catalogues and video ads, designed for phones, slow connections and Mobile Money payments first.',
  cta_work: 'See my work', cta_talk: "Let's talk about your project",
  st1: 'projects delivered', st2: 'video ads made in code', st3: '3D models integrated', st4: 'Yaoundé, local time',
  p_eyebrow: 'Selected work', p_title: 'Products live on the web, used by real customers.', p_sub: 'Open a project to see the context, the technical choices and what I did on it.',
  m_eyebrow: 'Motion design', m_title: 'Video ads, written in code.', m_sub: 'Each video is a React project rendered with Remotion: text, 3D and animation driven by code, so changes take minutes.',
  n_eyebrow: 'The tally', n_title: 'Eight projects, from first commit to launch.', n_big: 'projects delivered',
  n_s1: 'sites deployed', n_s2: 'app in progress', n_s3: 'video ads',
  n_m1: '3D models integrated', n_m2: 'commits pushed', n_m3: 'Mobile Money networks (MTN, Orange)', n_m4: 'days since my first commit',
  l_eyebrow: 'In progress', l_title: 'What I am building right now.', l_sub: 'Not online yet, but already serious.', l_tag: 'Mobile app · in progress',
  l_p1: 'A school management app for Cameroonian schools. Four profiles (head teacher, teacher, parent, student), each with its own space, and invitation codes to attach users to their school.',
  l_p2: 'Built with Expo and React Native, with Supabase for accounts and data. The dark interface, sign-in and the student, grades, absences and finance screens are already in place.',
  w_eyebrow: 'How I work', w_title: 'Four rules I keep on every project.',
  r1t: 'Proven in real life', r1p: 'I only say "done" after a real test: a real Mobile Money payment, a real phone, a real browser. That is how I found the ER201 block on Njangi House, which no mock would have shown.',
  r2t: 'Phone first', r2p: 'My clients open links on a phone, often on a slow connection. I compress 3D textures, keep pages light and test at 390 px before desktop.',
  r3t: 'Secure by default', r3p: 'Access rules at database level (Supabase RLS), lockout after repeated sign-in failures, and signed payment webhooks checked by automated tests.',
  r4t: 'Ship small, ship often', r4p: 'Every push to GitHub deploys to Vercel. I work with AI agents (Claude Code) to move fast, but I review, test and decide.',
  a_t: 'Who I am', a_p: 'I am 20 and live in Yaoundé. I build tools for the way people live here: tontines, WhatsApp, Mobile Money. I speak French, English and German (ECL B2 certificate).',
  l_fr: 'Fluent', l_en: 'Fluent', l_de: 'B2 (ECL)', a_off: 'Off screen: chess, basketball, music.',
  c_eyebrow: 'Contact', c_title: 'Got a project in mind? Let’s talk.', c_reply: 'I answer in French, English or German.', f_note: 'Static site, hosted on Vercel.'
};

const PROJECTS = [
  { id: 'njangi', feat: true, url: 'https://njangi-house-rosy.vercel.app/', host: 'njangi-house-rosy.vercel.app', d: 'njangi-d', m: 'njangi-m', year: 2026,
    stack: ['Next.js 16', 'React 19', 'Supabase', 'PostgreSQL', 'PWA', 'Web Push', 'Mobile Money'],
    fr: { name: 'Njangi House', tag: 'Application web · PWA', short: 'Le suivi de tontine, bien organisé : cotisations, tours de bénéficiaires, annonces et rappels sur le téléphone de chaque membre.',
      role: 'Conception, design, développement, déploiement',
      pts: ["Deux espaces selon le rôle : responsable et trésorier gèrent le cercle, les membres consultent. Les droits sont appliqués dans la base (RLS).", "L'argent des cotisations ne passe jamais par l'application : elle enregistre, affiche et notifie.", "Abonnements payés par Mobile Money (MTN et Orange) via CamaireTech Pay, avec webhook signé et tests automatiques.", "Notifications push, rappels d'échéance à J-7, J-3 et J-1, rapports PDF et CSV.", "Verrou de connexion après plusieurs échecs, en-têtes de sécurité, installation comme une vraie app."] },
    en: { name: 'Njangi House', tag: 'Web app · PWA', short: 'Rotating-savings (tontine) tracking done right: contributions, payout turns, announcements and reminders on every member’s phone.',
      role: 'Concept, design, development, deployment',
      pts: ['Two spaces by role: the organiser and treasurer run the circle, members read. Permissions are enforced in the database (RLS).', 'Contribution money never goes through the app: it records, displays and notifies.', 'Subscriptions paid by Mobile Money (MTN and Orange) through CamaireTech Pay, with a signed webhook and automated tests.', 'Push notifications, due-date reminders at D-7, D-3 and D-1, PDF and CSV reports.', 'Lockout after repeated sign-in failures, security headers, installable like a native app.'] } },
  { id: 'orient', url: 'https://iphone-china.vercel.app/', host: 'iphone-china.vercel.app', d: 'orient-d', m: 'orient-m', year: 2026,
    stack: ['JavaScript', 'Three.js', 'glTF / .glb', 'Vercel'],
    fr: { name: 'ORIENT', tag: 'Site vitrine · 3D', short: 'Un catalogue de smartphones importés de Chine (iPhone, Samsung, Pixel) où chaque modèle se fait tourner en 3D, avec commande directe sur WhatsApp.',
      role: 'Conception, design, 3D, développement',
      pts: ["Plus de vingt modèles 3D intégrés, nettoyés un par un (un téléphone par fichier).", "Pensé pour la connexion lente : textures réduites à 1024 px, modèles allégés, envoi des fichiers un par un.", "Un bouton « Commander » sur chaque modèle ouvre la discussion WhatsApp du vendeur.", "Accompagné d'une vidéo publicitaire de 30 secondes, rendue en code."] },
    en: { name: 'ORIENT', tag: 'Showcase site · 3D', short: 'A catalogue of smartphones imported from China (iPhone, Samsung, Pixel) where every model spins in 3D, with ordering straight on WhatsApp.',
      role: 'Concept, design, 3D, development',
      pts: ['More than twenty 3D models integrated, each one cleaned up (one phone per file).', 'Built for slow connections: textures capped at 1024 px, lighter models, files pushed one by one.', 'An "Order" button on every model opens the seller’s WhatsApp chat.', 'Comes with a 30-second video ad rendered in code.'] } },
  { id: 'fwk', url: 'https://fwk-site.vercel.app/', host: 'fwk-site.vercel.app', d: 'fwk-d', m: 'fwk-m', year: 2026,
    stack: ['Next.js', 'React Three Fiber', 'Supabase', 'Tailwind', 'Vercel'],
    fr: { name: 'Franck Watat Case', tag: 'Boutique en ligne', short: 'La boutique de coques de téléphone aux designs sport et anime : 31 designs, coques en 3D, panier, livraison par région et précommande.',
      role: 'Conception, design, développement, déploiement',
      pts: ["Coques affichées en 3D (React Three Fiber), avec protection si le chargement de la 3D échoue.", "Stock géré par produit : en stock, stock limité, épuisé avec précommande.", "Livraison par région avec tarifs pour Yaoundé, panier avec quantités, promotions et espace d'administration.", "Support iPhone et Samsung, bannière animée, lien Instagram."] },
    en: { name: 'Franck Watat Case', tag: 'Online shop', short: 'A phone-case shop with sport and anime designs: 31 designs, cases in 3D, cart, delivery by region and pre-orders.',
      role: 'Concept, design, development, deployment',
      pts: ['Cases displayed in 3D (React Three Fiber), with a fallback if the 3D fails to load.', 'Per-product stock: in stock, low stock, sold out with pre-order.', 'Delivery by region with Yaoundé pricing, cart with quantities, promotions and an admin area.', 'iPhone and Samsung support, animated banner, Instagram link.'] } },
  { id: 'cosmetics', paused: true, year: 2026, stack: ['Next.js', 'Supabase', 'Vercel Analytics'],
    fr: { name: "R&T's cosmetics", tag: 'Catalogue en ligne', short: 'Un catalogue de soins visage, corps et parfums avec panier flottant et espace admin pour gérer les produits et les photos.',
      role: 'Conception, développement, déploiement',
      pts: ["Catalogue dynamique alimenté depuis Supabase, navigation pensée pour le mobile.", "Panier flottant, ajout, modification et suppression de produits et de photos depuis l'admin.", "Mesure d'audience avec Vercel Analytics.", "Statut : la base de données Supabase est en pause, donc le contenu n'est pas visible pour le moment. Démonstration possible sur demande."] },
    en: { name: "R&T's cosmetics", tag: 'Online catalogue', short: 'A catalogue of face, body and perfume products with a floating cart and an admin area to manage products and photos.',
      role: 'Concept, development, deployment',
      pts: ['Dynamic catalogue fed from Supabase, navigation designed for mobile.', 'Floating cart, add, edit and delete products and photos from the admin.', 'Audience measurement with Vercel Analytics.', 'Status: the Supabase database is paused, so the content is not visible for now. A demo is available on request.'] } }
];

const REELS = [
  { k: 'orient', v: true, fr: ['ORIENT', 'Publicité 30 s · format vertical', '30 s'], en: ['ORIENT', '30 s ad · vertical format', '30 s'] },
  { k: 'payet', v: true, fr: ['Mr Payet', "Location d'appartements meublés à Yaoundé", '56 s'], en: ['Mr Payet', 'Furnished apartment rental in Yaoundé', '56 s'] },
  { k: 'fwk', v: false, fr: ['Franck Watat Case', 'Publicité 52 s avec globe 3D', '52 s'], en: ['Franck Watat Case', '52 s ad with a 3D globe', '52 s'] }
];

/* ---------- Langue ---------- */
const FR = {};
$$('[data-i18n]').forEach(el => { FR[el.dataset.i18n] = el.innerHTML; });
let lang = localStorage.getItem('lang') || 'fr';
const NB = '\u00a0';
const nb = s => (lang === 'fr' ? s.replace(/ ([:;?!»])/g, NB + '$1').replace(/« /g, '«' + NB) : s);
const t = key => (lang === 'en' ? EN[key] : nb(FR[key]));

function applyLang() {
  document.documentElement.lang = lang;
  $$('[data-i18n]').forEach(el => { el.innerHTML = t(el.dataset.i18n); });
  $('#lang').textContent = lang === 'en' ? 'FR' : 'EN';
  renderWork(); renderReels();
}
$('#lang').addEventListener('click', () => { lang = lang === 'en' ? 'fr' : 'en'; localStorage.setItem('lang', lang); applyLang(); });

/* ---------- Rendu des projets ---------- */
const nbObj = c => ({ ...c, tag: nb(c.tag), short: nb(c.short), role: nb(c.role), pts: c.pts.map(nb) });
const UI = { fr: { open: 'Voir le détail', live: 'En ligne', pause: 'En pause', check: 'Vérification', visit: 'Visiter le site', ctx: 'Rôle', stk: 'Technologies', yr: 'Année', close: 'Fermer', none: 'Base en pause' },
             en: { open: 'View details', live: 'Online', pause: 'Paused', check: 'Checking', visit: 'Visit the site', ctx: 'Role', stk: 'Stack', yr: 'Year', close: 'Close', none: 'Database paused' } };
const ui = () => UI[lang];
const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const bar = host => `<div class="bar"><i></i><i></i><i></i><span>${host}</span></div>`;

function visual(p, name) {
  if (p.paused) return `<div class="art" role="img" aria-label="${esc(name)}"><b>${esc(name)}</b><small>${ui().none}</small></div>`;
  return `<div class="shot">${bar(p.host)}<img src="/assets/img/${p.d}.webp" alt="${esc(name)}" loading="lazy" width="1280" height="800"></div>`;
}
const statusHTML = p => p.paused ? `<span class="status pause">${ui().pause}</span>` : `<span class="status" data-ping="${p.url}">${ui().check}</span>`;

function renderWork() {
  $('#work').innerHTML = PROJECTS.map(p => {
    const c = nbObj(p[lang]);
    const phone = p.feat ? `<div class="phone"><img src="/assets/img/${p.m}.webp" alt="" loading="lazy" width="390" height="844"></div>` : '';
    return `<button class="card${p.feat ? ' feat rv' : ' rv'}" data-id="${p.id}" type="button" aria-haspopup="dialog">
      ${visual(p, c.name)}${phone}
      <div class="meta"><p class="tag">${c.tag}</p><h3>${c.name} ${statusHTML(p)}</h3><p>${c.short}</p>
      <ul class="stack">${p.stack.slice(0, p.feat ? 7 : 4).map(s => `<li>${s}</li>`).join('')}</ul><span class="more">${ui().open}</span></div></button>`;
  }).join('');
  $$('.card').forEach(bindCard);
  pingAll();
}

function renderReels() {
  $('#reels').innerHTML = REELS.map(r => {
    const [n, d, dur] = r[lang].map(nb);
    return `<figure class="reel ${r.v ? 'v' : 'h'}"><video src="/assets/video/${r.k}.webm" poster="/assets/img/${r.k}-poster.webp" muted loop playsinline preload="none" aria-label="${esc(n)}"></video>
      <span class="dur">${dur}</span><figcaption><b>${n}</b><span>${d}</span></figcaption></figure>`;
  }).join('');
  $$('.reel video').forEach(v => reelIO.observe(v));
}
const reelIO = new IntersectionObserver(es => es.forEach(e => {
  if (reduce) return;
  e.isIntersecting ? e.target.play().catch(() => {}) : e.target.pause();
}), { threshold: .5 });

/* ---------- Fenêtre détail ---------- */
const dlg = $('#case');
function openCase(id) {
  const p = PROJECTS.find(x => x.id === id), c = nbObj(p[lang]), u = ui();
  const vis = p.paused ? visual(p, c.name)
    : `${visual(p, c.name).replace('loading="lazy"', '')}${p.m ? `<div class="phone"><img src="/assets/img/${p.m}.webp" alt=""></div>` : ''}`;
  dlg.innerHTML = `<button class="dlg-x" type="button" aria-label="${u.close}">×</button>
    <div class="dlg-body"><div class="dlg-vis">${vis}</div>
    <div class="dlg-txt"><p class="tag">${c.tag}</p><h3 id="case-title">${c.name}</h3><p>${c.short}</p>
    <ul class="pts">${c.pts.map(x => `<li>${x}</li>`).join('')}</ul>
    <dl><dt>${u.ctx}</dt><dd>${c.role}</dd><dt>${u.yr}</dt><dd>${p.year}</dd></dl>
    <ul class="stack">${p.stack.map(s => `<li>${s}</li>`).join('')}</ul>
    <div class="dlg-cta">${p.url ? `<a class="btn btn-sun" href="${p.url}" target="_blank" rel="noopener">${u.visit} ↗</a>` : ''}</div></div></div>`;
  $('.dlg-x', dlg).addEventListener('click', () => dlg.close());
  dlg.showModal();
}
dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });

/* ---------- Cartes : ouverture, inclinaison, halo ---------- */
function bindCard(card) {
  card.addEventListener('click', () => openCase(card.dataset.id));
  if (!fine || reduce) return;
  card.addEventListener('pointermove', e => {
    const r = card.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    card.style.setProperty('--mx', x * 100 + '%'); card.style.setProperty('--my', y * 100 + '%');
    if (!card.classList.contains('feat')) { card.style.setProperty('--ry', (x - .5) * 7 + 'deg'); card.style.setProperty('--rx', (.5 - y) * 7 + 'deg'); }
  });
  card.addEventListener('pointerleave', () => { card.style.setProperty('--rx', '0deg'); card.style.setProperty('--ry', '0deg'); });
}

/* ---------- Statut en ligne (ping réel, sans CORS) ---------- */
function pingAll() {
  $$('[data-ping]').forEach(el => {
    const ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), 8000);
    fetch(el.dataset.ping, { mode: 'no-cors', cache: 'no-store', signal: ctl.signal })
      .then(() => { el.textContent = ui().live; el.classList.add('on'); })
      .catch(() => { el.textContent = ''; el.hidden = true; })
      .finally(() => clearTimeout(timer));
  });
}

/* ---------- Horloge de Yaoundé ---------- */
const fmt = new Intl.DateTimeFormat('fr-FR', { hour: '2-digit', minute: '2-digit', timeZone: 'Africa/Douala' });
const tick = () => { $('#clock').textContent = fmt.format(new Date()); };
tick(); setInterval(tick, 15000);

/* ---------- Chiffres animés ---------- */
const countIO = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  countIO.unobserve(e.target);
  const el = e.target, end = +el.dataset.count, t0 = performance.now();
  if (reduce) return;
  (function step(now) {
    const k = Math.min(1, (now - t0) / 1100);
    el.textContent = Math.round(end * (1 - Math.pow(1 - k, 3)));
    if (k < 1) requestAnimationFrame(step);
  })(t0);
}), { threshold: .6 });
const days = Math.floor((Date.now() - Date.UTC(2026, 6, 16)) / 864e5);
const dEl = $('#days'); dEl.dataset.count = days; dEl.textContent = days;
$$('[data-count]').forEach(el => countIO.observe(el));

/* ---------- Ruban : duplication pour une boucle sans saut ---------- */
const track = $('#track'); track.innerHTML += track.innerHTML; track.setAttribute('aria-hidden', 'false');

/* ---------- Boutons magnétiques ---------- */
if (fine && !reduce) $$('.magnetic').forEach(b => {
  b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .18}px,${(e.clientY - r.top - r.height / 2) * .25}px)`; });
  b.addEventListener('pointerleave', () => { b.style.transform = ''; });
});

/* ---------- Portrait « personnage » : s'incline vers le curseur ---------- */
const hp = $('.hero-photo');
if (hp && fine && !reduce) {
  const hero = $('.hero');
  hero.addEventListener('pointermove', e => {
    const r = hero.getBoundingClientRect();
    hp.style.setProperty('--ry', ((e.clientX - r.left) / r.width - .5) * 16 + 'deg');
    hp.style.setProperty('--rx', (.5 - (e.clientY - r.top) / r.height) * 10 + 'deg');
  });
  hero.addEventListener('pointerleave', () => { hp.style.removeProperty('--ry'); hp.style.removeProperty('--rx'); });
}

applyLang();
