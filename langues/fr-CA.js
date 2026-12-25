/* Français (Québec). Autre langue : copier ce fichier, traduire les valeurs, changer la clé 'fr-CA'
   et ajouter sa ligne <script> dans index.html. {x} : valeur insérée par la page. */
(self.FOLLERIES_TEXTES = self.FOLLERIES_TEXTES || {})['fr-CA'] = {
titre: 'Folleries',
accroche: 'Des jeux de party en québécois, à jouer sur vos cells.',
jouer: 'Jouer à {jeu}',
tuto: 'Voir le tutoriel',
installer: { android: 'Télécharger l’application Android', iphone: 'Mettre Folleries sur mon iPhone', ordi: 'Mettre Folleries sur mon cell' },
inst_titre: 'Folleries sur ton cell', inst_maintenant: 'Installer sur cet ordi', inst_encore: 'Télécharger encore',
inst_fait: 'C’est installé! Cherche l’orignal avec tes applications.',
inst_intro: {
  android: 'Le téléchargement de Folleries.apk est lancé. Il reste trois étapes :',
  iphone: 'L’application à télécharger est juste pour Android. Sur un iPhone, mets la page sur ton écran d’accueil, les jeux sont les mêmes :',
  ordi: 'L’application s’installe sur un cell, pas sur un ordi :'
},
inst_etapes: {
  android: [
    'Ouvre Folleries.apk dans tes téléchargements. Si ton navigateur demande si tu veux le garder, accepte.',
    'Si Android bloque, permets d’installer des applications à partir de cette source, pis reviens en arrière.',
    'Touche « Installer ». Android peut t’avertir, parce que l’application vient pas du Play Store.'
  ],
  iphone: [
    'Ouvre cette page dans Safari.',
    'Touche le bouton Partager, le carré avec une flèche.',
    'Choisis « Sur l’écran d’accueil », pis « Ajouter ».'
  ],
  ordi: [
    'Android : ouvre my-manga.github.io/folleries sur ton cell, pis touche « Télécharger l’application Android ».',
    'iPhone : ouvre la même adresse dans Safari, pis touche « Mettre Folleries sur mon iPhone ».',
    'Sur ton ordi, t’as rien à installer : choisis un jeu sur la page.'
  ]
},
inst_note: { android: 'Ça prend Android 8 ou plus récent. T’es pas obligé de l’installer pour jouer : tous les jeux s’ouvrent aussi à partir de cette page.', iphone: '', ordi: '' },
f_joueurs: 'Joueurs', joueurs: '{min} à {max}',
f_enfants: 'Avec des enfants', f_gagner: 'Pour gagner',
facons: 'Trois façons de jouer',
facons_texte: 'C’est pareil pour tous les jeux, et personne a de compte à créer. Une fois la gang réunie, l’hôte peut toucher « Changer de jeu » : les cells suivent tout seuls, sans refaire les invitations.',
modes: [
  { titre: 'Tout le monde sur son cell', texte: 'Un joueur crée la partie. Les autres scannent son code QR, ou touchent « Rejoindre avec un code ».' },
  { titre: 'Avec un écran télé', texte: 'La partie s’affiche en grand sur la télé ou l’ordi, avec le code QR. Chacun répond sur son cell.' },
  { titre: 'Un seul téléphone', texte: 'Vous vous passez le cell. Aucun code à entrer.' }
],
invite: 'On t’a invité?',
invite_texte: 'Scanne le code QR de ton hôte : il ouvre le bon jeu tout seul. Si t’as juste un code, ouvre le même jeu que ton hôte pis touche « Rejoindre avec un code ».',
// tutoriel
tuto_de: 'Tutoriel de {jeu}', passer: 'Passer', fermer: 'Fermer', suivant: 'Suivant', precedent: 'Précédent', ecran: 'Écran {i} de {n}',
moi: 'La tienne', cachette: 'Chut, c’est secret!', envoyer: 'Envoyer',
par: 'Écrite par {nom}',
moitie1: '1re moitié', moitie2: '2e moitié', finale: 'Finale',
gang_titre: 'Embarque ta gang', gang_texte: 'Ouvre le jeu, choisis une façon de jouer, pis c’est parti. Pas de compte à créer.',
jeux: {
menteries: {
  nom: 'Menteries',
  accroche: 'Invente une menterie crédible, pis trouve la vraie réponse avant de te faire avoir.',
  mascotte: 'Un orignal déguisé avec des lunettes et une fausse moustache',
  enfants: 'P’tits tannants, 8 à 12 ans', gagner: 'Bluffe mieux que les autres',
  etapes: [
    { titre: 'Écris ta menterie', texte: 'Une question bizarre mais vraie apparaît, avec un trou. Chacun écrit en cachette une fausse réponse, assez crédible pour piéger les autres.' },
    { titre: 'Trouve la vraie réponse', texte: 'La vraie réponse est mêlée à vos menteries, pis l’orignal en ajoute s’il en manque. Essaie : laquelle est vraie?' },
    { titre: 'Ramasse tes points', texte: 'La deuxième moitié de la partie vaut double, pis la dernière question vaut triple. Tout peut virer à la fin.' }
  ],
  points: ['si tu trouves la vraie', 'par joueur qui croit ta menterie'],
  essai: {
    phrase: 'Les flamants roses viennent au monde ____.',
    choix: ['bleus', 'gris', 'jaunes', 'chauves', 'rayés'],
    noms: ['', '', '', 'Réjean', ''],
    vraie: 'La vraie réponse! {pts} points pour toi.', autre: 'Menterie de {nom}! {pts} points pour {nom}.', maison: 'Menterie de l’orignal! Aucun point pour personne.'
  }
},
niaiseries: {
  nom: 'Niaiseries',
  accroche: 'Complète une phrase absurde. La réponse la plus drôle ramasse les votes.',
  mascotte: 'Un raton laveur avec un cône orange sur la tête',
  enfants: 'P’tits tannants, 8 à 12 ans', gagner: 'Fais rire la gang',
  etapes: [
    { titre: 'Écris ta niaiserie', texte: 'Tout le monde voit la même phrase absurde, avec un trou. Complète-la en cachette, le plus drôlement possible.' },
    { titre: 'Vote pour la plus drôle', texte: 'Les réponses s’affichent sans dire qui les a écrites. Pas le droit de voter pour la tienne. Essaie, laquelle te fait rire?' },
    { titre: 'Ramasse tes points', texte: 'La deuxième moitié de la partie vaut double, pis la dernière phrase vaut triple. Tout peut virer à la fin.' }
  ],
  points: ['par vote pour ta réponse'],
  essai: {
    phrase: 'Un cône orange m’a avoué qu’il rêvait de ____.',
    choix: ['prendre sa retraite à Cuba', 'devenir un vrai sapin', 'lâcher la construction', 'se marier avec un nid-de-poule'],
    noms: ['Ginette', '', '', 'Réjean'],
    autre: 'C’était {nom}! {pts} points pour {nom}.', maison: 'C’était le raton! Il ajoute des réponses quand il en manque, mais il gagne aucun point.'
  }},
supercheries: {
  nom: 'Supercheries',
  accroche: 'Tout le monde connaît le mot secret, sauf un. Démasquez l’imposteur.',
  mascotte: 'Un loup au sourire croche, déguisé en mouton',
  enfants: 'P’tits tannants, 8 à 12 ans', gagner: 'Démasque l’imposteur',
  etapes: [
    { titre: 'Donne ton indice', texte: 'Tout le monde reçoit le même mot secret, sauf l’imposteur. Chacun son tour, on écrit un indice, assez flou pour pas lui donner le mot.' },
    { titre: 'Trouve l’imposteur', texte: 'Un des indices sonne faux. On jase, on s’accuse, pis on vote. Essaie : lequel est louche?' },
    { titre: 'Ramasse tes points', texte: 'Démasqué, l’imposteur a une dernière chance de deviner le mot. La 2e moitié vaut double, pis la finale vaut triple.' }
  ],
  points: ['si tu trouves l’imposteur', 'à l’imposteur, par joueur trompé'],
  essai: {
    phrase: 'Le mot secret est « piscine ». Ton indice : ____',
    choix: ['chlore', 'canicule', 'raquette', 'échelle'],
    noms: ['Ginette', '', '', 'Réjean'],
    vraie: 'Démasqué! L’imposteur pensait au tennis. {pts} points pour toi.', autre: '{nom} connaissait le mot. {pts} points pour l’imposteur.'
  }
},
vacheries: {
  nom: 'Vacheries',
  accroche: 'Ta réponse est ben normale. La question que les autres vont y coller, pas mal moins.',
  mascotte: 'Une vache baveuse avec une casquette croche et une dent en or',
  enfants: 'P’tits tannants, 8 à 12 ans', gagner: 'Invente la question la plus drôle',
  etapes: [
    { titre: 'Tords une réponse', texte: 'Chacun répond pour vrai à une question ordinaire. Toi, tu reçois juste la réponse d’un autre, pis tu inventes la question qui la rend folle.' },
    { titre: 'Vote pour la plus drôle', texte: 'Les questions s’affichent sans dire qui les a inventées. Pas le droit de voter pour la tienne. Essaie, laquelle te fait rire?' },
    { titre: 'Ramasse tes points', texte: 'La deuxième moitié de la partie vaut double, pis la grande entrevue de la fin vaut triple. Même la victime ramasse des points.' }
  ],
  points: ['par vote pour ta question', 'par vote, si c’est ta réponse'],
  essai: {
    phrase: 'Ginette a répondu « Avec du beurre ». La question : ____',
    choix: ['Comment t’as endormi le gardien?', 'Comment tu sors d’un jean trop serré?', 'Comment tu laves ton char?', 'Comment tu salues tes voisins?'],
    noms: ['Réjean', '', 'Manon', ''],
    autre: 'C’était {nom}! {pts} points pour Ginette, pis le double pour {nom}.', maison: 'C’était la vache! Elle invente à la place de ceux qui gèlent, mais elle gagne aucun point.'
  }
}
}
};
