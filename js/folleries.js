/* Folleries : la page d'accueil et les tutoriels.
   Aucun texte ici (voir langues/), aucun jeu ici (voir jeux.js).
   Adresses utiles : #tuto-menteries ouvre le tutoriel d'un jeu, pour y mener depuis le jeu lui-même. */
(() => {
const JEUX = self.FOLLERIES_JEUX, LANGUES = self.FOLLERIES_TEXTES, Dessins = self.FolleriesDessins;
const codes = Object.keys(LANGUES), voulue = navigator.language || '';
const langue = codes.find(c => c === voulue) || codes.find(c => c.slice(0, 2) === voulue.slice(0, 2)) || codes[0];
const T = LANGUES[langue];
document.documentElement.lang = langue;

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const mettre = (s, v = {}) => s.replace(/\{(\w+)\}/g, (_, k) => v[k] ?? '');
const t = (k, v) => esc(mettre(T[k], v));
const nb = n => n.toLocaleString(langue);
const app = document.getElementById('app');
const teinte = j => `--fond:${j.fond};--nuit:${j.nuit};--ombre:${j.ombre};--accent:${j.accent};--sur-accent:${j.surAccent};--police:${j.police}`;
const trou = (phrase, dedans = '') => esc(phrase).replace('____', `<span class="trou">${esc(dedans)}</span>`);

// ---------- accueil ----------
const affiche = (j, i) => { const x = T.jeux[j.id]; return `
<article class="affiche" id="${j.id}" style="${esc(teinte(j))}${i ? `;--avant:${JEUX[i - 1].fond};--avant-nuit:${JEUX[i - 1].nuit}` : ''}">
  <div class="tete">${Dessins.mascotte(j.mascotte, esc(x.mascotte))}</div>
  <div class="corps">
    <h2>${esc(x.nom)}</h2>
    <p class="accroche">${esc(x.accroche)}</p>
    <dl>
      <div><dt>${t('f_joueurs')}</dt><dd>${t('joueurs', { min: j.joueurs[0], max: j.joueurs[1] })}</dd></div>
      <div><dt>${t('f_gagner')}</dt><dd>${esc(x.gagner)}</dd></div>
      <div><dt>${t('f_enfants')}</dt><dd>${esc(x.enfants)}</dd></div>
    </dl>
    <a class="btn" href="${esc(j.url)}">${t('jouer', { jeu: x.nom })}</a>
    <a class="btn vide" href="#tuto-${j.id}">${t('tuto')}</a>
  </div>
</article>`; };
const modes = () => `<ul class="modes">${T.modes.map((m, i) => `<li>${Dessins.mode(i)}<div><h3>${esc(m.titre)}</h3><p>${esc(m.texte)}</p></div></li>`).join('')}</ul>`;

app.innerHTML = `
<header>${Dessins.guirlande()}<h1>${[...T.titre].map((c, i) => `<span style="--i:${i}">${esc(c)}</span>`).join('')}</h1><p>${t('accroche')}</p><button class="btn petit installer" type="button" hidden>${t('installer')}</button></header>
<main>
  <div class="affiches">${JEUX.map(affiche).join('')}</div>
  <section class="facons">
    <h2>${t('facons')}</h2><p>${t('facons_texte')}</p>${modes()}
    <div class="invite"><h2>${t('invite')}</h2><p>${t('invite_texte')}</p></div>
  </section>
</main>
<dialog id="tuto" aria-labelledby="tuto-nom"></dialog>`;
app.querySelector('h1').setAttribute('aria-label', T.titre);

// ---------- installation ----------
// Le bouton paraît seulement quand le navigateur offre l'installation, et disparaît une fois l'application installée.
const installer = app.querySelector('.installer');
let offre = null;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); offre = e; installer.hidden = false; });
addEventListener('appinstalled', () => { offre = null; installer.hidden = true; });
installer.addEventListener('click', async () => {
  if (!offre) return;
  const o = offre; offre = null; installer.hidden = true;
  o.prompt();
  try { await o.userChoice; } catch {}
});

// ---------- tutoriel ----------
const boite = document.getElementById('tuto');
let jeu = null, pas = 0;
const total = 4;

const telephone = (j, x) => `
<div class="scene">${Dessins.mascotte(j.mascotte)}
  <div class="telephone"><p class="phrase">${trou(x.essai.phrase)}</p><p class="champ">${esc(x.essai.choix[j.essai.indexOf('moi')])}<i></i></p><p class="faux-btn">${t('envoyer')}</p></div>
  <p class="chut">${t('cachette')}</p>
</div>`;
const vote = (j, x) => `
<div class="scene vote"><p class="phrase">${trou(x.essai.phrase)}</p>
  <div class="bulles">${x.essai.choix.map((c, i) => `<button type="button" data-choix="${i}" ${j.essai[i] === 'moi' ? 'disabled' : ''}>${esc(c)}${j.essai[i] === 'moi' ? `<small>${t('moi')}</small>` : ''}</button>`).join('')}</div>
  <p class="verdict" role="status"></p>
</div>`;
const marches = (j, x) => `
<div class="scene marches">
  <ul>${j.points.map((p, i) => `<li class="p${i}"><b>${nb(p)}</b> ${esc(x.points[i])}</li>`).join('')}</ul>
  <ol>${['moitie1', 'moitie2', 'finale'].map((k, i) => `<li style="--h:${i}">${i === 2 ? Dessins.mascotte(j.mascotte) : ''}<div><strong>×${i + 1}</strong>${j.points.map((p, q) => `<b class="p${q}">${nb(p * (i + 1))}</b>`).join('')}<span>${t(k)}</span></div></li>`).join('')}</ol>
</div>`;

