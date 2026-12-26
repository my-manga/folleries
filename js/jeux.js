/* Les jeux de Folleries, dans l'ordre de la page.
   Pour ajouter un jeu : 1) une entrée ici, 2) ses textes sous la même clé dans langues/fr-CA.js.
   - mascotte : nom d'un dessin de js/dessins.js.
   - fond, nuit : la couleur du jeu, de jour et de nuit; sur : le texte posé dessus; ombre : le dessous du gros bouton.
   - corps : grosseur du nom sur le bouton, parce que les polices ont pas la même largeur.
   - ancien : le nom d'avant; les vieux liens vers son tutoriel marchent encore.
   - points : ce qu'on gagne quand les points sont ×1. Les libellés sont dans les textes (points).
   - essai : l'exemple du tutoriel. Une bulle a un seul rôle : 'moi', 'vraie', 'maison', ou rien (écrite par un joueur).
     Les textes des bulles sont dans le même ordre dans les textes (essai.choix). */
self.FOLLERIES_JEUX = [
  {
    id: 'menteries',
    url: 'https://my-manga.github.io/menteries/',
    joueurs: [2, 8],
    police: '"Bowlby One",Impact,sans-serif',
    corps: 0.95, sur: '#1d0b45',
    fond: '#ff6a55', nuit: '#f2604c', ombre: '#b52c1c', accent: '#1d0b45', surAccent: '#ffffff',
    mascotte: 'orignal',
    points: [1000, 500],
    essai: ['maison', 'vraie', 'moi', '', 'maison']
  },
  {
    id: 'niaiseries',
    url: 'https://my-manga.github.io/niaiseries/',
    joueurs: [2, 10],
    police: '"Titan One",Rubik,sans-serif',
    corps: 1.05, sur: '#1d0b45',
    fond: '#19c9b8', nuit: '#14b3a4', ombre: '#0a7d73', accent: '#1d0b45', surAccent: '#ffffff',
    mascotte: 'raton',
    points: [500],
    essai: ['', 'maison', 'moi', '']
  },
  {
    id: 'supercheries',
    url: 'https://my-manga.github.io/supercheries/',
    joueurs: [4, 10],
    police: 'Caprasimo,Georgia,serif',
    corps: 0.87, sur: '#1d0b45',
    fond: '#d6e83e', nuit: '#c2d432', ombre: '#6f7c08', accent: '#1d0b45', surAccent: '#ffffff',
    mascotte: 'loup',
    points: [1000, 500],
    essai: ['', 'moi', 'vraie', '']
  },
  {
    id: 'moqueries',
    ancien: 'vacheries',
    url: 'https://my-manga.github.io/moqueries/',
    joueurs: [3, 10],
    police: '"Bagel Fat One",Rubik,sans-serif',
    corps: 1.12, sur: '#1d0b45',
    fond: '#ff86bf', nuit: '#ee74ae', ombre: '#c23d80', accent: '#1d0b45', surAccent: '#ffffff',
    mascotte: 'charmeur',
    points: [500, 250],
    essai: ['', 'moi', '', 'maison']
  }
];
