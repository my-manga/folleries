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
const teinte = j => `--jour:${j.fond};--nuit:${j.nuit};--sur:${j.sur};--ombre:${j.ombre};--accent:${j.accent};--sur-accent:${j.surAccent};--police:${j.police}`;
const trou = (phrase, dedans = '') => esc(phrase).replace('____', `<span class="trou">${esc(dedans)}</span>`);

// ---------- accueil : un gros bouton par jeu, les quatre dans le même écran ----------
const affiche = (j, i) => { const x = T.jeux[j.id]; return `
<article class="affiche" id="${j.id}" style="${esc(teinte(j))};--corps:${j.corps};--i:${i}">
  <div class="tete">${Dessins.mascotte(j.mascotte, esc(x.mascotte))}</div>
  <div class="corps">
    <h2><span>${esc(x.nom)}</span></h2>
    <p class="but">${esc(x.gagner)}</p>
    <p class="accroche">${esc(x.accroche)}</p>
    <p class="nb">${t('joueurs', { min: j.joueurs[0], max: j.joueurs[1] })}</p>
    <div class="gestes"><a class="btn" href="${esc(j.url)}" aria-label="${t('jouer', { jeu: x.nom })}">${t('jouer_court')}</a><a class="btn vide" href="#tuto-${j.id}" aria-label="${t('tuto', { jeu: x.nom })}">${t('tuto_court')}</a></div>
  </div>
</article>`; };
const modes = () => `<ul class="modes">${T.modes.map((m, i) => `<li>${Dessins.mode(i)}<div><h3>${esc(m.titre)}</h3><p>${esc(m.texte)}</p></div></li>`).join('')}</ul>`;

app.innerHTML = `
<div class="scene-jeux">
<header>${Dessins.guirlande()}<h1><b>${[...T.titre].map(c => `<i>${esc(c)}</i>`).join('')}</b></h1><p>${t('accroche')}</p><div class="haut"><a class="btn petit avec-code" href="#code">${t('code_bouton')}</a><a class="btn petit installer" href="#installer" hidden></a></div><p class="installe" role="status" hidden>${t('inst_fait')}</p></header>
<main class="affiches">${JEUX.map(affiche).join('')}</main>
</div>
<section class="facons">
  <h2>${t('facons')}</h2><p>${t('facons_texte')}</p>${modes()}
  <div class="aussi">${['invite', 'suivre', 'sansnet', 'enfants'].map(k => `<div><h3>${t(k)}</h3><p>${t(k + '_texte')}</p></div>`).join('')}</div>
</section>
<dialog id="tuto" aria-labelledby="tuto-nom"></dialog>`;
self.FolleriesFinition?.installer(app);
// Les noms se mesurent et rapetissent pour rentrer dans leur colonne, peu importe la police arrivée, la largeur ou le texte grossi par le cell.
function ajuster() {
  const scene = app.querySelector('.scene-jeux'); app.classList.remove('serre');
  const l = [...app.querySelectorAll('h1,.affiche h2')]; l.forEach(h => h.style.removeProperty('--k'));
  const k = l.map(h => { const s = getComputedStyle(h), place = h.clientWidth - parseFloat(s.paddingLeft || 0) - parseFloat(s.paddingRight || 0), large = h.firstElementChild.offsetWidth; const p = h.localName === 'h1' ? place * .95 : place; return large > p && p > 0 ? Math.floor(p / large * 1000) / 1000 : 1; });
  l.forEach((h, i) => { if (k[i] < 1) h.style.setProperty('--k', k[i]); });
  if (innerWidth < 900 && scene.offsetHeight > innerHeight) app.classList.add('serre');
}
ajuster(); self.addEventListener('resize', ajuster); self.addEventListener('pageshow', ajuster);
document.fonts?.ready.then(ajuster); document.fonts?.addEventListener?.('loadingdone', ajuster);
// Le jeu touché envahit l'écran pendant que sa page arrive. Rien n'attend l'animation; elle s'efface si on revient en arrière.
let part = 0;
const rester = () => { clearTimeout(part); document.querySelector('.part')?.remove(); };
const partir = a => {
  const carte = a.closest('.affiche,#tuto'); if (!carte) return;
  rester(); const v = document.createElement('div'), r = a.getBoundingClientRect(); v.className = 'part'; v.setAttribute('aria-hidden', 'true');
  v.style.cssText = carte.style.cssText + `;--x:${r.left + r.width / 2}px;--y:${r.top + r.height / 2}px`; v.innerHTML = Dessins.mascotte((JEUX.find(j => j.id === carte.id) || jeu).mascotte);
  (carte.id === 'tuto' ? carte : app).append(v); part = setTimeout(rester, 7000);
};
document.addEventListener('click', e => { const a = e.target.closest?.('a.btn:not(.vide)'); if (a && !e.defaultPrevented && !e.ctrlKey && !e.metaKey && !e.shiftKey) partir(a); });
self.FolleriesPartir = partir;   // gang.js s'en sert quand la gang suit
self.addEventListener('pageshow', rester); self.addEventListener('pagehide', e => { if (e.persisted) rester(); });
app.querySelector('h1').setAttribute('aria-label', T.titre);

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
  boite.style.setProperty('--corps', j.corps);
  if (!boite.open) boite.showModal ? boite.showModal() : boite.setAttribute('open', '');
  situer(); dessinPetit(); document.fonts?.ready.then(dessinPetit);
  boite.querySelector('.ecrans').scrollLeft = 0;
  boite.querySelector('[data-a=suivant]').focus({ preventScroll: true });
}
// Sur un petit écran ou avec du texte grossi, c'est le dessin qui rapetisse, pas l'explication.
function dessinPetit() {
  for (const d of boite.querySelectorAll('.ecrans .scene:not(.vote)')) {
    d.style.zoom = ''; const s = d.parentNode, trop = s.scrollHeight - s.clientHeight, h = d.offsetHeight;
    if (trop > 0 && h > 0) d.style.zoom = Math.max(.6, (h - trop) / h).toFixed(3);
  }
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
  const j = JEUX.find(j => location.hash === '#tuto-' + j.id || j.ancien && location.hash === '#tuto-' + j.ancien);
  if (j) { if (jeu !== j) ouvrir(j); return; }
  if (!jeu) return;
  const ancien = jeu; jeu = null; ouvertIci = false;
  if (boite.open) boite.close ? boite.close() : boite.removeAttribute('open');
  document.querySelector(`[href="#tuto-${ancien.id}"]`)?.focus({ preventScroll: true });
}
// Ouvert d'ici, le tutoriel a ajouté une page à l'historique : on la retire, sinon le bouton Retour semble mort après.
let ouvertIci = false;
document.addEventListener('click', e => { if (e.target.closest('a[href^="#tuto-"]')) ouvertIci = true; });
function fermer() {
  if (ouvertIci) { ouvertIci = false; history.back(); return; }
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
self.addEventListener('resize', () => { if (jeu) { dessinPetit(); const e = boite.querySelector('.ecrans'); e.scrollLeft = pas * e.clientWidth; } });
self.addEventListener('hashchange', suivreAdresse);
suivreAdresse();
})();
