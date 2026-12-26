/* NODE_PATH=<dossier avec jsdom>/node_modules node tests/page.test.js */
const { JSDOM, VirtualConsole } = require('jsdom'), fs = require('fs'), path = require('path'), assert = require('assert');
const racine = path.join(__dirname, '..'), lire = f => fs.readFileSync(path.join(racine, f), 'utf8');
const html = lire('index.html').replace(/<link[^>]*>/g, '');
const scripts = [...html.matchAll(/<script src="([^"]+)">/g)].map(m => m[1]);
const TROU = /undefined|\bNaN\b|\{\w+\}/;

function page(hash = '', ua) {
  const erreurs = [], vc = new VirtualConsole();
  vc.on('jsdomError', e => erreurs.push(e.message));
  const d = new JSDOM(html.replace(/<script src[^>]*><\/script>/g, ''), { url: 'https://exemple.test/folleries/' + hash, runScripts: 'outside-only', pretendToBeVisual: true, virtualConsole: vc });
  const w = d.window, P = w.HTMLDialogElement.prototype;
  P.showModal = function () { this.setAttribute('open', ''); };
  P.close = function () { this.removeAttribute('open'); this.dispatchEvent(new w.Event('close')); };
  if (ua) Object.defineProperty(w.navigator, 'userAgent', { value: ua });
  for (const s of scripts) w.eval(lire(s.split('?')[0]));
  return { w, doc: w.document, $: s => w.document.querySelector(s), $$: s => [...w.document.querySelectorAll(s)], erreurs };
}
const pause = () => new Promise(r => setTimeout(r, 30));

