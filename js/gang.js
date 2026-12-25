/* La gang en visite : l'hôte (ou le cell qu'on se passe) arrive d'un jeu avec son groupe et choisit le prochain.
   Les autres cells attendent dans l'ancien jeu et suivent tout seuls dès que le nouveau ouvre. Voir groupe.js. */
(() => {
const G = self.FolleriesGroupe, app = document.getElementById('app'), langue = document.documentElement.lang;
const hote = app.querySelector('header'), main = app.querySelector('main');
const t = (k, v) => G.t(langue, k, v), el = (nom, cl, texte) => { const e = document.createElement(nom); if (cl) e.className = cl; if (texte != null) e.textContent = texte; return e; };
let boite = null, attend = false;
const suite = () => { const s = G.voir(); return s && 'htu'.includes(s.role) && !s.jeu ? s : null; };
const membres = s => s.role === 'u' ? s.gang : [...(s.n ? [s.n] : []), ...s.pl.map(p => p.n)];
const boutons = () => [...app.querySelectorAll('.affiche')].map(a => ({ id: a.id, a: a.querySelector('.corps a.btn:not(.vide)') }));

function montrer() {
  const s = suite(), l = G.liste(); boite?.remove(); boite = null;
  for (const { a } of boutons()) { a.dataset.mot ??= a.textContent; a.textContent = a.dataset.mot; a.removeAttribute('aria-disabled'); a.parentNode.querySelector('.mot-gang')?.remove(); }
  if (!s || !l) return;
  boite = el('section', 'gang'); boite.append(el('h2', '', t('gang_titre')), el('p', 'noms', membres(s).join(', ')), el('p', '', t(s.role === 'u' ? 'gang_un' : 'gang_texte')));
  if (s.c) boite.append(el('p', 'code', t('gang_code', { code: s.c })));
  const b = el('button', 'btn vide petit', t('laisser')); b.type = 'button'; b.addEventListener('click', () => { G.effacer(); montrer(); }); boite.append(b);
  main.before(boite);
  for (const { id, a } of boutons()) {
    const j = l.find(x => x.id === id);
    if (!j) { a.textContent = t('sans', { jeu: self.FOLLERIES_TEXTES[langue]?.jeux[id]?.nom || id }); continue; }
    const e = G.etatDe(langue, j, membres(s).length); if (e.bloque) a.setAttribute('aria-disabled', 'true');
    if (e.bloque || membres(s).length < j.min) a.after(el('p', 'mot-gang', e.mot));
  }
}
app.addEventListener('click', e => {
  const a = e.target.closest('a.btn'), s = a && suite(), id = s && (a.closest('.affiche')?.id || a.closest('dialog') && location.hash.slice(6)); if (!id || a.classList.contains('vide')) return;
  // La liste des jeux arrive pas toujours avant le doigt : on l'attend, sinon la gang serait perdue.
  if (!G.liste()) { e.preventDefault(); if (attend) return; attend = true; a.setAttribute('aria-busy', 'true'); G.charger().then(l => { attend = false; a.removeAttribute('aria-busy'); montrer(); if (l) a.click(); else a.after(el('p', 'mot-gang', t('pas_reseau'))); }); return; }
  const j = G.liste().find(x => x.id === id); if (!j) return G.effacer();   // un jeu qui suit pas encore : on y va sans la gang
  e.preventDefault(); if (membres(s).length > j.max) { if (a.closest('dialog') && !a.parentNode.querySelector('.mot-gang')) a.after(el('p', 'mot-gang', G.etatDe(langue, j, membres(s).length).mot)); return; }
  G.deposer({ ...s, jeu: id }); G.aller(id);
});
self.addEventListener('pageshow', () => G.charger().then(montrer));
G.charger().then(montrer);
})();
