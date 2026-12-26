# Folleries

Page d'accueil des jeux de party Folleries : un gros bouton par jeu qui ouvre le vrai jeu (les quatre tiennent dans un écran de cell), et un tutoriel illustré de quatre écrans par jeu.

Aucune donnée, aucune connexion : la page mène vers les sites des jeux, qui restent dans leurs propres dépôts.

## Ajouter un jeu

1. Une entrée dans `js/jeux.js` : adresse, nombre de joueurs, couleurs, police, mascotte, points, exemple du tutoriel.
2. Ses textes sous la même clé dans `langues/fr-CA.js`.
3. Une mascotte dans `js/dessins.js` si elle n'existe pas encore, et sa police dans la ligne Google Fonts de `index.html`.

Le bouton et les quatre écrans se bâtissent tout seuls. `tests/page.test.js` vérifie que rien ne manque.

## Fichiers

- `langues/fr-CA.js` : tous les textes. Autre langue : copier, traduire, changer la clé, ajouter une ligne `<script>`. La langue du navigateur est choisie si elle existe.
- `js/jeux.js` : les jeux. `js/dessins.js` : les dessins. `js/folleries.js` : affichage et tutoriel. `style.css` : l'allure et les couleurs de la page, claire et sombre. `finition.css`, `js/finition.js` et `langues/finition.fr-CA.js` : copies exactes de la finition commune aux jeux.
- `?v=` dans `index.html` et `sw.js` : à augmenter partout ensemble quand un fichier change.

## Application sur l'écran d'accueil

`manifest.webmanifest` et `icones/` permettent d'installer Folleries comme une application. La portée est `/`, donc les jeux s'ouvrent dans la même fenêtre, sans barre d'adresse, y compris ceux qu'on ajoutera.

`js/installation.js` gère le bouton du haut : sur Android, il télécharge `Folleries.apk` et montre comment l'installer (`#installer`); sur iPhone, la marche à suivre de Safari; sur ordi, quoi ouvrir sur son cell. Il disparaît dans l'application, reconnue par `FolleriesApp/` dans le nom du navigateur.

`Folleries.apk` est l'application Android signée. Sa source, son script et sa clé ne sont pas dans ce dépôt; ne jamais y mettre la clé.

`sw.js` garde une copie de la page d'accueil pour l'ouvrir sans Internet. En ligne, c'est toujours la dernière version qui s'affiche. Si un fichier de base s'ajoute ou change de nom, mettre la liste `BASE` à jour.

## Liens utiles pour les jeux

- `#tuto-menteries`, `#tuto-niaiseries`, `#tuto-supercheries`, `#tuto-moqueries` : ouvre directement le tutoriel d'un jeu.
- Le bouton Retour du cell ferme le tutoriel.

## Tests

`NODE_PATH=<dossier avec jsdom>/node_modules node tests/page.test.js`

Les règles du tutoriel ont été relevées dans le code des jeux le 24 décembre 2026. Si un jeu change ses règles, ses points ou ses modes, mettre à jour `js/jeux.js` et `langues/fr-CA.js`.

## La gang qui change de jeu

- `groupe.json` : les jeux où une gang peut passer sans refaire les invitations (`id` du dossier, `nom`, `min` et `max` de joueurs). Chaque jeu lit cette liste. Un jeu y entre seulement quand il est en ligne et qu'il connaît le protocole de `js/groupe.js`.
- `js/groupe.js` et `langues/groupe.fr-CA.js` : copies communes à tous les jeux, à garder identiques.
- `js/gang.js` : quand l'hôte passe par ici entre deux jeux, la page montre sa gang et « Jouer à… » continue avec elle.
- « J'ai un code » (`js/code.js`) : le mot du code dit le jeu. La liste `codes` de chaque jeu dans `groupe.json` doit être pareille à celle du jeu, et un mot sert à un seul jeu (un essai le vérifie). `folleries/?c=PANTOUFE14` y va tout seul.
- Quatre secondes après l'ouverture, la page prépare la copie hors ligne des quatre jeux (`js/installation.js`), sauf en mode économie de données.