function ouvrir(j) {
  const x = T.jeux[j.id], scenes = [telephone, vote, marches];
  jeu = j; pas = 0;
  boite.style.cssText = teinte(j);
  boite.innerHTML = `
<div class="barre"><h2 id="tuto-nom" aria-label="${t('tuto_de', { jeu: x.nom })}">${esc(x.nom)}</h2><button type="button" class="btn vide petit" data-a="fermer">${t('passer')}</button></div>
<div class="ecrans">
  ${x.etapes.map((e, i) => {
    const dit = `<div class="dit"><h3>${esc(e.titre)}</h3><p>${esc(e.texte)}</p></div>`, scene = scenes[i](j, x);
    // l'écran à essayer donne sa consigne avant les choix
    return `<section aria-label="${t('ecran', { i: i + 1, n: total })}">${scenes[i] === vote ? dit + scene : scene + dit}</section>`;
  }).join('')}
  <section aria-label="${t('ecran', { i: total, n: total })}"><div class="dit"><h3>${t('gang_titre')}</h3><p>${t('gang_texte')}</p></div>${modes()}</section>
</div>
<div class="pied"><div class="points" aria-hidden="true">${'<i></i>'.repeat(total)}</div>
  <button type="button" class="btn vide" data-a="precedent">${t('precedent')}</button>
  <button type="button" class="btn" data-a="suivant">${t('suivant')}</button>
  <a class="btn" href="${esc(j.url)}">${t('jouer', { jeu: x.nom })}</a></div>`;
  boite.querySelector('.ecrans').addEventListener('scroll', e => {
    const n = Math.round(e.target.scrollLeft / (e.target.clientWidth || 1));
    if (n !== pas) { pas = n; situer(); }
  }, { passive: true });
  if (!boite.open) boite.showModal ? boite.showModal() : boite.setAttribute('open', '');
  situer();
  boite.querySelector('.ecrans').scrollLeft = 0;
  boite.querySelector('[data-a=suivant]').focus({ preventScroll: true });
}
// Un seul écran à la fois est actif pour le clavier et les lecteurs d'écran.
function situer() {
  const q = s => boite.querySelector(s), dernier = pas === total - 1, focus = document.activeElement;
  boite.querySelectorAll('.ecrans>section').forEach((s, i) => { s.inert = i !== pas; });
  boite.querySelectorAll('.points i').forEach((p, i) => p.classList.toggle('ici', i === pas));
  q('[data-a=precedent]').hidden = pas === 0;
  q('[data-a=suivant]').hidden = dernier;
  q('.pied a').hidden = !dernier;
  q('[data-a=fermer]').textContent = dernier ? T.fermer : T.passer;
  if (focus?.hidden) (dernier ? q('.pied a') : q('[data-a=suivant]')).focus({ preventScroll: true });
}
function aller(n) {
  n = Math.max(0, Math.min(total - 1, n));
  if (n === pas) return;
  const e = boite.querySelector('.ecrans');
  pas = n; situer();
  e.children[n].scrollTop = 0;
  // Saut direct : un défilement animé ferait repasser « pas » par les écrans du milieu.
  e.scrollLeft = n * e.clientWidth;
}
function choisir(b) {
  const x = T.jeux[jeu.id], i = +b.dataset.choix, role = jeu.essai[i], nom = x.essai.noms[i];
  boite.querySelectorAll('.bulles button').forEach(y => { y.classList.toggle('choisie', y === b); y.setAttribute('aria-pressed', y === b); });
  const v = boite.querySelector('.verdict');
  v.textContent = mettre(role === 'vraie' ? x.essai.vraie : role === 'maison' ? x.essai.maison : x.essai.autre, { nom, pts: nb(role === 'vraie' ? jeu.points[0] : jeu.points.at(-1)) });
  v.classList.toggle('oui', role === 'vraie');
}

// L'adresse décide de ce qui est ouvert : le bouton Retour du cell ferme donc le tutoriel.
function suivreAdresse() {
  const j = JEUX.find(j => location.hash === '#tuto-' + j.id);
  if (j) { if (jeu !== j) ouvrir(j); return; }
  if (!jeu) return;
  const ancien = jeu; jeu = null;
  if (boite.open) boite.close ? boite.close() : boite.removeAttribute('open');
  document.querySelector(`[href="#tuto-${ancien.id}"]`)?.focus({ preventScroll: true });
}
function fermer() {
  try { history.replaceState(null, '', '#jeux'); } catch { location.hash = 'jeux'; }
  suivreAdresse();
}
boite.addEventListener('cancel', e => { e.preventDefault(); fermer(); });
boite.addEventListener('close', () => { if (jeu) fermer(); });
boite.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.choix) choisir(b);
  else ({ fermer, suivant: () => aller(pas + 1), precedent: () => aller(pas - 1) })[b.dataset.a]?.();
});
boite.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { e.preventDefault(); aller(pas + 1); } if (e.key === 'ArrowLeft') { e.preventDefault(); aller(pas - 1); } });
self.addEventListener('resize', () => { if (jeu) { const e = boite.querySelector('.ecrans'); e.scrollLeft = pas * e.clientWidth; } });
self.addEventListener('hashchange', suivreAdresse);
suivreAdresse();
})();
