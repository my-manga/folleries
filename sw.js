/* Folleries : garde une copie de la page d'accueil pour l'ouvrir sans Internet.
   Réseau d'abord : en ligne, on prend toujours la dernière version publiée. Les jeux ne passent pas par ici. */
const V = 'folleries-7';
const BASE = ['./', 'finition.css?v=10', 'style.css?v=10', 'langues/fr-CA.js?v=10', 'langues/finition.fr-CA.js?v=10', 'js/finition.js?v=10', 'js/dessins.js?v=10', 'js/jeux.js?v=10', 'js/folleries.js?v=10', 'js/installation.js?v=10', 'langues/groupe.fr-CA.js?v=10', 'js/groupe.js?v=10', 'js/gang.js?v=10', 'js/code.js?v=10', 'groupe.json', 'manifest.webmanifest', 'icones/icone-192.png', 'icones/icone-512.png'];
self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(V).then(c => c.addAll(BASE.map(u => new Request(u, { cache: 'reload' })))).catch(() => {}));
});
// Le domaine est partagé avec les jeux : on efface seulement nos vieilles copies.
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(l => Promise.all(l.filter(k => k.startsWith('folleries-') && k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())
));
const delai = (p, ms) => new Promise((oui, non) => { const t = setTimeout(() => non(new Error('lent')), ms); p.then(r => { clearTimeout(t); oui(r); }, e => { clearTimeout(t); non(e); }); });
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url), page = r.mode === 'navigate';
  if (r.method !== 'GET' || u.pathname.endsWith('.apk')) return;   // l'application Android : jamais en copie, jamais prise pour la page
  const nous = u.href.startsWith(self.registration.scope), polices = /^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if (!nous && !polices) return;
  e.respondWith((async () => {
    const c = await caches.open(V);
    try {
      const rep = await delai(fetch(r, nous ? { cache: 'no-cache' } : undefined), page ? 6000 : 10000);
      if (rep.ok || rep.type === 'opaque') c.put(page ? './' : r, rep.clone()).catch(() => {});
      return rep;
    } catch (err) {
      const copie = await c.match(page ? './' : r);
      if (copie) return copie;
      throw err;
    }
  })());
});
