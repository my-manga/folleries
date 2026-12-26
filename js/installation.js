/* Folleries : avoir les jeux sur son cell.
   Android : le bouton télécharge l'application (Folleries.apk) et montre comment l'installer. On ne passe pas par Chrome.
   iPhone : la marche à suivre de Safari. Ordi : quoi ouvrir sur son cell. Rien de tout ça dans l'application elle-même. */
(() => {
const LANGUES = self.FOLLERIES_TEXTES, T = LANGUES[document.documentElement.lang] || Object.values(LANGUES)[0];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const ua = navigator.userAgent;
const mode = m => !!self.matchMedia && matchMedia(`(display-mode:${m})`).matches;
// FolleriesApp : le nom que l'application Android ajoute à son navigateur.
const dansApplication = /FolleriesApp\//.test(ua) || navigator.standalone === true || mode('standalone') || mode('fullscreen');

if ('serviceWorker' in navigator && location.protocol === 'https:') addEventListener('load', () => {
  navigator.serviceWorker.register('sw.js').catch(() => {});
  // Chaque jeu garde sa propre copie. On les prépare d'ici, une fois la page tranquille : ouvrir Folleries une fois suffit pour partir au chalet.
  if (!navigator.connection?.saveData) setTimeout(() => { for (const j of self.FOLLERIES_JEUX) if (j.url.startsWith(location.origin + '/')) navigator.serviceWorker.register(j.url + 'sw.js', { scope: j.url }).catch(() => {}); }, 4000);
});

const bouton = document.querySelector('.installer'), dit = document.querySelector('.installe');
if (dansApplication) return;
bouton.hidden = false;

const appareil = /Android/i.test(ua) ? 'android' : /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1) ? 'iphone' : 'ordi';
const APK = 'Folleries.apk', android = appareil === 'android';
bouton.textContent = T.installer[appareil];
if (android) { bouton.href = APK; bouton.download = APK; }

const boite = document.createElement('dialog');
boite.className = 'aide-install';
boite.setAttribute('aria-labelledby', 'aide-titre');
boite.innerHTML = `
<div class="barre"><h2 id="aide-titre">${esc(T.inst_titre)}</h2><button type="button" class="btn vide petit" data-i="fermer">${esc(T.fermer)}</button></div>
<div class="aide">
  <p>${esc(T.inst_intro[appareil])}</p>
  <ol>${T.inst_etapes[appareil].map(e => `<li>${esc(e)}</li>`).join('')}</ol>
  ${T.inst_note[appareil] ? `<p>${esc(T.inst_note[appareil])}</p>` : ''}
  ${android ? `<a class="btn" href="${APK}" download="${APK}">${esc(T.inst_encore)}</a>` : `<button type="button" class="btn" data-i="maintenant" hidden>${esc(T.inst_maintenant)}</button>`}
</div>`;
document.getElementById('app').append(boite);
const maintenant = boite.querySelector('[data-i=maintenant]');

let offre = null;
async function lancer() {
  const o = offre; offre = null; maintenant.hidden = true;
  o.prompt();
  try { await o.userChoice; } catch {}
}
// Sur Android, on retient l'offre du navigateur sans la montrer : deux façons d'installer mêleraient tout le monde.
addEventListener('beforeinstallprompt', e => { e.preventDefault(); if (maintenant) { offre = e; maintenant.hidden = false; } });
addEventListener('appinstalled', () => { offre = null; bouton.hidden = true; dit.hidden = false; fermer(); });
// Le lien télécharge de lui-même; la marche à suivre s'ouvre par-dessus.
if (android) bouton.addEventListener('click', () => setTimeout(() => { location.hash = 'installer'; }, 400));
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
