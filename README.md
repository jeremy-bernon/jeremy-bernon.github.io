# Jérémy Bernon · Cours particuliers à Vienne et en ligne

Ce site présente les cours de mathématiques et de physique au lycée. La page d’accueil est en français. La version anglaise reprend la même structure.

## Utilisation

Pour consulter le site sur un ordinateur, décompressez l’archive et ouvrez `index.html` dans un navigateur. Les schémas et les polices sont inclus dans le dossier `assets`. Le site fonctionne sans installation ni compilation.

Pour GitHub Pages, placez `index.html`, `en.html` et le dossier `assets` au même niveau, à la racine du dossier publié. Les liens relatifs permettent de conserver le site dans un sous-dossier.

## Modifications

- Les textes français sont dans `index.html` et les textes anglais dans `en.html`.
- Les deux versions partagent les mêmes identifiants de section pour conserver la position lors du changement de langue.
- La rubrique « En pratique » contient les modalités des cours. Les questions et leurs réponses sont regroupées dans les éléments `details`.
- Pour changer l’adresse de contact, modifiez le lien `mailto` et le texte du champ `id="email"` dans les deux fichiers HTML. Le bouton de copie reprend automatiquement cette adresse.
- La présentation se règle dans `assets/style.css`. Le menu, la navigation entre les langues et la copie de l’adresse sont gérés par `assets/main.js`.
- Les trois schémas sont dans `assets/pendule.svg`, `assets/integrale.svg` et `assets/higgs.svg`. Pour les modifier, vous pouvez les ouvrir dans un éditeur de dessin vectoriel. Pensez à adapter le texte alternatif dans les deux pages si le contenu change.
- Les licences des polices DM Sans et Fraunces figurent dans `assets/fonts`.

Le site ne contient ni formulaire de collecte de données ni outil de mesure d’audience. Le lien de contact ouvre le logiciel de messagerie du visiteur.
