/* Folleries : un code suffit. Le mot du code dit le jeu (groupe.json, « codes »), et on y va avec le code déjà écrit.
   Si la gang a changé de jeu depuis, c'est le jeu lui-même qui suit (voir groupe.js) : ici, aucun réseau à attendre.
   #code ouvre la boîte; ?c=PANTOUFE14 y va tout seul. */
(() => {
const G = self.FolleriesGroupe, LANGUES = self.FOLLERIES_TEXTES, T = LANGUES[document.documentElement.lang] || Object.values(LANGUES)[0];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const net = s => String(s || '').normalize('NFD').replace(/[^\p{L}\p{N}]/gu, '').toUpperCase().slice(0, 14);
const aller = self.FOLLERIES_ALLER || (u => location.assign(u));

// une lettre de trop, de moins ou de travers (deux dans un long mot)
function ecart(a, b) {
  let l = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) { const n = [i]; for (let j = 1; j <= b.length; j++) n[j] = Math.min(l[j] + 1, n[j - 1] + 1, l[j - 1] + (a[i - 1] !== b[j - 1])); l = n; }
  return l[b.length];
}
const chercher = (code, liste) => {
  const mot = code.replace(/\d.*$/, ''), fin = code.slice(mot.length), tout = liste.flatMap(j => (j.codes || []).map(c => ({ c, id: j.id })));
  const x = tout.find(x => x.c === mot); if (x && fin) return { id: x.id, code };
  if (x || !fin) return { err: 'code_chiffres' };
  const p = tout.map(x => ({ ...x, e: ecart(mot, x.c) })).sort((a, b) => a.e - b.e)[0];
  return { err: 'code_inconnu', ...(p && p.e <= (p.c.length > 6 ? 2 : 1) && { presque: p.c + fin }) };
};

const boite = document.createElement('dialog');
boite.className = 'boite-code'; boite.setAttribute('aria-labelledby', 'code-titre');
boite.innerHTML = `
<div class="barre"><h2 id="code-titre">${esc(T.code_titre)}</h2><button type="button" class="btn vide petit" data-c="fermer">${esc(T.fermer)}</button></div>
<form class="aide" novalidate><label for="le-code">${esc(T.code_texte)}</label>
  <input id="le-code" maxlength="16" autocapitalize="characters" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="go" placeholder="${esc(T.code_exemple)}">
  <p class="code-err" role="alert"></p><button class="btn">${esc(T.code_go)}</button></form>`;
document.getElementById('app').append(boite);
const champ = boite.querySelector('input'), err = boite.querySelector('.code-err');
const dire = (k, presque) => {
  err.textContent = k ? T[k] : ''; if (!presque) return;
  const b = document.createElement('button'); b.type = 'button'; b.className = 'btn vide petit'; b.textContent = T.code_presque.replace('{code}', presque); b.addEventListener('click', () => { champ.value = presque; embarquer(); }); err.append(b);
};
async function embarquer() {
  const code = net(champ.value); if (!code) { dire('code_vide'); return champ.focus(); }
  const liste = G.liste() || await G.charger(); if (!liste) return dire('code_reseau');
  const x = chercher(code, liste); if (x.err) { dire(x.err, x.presque); return champ.focus(); }
  dire(''); G.effacer();   // on rejoint une autre gang : celle d'avant suit pas
  aller(new URL('../' + x.id + '/?c=' + encodeURIComponent(x.code), location.href.replace(/[?#].*$/, '')).href);
}
boite.querySelector('form').addEventListener('submit', e => { e.preventDefault(); embarquer(); });
champ.addEventListener('input', () => dire(''));

// L'adresse décide, comme pour les tutoriels : le bouton Retour du cell ferme la boîte.
function suivre() {
  const voulue = location.hash === '#code';
  if (voulue && !boite.open) { dire(''); boite.showModal ? boite.showModal() : boite.setAttribute('open', ''); champ.focus(); }
  if (!voulue && boite.open) boite.close ? boite.close() : boite.removeAttribute('open');
}
function fermer() { if (location.hash !== '#code') return; try { history.replaceState(null, '', '#jeux'); } catch { location.hash = 'jeux'; } suivre(); }
boite.addEventListener('click', e => { if (e.target.closest('[data-c=fermer]')) fermer(); });
boite.addEventListener('cancel', e => { e.preventDefault(); fermer(); }); boite.addEventListener('close', fermer);
addEventListener('hashchange', suivre); suivre();
let c = ''; try { c = new URLSearchParams(location.search).get('c') || ''; } catch {}
if (c) { champ.value = net(c); G.charger().then(l => { if (l && !chercher(net(c), l).err) return embarquer(); location.hash = 'code'; }); }
self.FolleriesCode = { chercher, net };
})();
