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
  for (const s of scripts) w.eval(lire(s));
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
  // arrivée directe sur un tutoriel, adresse inconnue
  assert(page('#tuto-niaiseries').$('dialog').open);
  assert(!page('#tuto-autre').$('dialog').open);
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
  // bouton d'installation : toujours là; lance l'offre du navigateur s'il y en a une, sinon montre la marche à suivre
  const ANDROID = 'Mozilla/5.0 (Linux; Android 16; Pixel 9) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Mobile Safari/537.36';
  p = page('', ANDROID);
  const bouton = p.$('.installer'), aide = p.$('.aide-install');
  assert(!bouton.hidden && !aide.open && p.$('.installe').hidden);
  bouton.click(); await pause();
  assert(aide.open && p.w.location.hash === '#installer');
  assert(!TROU.test(aide.innerHTML));
  assert.equal(p.$$('.aide li').length, 3);
  assert.match(p.$('.aide li a').getAttribute('href'), /^intent:\/\/exemple\.test\/folleries\/#Intent;scheme=https;package=com\.android\.chrome;.*;end$/);
  assert(p.$('[data-i=maintenant]').hidden);
  let lancee = 0;
  const ev = new p.w.Event('beforeinstallprompt', { cancelable: true });
  ev.prompt = () => { lancee++; }; ev.userChoice = Promise.resolve({ outcome: 'dismissed' });
  p.w.dispatchEvent(ev);
  assert(ev.defaultPrevented && !p.$('[data-i=maintenant]').hidden);
  p.$('[data-i=maintenant]').click(); await pause();
  assert.equal(lancee, 1); assert(p.$('[data-i=maintenant]').hidden);
  p.$('[data-i=fermer]').click(); await pause();
  assert(!aide.open && !bouton.hidden);
  p.w.dispatchEvent(ev); bouton.click(); await pause();
  assert.equal(lancee, 2); assert(!aide.open);
  bouton.click(); await pause(); assert(aide.open);   // offre refusée : la marche à suivre
  p.w.dispatchEvent(new p.w.Event('appinstalled')); await pause();
  assert(bouton.hidden && !aide.open && !p.$('.installe').hidden);
  assert.deepEqual(p.erreurs, []);
  for (const [ua, n] of [['Mozilla/5.0 (iPhone; CPU iPhone OS 19_0 like Mac OS X)', 3], ['Mozilla/5.0 (Windows NT 10.0)', 2]]) {
    p = page('#installer', ua); await pause();
    assert(p.$('.aide-install').open); assert.equal(p.$$('.aide li').length, n); assert(!p.$('.aide li a'));
  }
  // dans l'application Android : rien à installer, tout le reste marche
  p = page('', ANDROID + ' FolleriesApp/1');
  assert(p.$('.installer').hidden && !p.$('.aide-install') && p.$$('.affiche').length === jeux.length);
  // copie hors ligne : chaque fichier de la liste existe, et chaque script de la page y est
  const base = eval(lire('sw.js').match(/const BASE = (\[.*\]);/)[1]);
  for (const f of base) assert(f === './' || fs.existsSync(path.join(racine, f.split('?')[0])), 'sw.js : ' + f);
  for (const s of scripts) assert(base.includes(s), 'sw.js : ' + s);
  assert(base.includes(lire('index.html').match(/href="(style\.css[^"]*)"/)[1]));
  assert.deepEqual(p.erreurs, []);
  console.log('Tout passe.');
}
essayer().then(() => process.exit(0), e => { console.error(e); process.exit(1); });