async function essayer() {
  let p = page();
  const jeux = p.w.FOLLERIES_JEUX, T = p.w.FOLLERIES_TEXTES;
  // chaque jeu a tous ses textes, dans chaque langue
  for (const [l, x] of Object.entries(T)) for (const j of jeux) {
    const g = x.jeux[j.id];
    assert(g, `${l} : textes de ${j.id}`);
    assert.equal(g.essai.choix.length, j.essai.length);
    assert.equal(g.points.length, j.points.length);
    assert.equal(g.etapes.length, 3);
    assert.equal(j.essai.filter(r => r === 'moi').length, 1);
    j.essai.forEach((r, i) => assert.equal(!!g.essai.noms[i], r === '', `${j.id} : nom de la bulle ${i}`));
  }
  assert.equal(p.$$('.affiche').length, jeux.length);
  assert(!TROU.test(p.doc.body.innerHTML));

  for (const j of jeux) {
    assert.equal(p.$(`#${j.id} a.btn`).href, j.url);
    p.w.location.hash = 'tuto-' + j.id; await pause();
    const b = p.$('dialog');
    assert(b.open);
    assert.equal(p.$$('.ecrans>section').length, 4);
    assert(!TROU.test(b.innerHTML));
    for (const [i, r] of [...j.essai].entries()) {
      const c = p.$(`[data-choix="${i}"]`);
      assert.equal(c.disabled, r === 'moi');
      if (r === 'moi') continue;
      c.click();
      const v = p.$('.verdict');
      assert(v.textContent.length > 10 && !v.textContent.includes('{'));
      assert.equal(v.classList.contains('oui'), r === 'vraie');
      console.log(j.id, '|', c.textContent, '|', v.textContent);
    }
    for (let i = 0; i < 4; i++) {
      assert.deepEqual(p.$$('.ecrans>section').map(s => !!s.inert), [0, 1, 2, 3].map(k => k !== i));
      assert.equal(p.$('[data-a=precedent]').hidden, i === 0);
      assert.equal(p.$('.pied a').hidden, i < 3);
      assert.equal(p.$('[data-a=suivant]').hidden, i === 3);
      if (i < 3) p.$('[data-a=suivant]').click();
    }
    assert.equal(p.$('.pied a').href, j.url);
    p.$('[data-a=precedent]').click();
    assert(p.$('.pied a').hidden);
    p.$('[data-a=fermer]').click(); await pause();
    assert(!b.open);
    assert.equal(p.w.location.hash, '#jeux');
  }
  // bouton Retour du cell, touche Échap, passage direct d'un tutoriel à l'autre
  p.w.location.hash = 'tuto-menteries'; await pause();
  p.w.history.back(); await pause(); await pause();
  assert(!p.$('dialog').open);
  p.w.location.hash = 'tuto-menteries'; await pause();
  p.$('dialog').dispatchEvent(new p.w.Event('cancel', { cancelable: true }));
  assert(!p.$('dialog').open);
  p.w.location.hash = 'tuto-menteries'; await pause();
  p.w.location.hash = 'tuto-niaiseries'; await pause();
  assert.equal(p.$('#tuto-nom').textContent, 'Niaiseries');
  assert.deepEqual(p.erreurs, []);
  // texte grossi par le cell (vue web d'Android) : un nom trop large rapetisse, un nom qui rentre bouge pas
  { const H = p.w.HTMLElement.prototype; Object.defineProperty(p.w.Element.prototype, 'clientWidth', { configurable: true, get: () => 200 }); Object.defineProperty(H, 'offsetWidth', { configurable: true, get() { return this.textContent === 'Menteries' ? 300 : 150; } });
    p.w.dispatchEvent(new p.w.Event('resize')); assert.equal(p.$('#menteries h2').style.getPropertyValue('--k'), '0.666'); assert.equal(p.$('#niaiseries h2').style.getPropertyValue('--k'), ''); }
  // arrivée directe sur un tutoriel, adresse inconnue
  assert(page('#tuto-niaiseries').$('dialog').open);
  assert(!page('#tuto-autre').$('dialog').open);
  assert.equal(page('#tuto-vacheries').$('#tuto-nom').textContent, 'Moqueries');   // l'ancien nom mène au bon tutoriel
  // application installable : manifeste lié, icônes présentes et de la bonne taille
  const lien = lire('index.html').match(/<link rel="manifest" href="([^"]+)">/);
  assert(lien, 'lien vers le manifeste');
  const M = JSON.parse(lire(lien[1]));
  assert.equal(M.display, 'standalone');
  assert(M.start_url.startsWith(M.scope) && M.name && M.short_name);
  for (const t of ['192x192', '512x512']) assert(M.icons.some(i => i.sizes === t && i.purpose === 'any'), 'icône ' + t);
  assert(M.icons.some(i => i.purpose === 'maskable'));
  for (const i of M.icons) {
    const b = fs.readFileSync(path.join(racine, i.src));
    assert.equal(b.toString('latin1', 1, 4), 'PNG', i.src);
    assert.equal(`${b.readUInt32BE(16)}x${b.readUInt32BE(20)}`, i.sizes, i.src);
  }
  // Android : le bouton télécharge l'application et ouvre la marche à suivre; rien ne passe par Chrome
  const ANDROID = 'Mozilla/5.0 (Linux; Android 16; Pixel 9) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Mobile Safari/537.36';
  p = page('', ANDROID);
  const bouton = p.$('.installer'), aide = p.$('.aide-install');
  assert(!bouton.hidden && !aide.open && p.$('.installe').hidden);
  assert.equal(bouton.getAttribute('href'), 'Folleries.apk'); assert.equal(bouton.download, 'Folleries.apk');
  const apk = fs.readFileSync(path.join(racine, 'Folleries.apk'));
  assert.equal(apk.toString('latin1', 0, 2), 'PK'); assert(apk.includes('APK Sig Block 42'), 'application signée');
  bouton.addEventListener('click', e => e.preventDefault());   // jsdom ne télécharge pas
  bouton.click(); await new Promise(r => setTimeout(r, 500));
  assert(aide.open && p.w.location.hash === '#installer');
  assert(!TROU.test(aide.innerHTML) && !/chrome/i.test(aide.innerHTML));
  assert.equal(p.$$('.aide li').length, 3); assert.equal(p.$('.aide a.btn').getAttribute('href'), 'Folleries.apk');
  const offrir = q => { const ev = new q.w.Event('beforeinstallprompt', { cancelable: true }); ev.fois = 0; ev.prompt = () => { ev.fois++; }; ev.userChoice = Promise.resolve({ outcome: 'dismissed' }); q.w.dispatchEvent(ev); return ev; };
  assert(offrir(p).defaultPrevented && !p.$('[data-i=maintenant]'));
  p.$('[data-i=fermer]').click(); await pause();
  assert(!aide.open && !bouton.hidden);
  assert.deepEqual(p.erreurs, []);
  // iPhone et ordi : pas de fichier Android, leur propre marche à suivre
  for (const ua of ['Mozilla/5.0 (iPhone; CPU iPhone OS 19_0 like Mac OS X)', 'Mozilla/5.0 (Windows NT 10.0)']) {
    p = page('', ua); const b = p.$('.installer');
    assert(!b.hidden && b.textContent.length > 5 && !p.$('[href$=".apk"]'));
    b.click(); await pause();
    assert(p.$('.aide-install').open && !TROU.test(p.$('.aide-install').innerHTML)); assert.equal(p.$$('.aide li').length, 3);
  }
  const ev = offrir(p), m = p.$('[data-i=maintenant]');
  assert(!m.hidden); m.click(); await pause(); assert(ev.fois === 1 && m.hidden);
  p.w.dispatchEvent(new p.w.Event('appinstalled')); await pause();
  assert(p.$('.installer').hidden && !p.$('.aide-install').open && !p.$('.installe').hidden);
  // dans l'application Android : rien à télécharger, tout le reste marche
  p = page('', ANDROID + ' FolleriesApp/1');
  assert(p.$('.installer').hidden && !p.$('.aide-install') && !p.$('[href$=".apk"]') && p.$$('.affiche').length === jeux.length);
  // un code suffit : le mot dit le jeu
  const listeJeux = JSON.parse(lire('groupe.json')), mots = listeJeux.flatMap(j => j.codes);
  assert.equal(new Set(mots).size, mots.length, 'un mot de code sert à un seul jeu'); assert.deepEqual(listeJeux.map(j => j.id), jeux.map(j => j.id));
  const avecCode = async (h, ecrit) => {
    const q = page(h), parti = []; q.w.FolleriesGroupe.charger = async () => listeJeux.map(x => x); q.w.FolleriesGroupe.liste = () => listeJeux; q.w.FOLLERIES_ALLER = u => parti.push(u);
    // la page est déjà bâtie : on refait la boîte avec la liste et une sortie qu'on voit
    q.$('.boite-code').remove(); q.w.eval(lire('js/code.js')); if (!ecrit) { await pause(); return { q, parti }; }
    q.$('.avec-code') && (q.w.location.hash = 'code'); await pause(); assert(q.$('.boite-code').open);
    q.$('#le-code').value = ecrit; q.$('.boite-code form').dispatchEvent(new q.w.Event('submit', { cancelable: true, bubbles: true })); await pause();
    return { q, parti };
  };
  for (const [e, u] of [['pantoufe 14', 'niaiseries/?c=PANTOUFE14'], ['Mystère-22', 'supercheries/?c=MYSTERE22'], ['poutine11', 'moqueries/?c=POUTINE11'], ['TOURTI46', 'menteries/?c=TOURTI46']])
    assert.deepEqual((await avecCode('', e)).parti, ['https://exemple.test/' + u]);
  { const { q, parti } = await avecCode('', 'PANTOUFLE14'); assert.deepEqual(parti, []); assert(/existe pas/.test(q.$('.code-err').textContent)); q.$('.code-err button').click(); await pause(); assert.deepEqual(parti, ['https://exemple.test/niaiseries/?c=PANTOUFE14']); }
  for (const [e, m] of [['', /Écris le code/], ['MOUTON', /deux chiffres/], ['XYZABC12', /existe pas/]]) { const { q, parti } = await avecCode('', e || ' '); assert.deepEqual(parti, []); assert(m.test(q.$('.code-err').textContent), e); }
  assert.deepEqual((await avecCode('?c=galoche96')).parti, ['https://exemple.test/niaiseries/?c=GALOCHE96']);

  // copie hors ligne : chaque fichier de la liste existe, et chaque script de la page y est
  const base = eval(lire('sw.js').match(/const BASE = (\[.*\]);/)[1]);
  for (const f of base) assert(f === './' || fs.existsSync(path.join(racine, f.split('?')[0])), 'sw.js : ' + f);
  for (const s of scripts) assert(base.includes(s), 'sw.js : ' + s);
  assert(!base.some(f => f.endsWith('.apk')) && lire('sw.js').includes("endsWith('.apk')"));
  assert(base.includes(lire('index.html').match(/href="(style\.css[^"]*)"/)[1]) && base.includes(lire('index.html').match(/href="(finition\.css[^"]*)"/)[1]));
  assert.deepEqual(p.erreurs, []);
  console.log('Tout passe.');
}
essayer().then(() => process.exit(0), e => { console.error(e); process.exit(1); });
