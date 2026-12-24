/* Français (Québec). Autre langue : copier ce fichier, traduire les valeurs, changer la clé 'fr-CA'
   et ajouter sa ligne <script> dans index.html. {x} : valeur insérée par la page. */
(self.FOLLERIES_TEXTES = self.FOLLERIES_TEXTES || {})['fr-CA'] = {
titre: 'Folleries',
accroche: 'Des jeux de party en québécois, à jouer sur vos cells.',
jouer: 'Jouer à {jeu}',
tuto: 'Voir le tutoriel',
installer: 'Installer Folleries sur mon cell',
f_joueurs: 'Joueurs', joueurs: '{min} à {max}',
f_enfants: 'Avec des enfants', f_gagner: 'Pour gagner',
facons: 'Trois façons de jouer',
facons_texte: 'C’est pareil pour tous les jeux, et personne a de compte à créer.',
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
  }
}
}
};
