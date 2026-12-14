# SwimSafe · Site V1

Ouvrir index.html dans un navigateur après extraction du ZIP. Le site fonctionne sans compilation, sans API et sans dépendance distante.

## Avant de publier

1. Dans la section équipe de `index.html`, renseigner les attributs `data-email=""` avec les adresses à rendre publiques. Les trois champs individuels et celui de l’équipe sont facultatifs. Un champ vide masque le lien. Les liens ouvrent la messagerie du visiteur.
2. Compléter les portraits et les cursus sur la diapositive 6 du deck original et réexporter le PDF sous le même nom, SwimSafe-V3.pdf. Conserver ce fichier à côté de index.html. Les deux boutons de téléchargement pointent vers ce fichier.
3. Déposer le contenu extrait à la racine du dépôt GitHub prévu, en conservant le dossier assets. Dans les paramètres Pages, choisir la branche publiée et son dossier racine. Tous les liens sont relatifs.
4. Ouvrir qr.html, coller l’adresse HTTPS publique de la page d’accueil, générer le code et télécharger le PNG. Sur le site publié, qr.html propose automatiquement l’URL du dossier. Le champ siteUrl de config.js permet de la fixer. Vérifier le QR sur un téléphone avant de le mettre dans le pitch.
5. Tester la vidéo et le téléchargement du PDF depuis le lien public. Le QR restera valable si les fichiers sont actualisés sans changement d’URL.

## Contenu

Le film de 15 secondes est une animation 3D conceptuelle. Les photos sont des illustrations générées. La comparaison thermique illustre une hypothèse à tester. Aucun essai réel, partenariat commercial ou résultat mesuré n’est revendiqué.

Pour changer le film, remplacer `assets/mission.mp4` par un MP4 sans piste audio.
