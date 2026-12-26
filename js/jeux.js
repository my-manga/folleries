/* Les jeux de Folleries, dans l'ordre de la page.
   Pour ajouter un jeu : 1) une entrée ici, 2) ses textes sous la même clé dans langues/fr-CA.js.
   - mascotte : nom d'un dessin de js/dessins.js.
   - fond, nuit : la couleur du jeu, de jour et de nuit; sur : le texte posé dessus; ombre : le dessous du gros bouton.
   - corps : grosseur du nom sur le bouton, parce que les polices ont pas la même largeur.
   - points : ce qu'on gagne quand les points sont ×1. Les libellés sont dans les textes (points).
   - essai : l'exemple du tutoriel. Une bulle a un seul rôle : 'moi', 'vraie', 'maison', ou rien (écrite par un joueur).
     Les textes des bulles sont dans le même ordre dans les textes (essai.choix). */
self.FOLLERIES_JEUX = [
  {
    id: 'menteries',
    url: 'https://my-manga.github.io/menteries/',
    joueurs: [2, 8],
    police: '"Bowlby One",Impact,sans-serif',
    corps: 0.86, sur: '#fff',
    fond: '#d32d24', nuit: '#a3211b', ombre: '#8f1a14', accent: '#ffcf33', surAccent: '#2a1a00',
    mascotte: 'orignal',
    points: [1000, 500],
    essai: ['maison', 'vraie', 'moi', '', 'maison']
  },
  {
    id: 'niaiseries',
    url: 'https://my-manga.github.io/niaiseries/',
    joueurs: [2, 10],
    police: '"Titan One",Rubik,sans-serif',
    corps: 1.04, sur: '#fff',
    fond: '#00706b', nuit: '#005550', ombre: '#00433f', accent: '#ff8a33', surAccent: '#170d02',
    mascotte: 'raton',
    points: [500],
    essai: ['', 'maison', 'moi', '']
  },
  {
    id: 'supercheries',
    url: 'https://my-manga.github.io/supercheries/',
    joueurs: [4, 10],
    police: 'Caprasimo,Georgia,serif',
    corps: 0.79, sur: '#fff',
    fond: '#4a6512', nuit: '#33480b', ombre: '#2a3b09', accent: '#c3e03a', surAccent: '#1b1220',
    mascotte: 'loup',
    points: [1000, 500],
    essai: ['', 'moi', 'vraie', '']
  },
  {
    id: 'vacheries',
    url: 'https://my-manga.github.io/vacheries/',
    joueurs: [3, 10],
    police: '"Bagel Fat One",Rubik,sans-serif',
    corps: 1.12, sur: '#fff',
    fond: '#d1286f', nuit: '#8f1a4e', ombre: '#8a1246', accent: '#ffd400', surAccent: '#20121c',
    mascotte: 'vache',
    points: [500, 250],
    essai: ['', 'moi', '', 'maison']
  }
];
