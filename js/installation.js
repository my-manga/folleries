/* Folleries : mettre la page sur l'écran d'accueil comme une application.
   Le bouton est toujours là, sauf dans l'application elle-même. Si le navigateur offre l'installation, un toucher la lance;
   sinon, il ouvre la marche à suivre (#installer), parce que Chrome attend un toucher et une trentaine de secondes avant d'offrir,
   et qu'un lien ouvert à partir d'une autre application n'est pas dans le vrai Chrome. */
(() => {
const LANGUES = self.FOLLERIES_TEXTES, T = LANGUES[document.documentElement.lang] || Object.values(LANGUES)[0];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const ua = navigator.userAgent;
const mode = m => !!self.matchMedia && matchMedia(`(display-mode:${m})`).matches;
// FolleriesApp : le nom que l'application Android ajoute à son navigateur.
const dansApplication = /FolleriesApp\//.test(ua) || navigator.standalone === true || mode('standalone') || mode('fullscreen');

if ('serviceWorker' in navigator && location.protocol === 'https:') addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));

const bouton = document.querySelector('.installer'), dit = document.querySelector('.installe');
if (dansApplication) return;
bouton.hidden = false;

const appareil = /Android/i.test(ua) ? 'android' : /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1) ? 'iphone' : 'ordi';
const ici = location.origin + location.pathname;
// Ouvre la même page dans le vrai Chrome, même à partir de l'onglet d'une autre application.
const versChrome = `intent://${ici.replace(/^https?:\/\//, '')}#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url=${encodeURIComponent(ici)};end`;

const boite = document.createElement('dialog');
boite.className = 'aide-install';
boite.setAttribute('aria-labelledby', 'aide-titre');
boite.innerHTML = `
<div class="barre"><h2 id="aide-titre">${esc(T.inst_titre)}</h2><button type="button" class="btn vide petit" data-i="fermer">${esc(T.fermer)}</button></div>
<div class="aide">
  <button type="button" class="btn" data-i="maintenant" hidden>${esc(T.inst_maintenant)}</button>
  <ol>${T.inst_etapes[appareil].map((e, i) => `<li>${esc(e)}${appareil === 'android' && !i ? `<a class="btn" href="${esc(versChrome)}">${esc(T.inst_chrome)}</a>` : ''}</li>`).join('')}</ol>
</div>`;
document.getElementById('app').append(boite);
const maintenant = boite.querySelector('[data-i=maintenant]');

let offre = null;
async function lancer() {
  const o = offre; offre = null; maintenant.hidden = true;
  o.prompt();
  try { await o.userChoice; } catch {}
}
addEventListener('beforeinstallprompt', e => { e.preventDefault(); offre = e; maintenant.hidden = false; });
addEventListener('appinstalled', () => { offre = null; bouton.hidden = true; dit.hidden = false; fermer(); });
bouton.addEventListener('click', () => { if (offre) lancer(); else location.hash = 'installer'; });
boite.addEventListener('click', e => {
  const a = e.target.closest('[data-i]')?.dataset.i;
  if (a === 'fermer') fermer();
  if (a === 'maintenant' && offre) lancer();
});

// L'adresse décide, comme pour les tutoriels : le bouton Retour du cell ferme la marche à suivre.
function suivre() {
  const voulue = location.hash === '#installer';
  if (voulue && !boite.open) boite.showModal ? boite.showModal() : boite.setAttribute('open', '');
  if (!voulue && boite.open) { boite.close ? boite.close() : boite.removeAttribute('open'); bouton.focus({ preventScroll: true }); }
}
function fermer() {
  if (location.hash !== '#installer') return;
  try { history.replaceState(null, '', '#jeux'); } catch { location.hash = 'jeux'; }
  suivre();
}
boite.addEventListener('cancel', e => { e.preventDefault(); fermer(); });
boite.addEventListener('close', fermer);
addEventListener('hashchange', suivre);
suivre();
})();
