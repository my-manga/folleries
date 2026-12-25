# Folleries

Page d'accueil des jeux de party Folleries : une affiche par jeu, un bouton qui ouvre le vrai jeu, et un tutoriel illustré de quatre écrans par jeu.

Aucune donnée, aucune connexion : la page mène vers les sites des jeux, qui restent dans leurs propres dépôts.

## Ajouter un jeu

1. Une entrée dans `js/jeux.js` : adresse, nombre de joueurs, couleurs, police, mascotte, points, exemple du tutoriel.
2. Ses textes sous la même clé dans `langues/fr-CA.js`.
3. Une mascotte dans `js/dessins.js` si elle n'existe pas encore, et sa police dans la ligne Google Fonts de `index.html`.

L'affiche et les quatre écrans se bâtissent tout seuls. `tests/page.test.js` vérifie que rien ne manque.

## Fichiers

- `langues/fr-CA.js` : tous les textes. Autre langue : copier, traduire, changer la clé, ajouter une ligne `<script>`. La langue du navigateur est choisie si elle existe.
- `js/jeux.js` : les jeux. `js/dessins.js` : les dessins. `js/folleries.js` : affichage et tutoriel. `style.css` : l'allure, claire et sombre.

## Application sur l'écran d'accueil

`manifest.webmanifest` et `icones/` permettent d'installer Folleries comme une application (bouton « Installer Folleries sur mon cell » en haut de la page quand le navigateur l'offre, ou dans Chrome sur Android : menu ⋮, « Ajouter à l'écran d'accueil », puis « Installer »). La portée est `/`, donc les jeux s'ouvrent dans la même fenêtre, sans barre d'adresse. Aucun service worker : la page se charge toujours à jour.

## Liens utiles pour les jeux

- `#tuto-menteries`, `#tuto-niaiseries`, `#tuto-supercheries` : ouvre directement le tutoriel d'un jeu.
- Le bouton Retour du cell ferme le tutoriel.

## Tests

`NODE_PATH=<dossier avec jsdom>/node_modules node tests/page.test.js`

Les règles du tutoriel ont été relevées dans le code des jeux le 24 décembre 2026. Si un jeu change ses règles, ses points ou ses modes, mettre à jour `js/jeux.js` et `langues/fr-CA.js`.
